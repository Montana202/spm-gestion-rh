// Construit exclusivement la préversion. Aucun déploiement, aucun accès à Firebase.
import {readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync, rmSync, renameSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {strict as assert} from 'node:assert';
import {dirname} from 'node:path';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = path => readFileSync(path, 'utf8');
const dist = 'dist-dev';
const html = read('index.html');
const version = html.match(/const VERSION='([^']+)'/)?.[1];
assert.match(version,/^\d+\.\d+\.\d+-dev\.\d+$/, 'Version de développement requise');
assert.ok(html.includes('SPM Gestion RH TEST · '+version+'</title>') && html.includes('Version '+version+'</span>'));
assert.ok(read('CHANGELOG.md').includes('## ['+version+']'), 'Changelog incomplet');
assert.deepEqual([...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map(m=>m[1]),['./firebase-dev.js']);
assert.ok(!html.includes('src="./firebase-config.js"'));
const assets = ['index.html','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','icons/icon.svg','firebase-dev.js'];
const worker = read('sw.js');
assert.ok(worker.includes("const prefix = 'spm-rh-dev-v1-' + scope + '-'"));
assert.deepEqual(JSON.parse(worker.split('const assets = ')[1].split('.map(')[0].replaceAll("'",'"')),assets);
const files = new Map(assets.map(f=>[f,readFileSync(f)]));
const online = process.argv.includes('--online');
const keyHash = html.match(/const DEV_WEB_KEY_HASH='([0-9a-f]{64})'/)?.[1];
assert.ok(keyHash,'Empreinte de la configuration Firebase de test manquante');
const marker = '__SPM_FIREBASE_DEV_WEB__';
const client = read('firebase-dev.js');
assert.equal(client.split(marker).length,2);
if(online){
 const {apiKey} = JSON.parse(read('firebase-dev.local.json'));
 assert.ok(typeof apiKey==='string' && createHash('sha256').update(apiKey).digest('hex')===keyHash,
  'La clé Web ne correspond pas au projet de développement');
 files.set('firebase-dev.js',Buffer.from(client.replace(marker,apiKey)));
}
const h = createHash('sha256');
// La version suivie par Git inclut l'empreinte de la clé dans le HTML.
// Un paquet local ne doit jamais réutiliser le cache du site privé.
for (const [name,bytes] of files) h.update(name).update('\0').update(name==='firebase-dev.js'?client:bytes);
const template = worker.replace(/^const cacheName = .*;$/m, "const cacheName = prefix + '__REV__';");
const hash = h.update(template).digest('hex').slice(0,16);
const expected = template.replace('__REV__',version+'-'+hash);
const config = read('firebase-config.js');
const blocked = [...config.matchAll(/(?:apiKey|appId|authDomain|messagingSenderId|storageBucket):\s*"([^"]+)"/g)].map(m=>m[1]);
assert.ok(blocked.length>=3,'Vérifier les paramètres de production');
files.set('sw.js',Buffer.from(online?expected:expected.replace(version+'-'+hash,version+'-local-'+hash)));
for(const [file,bytes] of files) for(const value of blocked) assert.ok(!bytes.includes(value),'Configuration de production dans '+file);
if (process.argv.includes('--update-cache')) writeFileSync('sw.js',expected);
else assert.ok(worker===expected,'Cache obsolète. Exécuter node tools/prepare-dev.mjs --update-cache puis relancer les tests.');
const tmp = mkdtempSync('.dist-dev-');
try {
 for(const [path,bytes] of files){
  mkdirSync(dirname(tmp+'/'+path),{recursive:true});
  writeFileSync(tmp+'/'+path,bytes);
 }
 if(existsSync(dist))rmSync(dist,{recursive:true,force:true});
 renameSync(tmp,dist);
}finally{rmSync(tmp,{recursive:true,force:true})}
console.log(version,online?'· site privé':'· local','· cache',hash,'·',files.size,'fichiers prêts dans',dist);

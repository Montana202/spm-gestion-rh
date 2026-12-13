'use strict';
const {strict:assert}=require('node:assert');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {core,config,demo}=require('./source.cjs');
const mk=new Function('window','location','localStorage','navigator',"'use strict';const PORTABLE=false;\n"+core+`
 const $=()=>null;
 boot();
 return {KEY,OLDKEY,RECOVERY,ACCOUNT_PREF,cloudPanel,cloud,restoreSession,firebaseTarget,authInit,
  data,validate,storeDB,stash,storageOK};
`);
const prod='spm-rh-1-local';
const memory=new Map([[prod,'inaccessible'],[prod+'-account','ancienne session'],[prod+'-avant-import','copie'],['spm-gestion-rh-v04','ancien planning']]);
const orig=new Map(memory);
const storage={getItem(k){assert.ok(!orig.has(k));return memory.get(k)??null},setItem(k,v){assert.ok(!orig.has(k));memory.set(k,v)},removeItem(k){assert.ok(!orig.has(k));memory.delete(k)}};
function start(origin,selected=config(origin)){
 return mk({SPM_TEST_FIREBASE:selected,SPM_FIREBASE_CONFIG:{projectId:'interdit'}},{origin,protocol:new URL(origin).protocol},storage,{onLine:true});
}
(async()=>{
 const site='https://dev.example.invalid';
 assert.equal(config('https://exemple.invalid'),null);
 assert.equal(config('http://localhost:5001'),null);
 assert.equal(start('http://127.0.0.1:5000').firebaseTarget().projectId,'demo-spm-gestion-rh');
 assert.equal(start('http://localhost:5000').firebaseTarget().projectId,'demo-spm-gestion-rh');
 for(const candidate of [{projectId:'spm-gestion-rh'},null,demo]){
  const x=start(site,candidate);
  assert.equal(x.firebaseTarget(),null);await x.restoreSession();assert.equal(x.cloud.active,false);
  await assert.rejects(x.authInit(),/Aucun service/);assert.doesNotMatch(x.cloudPanel(),/Créer un compte|Utiliser mon compte/);
 }
 const x=start(site);
 assert.equal(x.storageOK,true);
 for(const k of [x.KEY,x.OLDKEY,x.RECOVERY,x.ACCOUNT_PREF])assert.match(k,/^spm-rh-dev-/);
 const example={version:4,data:{...x.data,profile:{name:'Essai',post:'Pâquis'},year:2027},linkInfo:{uid:'ancien',dirty:true,rev:9}};
 const validated=x.validate(example);x.stash();x.storeDB(validated,null);
 assert.equal(start(site).data.profile.name,'Essai');assert.equal(JSON.parse(memory.get(x.KEY)).linkInfo,null);
 for(const [k,v] of orig)assert.equal(memory.get(k),v);
 const base=path.join(__dirname,'../dist-dev');
 const scope=site+'/',events={},cachesUsed=new Map([['spm-rh-v1-'+scope+'-abc',true],['spm-rh-dev-v1-'+scope+'-old',true]]);
 const self={registration:{scope},clients:{claim(){}},addEventListener:(name,cb)=>events[name]=cb};
 const files=new Map();
 const caches={keys:()=>[...cachesUsed.keys()],delete:k=>cachesUsed.delete(k),open:async k=>{
  assert.match(k,/^spm-rh-dev-v1-/);cachesUsed.set(k,true);
  return {addAll:async items=>items.forEach(req=>{
   assert.ok(req.url.startsWith(scope));assert.equal(req.cache,'reload');
   files.set(req.url,fs.readFileSync(path.join(base,req.url.slice(scope.length))));
  }),match:k=>files.get(k)};
 }};
 const read=f=>fs.readFileSync(path.join(base,f),'utf8');
 assert.ok(read('index.html').includes('Données fictives uniquement'));
 assert.equal(JSON.parse(read('manifest.webmanifest')).short_name,'SPM RH Test');
 vm.runInNewContext(read('sw.js'),{URL,Request,self,caches});
 const send=async(name,attrs={})=>{let p;events[name]({...attrs,waitUntil:v=>p=v,respondWith:v=>p=v});return p};
 await send('install');await send('activate');
 assert.equal(files.size,7);assert.equal(cachesUsed.size,2);assert.ok(cachesUsed.has('spm-rh-v1-'+scope+'-abc'));
 assert.ok(files.has(scope+'firebase-dev.js'));assert.ok(!files.has(scope+'firebase-config.js'));
 assert.equal((await send('fetch',{request:new Request(scope)})).toString(),read('index.html'));
 assert.equal(await send('fetch',{request:new Request('https://montana202.github.io/spm-gestion-rh/')}),undefined);
 console.log('Isolation de la préversion OK — configuration, stockage, archives JSON, sessions, PWA et cache.');
})().catch(e=>{console.error(e);process.exitCode=1});

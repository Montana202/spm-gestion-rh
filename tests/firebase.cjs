'use strict';
// Test d’intégration exclusivement sur les émulateurs. Aucun identifiant réel.
const check=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const {core,demo}=require('./source.cjs');
check.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST,'127.0.0.1:9099');
check.equal(process.env.FIRESTORE_EMULATOR_HOST,'127.0.0.1:8080');
check.equal(demo.projectId,'demo-spm-gestion-rh');
check.equal(demo.apiKey,'demo-spm-dev-only');
const firebase=require('firebase/compat/app');
require('firebase/compat/auth');
require('firebase/compat/firestore');
// Node ne dispose pas de la persistance LOCAL du navigateur. Le test utilise
// la persistance mémoire pour ce seul appel, puis se reconnecte explicitement.
const nodeCore=core.replace('auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)','auth.setPersistence(firebase.auth.Auth.Persistence.NONE)');
check.notEqual(nodeCore,core);
const make=new Function('window','location','firebase',"'use strict'; const PORTABLE=false;\n"+nodeCore+`
 const $=()=>null;
 return {authInit,cloud,remoteRead,transaction,validate};
`);
const {authInit,cloud,remoteRead,transaction,validate}=make({firebase,SPM_TEST_FIREBASE:demo},{origin:'http://127.0.0.1:5000'},firebase);
const mail=()=>randomUUID()+'@example.invalid';
const denied=err=>err.code==='permission-denied';
(async()=>{
 const auth=await authInit();
 check.equal(auth.app.options.projectId,demo.projectId);
 check.ok(auth.emulatorConfig);
 const email=mail(),pwd=randomUUID();
 const account=await auth.createUserWithEmailAndPassword(email,pwd);
 cloud.user=account.user;
 check.equal((await remoteRead()).rev,0);
 const state=JSON.stringify({year:2026,annual:{},ops:[],entries:{},profile:{name:'Essai',post:'Grottes'}});
 const doc=cloud.doc;
 check.equal(await transaction(doc,0,state,cloud.session),1);
 check.equal((await remoteRead()).rev,1);
 check.equal(validate(JSON.parse((await remoteRead()).payload)).profile.name,'Essai');
 await check.rejects(transaction(doc,0,state,cloud.session),/CONFLIT/);
 check.equal(await transaction(doc,1,state,cloud.session),2);
 await check.rejects(doc.update({revision:4,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}),denied);
 await check.rejects(doc.delete(),denied);
 await auth.signOut();
 await check.rejects(doc.get({source:'server'}),denied);
 await auth.createUserWithEmailAndPassword(mail(),randomUUID());
 await check.rejects(doc.get({source:'server'}),denied);
 await check.rejects(doc.set({revision:3,payload:state,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}),denied);
 await auth.signOut();
 await auth.signInWithEmailAndPassword(email,pwd);
 check.equal((await doc.get({source:'server'})).data().revision,2);
 console.log('Firebase local OK — inscription, reconnexion, transactions, conflit, règles d’accès et isolation de deux comptes.');
})().catch(err=>{console.error(err.code||err.message,err.stack?.split('\n').slice(1,4));process.exitCode=1})
.finally(async()=>{await Promise.all(firebase.apps.map(a=>a.delete()))});

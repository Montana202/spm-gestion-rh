'use strict';
// Chaque démarrage recrée entièrement l’application. Seul le stockage de test
// traverse les ouvertures. Le double Firebase n’utilise jamais le réseau.
const fs=require('node:fs'),check=require('node:assert/strict');
const code=require('./source.cjs').core;
const create=new Function('window','location','firebase','localStorage','navigator','setTimeout','clearTimeout','ask','PORTABLE',
 "'use strict';\n"+code+`
 const $=()=>null, sheet={open:false},guideDrafts=new Map();
 let undo=null;
 const draw=()=>{},toast=()=>{},closeSheet=()=>{sheet.open=false};
 boot();
 return {cloud,cloudPanel,cloudAction,restoreSession,reconnectCloud,accountPref,observeAccountPref,
 linked:()=>linkInfo,get:()=>data,storageOK,sheet,guideDrafts,
 edit:()=>{const db=copy(data);db.profile.name='Saisie';storeDB(db,{...linkInfo,dirty:true});useState(db);queueSync()},
 page:n=>tab=n};
`);
const KEY='spm-rh-dev-1-local',PREF=KEY+'-account',REC=KEY+'-avant-import';
const db=name=>({year:2026,annual:{},ops:[],entries:{},profile:{name,post:'Acacias'},__yearSettingsMigrated:true});
function seed({uid='moi',mode='active',dirty=false,linked=true,owner=uid,rev=3}={}){
 const mem=new Map();
 mem.set(KEY,JSON.stringify({version:4,data:db('Local'),linkInfo:linked?{uid:owner,rev,dirty}:null}));
 if(mode!=='legacy')mem.set(PREF,JSON.stringify(mode?{uid,mode}:null));
 return mem;
}
function init(mem=seed(),o={}){
 const counts={auth:0,reads:0,writes:0,listen:0,logout:0};
 const timers=new Map(),network={onLine:o.online!==false};
 const storage={getItem:k=>mem.get(k)??null,removeItem:k=>mem.delete(k),
  setItem(k,v){if(o.full&&k===PREF)throw Error('Plein');mem.set(k,v)}};
 let next,error,confirm,last=0;
 const identity=o.user===null?null:{uid:o.user||'moi',email:'test@example.invalid'};
 const auth={
  currentUser:null,async setPersistence(v){check.equal(v,'LOCAL');counts.auth++},
  onAuthStateChanged(cb){this.fn=cb;queueMicrotask(()=>{this.currentUser=identity;cb(identity)});return ()=>{}},
  async signOut(){this.currentUser=null;this.fn(null);counts.logout++}
 };
 let server=o.remote??3, payload=o.payload??JSON.stringify(db('Distant'));
 const snapshot=()=>({exists:server!==0,data:()=>({revision:server,payload}),metadata:{}});
 const ref={
  collection(){return this},doc(id){if(id!=='state')check.equal(id,'moi');return this},
  async get(params){check.deepEqual(params,{source:'server'});counts.reads++;
   if(o.delayed)await o.delayed;
   if(o.error)throw Error('indisponible');
   return snapshot()},
  onSnapshot(n,e){counts.listen++;next=n;error=e;return ()=>{next=error=null}},
  async runTransaction(fn){return fn({get:async()=>{if(o.txDelay)await o.txDelay;return snapshot()},
   set(doc,v){check.equal(doc,ref);check.equal(v.revision,server+1);counts.writes++;server=v.revision;payload=v.payload}})}
 };
 auth.useEmulator=()=>{};ref.useEmulator=()=>{};
 const fb={initializeApp:options=>({options}),apps:[{}],auth:()=>auth,firestore:()=>ref};
 fb.auth.Auth={Persistence:{LOCAL:'LOCAL'}};fb.firestore.FieldValue={serverTimestamp:()=>new Date(0)};
 const app=create({firebase:fb,SPM_TEST_FIREBASE:require('./source.cjs').demo},{protocol:'http:',origin:'http://127.0.0.1:5000'},fb,storage,network,
  fn=>{timers.set(++last,fn);return last},id=>timers.delete(id),(_t,_d,cb)=>{confirm=cb},!!o.portable);
 check.equal(app.storageOK,true);
 return {...app,mem,counts,auth,network,timers,confirm:()=>{check.ok(confirm);confirm()},
  flush:async()=>{const list=[...timers.values()];timers.clear();for(const f of list)await f()},
  snapshot:rev=>{server=rev;return snapshot()}, emit:(rev,metadata={})=>{server=rev;next({...snapshot(),metadata})},
  live:()=>next,fail:()=>error(),remote:()=>JSON.parse(payload)};
}
async function open(mem,options){const x=init(mem,options);await x.restoreSession();return x}
const idle=x=>{check.equal(x.cloud.active,false);check.equal(x.counts.writes,0);check.equal(x.timers.size,0);check.ok(x.live()==null)};
const assertOrder=x=>{const html=x.cloudPanel(),a=html.indexOf('cloud:resume'),b=html.indexOf('cloud:pull');check.ok(a>0&&b>a);};
const defer=()=>{let finish;return {p:new Promise(resolve=>finish=resolve),finish}};
const tick=()=>new Promise(done=>setImmediate(done));
(async()=>{
 for(const m of [seed({linked:false,mode:'legacy'}),seed({mode:null}),seed({mode:'inconnu'}),new Map()]){
  const x=await open(m);idle(x);check.equal(x.counts.auth+x.counts.reads,0);
 }
 let x=await open(seed(),{portable:true});idle(x);check.equal(x.counts.auth,0);
 x=await open();check.equal(x.cloud.user.uid,'moi');check.equal(x.cloud.active,true);
 check.deepEqual(x.counts,{auth:1,reads:1,listen:1,writes:0,logout:0});check.match(x.cloudPanel(),/Mettre en pause/);
 await x.restoreSession();check.equal(x.counts.listen,1);
 x.edit();check.equal(x.timers.size,1);await x.cloudAction('pause');await x.flush();idle(x);
 check.equal(x.accountPref().mode,'paused');assertOrder(x);
 x=await open(x.mem);idle(x);check.equal(x.cloud.user.uid,'moi');check.equal(x.counts.reads,0);assertOrder(x);
 await x.reconnectCloud();idle(x);await x.cloudAction('resume');check.equal(x.cloud.active,false);
 x.confirm();check.equal(x.accountPref().mode,'active');check.equal(x.cloud.active,true);
 x=await open(x.mem);check.equal(x.cloud.active,true);check.equal(x.timers.size,1);await x.flush();
 check.deepEqual(x.linked(),{uid:'moi',rev:4,dirty:false});check.equal(x.counts.writes,1);check.equal(x.remote().profile.name,'Saisie');
 x=await open(x.mem,{remote:4});check.equal(x.cloud.active,true);check.equal(x.counts.writes,0);
 await x.cloudAction('logout');check.equal(x.counts.logout,1);idle(x);check.equal(x.accountPref(),null);
 x=await open(x.mem);idle(x);check.equal(x.cloud.user,null);check.equal(x.counts.auth,0);check.equal(x.get().profile.name,'Saisie');
 x=await open(seed({mode:'legacy',dirty:true}));idle(x);assertOrder(x);check.equal(x.accountPref().mode,'paused');check.equal(x.counts.reads,0);
 x=await open(seed({linked:false}));idle(x);check.equal(x.counts.reads,0);check.equal(x.cloud.user.uid,'moi');check.equal(x.accountPref().mode,'paused');
 x=await open(seed({owner:'autre',dirty:true}));idle(x);check.equal(x.counts.reads,0);
 for(const user of [null,'autre']){x=await open(seed({dirty:true}),{user});idle(x);check.equal(x.cloud.user,null);check.equal(x.counts.reads,0);check.equal(x.accountPref(),null)}
 console.log('1.2.3 • Connexion, ancienne version, compte distinct, profil local, pause, reprise, envoi différé et déconnexion OK.');
 x=await open(seed(),{remote:4});check.equal(x.cloud.active,true);check.equal(x.counts.writes,0);
 check.equal(x.get().profile.name,'Distant');check.equal(x.linked().rev,4);
 check.equal(JSON.parse(x.mem.get(REC)).data.profile.name,'Local');
 x.emit(5,{fromCache:true});x.emit(5,{hasPendingWrites:true});check.equal(x.linked().rev,4);
 x.emit(5);check.equal(x.linked().rev,5);x.edit();x.emit(6);idle(x);check.equal(x.cloud.conflict,true);
 for(const [remote,dirty,payload] of [[4,true],[0,false],[2,false],[4,false,'{'],[4,false,{}],[-1,false],[4.5,false]]){
  x=await open(seed({dirty}),{remote,payload});idle(x);check.equal(x.cloud.conflict,true);check.equal(x.accountPref().mode,'conflict');
  check.equal(x.get().profile.name,'Local');check.equal(x.mem.has(REC),false);
  x=await open(x.mem);idle(x);check.equal(x.cloud.conflict,true);check.equal(x.counts.reads,0);check.doesNotMatch(x.cloudPanel(),/cloud:resume/);
 }
 for(const block of [t=>t.sheet.open=true,t=>t.guideDrafts.set('draft',{}),t=>t.page('settings'),t=>t.page('pay')]){
  x=init(seed(),{remote:4});block(x);await x.restoreSession();idle(x);check.equal(x.cloud.conflict,true);check.equal(x.get().profile.name,'Local');
 }
 x=await open(seed({mode:'paused',dirty:true}),{remote:5});await x.cloudAction('resume');idle(x);check.equal(x.cloud.conflict,true);
 await x.cloudAction('pull');check.equal(x.get().profile.name,'Local');x.confirm();
 check.equal(x.cloud.active,true);check.equal(x.get().profile.name,'Distant');check.equal(x.accountPref().mode,'active');
 x=await open(seed({dirty:true}));x.snapshot(5);await x.flush();idle(x);check.equal(x.cloud.conflict,true);
 console.log('1.2.3 • Révisions, archive avant remplacement, saisies non enregistrées, conflits et choix explicite de copie OK.');
 x=await open(seed({dirty:true}),{online:false});idle(x);check.equal(x.counts.auth,0);check.equal(x.cloud.waiting,true);
 x.network.onLine=true;await x.reconnectCloud();check.equal(x.cloud.active,true);await x.flush();check.equal(x.counts.writes,1);
 const offline={error:true};x=await open(seed(),offline);idle(x);check.equal(x.cloud.waiting,true);offline.error=false;await x.reconnectCloud();
 check.equal(x.cloud.active,true);x.fail();idle(x);check.equal(x.cloud.waiting,true);await x.reconnectCloud();check.equal(x.cloud.active,true);
 x=await open(seed({mode:'paused'}),{online:false});x.network.onLine=true;await x.reconnectCloud();idle(x);check.equal(x.counts.reads,0);
 for(const action of ['pause','logout']){
  const gate=defer();x=init(seed({dirty:true}),{delayed:gate.p});const pending=x.restoreSession();await tick();check.equal(x.counts.reads,1);
  await x.cloudAction(action);gate.finish();await pending;idle(x);check.equal(x.accountPref()?.mode,action==='pause'?'paused':undefined);
 }
 const gate=defer();x=await open(seed({dirty:true}),{txDelay:gate.p});const pending=x.flush();await tick();await x.cloudAction('pause');gate.finish();await pending;
 idle(x);check.equal(x.cloud.conflict,false);check.equal(x.accountPref().mode,'paused');
 x=await open(seed({dirty:true}));x.mem.set(PREF,JSON.stringify({uid:'moi',mode:'paused'}));x.observeAccountPref();await x.flush();idle(x);
 x=await open(seed({dirty:true}));x.auth.fn(null);await x.flush();idle(x);check.equal(x.cloud.user,null);check.equal(x.accountPref(),null);
 x=await open(seed({dirty:true}),{full:true});await x.cloudAction('pause');idle(x);check.equal(x.mem.has(PREF),false);
 x=await open(x.mem);idle(x);check.equal(x.counts.reads,0);
 console.log('1.2.3 • Retour du réseau, synchronisation interrompue, pause pendant une lecture ou transaction, autre fenêtre et stockage saturé OK.');
})().catch(err=>{console.error(err);process.exitCode=1});

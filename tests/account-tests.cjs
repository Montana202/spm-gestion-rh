'use strict';
// Tests de l'interface de compte sans réseau, identifiant personnel ni écriture.
const fs=require('fs'),assert=require('node:assert/strict');
const build=require('./source.cjs').core;
const t=new Function('window','location','firebase','$','ask','localStorage',"'use strict';const PORTABLE=false;\n"+build+"\n storageOK=true;return {cloud,cloudPanel,cloudAction,authIssues,submitAuth,authError,accountPref};");
const memory=new Map();
const callLog=[];
const user={uid:'mock-user',email:'example@example.invalid'};
let failCreate='',failRead=false;
const db={
 collection(name){callLog.push(name);return this},
 doc(name){callLog.push(name);return this},
 async get(){callLog.push('lecture');if(failRead)throw new Error('Indisponible');return {exists:false}},
 runTransaction(){throw new Error('Écriture interdite')}
};
const auth={
 async setPersistence(v){assert.equal(v,'local');callLog.push('local')},
 onAuthStateChanged(fn){fn(null);return ()=>{}},
 async createUserWithEmailAndPassword(email,pw){
  assert.equal(email,user.email);assert.equal(pw,'fictif');callLog.push('création');
  if(failCreate)throw Object.assign(new Error('non affichable'),{code:failCreate});
  return {user};
 },
 async signInWithEmailAndPassword(email,pw){assert.equal(email,user.email);assert.equal(pw,'fictif');callLog.push('connexion');return {user}},
 async sendPasswordResetEmail(email){assert.equal(email,user.email);callLog.push('réinitialisation')},
 async signOut(){callLog.push('déconnexion')}
};
auth.useEmulator=()=>{};db.useEmulator=()=>{};
const fb={initializeApp:options=>({options}),auth:()=>auth,firestore:()=>db,apps:[{}]};
fb.auth.Auth={Persistence:{LOCAL:'local'}};
const elem=()=>({innerHTML:'',textContent:'',value:'',validity:{valid:true},attrs:{},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},querySelectorAll(){return []}});
const nodes=Object.fromEntries(['authForm','authFeedback','email','password','emailIssue','passwordIssue','prefError','cloudArea','syncLabel'].map(k=>['#'+k,{...elem(),id:k}]));
const get=k=>nodes[k]||null;
let pending;
const {cloud,cloudPanel,cloudAction,authIssues,submitAuth,authError,accountPref}=t({firebase:fb,SPM_TEST_FIREBASE:require('./source.cjs').demo},{protocol:'http:',origin:'http://127.0.0.1:5000'},fb,get,(_h,_d,callback)=>{pending=callback},{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)});
const panel=()=>get('#cloudArea').innerHTML;
const fill=()=>{get('#email').value=user.email;get('#password').value='fictif'};
(async()=>{
 assert.match(cloudPanel(),/Créer un compte/);
 await cloudAction('open');
 assert.match(panel(),/current-password/);assert.match(panel(),/Créer un compte/);
 await cloudAction('signup');assert.match(panel(),/new-password/);assert.match(panel(),/Retour à la connexion/);
 assert.match(panel(),/>Créer<\/button>/);assert.deepEqual(callLog,[]);
 await submitAuth('create');
 for(const field of ['email','password'])assert.equal(get('#'+field).attrs['aria-invalid'],'true');
 assert.equal(get('#prefError').innerHTML,'');assert.deepEqual(callLog,[]);
 assert.deepEqual(Object.keys(authIssues('create','nom',false,'1234')),['email','password']);
 assert.deepEqual(authIssues('reset',user.email,true,''),{});
 assert.equal(authError({code:'auth/network-request-failed'}).includes('internet'),true);
 fill();failCreate='auth/email-already-in-use';
 await submitAuth('create');
 assert.equal(cloud.user,null);assert.equal(cloud.busy,false);
 assert.equal(get('#email').value,user.email);
 assert.match(get('#authFeedback').innerHTML,/déjà associée/);
 assert.doesNotMatch(get('#authFeedback').innerHTML,/non affichable/);
 failCreate='';callLog.length=0;
 await Promise.all([submitAuth('create'),submitAuth('create')]);
 assert.deepEqual(callLog,['création','users',user.uid,'data','state','lecture']);
 assert.equal(cloud.active,false);assert.match(panel(),/Compte créé/);assert.match(panel(),/Compte vide/);
 assert.doesNotMatch(panel(),/fictif/);assert.equal(cloud.busy,false);
 assert.deepEqual(accountPref(),{uid:user.uid,mode:'paused'});
 assert.doesNotMatch(JSON.stringify([...memory]),/fictif|example@/);
 await cloudAction('logout');assert.equal(cloud.user,null);assert.equal(accountPref(),null);
 await cloudAction('open');fill();await cloudAction('reset');assert.ok(pending);
 assert.notEqual(callLog.at(-1),'réinitialisation');await pending();assert.equal(callLog.at(-1),'réinitialisation');
 await submitAuth('login');assert.match(panel(),/Connexion réussie/);
 await cloudAction('logout');await cloudAction('signup');fill();failRead=true;
 await submitAuth('create');assert.equal(cloud.user,user);assert.match(panel(),/Compte créé.*indisponible/);
 failRead=false;await cloudAction('check');assert.match(panel(),/Compte vide/);assert.equal(cloud.active,false);
 console.log('1.2.3 • Compte simulé — inscription, saisies invalides, doublon, connexion, retour, panne de lecture, récupération et double appui OK.');
})().catch(e=>{console.error(e);process.exitCode=1});

const old=require('./reference.cjs'), deep=require('node:assert/strict');
let datesTested=0,monthsTested=0,yearsTested=0;
const refYears=days(2026,2036);
function compare(db){
 const model=validate({version:4,data:copy(db)});
 const ref=copy(db);
 // Le moteur de référence ne possédait pas de grille après 2026.
 // Pour le profil vierge on lui fournit explicitement le même traitement H / 0.
 for(const y of refYears)if(y>2026&&!ref.yearPay[y])ref.yearPay[y]={baseMode:'manual',base:6100};
 old.load(ref);const en=createEngine(model);
 for(let y of refYears){
  for(let d=begin(y);d<begin(y+1);d++){
   const k=iso(d),{normalIntervals,...part}=en.shiftParts(k);
   deep.deepEqual(en.template(localDay(d)),old.template(old.D(k)),k+' planning');
   deep.deepEqual(part,old.shiftParts(k),k+' day');
   deep.equal(en.overtimeOf(k),old.overtimeOf(k),k+' HS');
   datesTested++;
  }
  deep.deepEqual(en.summary(y),old.summary(y),y+' annual');
  yearsTested++;
  for(let m=1;m<=12;m++){
   // Le moteur historique est conservé : seule la différence voulue sur le 13e
   // est corrigée dans le résultat attendu, puis les retenues sont recalculées.
   const expected=old.salaryCalc(y,m);
   const rounded=Math.round((expected.thirteen+Number.EPSILON)*20)/20;
   if(rounded!==expected.thirteen){
    expected.thirteen=rounded;
    expected.brut=expected.base+expected.nuisance+expected.premium+rounded;
    const r=n=>Math.round(n*20)/20;
    expected.avs=r(expected.brut*.053);expected.ac=r(expected.brut*.011);
    expected.mat=r(expected.brut*.00029);expected.acc=r(expected.brut*.001);
    expected.net=expected.brut-expected.avs-expected.ac-expected.mat-expected.acc-expected.cap-expected.recall-1+expected.uniform;
   }
   deep.deepEqual(en.salaryCalc(y,m),expected,y+'/'+m+' pay');
   deep.deepEqual(en.municipalChildAllowance(y,m),old.municipalChildAllowance(y,m),y+'/'+m+' children');
   monthsTested++;
  }
 }
 console.log('Exact parity',datesTested,'days,',monthsTested,'months,',yearsTested,'years');
}
// La version 0.5.16 démarrait en groupe 2. Comparaison à groupe identique.
compare({...blank(),year:2026,annual:Object.fromEntries(refYears.map(y=>[y,{group:2}]))});
const sample=blank();
for(const y of refYears){
 sample.annual[y]={target:1740,group:((y-2024)%3)+1,openHS:12.5,vacCarryDays:5,groupChanges:[{date:y+'-07-15',group:y%3+1,weekendPattern:y%2?'alternate':'pairs',firstWeekend:'night'}]};
 sample.yearPay[y]={salaryClass:'M',annuity:9,inflation:1.45,cap:542.55,capRecall:25,capMonths:{2:29.1,3:0},...(y===2026?{}:{baseMode:'manual',base:7140.25})};
 const k=md=>y+'-'+md;
 sample.entries[k('03-20')]={kind:'shift',start:'17:00',end:'03:00',actualStart:'16:00',actualEnd:'03:45',slices:[{kind:'hs',start:'00:15',end:'01:30'}],extras:[{start:'11:00',end:'13:30',major:false}]};
 sample.entries[k('04-22')]={kind:'training',start:'08:00',end:'17:00',actualStart:'08:00',actualEnd:'16:45'};
 sample.entries[k('08-08')]={kind:'recovery',start:'06:00',end:'14:00',recoverySource:'annual'};
 sample.entries[k('09-10')]={kind:'shift',start:'06:00',end:'14:00',slices:[{kind:'halfca',start:'06:00',end:'10:00'},{kind:'halfca_prev',start:'10:00',end:'14:00'}]};
 sample.entries[k('11-18')]={kind:'union',start:'06:00',end:'14:00'};
 sample.entries[k('11-20')]={kind:'sick',start:'06:00',end:'14:00'};
 sample.entries[k('12-31')]={kind:'shift',start:'17:00',end:'03:00',extras:[{start:'08:00',end:'09:00',major:true}]};
 sample.vacBlocks.push({id:'v'+y,from:k('05-08'),to:k('05-18'),origin:'current'});
 sample.ops.push({date:k('11-18'),kind:'hs_add',amount:.5});
}
sample.children=[{birth:'2008-09-01',id:'a',studies:true,studyStart:'2026-08-01',studyEnd:'2031-09-20'}, {birth:'2017-11-02',id:'b'},{birth:'2024-12-29',id:'c'}];
compare(sample);

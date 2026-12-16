const test=require('node:assert/strict');
const initial=()=>({...blank(),year:2026,profile:{name:'Test',post:'Acacias',unionMember:true},annual:{2026:{group:2,openHS:12.5,vacCarryDays:2,carry:4,carryManual:true}}});
const resetTest=()=>useState(validate(initial()));
const simulate=(kind,k,props={})=>proposal({...formInit(kind,date(k)),...props});
const applyTest=(kind,k,props={})=>{
 const proposed=simulate(kind,k,props);
 test.ok(!proposed.error,kind+' '+k+' '+proposed.error);
 useState(validate({version:4,data:copy(proposed.db)}));
 return stats(+k.slice(0,4));
};
const dayA='2026-12-14',dayB='2026-12-15',dayC='2026-12-16',nye='2026-12-31';
resetTest();
test.equal(E.week(localDay(date('2026-12-07'))),2);test.equal(E.annual(2026).weekendPattern,'pairs');test.equal(E.annual(2027).weekendPattern,'alternate');
test.equal(E.statutory(localDay(date('2026-05-01'))),false);test.equal(E.officialHoliday(localDay(date('2026-05-01'))),false);
test.equal(E.payFor(2026).salaryClass,'H');test.equal(E.payFor(2026).annuity,0);test.equal(E.payFor(2026).cap,null);test.equal(E.payFor(2026).capRecall,null);
test.equal(E.salaryCalc(2026,1).base,6100);test.equal(payModel(2027,1).available,true);test.equal(E.salaryCalc(2027,1).base,6100);
const beforeTest=stats(2026);
test.equal(beforeTest.carry,240);test.ok(simulate('carry',dayA,{when:'full'}).error);
const rec=applyTest('carry',dayA);
test.equal(rec.carry,0);test.equal(rec.hs,750);test.equal(rec.annual,beforeTest.annual);test.deepEqual(info(date(dayA)).ranges,[[360,600]]);
test.ok(simulate('use',dayA).error);
const use=applyTest('use',dayB,{when:'full'});
test.equal(use.hs,270);test.equal(use.annual,beforeTest.annual);
test.ok(simulate('use',dayC,{when:'full'}).error);
const union=applyTest('union',dayC,{when:'start',amount:120});
test.equal(union.leave.unionDays,.5);test.equal(union.annual,beforeTest.annual);
resetTest();
const first=applyTest('ca',dayA,{part:'start'});test.equal(first.ca,31);test.equal(first.annual,beforeTest.annual-240);
test.ok(simulate('ca',dayA,{part:'start'}).error);
const second=applyTest('ca',dayA,{part:'end',source:'prior'});
test.equal(second.prior,1.5);test.equal(second.ca,31);test.equal(second.annual,first.annual);test.equal(info(date(dayA)).work,0);
test.ok(simulate('ca',dayB,{part:'custom',from:'06:00',to:'08:00'}).error);
test.ok(!simulate('ca','2026-12-25').error);
test.ok(simulate('period','2026-12-12',{until:'2026-12-15'}).error);
resetTest();
const period=applyTest('period','2026-12-12',{until:'2026-12-15'});
test.equal(period.ca,29.5);test.equal(period.annual,beforeTest.annual-960);
test.ok(simulate('ca',dayB).error);
resetTest();
test.equal(info(date(nye)).work,600);
const night=applyTest('ot',nye,{b:'02:00',major:'yes',note:'Essai'});
test.equal(night.hs,870);test.equal(night.annual,beforeTest.annual);test.equal(stats(2027).hs,0);
test.ok(data.entries[nye].extras[0].nextDay);test.equal(info(date(nye)).ots[0].a,1500);
test.ok(simulate('ot','2027-01-01',{range:'extra',a:'01:30',b:'02:30'}).error);
const unmaj=applyTest('ot',dayA,{major:'no',b:'15:00'});test.equal(unmaj.hs,930);
test.ok(simulate('ot',dayA,{range:'extra',a:'07:00',b:'08:00'}).error);
const maj=applyTest('ot',dayB,{major:'yes',b:'15:00'});test.equal(maj.hs,1020);
const act=applyTest('shift',dayC,{major:'no',actualEnd:'16:00'});test.equal(act.hs,1140);test.equal(act.annual,beforeTest.annual);
resetTest();
test.equal(applyTest('shift',dayA,{nature:'sick'}).annual,beforeTest.annual);
test.equal(applyTest('shift',dayB,{nature:'training',actualStart:'08:00',actualEnd:'15:00'}).annual,beforeTest.annual-60);
test.equal(applyTest('shift',dayC,{nature:'unset'}).undecided,1);
const nextYearData=initial();nextYearData.annual[2027]={group:2,vacCarryDays:4};
useState(nextYearData);
const startReport=stats(2027).carry;
test.equal(startReport,stats(2026).annual);
const afterPrev=applyTest('ca','2027-01-04',{source:'prior'});
test.equal(afterPrev.prior,3);test.equal(afterPrev.carry,startReport-480);
test.equal(stats(2026).annual,beforeTest.annual-480);
const samplePay=initial();samplePay.yearPay[2026]={cap:511,capRecall:37,capMonths:{2:0,3:50}};
samplePay.yearPay[2027]={baseMode:'manual',base:7210};
samplePay.children=[{id:'1',birth:'2007-01-31',studies:true,studyStart:'2026-08-01',studyEnd:'2029-09-01'}, {id:'2',birth:'2015-09-03'},{id:'3',birth:'2020-03-31'}];
useState(validate(samplePay));
test.equal(E.salaryCalc(2026,12).thirteen,3050);test.equal(E.salaryCalc(2026,6).thirteen,3050);test.equal(E.salaryCalc(2026,5).thirteen,0);
for(let m of [1,12]){test.equal(E.salaryCalc(2026,m).cap,0);test.equal(E.salaryCalc(2026,m).recall,0);}
test.equal(E.salaryCalc(2026,2).recall,0);test.equal(E.salaryCalc(2026,3).recall,50);test.equal(E.salaryCalc(2026,8).recall,37);
test.equal(E.salaryCalc(2027,1).premium,E.monthPremium(2026,12));
test.equal(E.municipalChildAllowance(2026,7).total,250);test.equal(E.municipalChildAllowance(2026,8).total,375);
test.equal(E.salaryCalc(2027,1).base,7210);
test.equal(parseNumber('2,5','h'),2.5);test.equal(parseNumber('2:30','h',0,1000,false,true),2.5);
test.throws(()=>validate({version:4,data:{}}));test.throws(()=>validate({...initial(),entries:{invalid:{kind:'shift'}}}));
test.throws(()=>validate({...initial(),annual:{2026:{vac:'bad'}}}));
test.deepEqual(validate({version:4,data:copy(data)}),data);
year=2026;payMonth=12;revealed=true;
for(const id of Object.keys(screens)){
 tab=id;const out=frame(screens[id]());test.ok(!/NaN|undefined/.test(out),id);
}
for(const [id] of prefList){if(id==='about')continue;section=id;test.ok(!/NaN|undefined/.test(settingsPage()),'prefs '+id)}

// Parcours et règles de la 1.1.0, contrôlés sans connexion.
year=2026;payMonth=12;revealed=true;tab='home';section='profile';
const start11=blank();
useState(validate(start11));
test.equal(E.annual(2026).group,1);
test.equal(E.annual(2027).group,1);
test.deepEqual(POSTS,['Acacias','Charmilles','Eaux-Vives','Grottes','Jonction','Pâquis']);
test.ok(!isMember());test.deepEqual(setupRemaining(),['profile','rotation','balances','pay','cap']);
const noUnion=()=>[quickView(date(dayA)),dayOverview(date(dayA)),formView(formInit('shift',date(dayA))),leavePage(),balancePage(),formView(formInit('union',date(dayA))),prefPanel('profile')].join('');
test.doesNotMatch(noUnion(),/congé[s]? syndic|[Ss]olde syndical|form:union/i);
test.ok(simulate('union',dayA,{when:'full'}).error);
test.match(prefPanel('profile'),/select id="post"/);
for(const id of ['menu','profile','rotation','balances','changes','pay','cap','children','backup']){
 section=id;
 test.equal(settingsPage().includes('id="year"'),['rotation','changes','balances','pay','cap','children'].includes(id),id);
}
test.doesNotMatch(prefPanel('rotation')+prefPanel('changes'),/7 décembre 2026/i);
test.equal(groupDateIssue('2026-10-12',2026),'');
test.match(groupDateIssue('2027-01-01',2026),/sélectionne d’abord 2027 en haut à droite/);
for(year of [2026,2027,2035])test.ok(prefPanel('changes').includes('id="groupDate" type="date" value="'+year+'-01-01"'));
year=2026;
const configured=copy(start11),cy11=yy(TODAY);year=cy11;
configured.profile={name:'Test',post:'Grottes',confirmed:true,unionMember:false};
test.equal(setupStep(configured),'rotation');
configured.annual[cy11]={group:1,rotationConfirmed:true};
test.equal(setupStep(configured),'balances');
configured.annual[cy11].balancesConfirmed=true;
useState(validate(configured));test.equal(setupStep(),'pay');test.match(setupMessage(),/3 \/ 5/);
configured.yearPay[cy11]={base:null,salaryConfirmed:true};test.equal(setupStep(configured),'pay');
configured.yearPay[cy11]={base:6320,salaryConfirmed:true,baseMode:'manual'};
test.equal(setupStep(configured),'cap');configured.yearPay[cy11].capConfirmed=true;
useState(validate({version:4,data:copy(configured)}));test.equal(setupMessage(),'');
test.ok(!homePage().includes('Paramètres à compléter'));test.ok(!isMember());
test.equal(setupStep(configured,cy11===2026?2027:2026),cy11===2026?'balances':'rotation');
configured.profile.post='';test.equal(setupStep(configured),'profile');year=2026;
const oldFile={...blank(),group:2,profile:{name:'T',post:'Charmilles'},annual:{2028:{group:3}},entries:{[dayA]:{kind:'shift',start:'06:00',end:'14:00'}},vacBlocks:[{from:'2027-12-23',to:'2027-12-31'}]};
const migrated=validate({version:4,data:oldFile});
test.deepEqual(validate(migrated),migrated);test.ok(!isMember(migrated));
test.deepEqual([2026,2027,2028,2029].map(y=>createEngine(migrated).annual(y).group),[2,2,3,1]);
const noKidsModel=payModel(2026,12),noKidsPDF=generatePdf();
test.doesNotMatch(payPage()+comparisonCsv(noKidsModel,{})+salaryWarning(noKidsModel)+JSON.stringify(noKidsModel.rows),/allocation|enfant/i);
test.equal(noKidsModel.total,noKidsModel.c.net);
test.match(payModel(2026,12,createEngine(samplePay)).compare.flat().join(' '),/allocation/i);
test.match(comparisonCsv(payModel(2026,12,createEngine(samplePay)),{}),/allocation/i);
console.log('Profil, paramètres annuels, sauvegardes 1.0, salaire et CSV OK');

resetTest();
for(const k of ['union','ca']){
 const html=formView(formInit(k,date(dayA)));
 for(const label of ['Journée','1ʳᵉ moitié','2ᵉ moitié'])test.ok(html.includes(label));
 test.doesNotMatch(html,/sur mesure|data-field="(hours|mins|from|to)"/i);
 test.ok(simulate(k,dayA,{part:'custom',when:'custom',from:'06:00',to:'10:00'}).error);
}
test.match(formView(formInit('use',date(dayA))),/Sur mesure/);
test.match(leavePage(),/Congés syndicaux/);test.match(dayOverview(date(dayA)),/Congé syndical/);
test.equal(unionRoom(stats(2026)),5);
for(const k of [dayA,dayB,dayC,'2026-12-18'])applyTest('union',k,{when:'full'});
const half9=applyTest('union','2026-12-17',{when:'end'});
test.equal(half9.leave.unionDays,4.5);test.equal(unionRoom(half9),.5);
test.deepEqual(info(date('2026-12-17')).ranges,[[360,630]]);
test.match(simulate('union','2026-12-21',{when:'full'}).error,/5 jours/);
const maximum=applyTest('union','2026-12-17',{when:'start'});
test.equal(maximum.leave.unionDays,5);test.equal(unionRoom(maximum),0);
test.equal(maximum.annual,beforeTest.annual);test.equal(maximum.ca,beforeTest.ca);
test.equal(maximum.hs,beforeTest.hs);test.match(simulate('union','2026-12-21',{when:'end'}).error,/5 jours/);
test.equal(unionRoom(stats(2027)),5);
const hidden11=copy(data);hidden11.profile.unionMember=false;useState(validate(hidden11));
test.doesNotMatch(noUnion(),/congé[s]? syndic|[Ss]olde syndical|form:union/i);
test.equal(stats(2026).leave.unionDays,5);
test.equal(info(date(dayA)).label,'Absence');
test.equal(simulate('union','2026-12-21').db,undefined);
test.ok(!simulate('ca','2026-12-21').error);
console.log('Droit syndical, plafond de 5 jours, disponibilité conditionnelle et deux moitiés OK');

const christmas='2026-12-25';
for(const [part,cost,work] of [['full',600,[]],['start',300,[[660,960]]],['end',300,[[360,660]]]]){
 resetTest();
 const proposal11=simulate('ca',christmas,{source:'prior',part});
 test.match(proposal11.html,/Ton droit aux vacances reste intact/);
 test.match(proposal11.html,/Congé sur jour férié/);
 const holiday=applyTest('ca',christmas,{source:'prior',part});
 test.equal(holiday.ca,beforeTest.ca);test.equal(holiday.prior,beforeTest.prior);test.equal(holiday.annual,beforeTest.annual-cost);
 test.equal(holiday.hs,beforeTest.hs);test.equal(holiday.carry,beforeTest.carry);
 test.equal(holiday.vacHours,0);test.deepEqual(info(date(christmas)).ranges,work);
 test.ok(info(date(christmas)).hasHoliday);test.ok(!info(date(christmas)).hasLeave);
 test.match(dayOverview(date(christmas)),/Aucun CA déduit/);
}
resetTest();
const pont=applyTest('ca','2026-12-30',{part:'start'});
test.equal(pont.annual,beforeTest.annual-300);test.equal(pont.ca,beforeTest.ca);
test.match(dayOverview(date('2026-12-30')),/Congé sur pont de fin d’année/);
test.equal(applyTest('ca','2026-12-30',{part:'end'}).annual,beforeTest.annual-600);
test.ok(simulate('ca','2026-12-30',{part:'end'}).error);
const initCross=initial();initCross.annual[2027]={group:2};
useState(validate(initCross));
const following=stats(2027);
const eve=applyTest('ca',nye,{part:'end'});
test.equal(eve.annual,beforeTest.annual-300);test.equal(eve.ca,beforeTest.ca);test.equal(stats(2027).annual,following.annual);
test.deepEqual(info(date(nye)).ranges,[[900,1200]]);
test.ok(!festive(date('2026-05-01')));
useState(validate(initCross));
const cross=applyTest('period',nye,{until:'2027-01-04'});
test.equal(cross.ca,beforeTest.ca);test.equal(cross.annual,beforeTest.annual-600);
test.equal(stats(2027).ca,following.ca-1);test.equal(stats(2027).annual,following.annual-1020);
test.ok(info(date('2027-01-01')).hasHoliday);test.ok(!info(date('2027-01-02')).hasHoliday);
resetTest();
const mix=applyTest('period','2026-12-21',{until:christmas});
test.equal(mix.ca,beforeTest.ca-2);test.equal(mix.annual,beforeTest.annual-1800);test.equal(mix.vacHours,20);
test.equal(info(date(christmas)).items[0].remove,'block');test.match(leavePage(),/sans CA/);
resetTest();
const mixPrev=applyTest('period','2026-12-21',{until:christmas,source:'prior'});
test.equal(mixPrev.ca,beforeTest.ca);test.equal(mixPrev.prior,0);test.equal(mixPrev.annual,beforeTest.annual-600);
const oldPeriod=initial();oldPeriod.vacBlocks=[{from:christmas,to:christmas,origin:'current'}];
useState(validate(oldPeriod));test.equal(stats(2026).annual,beforeTest.annual);
const manual11=initial();
manual11.annual[2026].vac=0;manual11.annual[2026].vacCarryDays=0;
manual11.entries['2027-12-25']={kind:'shift',start:'06:00',end:'14:00'};
manual11.entries[dayA]={kind:'shift',start:'17:00',end:'03:01'};
useState(validate(manual11));
const sat11=stats(2027);
test.ok(!stat(date('2027-12-25'))&&festive(date('2027-12-25')));
test.equal(applyTest('ca','2027-12-25',{part:'end'}).annual,sat11.annual-240);
test.equal(stats(2027).ca,sat11.ca);
test.equal(applyTest('ca',christmas,{part:'full'}).ca,0);
test.equal(applyTest('union',dayA,{when:'start'}).leave.unionDays,.5);
test.equal(info(date(dayA)).work,300.5);
test.match(dayOverview(date(dayA)),/22:00:30/);
test.equal(applyTest('union',dayA,{when:'end'}).leave.unionDays,1);
test.equal(info(date(dayA)).work,0);
console.log('Jours fériés, ponts, services de nuit, périodes mixtes, minuit et changement d’année OK');
useState(validate(samplePay));year=2026;payMonth=12;tab='home';section='profile';revealed=true;


// 1.2.0 — profils existants, configuration par année, montants signés et reconduction.
const profile12={name:'Exemple',post:'Pâquis',confirmed:true,unionMember:true};
const fresh12=()=>({...blank(),profile:copy(profile12),year:2027});
useState(validate({version:4,data:fresh12()}));
test.match(prefPanel('profile'),/Membre du comité du syndicat/);
test.match(prefPanel('profile'),/id="unionMember"[^>]*checked/);
test.ok(isMember());
test.equal(years.at(-1),2100);
for(const y of [2026,2027,2036,2075,2100]){
 year=y;
 const x=fresh12();x.year=x.setupYear=y;x.chosenIn=yy(TODAY);
 useState(validate(x));
 test.equal(setupStep(),'rotation');
 test.equal(selectedSetupYear(),y);
 test.equal(E.payFor(y).annuity,0);
 test.equal(E.baseFromGrid(y,E.payFor(y)),6100);
 test.equal(E.gridSource(y,E.payFor(y)),2026);
 test.ok(Number.isFinite(E.summary(y).carryRemaining));
 test.match(prefPanel('changes'),new RegExp(y+'-01-01'));
 test.match(prefPanel('balances'),/id="carry" type="text" inputmode="decimal"/);
 test.doesNotMatch(prefPanel('balances'),/Saisis 0|indiquer 0|Automatique"/);
 if(y>2026)test.ok(reportExplanation(y,'').includes(dur(stats(y-1).annual)));
 x.annual[y]={rotationConfirmed:true,balancesConfirmed:true};
 test.equal(setupStep(x),'pay');
 x.yearPay[y]={salaryClass:'H',annuity:0,base:6100,baseMode:'grid',salaryConfirmed:true};
 test.equal(setupStep(x),'cap');x.yearPay[y].capConfirmed=true;
 useState(validate(x));test.equal(setupMessage(),'');
 test.equal(setupStep(data,y===2027?2028:2027),y<=2027?'balances':'rotation');
}
test.deepEqual(checkSetupFields('profile',{given:'',post:''}).map(e=>e.id),['given','post']);
test.deepEqual(checkSetupFields('balances',{target:'',vac:'1.2',prior:'',hs:'xx',carry:''}).map(e=>e.id),['target','vac','prior','hs']);
test.deepEqual(checkSetupFields('balances',{target:'1740',vac:'31,5',prior:'0',hs:'2:30',carry:'-1:15'}),[]);
test.deepEqual(checkSetupFields('pay',{classPay:'H',annuity:'0',manual:true,base:'',inflation:'0',nuisance:'',uniform:'80',thirteen:'100'}).map(e=>e.id),['base','nuisance']);
for(const [input12,value12] of [['-3,5',-3.5],['-0:30',-.5],['−3:15',-3.25],['',null]]){
 test.equal(parseNumber(input12,'A',-99999,99999,true,true),value12);
}
test.match(reportExplanation(2027,'-1:30'),/−1 h 30/);
test.match(reportExplanation(2027,''),/tous les services/);
test.match(reportExplanation(2027,''),/positif ou négatif/);
test.throws(()=>parseNumber('1:60','A',-99999,99999,true,true));
const payroll12=fresh12();payroll12.yearPay[2027]={salaryClass:'K',annuity:3,baseMode:'grid',salaryConfirmed:true,base:7000};
payroll12.yearPay[2028]={cap:105,capMonths:{5:60}};
payroll12.yearPay[2030]={salaryClass:'L',annuity:2,baseMode:'manual',base:7300,salaryConfirmed:true};
payroll12.salaryGrids={2028:{grid:{4:{K:96000},5:{K:99600}}},2029:{5:{A:75600}}};
year=2029;payMonth=12;revealed=true;useState(validate(payroll12));
test.equal(E.payFor(2026).annuity,0);test.equal(E.payFor(2026).salaryClass,'H');
test.equal(E.payFor(2028).annuity,4);test.equal(E.salaryCalc(2028,5).base,8000);
test.equal(E.payFor(2029).annuity,5);test.equal(E.payFor(2029).salaryClass,'K');
test.equal(E.salaryCalc(2029,5).base,8300);
test.equal(E.gridSource(2029,E.payFor(2029)),2028);
test.equal(E.gridSource(2029,{salaryClass:'A',annuity:5}),2029);
test.equal(E.gridSource(2029,{salaryClass:'L',annuity:5}),2026);
test.match(payModel(2029,12).source,/2028 reconduite pour 2029/);
test.match(comparisonCsv(payModel(2029,12),{}),/2028 reconduite pour 2029/);
test.match(payModel(2029,12).autoStep,/\+1 par an depuis 2027/);
test.equal(E.salaryCalc(2030,2).base,7300);
test.equal(E.payFor(2031).annuity,3);test.equal(E.payFor(2031).salaryClass,'L');
test.equal(E.payFor(2090).annuity,25);
test.equal(E.payFor(2029).annuity,5);
const projectedPDF=generatePdf();
console.log('1.2.0 panneaux de configuration et grilles OK');
useState(validate(samplePay));year=2026;payMonth=12;tab='home';section='profile';revealed=true;

// Le travail sur repos compense uniquement un report négatif.
const rest12='2026-12-12', sunday12='2026-12-13', before12=initial();
function startDebt12(n=-3){
 const x=copy(before12);x.annual[2026].carry=n;
 useState(validate(x));year=2026;
 return stats(2026);
}
resetTest();test.ok(simulate('makeup',rest12).error);
test.doesNotMatch(dayOverview(date(rest12)),/Rattraper le report/);
const debt12=startDebt12();
test.equal(debt12.carry,-180);
test.equal(iso(restDayFrom(date(rest12))),rest12);
test.match(dayOverview(date(rest12)),/Rattraper le report/);
test.match(quickView(date(rest12)),/Rattraper le report/);
test.doesNotMatch(dayOverview(date(dayA)),/Rattraper le report/);
test.match(simulate('makeup',dayA).error,/repos/);
test.match(simulate('makeup',rest12,{a:'07:00',b:'07:00'}).error,/début/);
test.match(simulate('makeup',rest12,{b:'11:00'}).error,/3 h.*09:00.*séparément/);
test.match(simulate('makeup',rest12,{b:'09:01'}).error,/3 h/);
test.equal(simulate('makeup',rest12,{b:'09:01'}).maxMinutes,180);
test.ok(simulate('makeup',rest12,{b:'11:00',major:'yes',surplus:'hs'}).error);
test.match(simulate('makeup',rest12,{a:'23:00',b:'04:00'}).error,/02:00 le lendemain/);
test.match(simulate('makeup',rest12,{b:'09:00'}).html,/31.95 CHF/);
test.doesNotMatch(formView(formInit('makeup',date(rest12))),/HS majorées|data-do="set:indemnity/);
test.ok(simulate('carry',dayA,{amount:30}).error);
const partial12=applyTest('makeup',rest12,{a:'07:00',b:'08:30',note:'Test'});
test.equal(partial12.carry,-90);test.equal(partial12.hs,debt12.hs);
test.equal(partial12.annual,debt12.annual);test.equal(partial12.leave.annualUse,0);
test.equal(partial12.ca,debt12.ca);test.equal(partial12.makeupCredit,1.5);
test.equal(formInit('makeup',date(rest12)).a,'08:30');test.equal(info(date(rest12)).work,90);test.equal(info(date(rest12)).type,'makeup');
test.equal(info(date(rest12)).p.premium,10.65*1.5);
test.equal(info(date(rest12)).items[0].note,'Test');
test.ok(simulate('shift',rest12,{nature:'shift'}).error);
test.ok(simulate('ot',rest12,{a:'06:00',b:'08:00'}).error);
test.ok(simulate('makeup',rest12,{a:'08:00',b:'09:30'}).error);
const paid12=applyTest('makeup',sunday12,{a:'08:00',b:'09:30'});
test.equal(paid12.carry,0);test.equal(paid12.makeupCredit,3);
test.equal(paid12.annual,debt12.annual);test.equal(paid12.hs,debt12.hs);
test.doesNotMatch(quickView(date(sunday12)),/Rattraper le report/);
test.ok(simulate('makeup','2026-12-19').error);
test.equal(info(date(sunday12)).p.premium,16.25*1.5);
test.equal(Math.round((E.salaryCalc(2027,1).premium-createEngine(before12).salaryCalc(2027,1).premium)*100),4035);
test.equal(stats(2027).carry,debt12.annual);
test.match(dayOverview(date(rest12)),/Retirer Rattrapage/);
test.deepEqual(stats(2026,createEngine(validate(JSON.parse(JSON.stringify(data))))),paid12);
const revised12=copy(data);revised12.annual[2026].carry=-1;
test.equal(stats(2026,createEngine(revised12)).unassigned,2);
test.equal(stats(2026,createEngine(revised12)).carry,0);
const incorrect12=copy(data);incorrect12.entries[rest12].makeups[0].start='08:30';
test.throws(()=>validate(incorrect12));
startDebt12();
const just12=applyTest('makeup',rest12,{a:'06:00',b:'09:00'});
test.equal(just12.carry,0);test.equal(just12.hs,debt12.hs);test.equal(just12.annual,debt12.annual);
test.equal(formInit('ot',date(rest12)).a,'09:00');
const extra12=applyTest('ot',rest12,{a:'09:00',b:'11:00',major:'no'});
test.equal(extra12.hs,debt12.hs+120);test.equal(extra12.carry,0);test.equal(extra12.annual,debt12.annual);
test.equal(info(date(rest12)).work,180);
test.deepEqual(info(date(rest12)).items.map(m=>[m.type,m.a,m.b]),[['makeup',360,540],['ot',540,660]]);
test.equal(E.shiftParts(rest12).premium,10.65*3);
test.equal(info(date(rest12)).ots[0].credit,2);
test.ok(simulate('ot',rest12,{a:'10:00',b:'12:00'}).error);
const onlyExtra12=copy(data);delete onlyExtra12.entries[rest12].makeups;
test.equal(stats(2026,createEngine(onlyExtra12)).carry,-180);test.equal(stats(2026,createEngine(onlyExtra12)).hs,debt12.hs+120);
startDebt12();
applyTest('makeup',sunday12,{a:'06:00',b:'09:00'});
test.equal(E.shiftParts(sunday12).premium,16.25*3);
const extraMaj12=applyTest('ot',sunday12,{a:'09:00',b:'11:00',major:'yes'});
test.equal(extraMaj12.hs,debt12.hs+240);test.equal(extraMaj12.carry,0);
test.equal(extraMaj12.annual,debt12.annual);test.equal(extraMaj12.premium-debt12.premium,16.25*3);
startDebt12();
const late12=applyTest('makeup',rest12,{a:'23:00',b:'01:15'});
test.equal(late12.carry,-45);test.equal(late12.annual,debt12.annual);
test.ok(simulate('makeup',sunday12,{a:'01:00',b:'01:45'}).error);
test.ok(simulate('ot',sunday12,{a:'00:30',b:'01:30'}).error);
test.ok(simulate('shift',sunday12,{nature:'shift',a:'00:45',b:'05:00',actualStart:'00:45',actualEnd:'05:00'}).error);
test.equal(applyTest('makeup',sunday12,{a:'01:15',b:'02:00'}).carry,0);
startDebt12(-10);
test.ok(simulate('makeup',sunday12,{a:'23:00',b:'07:00'}).error);
applyTest('ot',rest12,{a:'04:00',b:'05:00'});
test.ok(simulate('makeup',rest12,{a:'04:30',b:'07:30'}).error);
const auto12=initial();auto12.annual[2026].target=debt12.normal+3.5;
auto12.annual[2027]={group:2,carryManual:false,carry:0};
useState(validate(auto12));year=2027;
const autoStart12=stats(2027);
test.equal(autoStart12.carry,-210);test.equal(autoStart12.carryManual,false);
const autoDay12=iso(restDayFrom(begin(2027)));
test.equal(applyTest('makeup',autoDay12,{a:'12:00',b:'15:30'}).carry,0);
test.equal(stats(2027).annual,autoStart12.annual);test.equal(stats(2027).hs,autoStart12.hs);
test.equal(stats(2026).annual,-210);test.equal(stats(2028).carry,autoStart12.annual);
const cross12=initial();cross12.annual[2026].carry=-4;cross12.entries[nye]={kind:'rest'};
useState(validate(cross12));year=2026;
const first27=stats(2027);
test.equal(applyTest('makeup',nye,{a:'22:00',b:'02:00'}).carry,0);
test.equal(stats(2027).carry,first27.carry);test.equal(stats(2027).annual,first27.annual);
test.ok(simulate('ot','2027-01-01',{range:'extra',a:'01:00',b:'02:00'}).error);
console.log('Reports négatifs et rattrapages, plafond, HS séparées et indemnités OK');
useState(validate(samplePay));year=2026;payMonth=12;tab='home';section='profile';revealed=true;

// 1.2.1 — les soldes HS et le report sont indépendants.
resetTest(); year=2026;
const openings121={target:'1740',vac:'31,5',prior:'4.5',hs:'0',carry:'-3,5'};
for(const h of ['-3','-0,5','−1.25','−0:15',' - 5 ', '-0']){
 const mistakes=checkSetupFields('balances',{...openings121,hs:h});
 test.equal(mistakes.length,1);
 test.equal(mistakes[0].id,'hs');test.match(mistakes[0].text,/ne peut pas être négatif/);
}
for(const h of ['0','2.5','2,5','2:30'])for(const carry of ['','3,5','−2,5','-0:45','0']){
 test.deepEqual(checkSetupFields('balances',{...openings121,hs:h,carry}),[]);
}
for(const y of [2026,2027,2034,2100]){
 year=y;
 const panel=prefPanel('balances');
 test.equal((panel.match(/class="numButton"/g)||[]).length,1);
 test.match(panel,/data-do="sign:carry"/);
 test.doesNotMatch(panel,/minutes:|h\s?min|sign:hs|sign:target|Séparer les heures/);
 test.equal((panel.match(/inputmode="decimal"/g)||[]).length,5);
}
year=2026;
const h121=initial();h121.annual[2026].openHS=2.5;h121.annual[2026].carry=-3;
useState(validate(h121));
test.match(simulate('use',dayA,{amount:151,when:'start'}).error,/Il manque 1 min/);
const exhausted=applyTest('use',dayA,{amount:150,when:'start'});
test.equal(exhausted.hs,0);test.equal(exhausted.carry,-180);
test.match(simulate('use',dayB,{amount:1,when:'end'}).error,/Il manque 1 min/);
test.equal(checkSetupFields('balances',openings121,false,exhausted)[0].id,'hs');
test.deepEqual(checkSetupFields('balances',{...openings121,hs:'2,5'},false,exhausted),[]);
const spent121=initial();spent121.annual[2026].openHS=0;
useState(validate(spent121));
test.equal(applyTest('shift',dayA,{actualEnd:'15:00',major:'no'}).hs,60);
test.equal(applyTest('use',dayB,{amount:60,when:'end'}).hs,0);
test.match(simulate('shift',dayA,{actualEnd:'14:00',major:'no'}).error,/Il manque 1 h/);
const removed121=copy(data);delete removed121.entries[dayA];
test.throws(()=>checkHSChange(stats(year),stats(year,createEngine(removed121))),/Il manque 1 h/);
test.equal(applyTest('ot',dayC,{major:'no',b:'15:00'}).hs,60);
test.equal(applyTest('shift',dayA,{actualEnd:'14:00',major:'no'}).hs,0);
const legacy121=initial();legacy121.annual[2026].openHS=-1;legacy121.annual[2026].carry=-2;legacy121.annual[2026].balancesConfirmed=true;
useState(validate(legacy121));
test.equal(data.annual[2026].openHS,-1);test.equal(stats(2026).carry,-120);
test.equal(displayHS(stats(year)),'À corriger');test.ok(setupRemaining().includes('balances'));
test.match(homePage(),/Solde HS à corriger/);test.match(simulate('use',dayB,{amount:15}).error,/Corrige/);
test.deepEqual(checkSetupFields('balances',openings121,false,stats(year)),[]);
test.doesNotThrow(()=>checkHSChange(stats(year),stats(year,createEngine(initial()))));
console.log('1.2.1 • HS positives ou nulles, saisies négatives, report signé, édition du planning et reprises vérifiés');
// CAP annuelle, validation et anciennes sauvegardes.
const setup121=blank();setup121.year=2027;year=2027;
setup121.profile=copy(profile12);
setup121.annual[year]={rotationConfirmed:true,balancesConfirmed:true};
setup121.yearPay[year]={base:6100,salaryConfirmed:true,baseMode:'grid',salaryClass:'H',annuity:0,cap:null,capRecall:null};
useState(validate(setup121));test.deepEqual(setupRemaining(),['cap']);
test.match(setupMessage(),/4 \/ 5/);test.match(setupMessage(),/Vérifier la CAP/);
guided=true;section='cap';
const cap121=settingsPage();
test.match(cap121,/Étape 5 sur 5/);test.match(cap121,/Terminer la configuration/);
test.match(cap121,/guideBack/);test.match(cap121,/Rappels CAP par mois/);test.match(cap121,/id="year"/);
test.equal((cap121.match(/inputmode="decimal"/g)||[]).length,12);
test.equal((cap121.match(/class="numButton"/g)||[]).length,0);
test.doesNotMatch(cap121,/id="cap(1|12)"/);
test.deepEqual(checkSetupFields('cap',{}),[]);
test.deepEqual(checkSetupFields('cap',{cap:'560,45',recall:'12,35',cap3:'0',cap11:'45'}),[]);
test.deepEqual(checkSetupFields('cap',{cap:'-1',recall:'erreur',cap3:'-40',cap11:'1000000'}).map(x=>x.id),['cap','recall','cap3','cap11']);
for(const saved of [{cap:500},{capRecall:27},{capMonths:{5:0}},{cap:0},{capConfirmed:true}]){
 const state=copy(setup121);Object.assign(state.yearPay[2027],saved);
 useState(validate(state));test.equal(setupMessage(),'');test.equal(setupStep(data,2028),'balances');
}
const configured121=copy(setup121);
Object.assign(configured121.yearPay[2027],{cap:541.5,capRecall:12.5,capMonths:{2:0,6:19.25}});
useState(validate(configured121));
for(let m=1;m<=12;m++){
 const result=E.salaryCalc(2027,m),off=m===1||m===12;
 test.equal(result.cap,off?0:541.5);test.equal(result.recall,off||m===2?0:m===6?19.25:12.5);
 test.equal(E.salaryCalc(2028,m).cap,0);test.equal(E.salaryCalc(2028,m).recall,0);
 test.equal(E.payFor(2028).annuity,1);
}
test.equal(E.salaryCalc(2027,6).thirteen,3050);
guided=false;section='profile';year=2026;tab='home';payMonth=12;revealed=true;
useState(validate(samplePay));
console.log('1.2.1 • CAP et rappels, étape 5, champs facultatifs, exceptions, salaires et reprise 1.2.0 vérifiés');

const memory=new Map();const localStorage={setItem(k,v){memory.set(k,v)},getItem(k){return memory.get(k)??null},removeItem(k){memory.delete(k)}};
boot();test.ok(storageOK);storeDB(data);
const known=copy(data);useState(blank());boot();test.deepEqual(data,known);
stash();test.deepEqual(validate(JSON.parse(memory.get(RECOVERY))),known);
memory.set(KEY,'OTHER TAB');test.throws(()=>storeDB(data));test.ok(stale);
console.log('Tests SPM OK — horaires, HS, reprises, CA, changements d’année, salaire, famille et sauvegardes');
(async()=>{
 const remoteDoc=JSON.stringify(initial());
 globalThis.firebase={firestore:{FieldValue:{serverTimestamp:()=>1010}}};
 let saved=null;
 const tx={get:()=>({exists:true,data:()=>({payload:remoteDoc,revision:3})}),set(doc,value){saved=value}};
 cloud.db={runTransaction:fn=>fn(tx)};
 await test.rejects(transaction('mock',2,'X',cloud.session),/CONFLIT/);test.equal(saved,null);
 await test.rejects(transaction('mock',3,'X',cloud.session-1),/CONFLIT/);test.equal(saved,null);
 test.equal(await transaction('mock',3,remoteDoc,cloud.session),4);test.equal(saved.payload,remoteDoc);
 console.log('Transactions simulées OK');
 if(process.env.SPM_TEST_PDF)require('fs').writeFileSync('test-projected.pdf',Buffer.from(await projectedPDF.arrayBuffer()));
 const noKidsBuffer=Buffer.from(await noKidsPDF.arrayBuffer());
 test.ok(noKidsBuffer.length>2000);
 if(process.env.SPM_TEST_PDF)require('fs').writeFileSync('test-no-kids.pdf',noKidsBuffer);
 const pdfBuffer=Buffer.from(await generatePdf().arrayBuffer());
 test.ok(pdfBuffer.subarray(0,8).toString()==='%PDF-1.4');test.ok(pdfBuffer.length>2000);
 if(process.env.SPM_TEST_PDF)require('fs').writeFileSync('test-salary.pdf',pdfBuffer);
 console.log('PDF OK');
})().catch(err=>{console.error(err);process.exitCode=1});


// 1.2.2 — Sur l'accueil, seules l'année et la commande Détails sont interactives.
{
 const db=copy(configured121);
 useState(validate(db));year=2027;guided=false;tab='home';section='menu';
 const card=homePage().split('<section class="card balances">')[1].split('</section>')[0];
 const expected=[['clockPlus','blue'],['palm','green'],['scale','purple'],['hourglass','amber']];
 test.equal((card.match(/role="listitem"/g)||[]).length,4);
 test.deepEqual([...card.matchAll(/data-do="([^"]+)"/g)].map(m=>m[1]),['account:hs:2027']);
 test.match(card,/>Détails<\/button>/);
 test.match(card,/id="year"/);
 test.doesNotMatch(card,/tabindex|role="button"|class="icon arrow"/);
 const statics=balances(stats(year),year);
 test.doesNotMatch(statics,/button|data-do|onclick|<a /);
 const detail=balances(stats(year),year,true);
 for(const [sym,c] of expected){
  test.ok(statics.includes(tile(sym,c)),sym+' '+c);
  test.ok(detail.includes(tile(sym,c)),sym+' '+c);
 }
 test.deepEqual([...detail.matchAll(/data-do="([^"]+)"/g)].map(m=>m[1]),['account:hs:2027','account:ca:2027','account:annual:2027','account:carry:2027']);
 console.log('1.2.2 • Les quatre icônes sont présentes. Seul Détails ouvre les soldes depuis la carte.');
}

// Reconstituer le cycle sans calcul direct de son rang. Les vendredi, samedi et
// dimanche d'un même week-end ont la même rotation, y compris autour de minuit au Nouvel An.
{
 let count=0,split=0;
 const config=(group,weekendPattern,firstWeekend='morning')=>({group,weekendPattern,firstWeekend,rotationConfirmed:true});
 const side=(eng,d)=>eng.template(localDay(d)).start==='06:00'?'morning':'night';
 const other=s=>s==='morning'?'night':'morning';
 for(const group of [1,2,3])for(const initialSide of ['morning','night'])for(const pat of ['pairs','alternate']){
  const db=blank();
  db.annual[2026]={...config(group,pat,initialSide),noHSMajor:true,target:1234,vac:21.5,openHS:6,carry:-7,carryManual:true};
  const clone=copy(db),eng=createEngine(db);
  let current=initialSide,index=0,seen=0;
  for(let d=begin(2026);d<=HIGH;d++){
   if(dow(d)!==4||eng.week(localDay(d))!==1)continue;
   const y=yy(d);
   if(index>0&&(y>=2027||pat==='alternate'||index%2===0))current=other(current);
   const a=eng.annual(y);
   test.equal(a.group,group);
   test.equal(a.weekendPattern,y===2026?pat:'alternate');
   if(seen!==y){
    test.equal(a.firstWeekend,current,'Premier vendredi de '+y+' · groupe '+group);
    test.equal(a.inherited,y>2026);
    test.equal(a.rotationConfirmed,true);
    seen=y;
   }
   if(y!==yy(d+2)&&d+2<=HIGH)split++;
   for(let j=0;j<3&&d+j<=HIGH;j++){
    test.equal(side(eng,d+j),current,iso(d+j)+' · groupe '+group+' '+pat+' '+initialSide);
    count++;
   }
   index++;
  }
  test.deepEqual(clone,db);
  const next=eng.annual(2027);
  test.deepEqual([next.target,next.vac,next.openHS,next.carry,next.carryManual,next.noHSMajor,next.groupChanges],[1740,31.5,0,0,false,false,[]]);
 }
 test.ok(split>0);
 console.log('1.2.2 • 2026–2100,',count,'jours de week-end vérifiés, dont',split,'cas à cheval sur deux années.');
 const plan=blank();
 plan.year=2026;plan.profile={name:'Test',post:'Pâquis',confirmed:true};
 plan.annual[2026]={...config(2,'pairs','night'),groupChanges:[
  {date:'2026-12-01',group:3,weekendPattern:'pairs',firstWeekend:'morning'},
  {date:'2026-08-01',group:1,weekendPattern:'alternate',firstWeekend:'night'}]};
 plan.annual[2027]={group:1,firstWeekend:'morning',weekendPattern:'alternate',balancesConfirmed:true,openHS:3};
 plan.annual[2029]={groupChanges:[{date:'2029-02-03',group:2,weekendPattern:'pairs',firstWeekend:'night'}]};
 plan.annual[2032]=config(1,'alternate','morning');
 plan.entries['2031-04-02']={kind:'shift',start:'07:15',end:'12:45',note:'Service personnalisé'};
 const baseline=copy(plan);
 const checkPlan=en=>{
  const groupOn=k=>en.groupPeriod(localDay(date(k))).group;
  test.deepEqual(['2026-01-01','2026-08-01','2026-12-03','2027-07-11','2028-01-01','2029-02-02','2029-02-03','2031-06-01','2032-01-01','2099-12-31'].map(groupOn),[2,1,3,3,3,3,2,2,1,1]);
  test.equal(en.annual(2027).openHS,3);
  test.equal(en.annual(2027).firstWeekend,'night');
  test.equal(en.annual(2027).weekendPattern,'alternate');
  test.equal(en.annual(2030).weekendPattern,'pairs');
  test.equal(en.annual(2031).rotationFrom,'2029-02-03');
  test.equal(en.annual(2032).inherited,false);
  test.equal(en.annual(2034).weekendPattern,'alternate');
  test.equal(en.record('2031-04-02').start,'07:15');
  test.equal(en.record('2031-04-02').end,'12:45');
  test.equal(en.record('2031-04-02').note,'Service personnalisé');
  const start=date('2029-02-03');
  let slot=0;
  for(let d=start;d<begin(2032);d++)if(dow(d)===4&&en.week(localDay(d))===1){
   test.equal(side(en,d),slot++%4<2?'night':'morning','Paire après un changement '+iso(d));
  }
 };
 checkPlan(createEngine(plan));test.deepEqual(plan,baseline);
 useState(validate({version:4,data:JSON.parse(JSON.stringify(plan))}));checkPlan(E);
 test.equal(setupStep(data,2027),'pay');test.equal(setupStep(data,2028),'balances');
 test.deepEqual(setupFlow(data,2028),['profile','balances','pay','cap']);
 year=2028;section='balances';guided=true;
 test.match(settingsPage(),/Étape 2 sur 4/);
 test.doesNotMatch(setupMessage(),/ton tournus/);
 test.match(prefPanel('rotation'),/Groupe repris du 01.12.2026/);
 test.match(prefPanel('rotation'),/value="3" selected/);
 test.match(prefPanel('rotation'),/value="alternate" selected/);
 test.match(prefPanel('changes'),/value="2028-01-01"/);
 const cur=E.annual(2030);
 saveRotation(plan,2030,{group:cur.group,firstWeekend:cur.firstWeekend,weekendPattern:cur.weekendPattern},true);
 test.deepEqual(plan.annual[2030],{noHSMajor:true});
 checkPlan(createEngine(plan));
 saveRotation(plan,2030,{group:3,firstWeekend:'morning',weekendPattern:'alternate'},false);
 const changed=createEngine(plan);
 test.deepEqual([2029,2030,2031,2032,2033].map(y=>changed.annual(y).group),[3,3,3,1,1]);
 test.equal(changed.annual(2030).inherited,false);
 test.equal(changed.annual(2031).inherited,true);
 test.equal(changed.record('2031-04-02').start,'07:15');
 const fixed=blank();fixed.annual[2026]=config(3,'pairs');fixed.annual[2027]=config(2,'pairs','night');
 test.equal(createEngine(fixed).annual(2027).weekendPattern,'pairs');
 test.equal(createEngine(fixed).annual(2034).weekendPattern,'pairs');
 fixed.annual[2027].groupChanges=[{date:'2027-01-01',group:1,weekendPattern:'alternate',firstWeekend:'night'}];
 test.equal(createEngine(fixed).annual(2027).group,1);
 saveRotation(fixed,2027,{group:3,weekendPattern:'alternate',firstWeekend:'morning'},false);
 test.equal(fixed.annual[2027].groupChanges.length,1);
 test.equal(createEngine(fixed).annual(2028).group,3);
 fixed.annual[2027].groupChanges=[];
 test.equal(createEngine(fixed).annual(2028).group,2);
 const late=blank();late.annual[2035]=config(2,'pairs','night');
 test.equal(createEngine(late).annual(2027).group,1);
 test.equal(createEngine(late).annual(2036).group,2);
 test.ok(setupRemaining(late,2034).includes('rotation'));
 test.ok(!setupRemaining(late,2036).includes('rotation'));
 const lateDec=blank();lateDec.annual[2026]={groupChanges:[{date:'2026-12-30',group:1,weekendPattern:'pairs',firstWeekend:'night'}]};
 test.equal(createEngine(lateDec).annual(2027).firstWeekend,'night');
 test.equal(createEngine(lateDec).annual(2027).weekendPattern,'alternate');
 console.log('1.2.2 • Affectations, modifications, saisies personnalisées, confirmation initiale, paramètres et sauvegardes vérifiés.');
 guided=false;tab='home';section='menu';year=2026;resetTest();
}

{
 const x=blank();
 x.annual[2026]={group:2,rotationConfirmed:true,weekendPattern:'pairs',firstWeekend:'night'};
 x.annual[2028]={group:1,weekendPattern:'alternate',firstWeekend:'morning',groupChanges:[{date:'2028-06-15',group:3,weekendPattern:'alternate',firstWeekend:'morning'}]};
 useState(validate(x));
 test.equal(E.annual(2028).group,2);
 test.equal(E.annual(2029).group,3);
 const change=copy(x);
 saveRotation(change,2026,{group:1,weekendPattern:'pairs',firstWeekend:'night'},false);
 test.equal(createEngine(change).annual(2028).group,1);
 test.equal(createEngine(change).annual(2029).group,3);
 test.doesNotThrow(()=>checkRotationChange(change,2026));
 const a=blank();
 a.annual[2027]={group:2,rotationConfirmed:true,weekendPattern:'alternate',firstWeekend:'night'};
 a.annual[2030]={vac:0,balancesConfirmed:true};
 const variant=copy(a);variant.annual[2027].group=1;
 const ea=createEngine(a),eb=createEngine(variant);
 const d=days(begin(2030),begin(2031)).find(i=>ea.template(localDay(i)).kind==='rest'&&eb.template(localDay(i)).kind==='shift'&&!eb.holidayEligible(localDay(i)));
 test.ok(d);
 a.vacBlocks=[{from:iso(d),to:iso(d),origin:'current',includeHolidays:true}];
 variant.vacBlocks=copy(a.vacBlocks);useState(validate(a));
 test.throws(()=>checkRotationChange(variant,2027),/2030/);
 test.equal(E.annual(2030).group,2);
 console.log('1.2.2 • Priorité des changements datés et protection des soldes futurs vérifiées.');
 resetTest();
}

// 1.2.4-dev.3 : le signe transitoire n'efface pas le report automatique.
{
 const before=reportExplanation(2027,'');
 test.equal(reportExplanation(2027,'-'),before);
 test.equal(reportExplanation(2027,'−'),before);
 test.match(before,/Pour un solde négatif, utilise la touche ±\./);
 test.match(reportExplanation(2027,'-2,5'),/Report saisi/);
 test.doesNotMatch(reportExplanation(2027,'invalide'),/Indique le solde en heures/);
 test.doesNotMatch(prefPanel('balances'),/Pour 2 h 30, saisis 2,5\./);
 const fixture=blank();
 fixture.yearPay[2026]={baseMode:'manual',base:8822.65,thirteen:100};
 const eng=createEngine(validate(fixture));
 for(const m of [6,12]){
  const p=eng.salaryCalc(2026,m);
  test.equal(p.thirteen,4411.35);
  test.equal(p.brut,p.base+p.nuisance+p.premium+p.thirteen);
  test.equal(p.avs,Math.round(p.brut*.053*20)/20);
 }
 test.equal(eng.salaryCalc(2026,5).thirteen,0);
 console.log('1.2.4-dev.3 • Report transitoire et arrondi du 13e salaire OK.');
}

// 1.2.4-dev.5 — sélecteurs horaires, année et projection annuelle.
{
 test.deepEqual(quarterOptions(0),[0,15,30,45]);
 test.deepEqual(quarterOptions(7),[0,7,15,30,45]);
 test.match(timeParts('a','23:07'),/value="07" selected/);
 test.match(timeParts('a','00:45'),/value="45" selected/);
 test.match(calendarPage(),/id="year"/);
 const fixture=blank();
 fixture.yearPay[2026]={baseMode:'manual',base:8822.65,thirteen:100};
 fixture.children=[{id:'test',birth:'2020-01-01',dependent:true}];
 const eng=createEngine(validate(fixture)),annual=annualPayModel(2026,eng);
 const monthly=days(1,13).map(m=>payModel(2026,m,eng));
 const sum=f=>Math.round(monthly.reduce((a,v)=>a+Math.round(f(v)*100),0))/100;
 test.equal(annual.available,true);
 test.equal(annual.brut,sum(v=>v.c.brut));
 test.equal(annual.net,sum(v=>v.total));
 test.equal(annual.netWithoutChildren,sum(v=>v.c.net));
 test.equal(annual.children,1200);
 test.equal(annual.thirteen,8822.70);
 test.equal(eng.salaryCalc(2026,6).thirteen,4411.35);
 test.equal(eng.salaryCalc(2026,12).thirteen,4411.35);
 const was=revealed;revealed=false;
 test.match(payPage(),/Salaire annuel estimé/);
 test.doesNotMatch(payPage(),/Brut annuel<\/span><[^>]*>\d/);
 revealed=was;
 console.log('1.2.4-dev.5 • Quarts d’heure, choix de l’année et projection annuelle OK.');
}

// 1.2.4-dev.7 : libellés et avertissement des absences.
{
 const d=date('2026-12-24'),f=formInit('shift',d);
 test.match(formView(f),/Absence maladie \/ accident/);
 test.ok(!formView({...f,nature:'shift'}).includes(longAbsenceWarning));
 test.ok(formView({...f,nature:'sick'}).includes(longAbsenceWarning));
 // Le bouton est disponible uniquement pour un service sans vacances.
 const service=days(begin(2026),begin(2027)).find(day=>{const v=info(day);return v.x.kind==='shift'&&!v.vac;});
 const repos=days(begin(2026),begin(2027)).find(day=>info(day).x.kind==='rest');
 test.ok(Number.isInteger(service),'Service admissible requis');
 test.ok(Number.isInteger(repos),'Jour de repos requis');
 test.match(dayOverview(service),/Récupération/);
 test.ok(dayOverview(service).includes('data-do="form:use:'+service+'"'));
 test.doesNotMatch(dayOverview(repos),/data-do="form:use:/);
 console.log('1.2.4-dev.7 • Libellés de récupération et avertissement des absences OK.');
}

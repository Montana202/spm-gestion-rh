'use strict';
process.env.TZ='Europe/Zurich';
const fs=require('node:fs'), {execFileSync}=require('node:child_process');
process.chdir(__dirname);
const {core}=require('./source.cjs');
const scenarios=['regress.js','scenarios.js'].map(file=>fs.readFileSync(file,'utf8')).join('\n');
new Function('require',"'use strict';const PORTABLE=true;\n"+core+"\n"+scenarios)(require);
for(const file of ['account-tests.cjs','persistence-tests.cjs','isolation.cjs','scroll-lock.cjs','premium-chart.cjs']){
 execFileSync(process.execPath,[file,...process.argv.slice(2)],{stdio:'inherit'});
}

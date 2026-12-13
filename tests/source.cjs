'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const get=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const script=get('index.html').split('<script>\n').at(-1).split('</script>')[0];
new vm.Script(script);
const core=script.split('const PORTABLE=false;\n')[1].split('/* INTERACTIVE */')[0];
function config(origin){
 const window={};
 vm.runInNewContext(get('firebase-dev.js'),{window,location:{origin}});
 return window.SPM_TEST_FIREBASE;
}
module.exports={core,config,script,demo:config('http://127.0.0.1:5000')};

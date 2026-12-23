// 改完 cards.html 後執行：node build.js  → 重新產生 ../img
const {chromium}=require('playwright'),p=require('path');(async()=>{
const b=await chromium.launch(),g=await b.newPage({viewport:{width:768,height:1024}});
await g.goto('file://'+p.join(__dirname,'cards.html'));await g.evaluate(()=>document.fonts.ready);
await g.addStyleTag({content:'html,body{background:transparent}'});
const o=n=>p.join(__dirname,'../img',n),c=await g.$$('.c');
for(let i=0;i<c.length;i++)await c[i].screenshot({path:o(`card${i+1}.jpg`),type:'jpeg',quality:90});
for(const n of['tel','line','card','map'])await(await g.$('#i-'+n)).screenshot({path:o(`icon-${n}.png`),omitBackground:true});
await b.close()})()

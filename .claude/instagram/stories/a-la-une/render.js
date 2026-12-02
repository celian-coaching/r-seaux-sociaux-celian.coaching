const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/covers.html');await p.evaluate(()=>document.fonts.ready);
for(const id of (process.argv[2]?process.argv[2].split(','):['qui','seances','tarifs','avis','coaching','coaching-lecture'])){await p.evaluate(i=>show(i),id);await p.waitForTimeout(100);await p.screenshot({path:__dirname+`/couverture-${id}.png`});}
await b.close();})();

// Rend la grande bannière (3104 x 1350) puis la coupe en 3 images 1080 x 1350.
// Chaque image garde 34 px de marge à gauche et à droite : la grille Insta (3:4) les coupe.
const { chromium } = require('playwright'); const path=require('path');
const page=process.argv[3]||'grille.html';
const out=process.argv[2]||path.join(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:3104,height:1350}});
await p.goto('file://'+path.join(__dirname,page));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:path.join(out,'banniere-complete.png')});
for(let i=0;i<3;i++) await p.screenshot({path:path.join(out,`post-${i+1}.png`),clip:{x:i*1012,y:0,width:1080,height:1350}});
await b.close();})();

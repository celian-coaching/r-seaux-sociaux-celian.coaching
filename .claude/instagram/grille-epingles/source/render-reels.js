// Couvertures de reels 9:16 (1080 x 1920) qui forment une bannière sur la grille.
// La grille du profil montre le centre 3:4 de chaque couverture (1080 x 1440, de y=240 à y=1680).
const { chromium } = require('playwright'); const path=require('path');
const out=process.argv[2]||path.join(__dirname,'..','reels-9x16');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:3240,height:1920}});
await p.goto('file://'+path.join(__dirname,'grille-reels.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:path.join(out,'banniere-complete.png')});
for(let i=0;i<3;i++) await p.screenshot({path:path.join(out,`couverture-${i+1}.png`),clip:{x:i*1080,y:0,width:1080,height:1920}});
await b.close();})();

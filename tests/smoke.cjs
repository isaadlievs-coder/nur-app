const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{for(const engine of [chromium,webkit]){
 const browser=await engine.launch();try{
 const page=await browser.newPage({viewport:{width:375,height:812}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:8765/index.html#home');
 await page.locator('[data-section="learn"]').click();
 await page.getByRole('heading',{name:'Алфавит',exact:true}).waitFor();
 await page.goto('http://localhost:8765/index.html#settings');
 await page.getByRole('heading',{name:'Размер арабского текста'}).waitFor();
 await page.goto('http://localhost:8765/index.html#home');
 for(const route of ['am','pm','sleep','wake','post','dua','tas','fav','qibla','hijri','prayer']){
 await page.evaluate(r=>location.hash=r,route);
 await page.waitForFunction(r=>location.hash==='#'+r,route);
 await page.waitForTimeout(100);
 assert.ok(await page.locator('#screen').innerText(),route);
 }
 assert.deepEqual(errors,[]);
 console.log(engine.name()+': smoke checks passed');
 }finally{await browser.close()}
}})().catch(e=>{console.error(e);process.exit(1)});

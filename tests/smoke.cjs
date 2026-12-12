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
 for(const route of ['am','pm','sleep','wake','post','dua','tas','fav','qibla','hijri','prayer','asma','memorize','tajwid','qdua','hadith','remind','stats']){
 await page.evaluate(r=>location.hash=r,route);
 await page.waitForFunction(r=>location.hash==='#'+r,route);
 await page.waitForTimeout(100);
 assert.ok(await page.locator('#screen').innerText(),route);
 }
 await page.goto('http://localhost:8765/index.html#asma');
 await page.getByPlaceholder('Поиск имени или значения').fill('الرزاق');
 await page.getByText('Найдено: 1 / 70',{exact:true}).waitFor();
 await page.getByPlaceholder('Поиск имени или значения').fill('');
 await page.getByText('Найдено: 70 / 70',{exact:true}).waitFor();
 await page.goto('http://localhost:8765/index.html#remind');
 await page.getByRole('button',{name:'Скачать события календаря'}).click();
 await page.getByText('Укажите дату и все пять времён из расписания.').waitFor();
 await page.goto('http://localhost:8765/index.html#qibla');
 await page.getByPlaceholder('Широта',{exact:true}).fill('51.5074');
 await page.getByPlaceholder('Долгота',{exact:true}).fill('-0.1278');
 await page.getByRole('button',{name:'Рассчитать направление'}).click();
 await page.getByText('119.0° от истинного севера',{exact:true}).waitFor();
 await page.getByPlaceholder('Широта',{exact:true}).fill('90');
 await page.getByRole('button',{name:'Рассчитать направление'}).click();
 await page.getByText('Для этой точки однозначное направление не определяется.').waitFor();
 await page.goto('http://localhost:8765/index.html#hijri');
 await page.getByRole('button',{name:'День →',exact:true}).click();
 await page.getByRole('button',{name:'Сегодня',exact:true}).click();
 await page.goto('http://localhost:8765/index.html#home');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.evaluate(()=>localStorage.setItem('nur-count',JSON.stringify(42)));
 await page.evaluate(async()=>{for(const name of ['quran-offline-v1','nur-audio-v1']){const c=await caches.open(name);await c.put(location.origin+'/test-persistence',new Response('test'))}});
 await page.context().setOffline(true);
 try{
 await page.reload({waitUntil:'domcontentloaded'});
 await page.locator('[data-section="learn"]').click();
 await page.getByRole('heading',{name:'Алфавит',exact:true}).waitFor();
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('nur-count'))),42);
 assert.equal(await page.evaluate(async()=>{for(const name of ['quran-offline-v1','nur-audio-v1']){const c=await caches.open(name);if(!await c.match(location.origin+'/test-persistence'))return false}return true}),true);
 }finally{await page.context().setOffline(false)}
 assert.deepEqual(errors,[]);
 console.log(engine.name()+': smoke checks passed');
 }finally{await browser.close()}
}})().catch(e=>{console.error(e);process.exit(1)});

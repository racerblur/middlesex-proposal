const {chromium}=require('playwright');
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'..');
(async()=>{
const browser=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const context=await browser.newContext({viewport:{width:390,height:844}});
const page=await context.newPage(), errors=[], records=new Map(); let failOnce=true;
page.on('pageerror',err=>errors.push(err.message));
await context.route('**/*',async route=>{
 const u=new URL(route.request().url());
 if(u.hostname==='challenges.cloudflare.com')return route.fulfill({contentType:'text/javascript',body:`window.turnstile={render(sel,opts){window._opts=opts;setTimeout(()=>opts.callback('browser-test-token'),30);return 'stub'},remove(){},reset(){setTimeout(()=>window._opts.callback('browser-test-token'),30)}}`});
 if(u.hostname==='maker-fest-planning-hub-v2-staging.racerblur.workers.dev'){
  const headers={'access-control-allow-origin':'https://racerblur.github.io','access-control-allow-methods':'GET,POST,OPTIONS','access-control-allow-headers':'Content-Type'};
  if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers});
  if(route.request().method()==='GET')return route.fulfill({json:{siteKey:'stub'},headers});
  const p=route.request().postDataJSON();
  if(!p.data.name || !p.data.email || !p.data.consent || !p.token || !p.id)return route.fulfill({status:400,json:{error:'invalid'},headers});
  if(failOnce){failOnce=false;return route.fulfill({status:503,json:{error:'Synthetic outage'},headers});}
  records.set(p.id,p);return route.fulfill({status:201,json:{id:p.id},headers});
 }
 if(u.hostname==='racerblur.github.io'){
  let name=u.pathname.split('/').pop()||'index.html';
  if(name.endsWith('.webp'))return route.fulfill({status:404});
  const filepath=path.join(root,'recruitment',name);
  if(fs.existsSync(filepath))return route.fulfill({path:filepath,contentType:name.endsWith('.js')?'text/javascript':name.endsWith('.css')?'text/css':'text/html'});
 }
 return route.abort();
});
await page.goto('https://racerblur.github.io/middlesex-proposal/recruitment/');
assert.equal(await page.locator('h1').innerText(),'Help us make it happen.');
 await page.keyboard.press('Tab');
 assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Skip to content');
 await page.keyboard.press('Enter');
 assert.equal(await page.evaluate(()=>document.activeElement.id),'main');
for(const kind of ['maker','volunteer','sponsor','leadership']){
 await page.locator('nav a[href="#'+kind+'"]').click();
 await page.locator('#application').waitFor();
 // Measure actual browser scroll position and tab geometry on desktop and mobile.
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:844});
  await page.evaluate(()=>{
   const shell=document.querySelector('#application-area');
   shell.dataset.testMounted='true';
   window.scrollTo(0,shell.getBoundingClientRect().top+window.scrollY-100);
  });
  const position=()=>page.evaluate(()=>({scroll:window.scrollY,top:document.querySelector('.steps').getBoundingClientRect().top}));
  const before=await position();
  for(const n of [2,0]){
   await page.locator('[data-step="'+n+'"]').click();
   await page.evaluate(()=>new Promise(requestAnimationFrame));
   const after=await position();
   assert.ok(Math.abs(after.scroll-before.scroll)<=1,kind+' stable scroll at '+width);
   assert.ok(Math.abs(after.top-before.top)<=1,kind+' stable tab position at '+width);
   assert.equal(await page.locator('#application-area').getAttribute('data-test-mounted'),'true');
  }
 }

 const first=page.locator('input[name=name]');
 await page.locator('button[type=submit]').click();
 assert.ok(await page.locator('#form-error').innerText());
 assert.equal(await page.evaluate(()=>document.activeElement.name),'name');
 await first.fill('Synthetic '+kind);
 await page.locator('[data-step="2"]').click();
 await page.locator('[data-step="0"]').click();
 assert.equal(await first.inputValue(),'Synthetic '+kind);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile layout '+kind);
 const buttons=page.locator('[data-step]'), count=await buttons.count();
 for(let n=0;n<count;n++){
  await buttons.nth(n).click();
  const form=page.locator('#application');
  const inputs=await form.locator('input:not([type=hidden]),select,textarea').all();
  const used=new Set();
  for(const input of inputs){
   const meta=await input.evaluate(e=>({name:e.name,type:e.type,tag:e.tagName,required:e.required,checked:e.checked,min:e.min,value:e.value}));
   if(meta.type==='checkbox'){if(!used.has(meta.name)){await input.check();used.add(meta.name)}}
   else if(meta.tag==='SELECT'){await input.selectOption({index:1});}
   else if(meta.required&&!meta.value){await input.fill(meta.type==='email'?'synthetic@example.com':meta.type==='number'?String(Math.max(1,Number(meta.min)||0)):'Synthetic '+meta.name);}
  }
 }
 await page.waitForTimeout(150);
 await page.locator('button[type=submit]').click();
 if(kind==='maker'){
  await page.getByText('Synthetic outage').waitFor();assert.match(await page.locator('#form-error').innerText(),/Your answers have been retained/);
  await page.waitForTimeout(100);await page.locator('button[type=submit]').click();
 }
 await page.getByText('Thank you for your interest!').waitFor();
 console.log('PASS',kind,'steps, draft retention, mobile width, mock verified submission');
}
assert.equal(records.size,4);assert.deepEqual(errors,[]);await browser.close();
})().catch(err=>{console.error(err);process.exit(1)});


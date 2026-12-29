import assert from 'node:assert/strict';
const root='https://maker-fest-planning-hub-v2-staging.racerblur.workers.dev';
const origin='https://racerblur.github.io';
let config;
for(let i=0;i<18;i++){
 try {
  const r=await fetch(root+'/api/applications',{headers:{Origin:origin},cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(r.status===200){
   config=await r.json();
   assert.equal(r.headers.get('access-control-allow-origin'),origin);
   assert.match(r.headers.get('cache-control')||'',/no-store/);
   break;
  }
 }catch(err){ console.log('Readiness retry',err.name); }
 await new Promise(resolve=>setTimeout(resolve,10000));
}
assert.ok(config?.siteKey,'Real intake readiness must succeed before launch');
const denied=await fetch(root+'/api/applications',{headers:{Origin:'https://invalid.example'},signal:AbortSignal.timeout(10000)});
assert.equal(denied.status,403);
const invalid=await fetch(root+'/api/applications',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({type:'volunteer',data:{},token:'invalid'}),signal:AbortSignal.timeout(10000)});
assert.equal(invalid.status,400);
const admin=await fetch(root+'/admin/applications',{redirect:'manual',signal:AbortSignal.timeout(10000)});
assert.ok([302,303,307,401,403].includes(admin.status),'Unauthenticated organizer inbox must be blocked');
for(const path of ['/','/committees','/programming','/schedule']){
 const res=await fetch(root+path,{signal:AbortSignal.timeout(10000)});
 assert.equal(res.status,200,path);
}
console.log('PASS live intake configuration, forbidden foreign origin, rejected invalid submission, unauthenticated inbox blocked, existing CMS public pages operational');

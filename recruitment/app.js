const $=s=>document.querySelector(s);
const main=$('#main');
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const field=(id,label,type='text',opts={})=>({id,label,type,...opts});
const text=(id,label,required=false,full=false)=>field(id,label,'text',{required,full});
const area=(id,label,required=false)=>field(id,label,'textarea',{required,full:true});
const select=(id,label,options,required=false)=>field(id,label,'select',{options,required});
const check=(id,label,options,required=false)=>field(id,label,'checks',{options,required,full:true});
const number=(id,label,required=false,min=0)=>field(id,label,'number',{required,min});
const contact=[text('name','Full name',true),field('email','Email address','email',{required:true}),text('organization','Organization / group / school'),field('phone','Phone number','tel'),text('role','Role / title'),field('website','Website / portfolio / social link','url'),text('alternate','Alternate event-day contact'),field('alternateEmail','Alternate contact email','email'),field('alternatePhone','Alternate contact mobile','tel'),select('contactMethod','Preferred contact method',['Email','Phone','Either'])];
const committeeRoles=['Programming & education','Maker & exhibitor recruitment','Sponsorship & fundraising','Marketing & communications','Volunteer coordination','Venue, logistics & safety','Community & educational outreach','Digital experience & technology','Accessibility & inclusion','Other / flexible'];
const sections={
 maker:{title:'Become a maker or presenter',kicker:'Exhibit · Demonstrate · Teach',intro:'Share what you make, spark curiosity and help visitors discover something new. We welcome makers, artists, educators, student teams, hobbyists and creative technologists.',button:'Start maker application',summary:'Bring your project, workshop, demonstration or interactive exhibit to the festival.',aside:['One application per proposed activity.','Activities and resource requests are subject to review.','You may also submit a separate volunteer interest form.','The venue and festival date are still being finalized.'],steps:[
 {name:'Contact & concept',groups:[['Primary contact',contact],['Your proposed program',[text('title','Presentation / exhibit / workshop title',true,true),check('format','Format',['Hands-on workshop','Live demonstration','Talk / presentation','Interactive exhibit / activity','Performance / showcase','Vendor / merchandise booth','Panel / discussion','Other'],true),area('concept','Concept and planned activity',true),area('publicDescription','Short public program description (2–3 sentences)',true)]]]},
 {name:'Audience & staffing',groups:[['Program details',[area('experience','What will participants do, make, learn or take home?',true),check('audience','Target audience',['Children','Teens','Adults','Families / all ages','Beginners','Experienced makers']),text('minimumAge','Minimum age / supervision'),number('capacity','Maximum participants per session'),text('duration','Duration (minutes or ongoing)',true),text('sessions','Number of sessions / frequency'),area('schedule','Availability, setup and teardown time')]],['Staffing & accessibility',[number('staff','Total people needed to run activity',true,1),number('bringing','People you are bringing',true),number('volunteers','Additional Maker Fest volunteers requested'),text('volunteerSkills','Volunteer roles / skills needed'),area('materials','Materials or tools provided / items participants should bring'),area('accessibility','Accessibility needs or alternative ways to participate')]]]},
 {name:'Space & safety',groups:[['Space and furniture',[check('setup','Preferred setup',['Indoor booth / exhibit','Outdoor area','Classroom / workshop room','Stage / presentation space','Open floor space','Flexible / no preference']),number('tables','Number of tables'),number('chairs','Number of chairs'),text('space','Required floor space (width × depth)'),text('water','Water / sink or drainage needs'),text('tableSize','Table size or configuration')]],['Technical requirements',[check('resources','Requested resources',['Wi-Fi / internet','Electrical outlets','Projector / screen','Microphone / PA','Laptop / display monitor','Technical / AV assistance','Ethernet connection','Other']),area('technical','Electrical, internet and AV details')]],['Safety and logistics',[check('hazards','Does your activity involve any of the following?',['Heat, flame or soldering','Power tools / moving machinery','Chemicals, fumes or dust','Food / drinks / live animals','High noise / flashing lights','None / not applicable']),area('safety','Safety precautions, supervision, ventilation, loading or special requirements')]]]},
 {name:'Sales & confirmation',groups:[['Sales, merchandise and funding',[select('sales','Will you sell merchandise, collect payments or donations?',['Yes','No','Undecided'],true),area('salesDetails','Items, price range and payment method (if applicable)'),select('fees','Will participants pay a workshop / materials fee?',['Yes','No','Undecided'],true),area('feeDetails','Proposed fee, purpose and payment arrangements'),area('support','Requested organizer support, reimbursement or sponsorship')]],['Promotion',[area('bio','Presenter / organization bio and relevant experience'),area('links','Links to photos, logos, videos or examples'),area('comments','Additional questions or requests')]]]}
 ]},
 volunteer:{title:'Become a volunteer',kicker:'Welcome · Assist · Connect',intro:'Help create a welcoming, hands-on festival for visitors and makers. Whether you can lend a few hours on event day or help before the festival, we would love to hear from you. No maker experience is required.',button:'Start volunteer application',summary:'Pitch in with setup, welcome desks, workshop support, visitor assistance or behind-the-scenes event operations.',aside:['You can volunteer even if you are also applying to be a maker.','Shifts and assignments will be confirmed once the festival schedule is finalized.','If you want to lead a planning committee, use the separate leadership interest form.'],steps:[
 {name:'About you',groups:[['Contact information',[text('name','Full name',true),field('email','Email address','email',{required:true}),field('phone','Phone number','tel'),text('organization','School, organization or affiliation'),select('ageGroup','Age group',['Under 18','18 or older','Prefer to discuss'],true),select('contactMethod','Preferred contact method',['Email','Phone','Either'])]],['Experience',[area('experience','Relevant skills, interests or volunteering experience'),select('makerInterest','Are you also interested in exhibiting or presenting?',['Yes','No','Undecided'])]]]},
 {name:'Volunteer roles',groups:[['How would you like to help?',[check('volunteerRoles','Preferred volunteer roles',['Setup and teardown','Welcome desk and check-in','Visitor information / wayfinding','Maker and exhibitor assistance','Workshop and activity support','Maker Quest / digital engagement','Photography / media support','Accessibility and guest assistance','General event support','Flexible / wherever needed'],true),area('skills','Special skills, languages or interests'),select('teamPreference','Would you prefer to volunteer individually or with a group?',['Individually','With a group','Either']),number('teamSize','Approximate group size (if applicable)',false,1)]]]},
 {name:'Availability & confirmation',groups:[['When can you help?',[check('availability','Available periods',['Before the festival / planning support','Event setup','Event-day morning','Event-day afternoon','Event teardown','Flexible / to be discussed'],true),select('shiftLength','Preferred time commitment',['1–2 hours','3–4 hours','Full day','Multiple shifts','Flexible / to be discussed']),area('accessibility','Optional accommodations or support needed'),area('comments','Questions or additional information')]]]}
 ]},
 sponsor:{title:'Become a sponsor or donate',kicker:'Invest · Connect · Inspire',intro:'Help bring meaningful, hands-on learning opportunities to Middlesex County. We welcome local businesses, institutions, nonprofits, foundations and community partners.',button:'Explore sponsorship & donations',summary:'Support the festival through sponsorship, a one-time donation, equipment, materials, services or educational partnerships.',aside:['Sponsorship packages and recognition are still being developed.','You can express interest in a one-time donation without becoming a sponsor. No payments are collected through this form.','An inquiry is not a financial commitment.','We will discuss the best fit for your organization before confirming an agreement.'],steps:[
 {name:'Organization',groups:[['Who should we contact?',[text('organization','Organization name (if applicable)',false,true),text('name','Contact name',true),text('role','Role / title'),field('email','Email address','email',{required:true}),field('phone','Phone number','tel'),field('website','Organization website','url'),select('orgType','Organization type',['Business','Educational institution','Nonprofit / foundation','Community organization','Government / public agency','Individual','Other'],true),area('mission','Briefly describe your organization and its interests')]]]},
 {name:'Support & collaboration',groups:[['How would you like to contribute?',[check('contribution','Potential contributions',['Financial sponsorship','One-time monetary donation','Equipment / materials donation','In-kind services','Employee volunteer team','Educational partnership','Workshop or activity support','Prizes / Maker Quest rewards','Outreach / promotion','Other / undecided'],true),select('budget','Potential financial support (optional)',['Under $500','$500–$999','$1,000–$2,499','$2,500–$4,999','$5,000+','To be discussed','Not applicable']),area('inKind','In-kind contribution, quantity or estimated value'),check('interests','Areas of interest',['Youth STEM / STEAM','Hands-on workshops','Robotics / emerging technology','Arts and creative making','Workforce development','Accessibility','Community engagement','General festival support']),area('goals','What would you hope to support through your donation or partnership?')]]]},
 {name:'Recognition & next steps',groups:[['Partner preferences',[check('recognition','Potential recognition or engagement',['Logo / website recognition','Exhibit space','Sponsor-supported workshop','Digital engagement / Maker Quest','Employee volunteering','Community impact reporting','No recognition requested','Discuss options']),area('requirements','Branding, logistical or other requirements'),select('timing','Preferred follow-up',['Within 1 week','Within 2–4 weeks','Flexible']),area('comments','Additional comments or questions')]]]}
 ]},
 leadership:{title:'Join our leadership team',kicker:'Organize · Collaborate · Lead',intro:'Help shape the festival from the ground up. We are building a collaborative planning committee and looking for people who can lead a workstream, co-chair a committee or contribute their expertise.',button:'Express leadership interest',summary:'Help guide the event as a committee chair, co-chair or planning team member.',aside:['Committee assignments are proposed, not confirmed.','We welcome different experience levels and flexible availability.','Interest does not guarantee appointment; we will discuss responsibilities together.'],steps:[
 {name:'About you',groups:[['Contact and background',[text('name','Full name',true),field('email','Email address','email',{required:true}),text('organization','Organization / affiliation'),field('phone','Phone number','tel'),text('role','Current role / area of expertise'),field('website','Website / professional profile','url'),area('experience','Relevant experience, skills and community involvement',true)]]]},
 {name:'Leadership interests',groups:[['Where would you like to contribute?',[check('committees','Committee areas of interest',committeeRoles,true),select('position','Preferred role',['Committee chair','Co-chair','Committee member','Advisor / specialist','Flexible / open to discussion'],true),area('goals','What would you like to help achieve?',true),area('resources','Connections, skills or resources you could bring')]]]},
 {name:'Availability',groups:[['Time and expectations',[select('availability','Estimated availability',['1–2 hours a week','3–5 hours a week','6+ hours a week','Project-based / occasional','To be discussed'],true),check('meetings','Typical meeting availability',['Weekday mornings','Weekday afternoons','Weekday evenings','Weekends','Flexible']),area('limitations','Scheduling constraints or support needed'),area('comments','Questions, ideas or additional information')]]]}
 ]}
};
let drafts={}, steps={}, completed={}, current='', pending=false, requestIds={};
const endpoint='https://maker-fest-planning-hub-v2-staging.racerblur.workers.dev/api/applications';
let widget, challengeToken='', challengeGeneration=0;
function clearChallenge(){challengeGeneration++;if(widget!==undefined){window.turnstile?.remove(widget);widget=undefined;}challengeToken='';}
async function setupChallenge(){
 const generation=challengeGeneration;
 try {
  const response=await fetch(endpoint,{credentials:'omit',cache:'no-store'});
  if(!response.ok)throw Error();
  const config=await response.json();
  if(generation!==challengeGeneration||!$('#challenge'))return;
  if(!window.turnstile||typeof config.siteKey!=='string')throw Error();
  widget=window.turnstile.render('#challenge',{sitekey:config.siteKey,action:'recruitment',callback:token=>{challengeToken=token;},'expired-callback':()=>{challengeToken='';},'error-callback':()=>{challengeToken='';}});
 }catch{if(generation===challengeGeneration&&$('#challenge'))$('#challenge').textContent='Application verification is unavailable. Please try again later. Your entries are retained while this page remains open.';}
}
async function submitApplication(k,form){
 if(pending)return;
 if(!challengeToken){$('#form-error').textContent='Please complete the verification before submitting.';return;}
 pending=true; const button=form.querySelector('button[type=submit]');
 const disabled=[...form.elements].filter(el=>!el.disabled);disabled.forEach(el=>el.disabled=true);button.textContent='Submitting…';
 const id=requestIds[k]??(requestIds[k]=crypto.randomUUID());
 const payload=JSON.stringify({id,type:k,data:drafts[k],token:challengeToken});
 try{
  const resp=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:payload,credentials:'omit',signal:AbortSignal.timeout(20000)});
  const result=await resp.json();
  if(!resp.ok||result.id!==id)throw new Error(result.error||'Submission could not be confirmed.');
  completed[k]=id;delete drafts[k];delete requestIds[k];if(current===k)render(k);
 }catch(err){
  if(current===k&&$('#form-error'))$('#form-error').textContent=(err.message||'Submission unavailable.')+' Your answers have been retained.';
  if(widget!==undefined)window.turnstile?.reset(widget);challengeToken='';
 }finally{pending=false;if(button.isConnected){disabled.forEach(el=>el.disabled=false);button.textContent='Submit application';}}
}
function home(){return `<section class="hero"><div class="wrap hero-grid"><div><div class="eyebrow">FUBAR Labs presents · 2027</div><h1>Help us make <em>it happen.</em></h1><p>Join a community of makers, educators, organizations and creative people building a festival of discovery and lifelong learning.</p><a class="button" href="#paths">Find your way to get involved</a></div><img class="hero-img" src="https://racerblur.github.io/middlesex-proposal/assets/hero-makers.webp" alt="Youth robotics at a previous maker event"></div></section><section id="paths" class="section"><div class="wrap"><h2>Four ways to shape the festival.</h2><div class="cards">${Object.entries(sections).map(([k,v])=>`<article class="card"><div class="tag">${E(v.kicker)}</div><h3>${E(v.title)}</h3><p>${E(v.summary)}</p><a class="button" href="#${k}">${E(v.button)}</a></article>`).join('')}</div><div class="notice"><strong>We're still in development.</strong> The festival's date and venue are not yet announced. These applications are expressions of interest, not confirmed bookings, commitments or appointments.</div></div></section>`;}
function leaderIntro(){return `<h2>Meet our founding planning leaders.</h2><div class="leaders"><article class="leader"><div class="role">Founding planning leader · FUBAR Labs co-founder</div><h3>Richard “Rick” Anderson</h3><p>Technology educator, maker and advocate for learning by doing. Rick brings makerspace expertise, regional maker-event experience and community connections to the festival's development.</p></article><article class="leader"><div class="role">Founding planning leader · Marketing & digital development</div><h3>Ariel Saulog</h3><p>Multimedia designer, filmmaker, former art director and educator. Ariel leads work on the festival proposal, communications, outreach and digital experiences, including Maker Quest and the Planning Hub.</p></article></div><h2>Committee opportunities</h2><div class="role-grid">${[['Programming & education','Develop workshops, demonstrations and learning experiences.'],['Maker recruitment','Connect with makers, exhibitors and student groups.'],['Sponsorship & fundraising','Build partnerships and secure resources.'],['Marketing & communications','Share the festival story and coordinate promotion.'],['Volunteer coordination','Recruit, support and organize volunteers.'],['Venue, logistics & safety','Plan facilities, accessibility and event operations.'],['Community outreach','Connect schools, libraries and regional communities.'],['Digital experience','Support web tools and attendee engagement.']].map(([a,b])=>`<div class="role-card"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`;}
function head(k){const s=sections[k];return `<div class="page-head"><div class="wrap"><a class="breadcrumb" href="#home">Get involved /</a><div class="eyebrow">${E(s.kicker)}</div><h1>${E(s.title)}</h1><p class="lead">${E(s.intro)}</p></div></div>`;}
function control(f,data){const v=data[f.id]??'',id='f-'+f.id,req=f.required?'required':'',star=f.required?' <span class="required">*</span>':'',label=E(f.label)+star;let ctl;
 if(f.type==='checks'){ctl=`<fieldset class="form-group" style="margin:0;border:0;padding:0"><legend class="label">${label}</legend><div class="checks">${f.options.map((o,i)=>`<label for="${id}-${i}"><input id="${id}-${i}" type="checkbox" name="${f.id}" value="${E(o)}" ${Array.isArray(v)&&v.includes(o)?'checked':''}> ${E(o)}</label>`).join('')}</div></fieldset>`;}
 else{let inp=f.type==='textarea'?`<textarea id="${id}" name="${f.id}" maxlength="4000" rows="4" ${req}>${E(v)}</textarea>`:f.type==='select'?`<select id="${id}" name="${f.id}" ${req}><option value="">Select an option</option>${f.options.map(o=>`<option ${v===o?'selected':''}>${E(o)}</option>`).join('')}</select>`:`<input id="${id}" name="${f.id}" type="${f.type}" value="${E(v)}" ${f.type==='number'?`min="${f.min??0}" max="100000" step="1"`:'maxlength="250"'} ${req}>`;ctl=`<label for="${id}">${label}</label>${inp}`;}
 return `<div class="field ${f.full?'full':''}">${ctl}</div>`;}
function stepTabs(k){const s=sections[k],idx=steps[k]??0,data=drafts[k]??{};return `<div class="steps" role="group" aria-label="Application sections">${s.steps.map((x,i)=>`<button type="button" data-step="${i}" class="${i===idx?'current':stepIssue(k,i,data)?'':'done'}" aria-current="${i===idx?'step':'false'}">${E(x.name)}</button>`).join('')}</div>`;}
function stepPanel(k){const s=sections[k],idx=steps[k]??0,data=drafts[k]??{},step=s.steps[idx],finish=idx===s.steps.length-1;return `<div class="form-panel"><h2 id="step-heading" tabindex="-1">${E(step.name)}</h2><p class="muted step-help">Choose any section above. Your answers stay in this session; all required fields must be complete before submitting.</p><div class="actions" style="justify-content:space-between"><p class="progress">Step ${idx+1} of ${s.steps.length} · * Required fields</p></div><form id="application" novalidate aria-labelledby="step-heading"><p id="form-error" role="alert" style="color:#ffc0c0"></p>${step.groups.map(([name,fs])=>`<fieldset class="form-group"><legend>${E(name)}</legend><div class="fields">${fs.map(f=>control(f,data)).join('')}</div></fieldset>`).join('')}${finish?`<label class="consent"><input type="checkbox" name="consent" required ${data.consent?'checked':''}> I understand this is an expression of interest, subject to review and approval. I agree that the organizing team may use my responses to review and contact me about this event.</label><div class="divider"></div><div id="challenge" aria-label="Application verification"></div>`:''}<div class="actions">${idx?'<button type="button" class="secondary" id="back">Back</button>':''}<button type="submit">${finish?'Submit application':'Continue'}</button></div></form></div>`;}
function page(k){const s=sections[k];return head(k)+`<section class="section"><div class="wrap">${k==='leadership'?leaderIntro():''}<div class="layout" id="application-area"><div id="application-column">${stepTabs(k)}<div id="step-content">${stepPanel(k)}</div></div><aside class="sidebar"><div class="aside"><h3>Before you apply</h3><ul>${s.aside.map(x=>`<li>${E(x)}</li>`).join('')}</ul></div><div class="aside"><h3>Your information</h3><p>Your application is shared with authorized festival organizers for planning and follow-up. Please do not include sensitive personal, financial or medical information. No payment is requested.</p></div></aside></div></div></section>`;}
function capture(k){const form=$('#application');if(!form)return;const d=new FormData(form),step=sections[k].steps[steps[k]??0],obj=drafts[k]??{};for(const f of step.groups.flatMap(g=>g[1]))obj[f.id]=f.type==='checks'?d.getAll(f.id):form.elements.namedItem(f.id)?.validity?.badInput?'INVALID_NUMBER':String(d.get(f.id)??'');if(form.elements.namedItem('consent'))obj.consent=d.has('consent');drafts[k]=obj;}
// Validate every section from stored values, including sections skipped by direct navigation.
function fieldIssue(f,data){
 const v=data[f.id]??'';
 if(f.type==='checks')return f.required&&(!Array.isArray(v)||!v.length)?'Select at least one option.':null;
 if(f.required&&!String(v).trim())return 'This field is required.';
 if(!String(v).trim())return null;
 if(f.type==='select')return f.options.includes(v)?null:'Select a valid option.';
 if(f.type==='number'&&(!Number.isInteger(Number(v))||Number(v)<(f.min??0)||Number(v)>100000))return 'Enter a whole number between '+(f.min??0)+' and 100000.';
 if(f.type==='email'||f.type==='url'){
  const input=document.createElement('input');input.type=f.type;input.value=v;
  if(!input.validity.valid)return f.type==='email'?'Enter a valid email address.':'Enter a valid URL including https://.';
 }
 if(String(v).length>(f.type==='textarea'?4000:250))return 'Shorten this answer.';
 return null;
}
function stepIssue(k,i,data=drafts[k]??{}){
 const step=sections[k].steps[i];
 for(const f of step.groups.flatMap(g=>g[1])){const msg=fieldIssue(f,data);if(msg)return {index:i,id:f.id,label:f.label,msg};}
 if(i===sections[k].steps.length-1&&!data.consent)return {index:i,id:'consent',label:'Confirmation',msg:'Check the confirmation box before submitting.'};
 return null;
}
function showIssue(k,issue){
 if((steps[k]??0)!==issue.index){steps[k]=issue.index;updateStep(k);}
 const msg=$('#form-error');msg.textContent=sections[k].steps[issue.index].name+': '+issue.label+' — '+issue.msg;
 const target=document.querySelector('#application [name="'+issue.id+'"]');
 if(target){target.setAttribute('aria-invalid','true');target.setAttribute('aria-describedby','form-error');target.focus();}else msg.scrollIntoView({block:'center'});
}
// Keep the page, sidebar and tabs mounted; replace only the active form.
function updateStep(k){
 clearChallenge();
 const idx=steps[k]??0,data=drafts[k]??{};
 document.querySelectorAll('[data-step]').forEach(b=>{
  const i=Number(b.dataset.step);
  b.classList.toggle('current',i===idx);b.classList.toggle('done',i!==idx&&!stepIssue(k,i,data));
  b.setAttribute('aria-current',i===idx?'step':'false');
 });
 $('#step-content').innerHTML=stepPanel(k);bindApplicationPanel(k);
 if($('#challenge'))void setupChallenge();
}
function goStep(k,index,fromTab=false){if(pending)return;
 capture(k);if(index===(steps[k]??0))return;
 const top=$('#application-area').getBoundingClientRect().top;
 // Preserve viewport for tab navigation; Continue/Back may need to return
 // to the new section once when the previous form was scrolled below its top.
 const target=!fromTab&&top<0?Math.max(0,window.scrollY+top-20):window.scrollY;
 steps[k]=index;updateStep(k);
 $('#step-heading').focus({preventScroll:true});
 if(Math.abs(window.scrollY-target)>1)window.scrollTo({top:target,behavior:'instant'});
}
function validate(k,all=false){
 const form=$('#application');capture(k);
 // Native validation also detects partially typed or invalid number controls.
 const invalid=[...form.elements].find(el=>el.validity&&!el.validity.valid);
 if(invalid&&invalid.validity.badInput){showIssue(k,{index:steps[k]??0,id:invalid.name,label:'Number',msg:'Enter a valid whole number.'});return false;}
 const indices=all?sections[k].steps.map((_,i)=>i):[steps[k]??0];
 for(const i of indices){const issue=stepIssue(k,i);if(issue){showIssue(k,issue);return false;}}
 return true;
}
function success(k,id){return head(k)+`<section class="section"><div class="wrap"><div class="success" role="status"><div class="eyebrow">Application received · ${E(id)}</div><h2>Thank you for your interest!</h2><p>Your application has been received by the Planning Hub. The organizing team will review it and follow up. This is not a confirmed booking, appointment or financial commitment.</p><div class="actions"><button class="secondary" id="another">Submit another application</button><a class="button secondary" href="#home">Get involved</a></div></div></div></section>`;}
function bindApplicationPanel(k){const form=$('#application');form.addEventListener('input',e=>{capture(k);if(!pending)delete requestIds[k];e.target.removeAttribute('aria-invalid');e.target.removeAttribute('aria-describedby');$('#form-error').textContent='';});if($('#back'))$('#back').onclick=()=>goStep(k,(steps[k]??0)-1);form.onsubmit=e=>{e.preventDefault();const idx=steps[k]??0,final=idx===sections[k].steps.length-1;if(!validate(k,final))return;if(!final){goStep(k,idx+1)}else{void submitApplication(k,form)}};}
function render(k,scroll=true){clearChallenge();current=k;document.querySelectorAll('.links a').forEach(a=>{const active=a.getAttribute('href')==='#'+k;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});main.innerHTML=k==='home'?home():completed[k]?success(k,completed[k]):page(k);document.title=(sections[k]?.title|| 'Get involved')+' — Middlesex County Maker Fest';if(scroll){window.scrollTo(0,0);main.focus({preventScroll:true});}
 if(sections[k]&&!completed[k]){bindApplicationPanel(k);document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>goStep(k,Number(b.dataset.step),true));}
 if($('#challenge'))void setupChallenge();
 if($('#another'))$('#another').onclick=()=>{delete completed[k];delete drafts[k];delete steps[k];render(k)};

}
function route(initial=false){if(pending){location.hash=current;return;}if(sections[current])capture(current);let k=location.hash.slice(1)||'home';if(k==='paths'){if(current!=='home')render('home');requestAnimationFrame(()=>$('#paths')?.scrollIntoView());return;}render(k==='home'||Object.hasOwn(sections,k)?k:'home',!initial);}
$('.skip').addEventListener('click',e=>{e.preventDefault();main.focus({preventScroll:true});main.scrollIntoView({block:'start'});});window.addEventListener('hashchange',()=>route());route(true);


/* GetHired website interactions and editable content.
   Update PRICING below when the business has confirmed its rates. */
const WHATSAPP_NUMBER = '918669239195';
const CONTACT_EMAIL = 'mangeshwaghmare619@gmail.com';
const PRICING = {
  overview: 'Enquire for pricing',
  building: 'Custom quote',
  packages: [
    {name:'Profile Starter',target:'For students and freshers finding their starting point.',price:'Enquire for price',caption:'Review & roadmap',features:['Resume overview','GitHub overview','LinkedIn overview','Personalized feedback','Improvement roadmap'],cta:'Choose Profile Starter'},
    {name:'Job-Ready Profile',target:'For candidates ready to improve their professional presence.',price:'Enquire for price',caption:'Review + profile building',features:['Everything in Profile Starter','ATS-friendly resume building','GitHub profile optimization','LinkedIn profile optimization','Project overview','Personalized guidance'],cta:'Choose Job-Ready',featured:true},
    {name:'Complete IT Career Launch',target:'For candidates looking for broad, hands-on preparation.',price:'Enquire for price',caption:'Comprehensive support',features:['Everything in Job-Ready Profile','Resume building from scratch','Practical project development assistance','GitHub profile building','Portfolio website development','Technical interview preparation','Mock interview & career guidance'],cta:'Choose Complete Package'}
  ]
};

const serviceData = {
  overview: [
    {icon:'▤',title:'Resume Overview',desc:'Understand how clearly your resume communicates your skills and experience.',items:['Resume structure & ATS compatibility','Summary, skills and keyword relevance','Project and experience descriptions','Formatting and readability'],deliver:'A personalized resume assessment report with improvement recommendations.'},
    {icon:'⌘',title:'GitHub Profile Overview',desc:'Make your code repositories easier for a recruiter or developer to explore.',items:['Profile presentation & repository organization','README quality and documentation','Commit history and descriptions','Project relevance and visibility'],deliver:'A GitHub improvement report with practical next steps.'},
    {icon:'◇',title:'Project Overview',desc:'Review how well your projects demonstrate your technical understanding.',items:['Project quality and functionality','Technology stack and code organization','Documentation and GitHub presentation','How projects are described on your resume'],deliver:'A project improvement report and presentation suggestions.'},
    {icon:'in',title:'LinkedIn Profile Overview',desc:'Review the professional story your LinkedIn profile currently tells.',items:['Headline and About section','Skills and experience presentation','Featured projects and profile completeness','Overall profile positioning'],deliver:'LinkedIn optimization recommendations.'},
    {icon:'▧',title:'Portfolio Website Overview',desc:'See whether your portfolio makes your work and strengths easy to understand.',items:['UI/UX and responsiveness','Project presentation and content','Performance and SEO basics','Navigation and contact experience'],deliver:'A portfolio assessment report.'}
  ],
  building: [
    {icon:'▤',title:'Professional Resume Building',desc:'Create or refine a resume that presents your genuine experience clearly.',items:['Resume creation from scratch','ATS-friendly structure and formatting','Skills, project and experience presentation','PDF and editable document delivery'],deliver:'A tailored resume in PDF and editable format.'},
    {icon:'⌘',title:'GitHub Profile Building',desc:'Organize your developer presence and make your work easier to navigate.',items:['Profile setup and README','Repository organization','Project README creation','Project presentation and optimization guidance'],deliver:'A structured GitHub profile and repository documentation.'},
    {icon:'⌁',title:'IT Project Building',desc:'Get guided support to plan, develop and present practical IT projects.',items:['Project idea and technology stack','Architecture and development guidance','Frontend, backend and database assistance','Documentation, deployment and explanation'],deliver:'Project guidance, documentation and a clear presentation plan.'},
    {icon:'in',title:'LinkedIn Profile Building',desc:'Shape a professional profile aligned with your skills and target role.',items:['Professional headline and About section','Skills and experience presentation','Featured section setup','Project visibility and profile guidance'],deliver:'An improved LinkedIn profile draft and optimization guidance.'},
    {icon:'▧',title:'Developer Portfolio Website',desc:'Build a responsive website that brings your skills and projects together.',items:['Professional responsive design','About, skills and project sections','Contact section and SEO basics','Deployment guidance'],deliver:'A responsive developer portfolio website.'},
    {icon:'◎',title:'Interview Preparation',desc:'Practice communicating your technical knowledge and project decisions.',items:['Technical and HR interview preparation','Project explanation practice','Common technical questions','Mock interview and communication feedback'],deliver:'A focused preparation plan and feedback from practice.'}
  ]
};

const faqData = [
  ['How can I get my first IT job as a fresher?','Start by choosing a target role, building a clear resume, showing practical projects and preparing to explain your work. GetHired can help you strengthen those parts of your professional profile.'],
  ['Can you help me build an ATS-friendly resume?','Yes. Resume building can include a clear structure, relevant keywords, readable formatting and stronger descriptions of your actual skills and projects.'],
  ['Do you review existing resumes?','Yes. The Resume Overview service reviews structure, ATS compatibility, summary, skills, project descriptions, experience descriptions and formatting.'],
  ['Can you help me create practical IT projects?','Yes. Project support can include idea selection, technology stack recommendations, architecture, development guidance, documentation and deployment guidance. The scope is agreed before work begins.'],
  ['Can you optimize my GitHub profile?','Yes. We can review or help improve your profile README, repository organization, project documentation and project presentation.'],
  ['Do you build developer portfolio websites?','Yes. Portfolio development can include responsive design, About, Skills, Projects and Contact sections, along with basic SEO and deployment guidance.'],
  ['Can non-IT graduates use your services?','Yes. Career switchers and non-IT graduates are welcome. The recommended starting point depends on your current skills, learning goals and target role.'],
  ['Do you help WordPress and PHP developers?','Yes. Services can be tailored to WordPress, PHP, frontend, React, Java, Python and full-stack development profiles.'],
  ['Can you help me prepare for technical interviews?','Yes. Preparation may include technical and HR questions, project explanation practice, mock interviews and communication feedback.'],
  ['How long does the profile-building process take?','Timelines depend on the service, the amount of existing material and the agreed scope. A timeline is shared after understanding your requirements.'],
  ['Do you provide one-to-one consultation?','Personalized guidance is part of the approach. Send an enquiry with your target role and we can discuss the right format.'],
  ['Do you guarantee an IT job?','No. GetHired helps improve professional presentation and interview readiness, but hiring decisions depend on many factors. No job or placement is guaranteed.']
];

const serviceGrid = document.getElementById('service-grid');
function renderServices(type='overview') {
  const data = serviceData[type];
  serviceGrid.innerHTML = data.map((s,i)=>`<article class="service-card"><div class="service-icon">${s.icon}</div><h3>${s.title}</h3><p>${s.desc}</p><details><summary>${type==='overview'?'What we analyze':'What is included'}</summary><ul>${s.items.map(item=>`<li>${item}</li>`).join('')}</ul><div class="deliverable"><b>Deliverable:</b> ${s.deliver}</div></details><a class="card-cta" href="#assessment" data-service="${s.title}">${type==='overview'?'Get this review':'Enquire about this service'} ↗</a></article>`).join('');
}
renderServices();

document.querySelectorAll('.service-tab').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.service-tab').forEach(t=>{t.classList.remove('active');t.setAttribute('aria-selected','false')});
  tab.classList.add('active');tab.setAttribute('aria-selected','true');
  document.getElementById('service-panel').setAttribute('aria-labelledby',tab.id);
  renderServices(tab.dataset.tab);
}));

// Keep service card CTAs connected to the assessment form.
document.addEventListener('click',e=>{
  const cta=e.target.closest('[data-service]');
  if(cta){const message=document.querySelector('[name="Additional message"]');if(message)message.value=`I'm interested in: ${cta.dataset.service}. Please share the next steps.`;}
  const packageBtn=e.target.closest('[data-package]');
  if(packageBtn){const message=document.querySelector('[name="Additional message"]');if(message)message.value=`I'm interested in the ${packageBtn.dataset.package} package. Please share the scope and pricing.`;}
});

const chooserCopy = {
  existing:{icon:'⌕',title:'Start with a profile overview',text:"A structured review can show you what's working and what deserves attention first.",cta:'Request an overview'},
  build:{icon:'✳',title:'Explore profile building',text:'If you need hands-on implementation, we can discuss building or improving the profile pieces you are missing.',cta:'Discuss profile building'},
  project:{icon:'⌘',title:'Focus on projects and preparation',text:'Practical project guidance and interview practice can help you demonstrate and explain your skills.',cta:'Discuss project support'}
};
document.querySelectorAll('.choice').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.choice').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  const choice=chooserCopy[btn.dataset.choice];
  document.getElementById('recommend-icon').textContent=choice.icon;
  document.getElementById('recommend-title').textContent=choice.title;
  document.getElementById('recommend-text').textContent=choice.text;
  document.getElementById('recommend-link').innerHTML=`${choice.cta} <span>↗</span>`;
  document.getElementById('recommend-link').onclick=()=>{const m=document.querySelector('[name="Additional message"]');if(m)m.value=`I'd like guidance about: ${choice.title}.`;};
}));

// Configurable package pricing.
document.getElementById('pricing-grid').innerHTML=PRICING.packages.map((p,i)=>`<article class="price-card ${p.featured?'featured':''}">${p.featured?'<span class="popular-label">A GOOD PLACE TO START</span>':''}<span class="price-eyebrow">PACKAGE 0${i+1}</span><h3>${p.name}</h3><p class="price-target">${p.target}</p><div class="price-amount">${p.price}</div><span class="price-caption">${p.caption}</span><div class="price-divider"></div><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><a class="btn ${p.featured?'btn-primary':'btn-quiet'}" href="#assessment" data-package="${p.name}">${p.cta} <span>↗</span></a></article>`).join('');

document.getElementById('faq-list').innerHTML=faqData.map((f,i)=>`<article class="faq-item ${i===0?'open':''}"><button class="faq-question" aria-expanded="${i===0?'true':'false'}"><span>${f[0]}</span><span>${i===0?'−':'+'}</span></button><div class="faq-answer">${f[1]}</div></article>`).join('');
document.querySelectorAll('.faq-question').forEach(btn=>btn.addEventListener('click',()=>{
  const item=btn.closest('.faq-item');const willOpen=!item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i=>{i.classList.remove('open');i.querySelector('.faq-question').setAttribute('aria-expanded','false');i.querySelector('.faq-question span:last-child').textContent='+'});
  if(willOpen){item.classList.add('open');btn.setAttribute('aria-expanded','true');btn.querySelector('span:last-child').textContent='−';}
}));

// Before/after visual comparison.
const compareRange=document.getElementById('compare-range');
function updateCompare(){const value=compareRange.value;document.getElementById('compare-after').style.clipPath=`inset(0 0 0 ${value}%)`;document.getElementById('compare-divider').style.left=`${value}%`;}
compareRange.addEventListener('input',updateCompare);updateCompare();

// Mobile navigation.
const menuToggle=document.querySelector('.menu-toggle');const mainNav=document.querySelector('.main-nav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

// Lightweight reveal-on-scroll; show all elements if IntersectionObserver is unavailable.
const revealEls=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});revealEls.forEach(el=>observer.observe(el));}else revealEls.forEach(el=>el.classList.add('visible'));

document.getElementById('year').textContent=new Date().getFullYear();

// Email enquiry: FormSubmit delivers to the configured inbox after one-time activation.
// If the email service is unavailable, the form details are offered as a WhatsApp message instead.
const form=document.getElementById('assessment-form');
const statusEl=document.getElementById('form-status');
const waFallback=document.getElementById('form-whatsapp');
function buildEnquiryMessage(formData){
  const lines=['Hi Mangesh, I would like a GetHired profile assessment.'];
  for(const [key,value] of formData.entries()){
    if(key.startsWith('_')||key==='Privacy consent'||key==='file')continue;
    if(typeof value==='string'&&value.trim())lines.push(`${key}: ${value}`);
  }
  return lines.join('\n');
}
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const selectedServices=[...form.querySelectorAll('input[name="Services"]:checked')];
  if(!selectedServices.length){statusEl.textContent='Please select at least one service so we know how to help.';statusEl.classList.add('error');form.querySelector('.service-field').scrollIntoView({behavior:'smooth',block:'center'});return;}
  const submit=form.querySelector('.submit-btn');const label=submit.querySelector('.submit-label');
  const formData=new FormData(form);const message=buildEnquiryMessage(formData);
  waFallback.href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  submit.disabled=true;label.textContent='Sending enquiry…';statusEl.textContent='Submitting your details securely…';statusEl.classList.remove('error','success');
  try{
    const response=await fetch(form.action,{method:'POST',body:formData,headers:{'Accept':'application/json'}});
    if(!response.ok)throw new Error('Email service did not accept the request');
    const result=await response.json();
    if(result.success==='false'||result.success===false)throw new Error(result.message||'Email submission failed');
    statusEl.textContent='Thank you! Your enquiry has been submitted to the GetHired email inbox. We will follow up using the contact details you provided.';statusEl.classList.add('success');form.reset();
  }catch(error){
    statusEl.textContent='Email submission could not be confirmed. Please use the WhatsApp button below to send your enquiry directly to Mangesh.';statusEl.classList.add('error');waFallback.classList.add('fallback-highlight');
  }finally{submit.disabled=false;label.textContent='Send assessment enquiry';}
});

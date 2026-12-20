'use strict';
const SB_URL='https://nejhtniftqmgrcnwgcbz.supabase.co';
const SB_KEY='sb_publishable_uR7OCaiah73HdOLbA8njKg_u883DXzi';
const today=new Date().toISOString().slice(0,10);
let S=JSON.parse(localStorage.getItem('zain-self-learning')||'{}');
S.checks=S.checks||{};S.earnings=S.earnings||[];S.scores=S.scores||[];S.days=S.days||[];
const save=()=>{localStorage.setItem('zain-self-learning',JSON.stringify(S));sync();};
const $=id=>document.getElementById(id);
const fmt=n=>'Rs '+Number(n||0).toLocaleString('en-PK');

/* Supabase sync (graceful fallback) */
let syncTimer;
async function sync(){
  clearTimeout(syncTimer);
  syncTimer=setTimeout(async()=>{
    try{
      const r=await fetch(SB_URL+'/rest/v1/app_progress?on_conflict=owner',{method:'POST',
        headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},
        body:JSON.stringify({owner:'zain',data:S,updated_at:new Date().toISOString()})});
      $('syncState').textContent=r.ok?'Supabase se sync ho gaya ✓':'Data is mobile mein save hai (Supabase sync pending)';
    }catch(e){$('syncState').textContent='Data is mobile mein save hai';}
  },600);
}
async function pull(){
  try{
    const r=await fetch(SB_URL+'/rest/v1/app_progress?owner=eq.zain&select=data',{headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY}});
    if(r.ok){const rows=await r.json();
      if(rows[0]&&rows[0].data&&(rows[0].data.earnings||[]).length>=S.earnings.length){S=Object.assign(S,rows[0].data);render();}
      $('syncState').textContent='Supabase se connected ✓';}
  }catch(e){}
}

/* Tabs */
document.querySelectorAll('.bottom button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.bottom button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  $('tab-'+b.dataset.tab).classList.add('active');window.scrollTo({top:0,behavior:'smooth'});
});

/* Content */
const CHECKS=['AI Academy test diya','2–4 posts lagaye (IG/FB/LinkedIn)','2–3 books/products par kaam','Gigs aur messages check kiye','Outreach / client follow-up','Ek nayi cheez seekhi','Earning aur kal ka plan likha','Quality check: links, photos, mobile'];
const SERVICES=[['Premium Website','Basic Rs 20,000 · Standard Rs 30,000 · Premium Rs 50,000 (50% advance)'],
['Café Website + Counter Billing','Menu, admin panel, bill printing'],
['Digital Khata System','Udhaar ledger, Premium package mein shamil'],
['AI Images','Rs 500 single · 10-pack Rs 3,500'],
['UGC Ad Videos','Rs 3,500 single · 3-pack Rs 8,500'],
['Website + Content Bundle','Rs 40,000 se shuru']];
const PRODUCTS=[['90-Day Habit & Goal Journal','$12','https://whop.com/zain-websites/90-day-habit-goal-journal-guided-daily-planner'],
['Cozy Café & Bakery Coloring Book','$9','https://whop.com/zain-websites/cozy-cafe-bakery-bold-easy-coloring-book-40-cute-designs'],
['Small Business Budget & Debt Planner','$19','https://whop.com/zain-websites/small-business-budget-debt-payoff-planner'],
['Digital Khata + Counter Billing Kit','$19','https://whop.com/zain-websites/digital-khata-counter-billing-kit-small-shops-cafes'],
['WhatsApp Orders for Small Cafés & Shops','$19','https://whop.com/zain-websites/whatsapp-orders-for-small-cafes-shops-complete-guide-templates/'],
['2027 New Year Reset Planner','$14','https://whop.com/zain-websites/2027-new-year-reset-planner-20/']];
const PLATFORMS=[['Portfolio','https://zain-portfolio-36b.pages.dev'],['Whop Store','https://whop.com/zain-websites/'],
['Fiverr','https://www.fiverr.com/websitesbyzain'],['Contra','https://contra.com/zainwebsites'],
['LinkedIn','https://www.linkedin.com/in/zain-akram-6833bb457/'],['Instagram','https://www.instagram.com/zainwebsites/'],
['WhatsApp','https://wa.me/923079591547']];
$('services').innerHTML=SERVICES.map(s=>`<div class="svc"><b>${s[0]}</b><p class="price">${s[1]}</p></div>`).join('');
$('products').innerHTML=PRODUCTS.map(p=>`<div class="prod"><span>${p[0]}</span><a href="${p[2]}" target="_blank" rel="noopener">${p[1]} →</a></div>`).join('');
$('platforms').innerHTML=PLATFORMS.map(p=>`<div class="plat"><span>${p[0]}</span><a href="${p[1]}" target="_blank" rel="noopener">Kholo →</a></div>`).join('');

/* Academy question bank */
const BANK=[
['Sales','Client ko pehle kya dikhana sab se asar-daar hai?',['Sirf price','Live demo jo uske business jaisa lage','Lambi list','Apni kahani'],1,'Demo dekh kar client khud ko us website mein dekhta hai, phir price asaan lagti hai.'],
['Sales','50% advance kyun lena chahiye?',['Shak ki wajah se','Kaam ki commitment aur kharcha cover','Tax ke liye','Riwayat hai'],1,'Advance dono taraf commitment banata hai aur kaam rukta nahi.'],
['Websites','Mobile par website sab se pehle kya check karna hai?',['Rang','Speed, buttons aur WhatsApp link','Footer','Animation'],1,'Zyada clients mobile se aate hain, pehla impression wahin banta hai.'],
['Websites','Har product ki photo alag kyun honi chahiye?',['Size ke liye','Customer ka bharosa aur sahi pehchan','Rang ke liye','SEO sirf'],1,'Ek hi photo alag naam par customer ko dhoka lagta hai, bharosa tootta hai.'],
['Copywriting','Achi headline kya karti hai?',['Lambi hoti hai','Faida saaf batati hai','Mushkil alfaaz','Sirf naam'],1,'Headline mein customer ka faida ho to wo aage parhta hai.'],
['Copywriting','WhatsApp message ka best pehla jumla?',['Assalamualaikum, main Zain, aapke café ke liye demo banaya hai','Price ye hai','Jaldi reply karo','Offer khatam honay wala hai'],0,'Salaam, naam aur uske liye khaas cheez, yahi reply dilata hai.'],
['AI Automation','AI se kaam lete waqt sab se zaroori check?',['Speed','Output khud verify karna','Model ka naam','Prompt lamba'],1,'AI ghalti kar sakta hai, final check hamesha Zain ka hoga.'],
['Business','Pehli earning ke liye sab se tez raasta?',['Naya course','Maujooda gigs/posts par regular kaam aur outreach','Logo change','Naya account'],1,'Jo setup ban chuka hai usi par roz kaam hi pehli sale lata hai.'],
['Money','Rs 50,000 ke 2 clients = kitna?',['50,000','75,000','100,000','150,000'],2,'2 × 50,000 = 100,000. 20 clients = pehla million.'],
['English','"I will deliver your website in 7 days" ka matlab?',['Website 7 din mein dunga','Website mehngi hai','7 websites dunga','Kal dunga'],0,'Deliver = dena, in 7 days = 7 din mein.'],
['English','Client ko polite follow-up?',['Reply now','Just checking in, demo dekha aap ne?','Last chance','???'],1,'Naram follow-up professional lagta hai, dabao nahi.'],
['Digital Products','Book publish karne ke baad sale ke liye kya zaroori hai?',['Sirf upload','Post, caption aur link ke saath promotion','Price barhana','Cover change roz'],1,'Upload se sale nahi aati, logon tak pohanchana parta hai.'],
['Sales','Client "mehnga hai" kahe to jawab?',['Foran discount','Value samjhao: billing, admin, orders','Chup','Kaam rok do'],1,'Pehle value, phir package option. Foran discount value girata hai.'],
['Websites','Counter billing mein sab se zaroori hisaab?',['Rang','Total, discount, change sahi','Font','Logo size'],1,'Ghalat hisaab dukaan ka nuqsan hai, calculation verify karo.'],
['Business','Scam message ki pehchan?',['.html attachment aur jhoota order claim','Salam','Sawal','Price poochna'],0,'.html file kabhi mat kholo, order hamesha dashboard mein check karo.'],
['AI Automation','Roz ka content tez banane ka tareeqa?',['Har roz sochna','Calendar + tayyar posters/captions','Copy karna','Post na karna'],1,'Tayyar calendar se roz posting rukti nahi.']];
function seeded(seed){let x=seed;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
let quiz=[],qi=0,score=0,weak=[];
$('startTest').onclick=()=>{
  const seed=Number(today.replaceAll('-',''));const rnd=seeded(seed);
  quiz=[...BANK].sort(()=>rnd()-.5).slice(0,8);qi=0;score=0;weak=[];$('plan').innerHTML='';ask();
};
function ask(){
  if(qi>=quiz.length)return finish();
  const q=quiz[qi];
  $('quiz').innerHTML=`<p class="eyebrow">Sawal ${qi+1}/8 · ${q[0]}</p><h3>${q[1]}</h3>`+
   q[2].map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')+'<div id="exp"></div>';
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    const ok=Number(b.dataset.i)===q[3];if(ok)score++;else weak.push(q[0]);
    document.querySelectorAll('.opt').forEach((x,i)=>{x.disabled=true;if(i===q[3])x.classList.add('right');});
    if(!ok)b.classList.add('wrong');
    $('exp').innerHTML=`<p class="explain">${ok?'✅ Sahi!':'❌ Ghalat.'} ${q[4]}</p><button class="btn big" id="nextQ">${qi===7?'Result dekho':'Agla sawal'}</button>`;
    $('nextQ').onclick=()=>{qi++;ask();};
  });
}
function finish(){
  S.scores.push({date:today,score});if(!S.days.includes(today))S.days.push(today);save();render();
  const focus=weak[0]||'Sales';
  $('quiz').innerHTML=`<h3>Score: ${score}/8</h3><p>${score>=6?'Bohat khoob Zain!':'Koi baat nahi, kal phir behtar hoga.'}</p>`;
  $('plan').innerHTML=`<div class="explain"><b>Aaj ki working plan</b><ul>
   <li>Seekhna: ${focus} par 20 minute focus.</li>
   <li>Posts: 2–4 posts IG/FB/LinkedIn, ek product, ek service.</li>
   <li>Books: 2–3 naye products par kaam/publish.</li>
   <li>Gigs/messages check, scam attachment kabhi nahi kholna.</li>
   <li>Outreach: ek follow-up zaroor bhejo.</li></ul></div>`;
}
const TIPS=['Aaj ek purane prospect ko naram follow-up bhejo.','Post mein hamesha ek saaf faida aur ek link rakho.',
'Demo dikhao, price baad mein.','Har din ek cheez publish karo, perfect ka wait mat karo.',
'Client ki baat pehle suno, phir package batao.','Mobile par apni site khol kar khud customer bano.'];
$('tips').innerHTML='<p class="muted">Sales, websites, English aur business, roz ek tip.</p>';
$('tipBtn').onclick=()=>{$('tipOut').textContent=TIPS[Number(today.replaceAll('-',''))%TIPS.length];};

/* Earnings */
$('addEarn').onclick=()=>{
  const a=Number($('amt').value);if(!a||a<1)return alert('Sahi raqam likho');
  S.earnings.push({date:today,amount:a,source:$('src').value||'Earning'});
  $('amt').value='';$('src').value='';save();render();
};

function render(){
  const total=S.earnings.reduce((s,e)=>s+Number(e.amount),0);
  const pct=Math.min(100,total/10000);
  $('earned').textContent=fmt(total);$('pct').textContent=pct.toFixed(pct<1&&total?2:0)+'%';
  $('ring').style.strokeDashoffset=327-(327*pct/100);$('barFill').style.width=pct+'%';
  let streak=0;const d=new Date();
  while(S.days.includes(d.toISOString().slice(0,10))){streak++;d.setDate(d.getDate()-1);}
  $('streak').textContent=streak+' din';
  const done=S.checks[today]||[];
  $('checks').innerHTML=CHECKS.map((c,i)=>`<label class="check ${done.includes(i)?'done':''}"><input type="checkbox" data-i="${i}" ${done.includes(i)?'checked':''}>${c}</label>`).join('');
  document.querySelectorAll('.check input').forEach(cb=>cb.onchange=()=>{
    let arr=S.checks[today]||[];
    arr=cb.checked?[...new Set([...arr,Number(cb.dataset.i)])]:arr.filter(x=>x!==Number(cb.dataset.i));
    S.checks[today]=arr;if(arr.length>=4&&!S.days.includes(today))S.days.push(today);save();render();
  });
  $('scoreHist').textContent=S.scores.length?S.scores.slice(-5).map(s=>s.date.slice(5)+': '+s.score+'/8').join(' · '):'abhi koi test nahi';
  $('milestones').innerHTML=[10000,50000,100000,250000,500000,1000000].map(m=>
    `<div class="mile"><span>${total>=m?'✅':'⬜'} ${fmt(m)}</span><span>${total>=m?'ho gaya':fmt(m-total)+' baki'}</span></div>`).join('');
  $('earnList').innerHTML=S.earnings.slice().reverse().map(e=>
    `<div class="mile"><span>${e.date} · ${e.source}</span><b>${fmt(e.amount)}</b></div>`).join('')||'<p class="muted">Abhi earning Rs 0 hai, pehli sale qareeb hai InshaAllah.</p>';
}
render();pull();

/* PWA install + service worker */
let deferred;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('installBtn').hidden=false;});
$('installBtn').onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;$('installBtn').hidden=true;}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
setTimeout(()=>{const b=$('boot');b.style.opacity=0;setTimeout(()=>b.remove(),550);},450);

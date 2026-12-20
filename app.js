'use strict';
const SB_URL='https://nejhtniftqmgrcnwgcbz.supabase.co';
const SB_KEY='sb_publishable_uR7OCaiah73HdOLbA8njKg_u883DXzi';
const SB_H={apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'};
const today=new Date().toISOString().slice(0,10);
const tomorrow=new Date(Date.now()+864e5).toISOString().slice(0,10);
let S=JSON.parse(localStorage.getItem('zain-self-learning')||'{}');
S.checks=S.checks||{};S.earnings=S.earnings||[];S.scores=S.scores||[];S.days=S.days||[];
S.subjects=S.subjects&&S.subjects.length?S.subjects:['Sales','AI Automation','Websites','Copywriting','English','Business'];
S.lessons=S.lessons||[];S.work=S.work||{};S.instructions=S.instructions||[];S.schedule=S.schedule||null;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'Rs '+Number(n||0).toLocaleString('en-PK');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function save(){try{localStorage.setItem('zain-self-learning',JSON.stringify(S));}catch(e){alert('Mobile storage full hai, purani bari photo wala note delete karo.');}sync();}

/* ---------- Supabase sync (graceful fallback) ---------- */
let syncTimer;
function syncPayload(){const c=JSON.parse(JSON.stringify(S));
  c.lessons=(c.lessons||[]).map(l=>({...l,img:l.img&&l.img.length<220000?l.img:undefined}));
  return c;}
async function sync(){clearTimeout(syncTimer);syncTimer=setTimeout(async()=>{try{
  const r=await fetch(SB_URL+'/rest/v1/app_progress?on_conflict=owner',{method:'POST',
    headers:{...SB_H,Prefer:'resolution=merge-duplicates,return=minimal'},
    body:JSON.stringify({owner:'zain',data:syncPayload(),updated_at:new Date().toISOString()})});
  $('syncState').textContent=r.ok?'Supabase se sync ho gaya ✓':'Data is mobile mein save hai (sync pending)';
}catch(e){$('syncState').textContent='Data is mobile mein save hai';}},600);}
async function pull(){try{
  const r=await fetch(SB_URL+'/rest/v1/app_progress?owner=eq.zain&select=data',{headers:SB_H});
  if(r.ok){const rows=await r.json();const d=rows[0]&&rows[0].data;
    if(d&&(d.lessons||[]).length+(d.earnings||[]).length>=S.lessons.length+S.earnings.length){
      const localImgs={};S.lessons.forEach(l=>{if(l.img)localImgs[l.id]=l.img;});
      S=Object.assign(S,d);S.lessons.forEach(l=>{if(!l.img&&localImgs[l.id])l.img=localImgs[l.id];});renderAll();}
    $('syncState').textContent='Supabase se connected ✓';}
}catch(e){}}

/* ---------- Tabs ---------- */
function showTab(name){document.querySelectorAll('.bottom button').forEach(x=>x.classList.toggle('on',x.dataset.tab===name));
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  $('tab-'+name).classList.add('active');window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('.bottom button').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));

/* ---------- Static content ---------- */
const CHECKS=['AI Academy test diya','2–4 posts lagaye (IG/FB/LinkedIn)','2–3 books/products par kaam','Gigs aur messages check kiye','Outreach / client follow-up','Academy notes add kiye','Earning aur kal ka plan likha','Quality check: links, photos, mobile'];
const SERVICES=[['Premium Website','Basic Rs 20,000 · Standard Rs 30,000 · Premium Rs 50,000 (50% advance)'],
['Café Website + Counter Billing','Menu, admin panel, bill printing'],['Digital Khata System','Udhaar ledger, Premium package mein shamil'],
['AI Images','Rs 500 single · 10-pack Rs 3,500'],['UGC Ad Videos','Rs 3,500 single · 3-pack Rs 8,500'],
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

/* ---------- AI daily working ---------- */
function weakTopics(){const c={};S.scores.forEach(s=>(s.weak||[]).forEach(w=>c[w]=(c[w]||0)+1));
  return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);}
function workPlan(){
  const weak=weakTopics()[0];const seed=Number(today.replaceAll('-',''));
  const postTypes=['ek digital product ki post (Whop link ke saath)','ek service poster (website/Khata)','café billing demo ki post','AI images/UGC sample ki post'];
  const sched=S.schedule&&S.schedule.date===today?S.lessons.find(l=>l.id===S.schedule.lessonId):null;
  return [
   sched?`🎓 Academy: "${sched.title}" ka scheduled test do (Academy tab)`:'🎓 AI Academy ka daily test do',
   weak?`📖 Kamzor topic "${weak}" par 20 minute parho`:'📖 Ek subject ke notes revise karo',
   `📱 Posts: 2–4 posts IG/FB/LinkedIn — aaj ${postTypes[seed%4]}`,
   '📚 Books: 2–3 naye products banao/publish karo (Whop + Polar)',
   '💼 Gigs check: Fiverr, Contra, LinkedIn messages (scam .html kabhi nahi kholna)',
   '🤝 Outreach: ek café/business ko demo bhejo ya follow-up karo',
   '📝 Academy class ke notes/screenshot app mein add karo',
   '🌙 Raat: earning likho, kal ka test schedule karo'];
}
function renderWork(){
  const plan=workPlan();const done=S.work[today]||[];
  $('workList').innerHTML=plan.map((w,i)=>`<label class="check ${done.includes(i)?'done':''}"><input type="checkbox" data-w="${i}" ${done.includes(i)?'checked':''}>${esc(w)}</label>`).join('');
  document.querySelectorAll('[data-w]').forEach(cb=>cb.onchange=()=>{let a=S.work[today]||[];
    a=cb.checked?[...new Set([...a,Number(cb.dataset.w)])]:a.filter(x=>x!==Number(cb.dataset.w));
    S.work[today]=a;if(a.length>=5&&!S.days.includes(today))S.days.push(today);save();renderWork();renderHome();});
}
$('regenWork').onclick=()=>{S.work[today]=[];save();renderWork();};

/* ---------- Subjects ---------- */
function renderSubjects(){
  $('subjectList').innerHTML=S.subjects.map((s,i)=>`<span class="chip">${esc(s)}
    <button data-edit="${i}" title="Naam badlo">✏️</button><button data-del="${i}" title="Delete">✕</button></span>`).join('');
  $('lesSubject').innerHTML=S.subjects.map(s=>`<option>${esc(s)}</option>`).join('');
  document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const n=S.subjects[+b.dataset.del];
    if(confirm('"'+n+'" subject delete kar dun? Uske notes reh jayenge.')){S.subjects.splice(+b.dataset.del,1);save();renderSubjects();}});
  document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{const i=+b.dataset.edit;const n=prompt('Subject ka naya naam:',S.subjects[i]);
    if(n&&n.trim()){const old=S.subjects[i];S.subjects[i]=n.trim();
      S.lessons.forEach(l=>{if(l.subject===old)l.subject=S.subjects[i];});save();renderSubjects();renderLessons();}});
}
$('addSubject').onclick=()=>{const n=$('newSubject').value.trim();if(!n)return alert('Subject ka naam likho');
  if(!S.subjects.includes(n))S.subjects.push(n);$('newSubject').value='';save();renderSubjects();};

/* ---------- Lessons / notes ---------- */
let pendingImg='',pendingPdf='';
$('lesDate').value=today;
$('lesImg').onchange=e=>{const f=e.target.files[0];if(!f)return;
  const img=new Image();img.onload=()=>{const sc=Math.min(1,900/img.width);
    const c=document.createElement('canvas');c.width=img.width*sc;c.height=img.height*sc;
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    pendingImg=c.toDataURL('image/jpeg',.72);
    $('imgPreview').innerHTML=`<img src="${pendingImg}" alt="Screenshot preview"><p class="muted">Screenshot tayyar hai ✓ (${Math.round(pendingImg.length/1024)} KB)</p>`;};
  img.src=URL.createObjectURL(f);};
$('lesPdf').onchange=async e=>{const f=e.target.files[0];if(!f)return;pendingPdf=f.name;
  $('pdfState').textContent='PDF parh raha hoon: '+f.name+' …';
  try{
    if(!window.pdfjsLib){await new Promise((res,rej)=>{const s=document.createElement('script');
      s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=res;s.onerror=rej;document.head.append(s);});
      pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';}
    const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;let text='';
    for(let p=1;p<=Math.min(pdf.numPages,20)&&text.length<20000;p++){
      const tc=await (await pdf.getPage(p)).getTextContent();
      text+=tc.items.map(i=>i.str).join(' ')+'\n';}
    if(text.trim()){$('lesNotes').value=($('lesNotes').value+'\n'+text.trim()).trim().slice(0,20000);
      $('pdfState').textContent='PDF ka text notes mein aa gaya ✓ ('+pdf.numPages+' pages)';}
    else $('pdfState').textContent='PDF mein text nahi mila (scan hai?). Notes haath se likh do, PDF ka naam save ho jayega.';
  }catch(err){$('pdfState').textContent='PDF parh nahi saka. Notes haath se likh do, PDF ka naam save ho jayega.';}};
$('addLesson').onclick=()=>{
  const title=$('lesTitle').value.trim();if(!title)return alert('Lesson ka title likho');
  const notes=$('lesNotes').value.trim();
  if(!notes&&!pendingImg)return alert('Notes likho ya screenshot lagao, taake AI test bana sake');
  S.lessons.unshift({id:uid(),title,subject:$('lesSubject').value,date:$('lesDate').value||today,
    notes,img:pendingImg||undefined,pdfName:pendingPdf||undefined});
  $('lesTitle').value='';$('lesNotes').value='';$('lesImg').value='';$('lesPdf').value='';
  $('imgPreview').innerHTML='';$('pdfState').textContent='';pendingImg='';pendingPdf='';
  save();renderLessons();alert('Notes save ho gaye ✓ Neeche "Is lesson ka test do" ya kal ke liye schedule kar sakte ho.');};
function renderLessons(){
  const q=($('lesSearch').value||'').toLowerCase();
  const list=S.lessons.filter(l=>!q||(l.title+' '+l.subject+' '+l.notes).toLowerCase().includes(q));
  $('lessonList').innerHTML=list.length?list.map(l=>`<div class="lesson">
    <b>${esc(l.title)}</b> <span class="tag">${esc(l.subject)}</span>
    <div class="meta">${esc(l.date)}${l.pdfName?' · 📄 '+esc(l.pdfName):''}${l.img?' · 📸 screenshot':''}</div>
    <p class="muted">${esc((l.notes||'').slice(0,140))}${(l.notes||'').length>140?'…':''}</p>
    <div class="row">
      <button class="btn small" data-view="${l.id}">Kholo</button>
      <button class="btn small" data-test="${l.id}">Is lesson ka test do</button>
      <button class="btn small ghost" data-sched="${l.id}">Kal ka test schedule</button>
      <button class="btn small ghost" data-delles="${l.id}">Delete</button>
    </div></div>`).join('')
    :'<p class="muted">Abhi koi notes nahi. Class ke baad pehla lesson add karo.</p>';
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>viewLesson(b.dataset.view));
  document.querySelectorAll('[data-test]').forEach(b=>b.onclick=()=>startLessonTest(b.dataset.test));
  document.querySelectorAll('[data-sched]').forEach(b=>b.onclick=()=>{
    S.schedule={lessonId:b.dataset.sched,date:tomorrow};save();renderSchedule();
    alert('Kal ('+tomorrow+') ka test schedule ho gaya ✓ Subah app kholte hi yaad dilayega.');});
  document.querySelectorAll('[data-delles]').forEach(b=>b.onclick=()=>{
    if(confirm('Ye notes delete kar dun?')){S.lessons=S.lessons.filter(l=>l.id!==b.dataset.delles);
      save();renderLessons();$('lessonView').innerHTML='';}});
}
$('lesSearch').oninput=renderLessons;
function viewLesson(id){const l=S.lessons.find(x=>x.id===id);if(!l)return;
  $('lessonView').innerHTML=`<div class="lesson"><h3>${esc(l.title)}</h3>
    <div class="meta">${esc(l.subject)} · ${esc(l.date)}${l.pdfName?' · 📄 '+esc(l.pdfName):''}</div>
    ${l.img?`<img src="${l.img}" alt="Lesson screenshot">`:''}
    <div class="viewbox">${esc(l.notes||'Notes text nahi, screenshot dekho.')}</div></div>`;
  $('lessonView').scrollIntoView({behavior:'smooth'});}
function renderSchedule(){
  const el=$('scheduleOut');if(!S.schedule){el.innerHTML='';return;}
  const l=S.lessons.find(x=>x.id===S.schedule.lessonId);if(!l){el.innerHTML='';return;}
  if(S.schedule.date<=today)el.innerHTML=`<div class="explain">⏰ <b>Scheduled test tayyar hai:</b> "${esc(l.title)}"
    <p><button class="btn small" id="schedStart">Abhi test do</button></p></div>`;
  else el.innerHTML=`<p class="muted">📅 Kal ka scheduled test: "${esc(l.title)}" (${S.schedule.date})</p>`;
  const b=$('schedStart');if(b)b.onclick=()=>startLessonTest(l.id);
}

/* ---------- AI Academy test engine ---------- */
const BANK=[
['Sales','Client ko pehle kya dikhana sab se asar-daar hai?',['Sirf price','Live demo jo uske business jaisa lage','Lambi list','Apni kahani'],1,'Demo dekh kar client khud ko us website mein dekhta hai.'],
['Sales','50% advance kyun lena chahiye?',['Shak ki wajah se','Kaam ki commitment aur kharcha cover','Tax ke liye','Riwayat hai'],1,'Advance dono taraf commitment banata hai.'],
['Websites','Mobile par website sab se pehle kya check karna hai?',['Rang','Speed, buttons aur WhatsApp link','Footer','Animation'],1,'Zyada clients mobile se aate hain.'],
['Websites','Har product ki photo alag kyun honi chahiye?',['Size ke liye','Customer ka bharosa aur sahi pehchan','Rang ke liye','SEO sirf'],1,'Ek hi photo alag naam par bharosa tootta hai.'],
['Copywriting','Achi headline kya karti hai?',['Lambi hoti hai','Faida saaf batati hai','Mushkil alfaaz','Sirf naam'],1,'Headline mein faida ho to customer aage parhta hai.'],
['Copywriting','WhatsApp message ka best pehla jumla?',['Assalamualaikum, main Zain, aapke café ke liye demo banaya hai','Price ye hai','Jaldi reply karo','Offer khatam honay wala hai'],0,'Salaam, naam aur uske liye khaas cheez reply dilata hai.'],
['AI Automation','AI se kaam lete waqt sab se zaroori check?',['Speed','Output khud verify karna','Model ka naam','Prompt lamba'],1,'AI ghalti kar sakta hai, final check Zain ka hoga.'],
['Business','Pehli earning ke liye sab se tez raasta?',['Naya course','Maujooda gigs/posts par regular kaam aur outreach','Logo change','Naya account'],1,'Jo setup ban chuka hai usi par roz kaam sale lata hai.'],
['Business','Rs 50,000 ke 2 clients = kitna?',['50,000','75,000','100,000','150,000'],2,'2 × 50,000 = 100,000. 20 clients = pehla million.'],
['English','"I will deliver your website in 7 days" ka matlab?',['Website 7 din mein dunga','Website mehngi hai','7 websites dunga','Kal dunga'],0,'Deliver = dena, in 7 days = 7 din mein.'],
['English','Client ko polite follow-up?',['Reply now','Just checking in, demo dekha aap ne?','Last chance','???'],1,'Naram follow-up professional lagta hai.'],
['Business','Book publish karne ke baad sale ke liye kya zaroori hai?',['Sirf upload','Post, caption aur link ke saath promotion','Price barhana','Cover change roz'],1,'Upload se sale nahi aati, logon tak pohanchana parta hai.'],
['Sales','Client "mehnga hai" kahe to jawab?',['Foran discount','Value samjhao: billing, admin, orders','Chup','Kaam rok do'],1,'Pehle value, phir package option.'],
['Websites','Counter billing mein sab se zaroori hisaab?',['Rang','Total, discount, change sahi','Font','Logo size'],1,'Ghalat hisaab dukaan ka nuqsan hai.'],
['Business','Scam message ki pehchan?',['.html attachment aur jhoota order claim','Salam','Sawal','Price poochna'],0,'.html file kabhi mat kholo.'],
['AI Automation','Roz ka content tez banane ka tareeqa?',['Har roz sochna','Calendar + tayyar posters/captions','Copy karna','Post na karna'],1,'Tayyar calendar se posting rukti nahi.']];
function seeded(seed){let x=seed;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
let quiz=[],qi=0,score=0,weak=[],quizSource='daily';
function startQuiz(items,source){quiz=items;qi=0;score=0;weak=[];quizSource=source;
  $('plan').innerHTML='';showTab('academy');ask();
  $('quiz').scrollIntoView({behavior:'smooth'});}
$('startTest').onclick=()=>{const rnd=seeded(Number(today.replaceAll('-','')));
  startQuiz([...BANK].sort(()=>rnd()-.5).slice(0,8)
    .map(q=>({subject:q[0],q:q[1],opts:q[2],ans:q[3],exp:q[4],type:'mcq'})),'daily');};

/* Notes se sawal banao: cloze MCQ + short sawal */
function lessonQuestions(l){
  const text=(l.notes||'').replace(/\s+/g,' ').trim();
  const sentences=text.split(/(?<=[.!?۔])\s+/).filter(s=>s.length>35&&s.length<220);
  const words=[...new Set((text.match(/[A-Za-z][a-z]{4,}/g)||[]))];
  const items=[];
  for(const s of sentences){
    if(items.length>=6)break;
    const cand=(s.match(/[A-Za-z][a-z]{4,}/g)||[]).filter(w=>words.length>4);
    if(!cand.length)continue;
    const key=cand[Math.floor(cand.length/2)];
    const distract=words.filter(w=>w.toLowerCase()!==key.toLowerCase())
      .sort(()=>Math.random()-.5).slice(0,3);
    if(distract.length<3)continue;
    const opts=[key,...distract].sort(()=>Math.random()-.5);
    items.push({subject:l.subject,type:'mcq',
      q:'Notes mukammal karo: "'+s.replace(new RegExp(key,'i'),'______')+'"',
      opts,ans:opts.indexOf(key),exp:'Sahi lafz "'+key+'" hai. Poora jumla: '+s});
  }
  const terms=words.slice(0,20).sort(()=>Math.random()-.5).slice(0,2);
  terms.forEach(t=>{const line=sentences.find(s=>s.toLowerCase().includes(t.toLowerCase()))||l.title;
    items.push({subject:l.subject,type:'short',
      q:'Apne alfaaz mein samjhao: "'+t+'" is lesson mein kya matlab rakhta hai?',
      keywords:[t.toLowerCase()],exp:'Notes ke mutabiq: '+line});});
  if(!items.length)items.push({subject:l.subject,type:'short',
    q:'Lesson "'+l.title+'" ki 2 ahem baatein likho.',keywords:[],exp:'Apne notes khol kar mila lo: '+(l.notes||'').slice(0,200)});
  return items.slice(0,8);
}
function startLessonTest(id){const l=S.lessons.find(x=>x.id===id);if(!l)return;
  if(S.schedule&&S.schedule.lessonId===id)S.schedule=null;
  startQuiz(lessonQuestions(l),'lesson:'+l.title);renderSchedule();}

function ask(){
  if(qi>=quiz.length)return finish();
  const q=quiz[qi];
  let html=`<p class="eyebrow">Sawal ${qi+1}/${quiz.length} · ${esc(q.subject)}</p><h3>${esc(q.q)}</h3>`;
  if(q.type==='mcq')html+=q.opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('');
  else html+=`<label>Tumhara jawab<textarea id="shortAns" rows="3" placeholder="Apne alfaaz mein likho ya mic se bolo…"></textarea></label>
    <button class="micbtn" type="button" data-voice="shortAns">🎤 Bol kar jawab do</button>
    <button class="btn big" id="checkShort">Jawab check karo</button>`;
  $('quiz').innerHTML=html+'<div id="exp"></div>';
  const reveal=ok=>{if(ok)score++;else weak.push(q.subject);
    $('exp').innerHTML=`<p class="explain">${ok?'✅ Sahi!':'❌ Ghalat / adhoora.'} ${esc(q.exp)}</p>
      <button class="btn ghost small" type="button" data-speak-target="exp">🔊 Samjhaya sunao</button>
      <button class="btn big" id="nextQ">${qi===quiz.length-1?'Result dekho':'Agla sawal'}</button>`;
    $('nextQ').onclick=()=>{qi++;ask();};};
  if(q.type==='mcq')document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    const ok=Number(b.dataset.i)===q.ans;
    document.querySelectorAll('.opt').forEach((x,i)=>{x.disabled=true;if(i===q.ans)x.classList.add('right');});
    if(!ok)b.classList.add('wrong');reveal(ok);});
  else $('checkShort').onclick=()=>{const a=$('shortAns').value.toLowerCase().trim();
    const ok=a.length>=15&&(!q.keywords.length||q.keywords.some(k=>a.includes(k)));
    $('checkShort').disabled=true;reveal(ok);};
}
function finish(){
  S.scores.push({date:today,score,total:quiz.length,weak:[...new Set(weak)],source:quizSource});
  if(!S.days.includes(today))S.days.push(today);save();
  const focus=weak[0]||weakTopics()[0]||'Sales';
  $('quiz').innerHTML=`<h3>Score: ${score}/${quiz.length}</h3><p>${score>=quiz.length*.7?'Bohat khoob Zain! 🎉':'Koi baat nahi, kal phir behtar hoga.'}</p>`;
  $('plan').innerHTML=`<div class="explain"><b>AI ustaad ka plan</b><ul>
    <li>Aaj seekhna: <b>${esc(focus)}</b> par 20 minute focus${weak.length?' (aaj yahi kamzor raha)':''}.</li>
    <li>Aaj ki working: Aaj tab par AI plan tick karo — posts, books, gigs, outreach.</li>
    <li>Kal academy ki tayyari: aaj ke notes ek dafa parho, kal ka test schedule karo taake class mein confident jao.</li>
    <li>Kal subah pehla kaam: scheduled test, phir posts.</li></ul>
    <button class="btn ghost small" type="button" data-speak-target="plan">🔊 Plan sunao</button></div>`;
  renderHome();renderWork();
}
const TIPS=['Aaj ek purane prospect ko naram follow-up bhejo.','Post mein hamesha ek saaf faida aur ek link rakho.',
'Demo dikhao, price baad mein.','Har din ek cheez publish karo, perfect ka wait mat karo.',
'Client ki baat pehle suno, phir package batao.','Class ke notes usi din app mein add karo, test kal asaan hoga.'];
$('tipBtn').onclick=()=>{$('tipOut').textContent=TIPS[Number(today.replaceAll('-',''))%TIPS.length];};

/* ---------- Muse instructions ---------- */
function renderIns(){
  const list=[...S.instructions].reverse();
  $('insList').innerHTML=list.length?list.map(i=>`<div class="ins">${esc(i.instruction)}
    <div class="meta muted">${esc(i.date)} · <span class="tag">${i.status==='sent'?'Muse tak pohanch gayi ✓':i.status==='done'?'Ho gaya ✓':'Pending — Muse check karega'}</span></div></div>`).join('')
    :'<p class="muted">Abhi koi instruction nahi. Upar likh kar Muse ko bhejo.</p>';
  const last=S.instructions[S.instructions.length-1];
  $('insWhats').href='https://wa.me/923079591547?text='+encodeURIComponent('Muse ke liye instruction: '+($('insText').value.trim()||(last?last.instruction:'')));
}
$('insText').oninput=renderIns;
$('insCopy').onclick=async()=>{const t=$('insText').value.trim();if(!t)return alert('Pehle instruction likho');
  try{await navigator.clipboard.writeText(t);alert('Copy ho gayi ✓ Chat mein paste kar do.');}catch(e){alert(t);}};
$('sendIns').onclick=async()=>{
  const t=$('insText').value.trim();if(!t)return alert('Instruction likho');
  const item={id:uid(),instruction:t,date:today,status:'pending'};
  S.instructions.push(item);$('insText').value='';save();renderIns();
  $('insState').textContent='Bhej raha hoon…';
  try{
    const r=await fetch(SB_URL+'/rest/v1/app_instructions',{method:'POST',
      headers:{...SB_H,Prefer:'return=minimal'},
      body:JSON.stringify({owner:'zain',instruction:t,status:'pending'})});
    if(r.ok){item.status='sent';$('insState').textContent='Muse tak pohanch gayi ✓ Muse roz check karke kaam karega aur chat mein report dega.';}
    else $('insState').textContent='Instruction app mein save ho gayi hai. Muse sync setup hote hi ye pohanch jayegi — tab tak WhatsApp/copy se bhi bhej sakte ho.';
  }catch(e){$('insState').textContent='Internet nahi? Instruction app mein save hai, online hote hi bhej dunga.';}
  save();renderIns();};
async function pullIns(){try{
  const r=await fetch(SB_URL+'/rest/v1/app_instructions?owner=eq.zain&select=instruction,status,created_at&order=created_at.desc&limit=20',{headers:SB_H});
  if(r.ok){const rows=await r.json();
    rows.forEach(row=>{const mine=S.instructions.find(i=>i.instruction===row.instruction);
      if(mine)mine.status=row.status==='done'?'done':'sent';
      else S.instructions.push({id:uid(),instruction:row.instruction,date:(row.created_at||today).slice(0,10),status:row.status});});
    renderIns();}
}catch(e){}}

/* ---------- Earnings + home render ---------- */
$('addEarn').onclick=()=>{const a=Number($('amt').value);if(!a||a<1)return alert('Sahi raqam likho');
  S.earnings.push({date:today,amount:a,source:$('src').value||'Earning'});
  $('amt').value='';$('src').value='';save();renderHome();};
function renderHome(){
  const total=S.earnings.reduce((s,e)=>s+Number(e.amount),0);
  const pct=Math.min(100,total/10000);
  $('earned').textContent=fmt(total);$('pct').textContent=pct.toFixed(pct<1&&total?2:0)+'%';
  $('ring').style.strokeDashoffset=327-(327*pct/100);$('barFill').style.width=pct+'%';
  let streak=0;const d=new Date();
  while(S.days.includes(d.toISOString().slice(0,10))){streak++;d.setDate(d.getDate()-1);}
  $('streak').textContent=streak+' din';
  const done=S.checks[today]||[];
  $('checks').innerHTML=CHECKS.map((c,i)=>`<label class="check ${done.includes(i)?'done':''}"><input type="checkbox" data-i="${i}" ${done.includes(i)?'checked':''}>${c}</label>`).join('');
  document.querySelectorAll('.check input[data-i]').forEach(cb=>cb.onchange=()=>{
    let arr=S.checks[today]||[];
    arr=cb.checked?[...new Set([...arr,Number(cb.dataset.i)])]:arr.filter(x=>x!==Number(cb.dataset.i));
    S.checks[today]=arr;if(arr.length>=4&&!S.days.includes(today))S.days.push(today);save();renderHome();});
  $('scoreHist').textContent=S.scores.length?S.scores.slice(-5).map(s=>s.date.slice(5)+': '+s.score+'/'+(s.total||8)).join(' · '):'abhi koi test nahi';
  const w=weakTopics();
  $('weakOut').textContent=w.length?'Kamzor topics: '+w.slice(0,3).join(', ')+' — AI plan inhi par focus karega.':'';
  $('milestones').innerHTML=[10000,50000,100000,250000,500000,1000000].map(m=>
    `<div class="mile"><span>${total>=m?'✅':'⬜'} ${fmt(m)}</span><span>${total>=m?'ho gaya':fmt(m-total)+' baki'}</span></div>`).join('');
  $('earnList').innerHTML=S.earnings.slice().reverse().map(e=>
    `<div class="mile"><span>${e.date} · ${esc(e.source)}</span><b>${fmt(e.amount)}</b></div>`).join('')
    ||'<p class="muted">Abhi earning Rs 0 hai, pehli sale qareeb hai InshaAllah.</p>';
}
function renderAll(){renderHome();renderWork();renderSubjects();renderLessons();renderSchedule();renderIns();}
renderAll();pull();pullIns();


/* ---------- Voice input (bol kar likho) + voice playback ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let recog=null,voiceBtn=null,voiceField=null,voiceBase='',voiceFinal='',voiceWanted=false;
function voiceToast(msg,ms){const t=$('voiceToast');if(!t)return;
  t.textContent=msg;t.hidden=false;clearTimeout(t._h);
  t._h=setTimeout(()=>{t.hidden=true;},ms||4200);}
function voiceLang(){const el=$('voiceLang');return (el&&el.value)||S.voiceLang||'ur-PK';}
(function initVoiceLang(){const el=$('voiceLang');if(!el)return;
  el.value=S.voiceLang==='en-US'?'en-US':'ur-PK';
  el.onchange=()=>{S.voiceLang=el.value;save();
    voiceToast(el.value==='ur-PK'?'🎤 Voice zuban: Urdu. Mic dabao aur bolo.':'🎤 Voice language: English. Tap the mic and speak.');};})();
function stopVoice(silent){voiceWanted=false;
  if(recog){try{recog.stop();}catch(e){}}
  if(voiceBtn){voiceBtn.classList.remove('listening');
    voiceBtn.innerHTML=voiceBtn.dataset.label||'🎤 Bol kar likho';}
  recog=null;voiceBtn=null;voiceField=null;
  if(!silent)voiceToast('⏹ Voice band kar di. Jo likha gaya wo box mein hai, check karke bhejo.');}
function startVoice(btn,field){
  if(!SR){voiceToast('⚠️ Is browser mein voice typing nahi chalti. Mobile par Chrome mein app kholo, wahan mic chalega. Tab tak likh kar bhejo.',6500);return;}
  if(voiceBtn===btn){stopVoice();return;}
  stopVoice(true);
  voiceBtn=btn;voiceField=field;voiceWanted=true;voiceFinal='';
  btn.dataset.label=btn.dataset.label||btn.innerHTML;
  voiceBase=field.value?field.value.replace(/\s+$/,'')+' ':'';
  recog=new SR();
  recog.lang=voiceLang();recog.continuous=true;recog.interimResults=true;recog.maxAlternatives=1;
  recog.onstart=()=>{btn.classList.add('listening');btn.innerHTML='🔴 Sun raha hoon… Roko';
    voiceToast(voiceLang()==='ur-PK'?'🎤 Sun raha hoon, bolo… Alfaaz box mein likhe jayenge. Rokne ke liye mic dobara dabao.':'🎤 Listening, speak now… Tap the mic again to stop.');};
  recog.onresult=e=>{let interim='';
    for(let i=e.resultIndex;i<e.results.length;i++){
      const r=e.results[i];
      if(r.isFinal)voiceFinal+=r[0].transcript.trim()+' ';
      else interim+=r[0].transcript;}
    field.value=voiceBase+voiceFinal+interim;
    field.dispatchEvent(new Event('input',{bubbles:true}));
    field.scrollTop=field.scrollHeight;};
  recog.onerror=e=>{const err=e.error||'';
    if(err==='not-allowed'||err==='service-not-allowed')
      voiceToast('⚠️ Mic ki ijazat nahi mili. Browser mein mic allow karo (address bar ke paas 🔒/🎤), phir mic dobara dabao.',7000);
    else if(err==='audio-capture')
      voiceToast('⚠️ Mic nahi mila. Mobile ka mic check karo, phir dobara try karo.',6000);
    else if(err==='no-speech')
      voiceToast('🎤 Awaz nahi aayi. Mic ke qareeb bol kar dobara try karo.',5000);
    else if(err==='network')
      voiceToast('⚠️ Voice ke liye internet chahiye. Internet check karke dobara bolo.',6000);
    else if(err!=='aborted')
      voiceToast('⚠️ Voice ruk gayi ('+err+'). Mic dobara dabao, ya likh kar bhejo.',6000);
    if(err!=='no-speech')stopVoice(true);};
  recog.onend=()=>{if(voiceWanted&&recog){/* Chrome khud band kar de to dobara suno */
      try{recog.start();return;}catch(e){}}
    if(voiceBtn)stopVoice(true);};
  try{recog.start();}
  catch(e){stopVoice(true);voiceToast('⚠️ Voice shuru nahi hui. Ek second ruk kar mic dobara dabao.',5000);}
}
if(!window.__voiceInit)document.addEventListener('click',e=>{
  const mb=e.target.closest('[data-voice]');
  if(mb){const f=$(mb.dataset.voice);if(f)startVoice(mb,f);return;}
  const sb=e.target.closest('[data-speak-target]');
  if(sb){const el=$(sb.dataset.speakTarget);
    speakText(el?el.innerText:'');}
});
function speakText(text){
  text=String(text||'').replace(/\s+/g,' ').trim();
  if(!text){voiceToast('🔊 Sunane ke liye abhi kuch nahi hai. Pehle plan/test banao.');return;}
  if(!('speechSynthesis' in window)){voiceToast('⚠️ Is browser mein awaz sunane ki sahulat nahi. Chrome mein kholo.');return;}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text.slice(0,900));
  u.lang=voiceLang();u.rate=.95;
  const v=speechSynthesis.getVoices().find(x=>x.lang&&x.lang.toLowerCase().startsWith(u.lang.slice(0,2)));
  if(v)u.voice=v;
  speechSynthesis.speak(u);
  voiceToast('🔊 Suna raha hoon… Band karne ke liye speaker dobara dabao ya page badlo.',3000);
}
if(!SR)document.querySelectorAll('[data-voice]').forEach(b=>{
  b.title='Voice typing ke liye Chrome use karo';});

/* ---------- PWA install + service worker ---------- */
let deferred;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('installBtn').hidden=false;});
async function doInstall(){if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;$('installBtn').hidden=true;}
  else{$('installHint').innerHTML='Chrome mein upar <b>⋮ menu</b> dabao → <b>Install app / Add to Home screen</b> → <b>Install</b>. Icon home screen par aa jayega.';
    $('installHint').scrollIntoView({behavior:'smooth'});}}
$('installBtn').onclick=doInstall;$('installBtn2').onclick=doInstall;
if('serviceWorker' in navigator){let swReloaded=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!swReloaded&&sessionStorage.getItem('sw-v4')){swReloaded=true;location.reload();}sessionStorage.setItem('sw-v4','1');});
  navigator.serviceWorker.register('sw.js?v=4').then(r=>r.update()).catch(()=>{});}
setTimeout(()=>{const b=$('boot');if(b){b.style.opacity=0;setTimeout(()=>b.remove(),550);}},450);

// HOLIDAY SETTINGS • India time, inclusive dates. Daily links stay in index.html.
// mode can be "auto", "space", "christmas" or "newyear".
// In auto mode the special editions appear only within the dates below.
// For a one-tab preview, add ?theme=christmas, ?theme=newyear or ?theme=space to the URL.
const CWM_HOLIDAYS = {
  mode: "auto",
  christmas: { start: "2026-12-24", end: "2026-12-25", holidayLabel: "Christmas Edition" },
  newyear:   { start: "2026-12-31", end: "2027-01-01", holidayLabel: "New Year Edition",
               greeting: "Happy New Year!", message: "What will you build in 2027?",
               countdown: "on", fireworks: "on" }
};

function editionFor(instant, query, schedule=CWM_HOLIDAYS) {
  const modes=['christmas','newyear','space'];
  const preview=new URLSearchParams(query).get('theme');
  if(modes.includes(preview))return preview;
  if(modes.includes(schedule.mode))return schedule.mode;
  const indiaDate=new Date(instant+19800000).toISOString().slice(0,10);
  for(const name of ['christmas','newyear']){
    const range=schedule[name];
    if(range.start<=indiaDate&&indiaDate<=range.end)return name;
  }
  return 'space';
}

// Offline cover cache. Only edit the lists at the top.
const FULLNAMES={"4sqdhEH1s7w": "I Let AI Clean 1,200 Messy Rows in Google Sheets  | (Jev AI + GitHub) | Members Only", "jPITYUJ1cm4": "Members Exclusive 🔒 Excel Real-World Freelance Project | Data Cleaning, Pivot Tables & Dashboards", "4wVk51a06NA": "🔥 Deloitte SQL Case Study — Members Exclusive!", "WKEJNoTQAa4": "🔒 MEMBERS EXCLUSIVE | Mutual Warehouse SQL Case Study | Supply Chain Analytics", "MVo0EprJQkE": "🔥 Members Exclusive | Uber SQL Interview Case Study | Recursive CTE", "XyqZ94a31NU": "🔥 Python Data Analytics Case Study | Real Client-Style Project for Data Analysts | Members Only", "j60UtwTKp2U": "🔥 SQL Data Analytics Case Study | Solve a Real Business Problem Using SQL | Members Only", "7iiRdMDe_L8": "Python Stock Market Data Science Project 🔥 | Members Exclusive", "G4_0YyEF-v8": "Part 3 (Members) 🚀 | Advanced Data Visualization + Business Insights Project", "eUiYIiV5FTA": "📊 Complete Data Science Project Series – Part 2 | Stock Market AI Model (Members Only)", "bMZXV4gXTXY": "ADVANCED: Complete LSTM Stock Predictor | 7 Hours | Members Only: In-Depth Neural Networks | Part 1", "IbJxaeYvtIo": "I Built a Real Spotify Analytics Project Using SQL & Power BI (End-to-End)", "XEfUtpZkTvA": "Power BI Healthcare + Finance Project Tutorial | End-to-End Dashboard Analysis & Financial Insights", "iB6mQK3aut0": "Power BI Healthcare + Finance Project Tutorial | End-to-End Dashboard Analysis & Financial Insights", "L1mRb3UNAKw": "Power BI Project Explained in English | Freelance Healthcare Case Study | Basic DAX & Measures Only", "UO0w7t5k4rM": "Power BI Project in Hindi | Freelance Healthcare Case Study Explained | Basic DAX & Measures Only"}, COVERS={
"1QIbzJfmerM":"./cwm-assets/thumbs/1QIbzJfmerM.jpg",
"4sqdhEH1s7w":"./cwm-assets/thumbs/4sqdhEH1s7w.jpg",
"4wVk51a06NA":"./cwm-assets/thumbs/4wVk51a06NA.jpg",
"71LpIug01OA":"./cwm-assets/thumbs/71LpIug01OA.jpg",
"7iiRdMDe_L8":"./cwm-assets/thumbs/7iiRdMDe_L8.jpg",
"G4_0YyEF-v8":"./cwm-assets/thumbs/G4_0YyEF-v8.jpg",
"HPBI6n8xgM4":"./cwm-assets/thumbs/HPBI6n8xgM4.jpg",
"IbJxaeYvtIo":"./cwm-assets/thumbs/IbJxaeYvtIo.jpg",
"L1mRb3UNAKw":"./cwm-assets/thumbs/L1mRb3UNAKw.jpg",
"MVo0EprJQkE":"./cwm-assets/thumbs/MVo0EprJQkE.jpg",
"UO0w7t5k4rM":"./cwm-assets/thumbs/UO0w7t5k4rM.jpg",
"VFRFhZxN4V8":"./cwm-assets/thumbs/VFRFhZxN4V8.jpg",
"WKEJNoTQAa4":"./cwm-assets/thumbs/WKEJNoTQAa4.jpg",
"XEfUtpZkTvA":"./cwm-assets/thumbs/XEfUtpZkTvA.jpg",
"XyqZ94a31NU":"./cwm-assets/thumbs/XyqZ94a31NU.jpg",
"bMZXV4gXTXY":"./cwm-assets/thumbs/bMZXV4gXTXY.jpg",
"eQtBm-_ILSk":"./cwm-assets/thumbs/eQtBm-_ILSk.jpg",
"eUiYIiV5FTA":"./cwm-assets/thumbs/eUiYIiV5FTA.jpg",
"eVQAooQ5u60":"./cwm-assets/thumbs/eVQAooQ5u60.jpg",
"iB6mQK3aut0":"./cwm-assets/thumbs/iB6mQK3aut0.jpg",
"iUkT5OeUf-4":"./cwm-assets/thumbs/iUkT5OeUf-4.jpg",
"j60UtwTKp2U":"./cwm-assets/thumbs/j60UtwTKp2U.jpg",
"jPITYUJ1cm4":"./cwm-assets/thumbs/jPITYUJ1cm4.jpg",
"kjTWeQfT6sk":"./cwm-assets/thumbs/kjTWeQfT6sk.jpg",
"pgIZVhz3oyk":"./cwm-assets/thumbs/pgIZVhz3oyk.jpg",
"pua8Bjwdvew":"./cwm-assets/thumbs/pua8Bjwdvew.jpg"
};
function startSpaceAcademy(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const run=(name,fn)=>{try{fn()}catch(e){console.error('[classeswithme] '+name+':',e)}};
const p2=n=>String(n).padStart(2,'0');
const OFF=19800000;                                   // IST = UTC + 5:30
const ist=()=>new Date(Date.now()+OFF);               // read it with getUTC...()
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const NUM=['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty'];
const word=n=>NUM[n]||String(n);
const longDate=d=>p2(d.getUTCDate())+' '+MON[d.getUTCMonth()]+' '+d.getUTCFullYear();
const PLAY='<svg class="ic" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.2 10.5 6l-8 4.8z"/></svg>';
const ytId=u=>{const m=String(u).match(/(?:youtu\.be\/|\/live\/|\/shorts\/|\/embed\/|[?&]v=)([\w-]{11})/);return m?m[1]:''};
const go=()=>{document.body.classList.add('ready');document.dispatchEvent(new Event('cwm-go'))};
const whenGo=fn=>document.body.classList.contains('ready')?fn():document.addEventListener('cwm-go',fn,{once:true});


// ---- if the EDIT ZONE has a typo, say so instead of showing a broken page
let OK=true;try{OK=typeof SITE==='object'&&!!SITE.today}catch(e){OK=false}
if(!OK){$('#loader').classList.add('done');go();
  document.body.insertAdjacentHTML('beforeend','<div id="cfgerr">There is a typo in the EDIT ZONE at the top of the HTML file. Check for a missing quote "  or a missing comma , on the line you changed last.</div>');
  return}

// ---- YouTube thumbnail straight from a video link (no upload needed)
function loadThumb(img,id,ok,fail){if(COVERS[id]){img.onload=()=>ok&&ok();img.onerror=()=>fail&&fail();img.src=COVERS[id];return}const q=['maxresdefault','hqdefault'];let k=0;
  const u=()=>'https://i.ytimg.com/vi/'+id+'/'+q[k]+'.jpg',next=()=>{if(++k<q.length)img.src=u();else fail&&fail()};
  img.onload=()=>{img.naturalWidth>121?ok&&ok():next()};img.onerror=next;img.src=u()}


go();
// ---- theme toggle + mobile menu
run('theme',()=>{const R=document.documentElement,b=$('#theme');
  const show=t=>{R.dataset.theme=t;b.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');b.title=b.getAttribute('aria-label')};
  show(R.dataset.theme==='dark'?'dark':'light');
  b.onclick=()=>{const t=R.dataset.theme==='dark'?'light':'dark';show(t);try{localStorage.setItem('cwm-space-sky',t)}catch(e){}}});
run('menu',()=>{const m=$('#menu'),l=$('#links');const set=o=>{l.classList.toggle('open',o);m.setAttribute('aria-expanded',o)};
  m.onclick=()=>set(!l.classList.contains('open'));$$('#links a').forEach(a=>a.addEventListener('click',()=>set(false)))});

// ---- channel links
run('links',()=>{const C=SITE.channel||{};$$('[data-link]').forEach(a=>{const k=a.dataset.link;if(k==='email'){if(C.email)a.href='mailto:'+C.email}else if(C[k])a.href=C[k]})});
run('price',()=>{
  $('#fromJanuary').textContent=SITE.premiumHeading;
  $('#memberMessage').textContent=SITE.premiumMessage;
  if(SITE.price)$('#price').textContent=SITE.price;if(SITE.price2)$('#price2').textContent=SITE.price2});

// ---- handwritten date, top right of the page
run('date',()=>{const t=ist();$('#datestamp').textContent=DAY[t.getUTCDay()]+', '+p2(t.getUTCDate())+' / '+p2(t.getUTCMonth()+1)+' / '+t.getUTCFullYear()});

// ---- today's video + monthly project
run('today',()=>{const t=SITE.today,pr=SITE.project,now=ist(),auto=d=>!d||/^auto$/i.test(String(d).trim());
  const d1=auto(t.date)?longDate(now):t.date,d2=auto(pr.date)?'01 '+MON[now.getUTCMonth()]+' '+now.getUTCFullYear():pr.date;
  const one=(o,kind,when,ico)=>'<a class="fcard" href="'+esc(o.link)+'"><div class="ftop"><span><svg><use href="#'+ico+'"/></svg>'+kind+'</span><time>'+esc(when)+'</time></div><div class="fbody"><div class="shot"><img alt="" data-yt="'+ytId(o.link)+'"><span class="play">'+PLAY+'</span></div><div><h3>'+esc(o.title)+'</h3><p>'+esc(o.about)+'</p></div></div></a>';
  $('#feat').innerHTML=one(t,"Today’s topic",d1,'yout')+one(pr,'Project of the month',d2,'folder');

  $$('#feat img').forEach(i=>{const id=i.dataset.yt;if(id)loadThumb(i,id,()=>i.parentNode.classList.add('ok'))});
  $('#newTitle').textContent=pr.title});

// ---- projects, case studies, courses, upcoming, totals
run('lists',()=>{const P=SITE.projects||[],CS=SITE.caseStudies||[],CO=SITE.courses||[],UP=SITE.upcoming||[];
  const tg=a=>'<span class="tags">'+(a||[]).map(t=>'<span>'+esc(t)+'</span>').join('')+'</span>';
  $('#pg').innerHTML=P.map((x,i)=>{const nw=x.isNew||x.link===SITE.project.link;
    return '<a class="rw" href="'+esc(x.link)+'" data-yt="'+ytId(x.link)+'"><span class="n">'+(i+1)+'</span><span class="f">'+esc(x.file)+'</span><span class="ti"><b>'+esc(x.title)+'</b>'+(nw?'<i class="nw">new!</i>':'')+'<em>'+esc(x.about)+'</em></span>'+tg(x.tags)+'<span class="ar">'+PLAY+'</span></a>'}).join('');
  $('#projRows').textContent=P.length+(P.length===1?' row':' rows');
  $('#projLead').textContent=word(P.length)+' hands-on builds across SQL, Python, Power BI and Excel — real datasets, real dashboards.';
  $('#cg').innerHTML=CS.map(x=>'<a class="card cs" href="'+esc(x.link)+'"><span class="stamp">solved ✓</span><span class="f">'+esc(x.file)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.about)+'</p><span class="go">'+PLAY+'Watch now</span></a>').join('');
  const logo=n=>{const t=n&&document.getElementById('logo-'+String(n).trim().toLowerCase());return t?t.innerHTML.trim():''};   // a course logo from # 6 of the EDIT ZONE
  $('#kg').innerHTML=CO.map(x=>{const lg=logo(x.logo);
    return '<a class="card co" href="'+esc(x.link)+'"><span class="cover'+(lg?' has-logo" aria-hidden="true':'')+'">'+(lg||esc(x.cover||String(x.title).split(' ')[0]))+'</span><span class="tx"><span class="lvl">'+esc(x.level)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.about)+'</p>'+tg(x.tags)+'</span></a>'}).join('');
  $('#courseLead').textContent=word(CO.length)+' deep, structured playlists from first query to production-ready skills.';
  $('#ug').innerHTML=UP.map(x=>'<a href="'+esc(x.link)+'"><span class="m">'+esc(x.month)+'</span><span><h3>'+esc(x.title)+'</h3><p>'+esc(x.about)+'</p></span><span class="path">'+esc(x.path)+'</span></a>').join('');
  $('#big').innerHTML=[[P.length,'Project playlists'],[CS.length,'Case studies'],[CO.length,'Course playlists'],['365+','Video tutorials'],[(SITE.sessions||[]).length,'Daily streams']].map(s=>'<div><div class="n">'+s[0]+'</div><div class="l">'+s[1]+'</div></div>').join('')});

// ---- hover a project row: its video thumbnail follows the cursor
run('peek',()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const pk=$('#peek'),im=pk.querySelector('img');let tx=0,ty=0,x=0,y=0,on=false,raf=0,cur='';
  const loop=()=>{x+=(tx-x)*.2;y+=(ty-y)*.2;pk.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+Math.max(-8,Math.min(8,(tx-x)*.06)).toFixed(2)+'deg)';raf=on||Math.abs(tx-x)>.5?requestAnimationFrame(loop):0};
  const aim=e=>{tx=Math.min(e.clientX+22,innerWidth-326);ty=e.clientY-206;if(ty<76)ty=e.clientY+30};
  $$('.rw[data-yt]').forEach(r=>{const id=r.dataset.yt;if(!id)return;
    r.addEventListener('pointerenter',e=>{aim(e);if(!on){x=tx;y=ty}on=true;cur=id;loadThumb(im,id,()=>{if(on&&cur===id)pk.classList.add('on')},()=>pk.classList.remove('on'));if(!raf)loop()});
    r.addEventListener('pointermove',aim);
    r.addEventListener('pointerleave',()=>{on=false;cur='';pk.classList.remove('on')})})});

// ---- typed query
run('typing',()=>{const q="SELECT skill, hours_practiced\nFROM classeswithme\nWHERE practice = 'daily'\nORDER BY growth DESC;",el=$('#typed');let i=0;
  const paint=c=>{el.innerHTML=esc(q.slice(0,i)).replace(/'[^']*'?/g,m=>'<span class="s">'+m+'</span>').replace(/\b(SELECT|FROM|WHERE|ORDER BY|DESC)\b/g,'<span class="k">$1</span>')+(c?'<span class="caret">▌</span>':'')};
  const done=()=>{$('#res').style.opacity=1;$$('.rrow b').forEach(b=>b.style.width=b.dataset.w+'%')};
  $('#b64').textContent='[b.64] '+btoa(q);
  if(RM){i=q.length;paint(false);done();return}
  paint(true);whenGo(()=>setTimeout(function ty(){paint(true);if(i++<q.length)setTimeout(ty,26);else setTimeout(done,300)},500))});

// ---- upload countdown: a new project every 1st of the month, 00:00 IST
run('countdown',()=>{(function c(){const now=Date.now(),t=new Date(now+OFF),tgt=Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,1)-OFF,d=Math.max(0,tgt-now);
  const D=Math.floor(d/864e5),H=Math.floor(d%864e5/36e5),M=Math.floor(d%36e5/6e4),S=Math.floor(d%6e4/1e3);
  $('#clock').textContent=D+'d '+p2(H)+':'+p2(M)+':'+p2(S);
  $('#date').textContent=new Date(tgt+OFF).toLocaleDateString('en-GB',{timeZone:'UTC',day:'2-digit',month:'short',year:'numeric'})+', 12:00 AM IST';
  setTimeout(c,1000)})()});

// ---- live: status chip, day timeline, session cards (all from the timings in the EDIT ZONE)
run('live',()=>{const mins=s=>{const a=String(s).split(':').map(Number);return a[0]*60+(a[1]||0)};
  const f12=m=>{m=((m%1440)+1440)%1440;const h=Math.floor(m/60);return ((h%12)||12)+':'+p2(m%60)+' '+(h<12?'AM':'PM')};
  const dur=m=>m>=60?Math.floor(m/60)+'h '+p2(m%60)+'m':m+' min';
  const S=(SITE.sessions||[]).map((s,i)=>({name:s.name,label:s.label,i,a:mins(s.start),b:mins(s.end),link:(SITE.live||{})['session'+(i+1)]||SITE.channel.youtube}));
  const diff=-new Date().getTimezoneOffset()-330;     // viewer's clock compared with IST, in minutes
  $('#tlTrack').innerHTML=S.map(s=>'<a class="tl-b" id="tlb'+s.i+'" href="'+esc(s.link)+'" tabindex="-1" style="left:'+(s.a/14.4)+'%;width:'+((s.b-s.a)/14.4)+'%"><span class="tl-n">'+esc(s.name)+'</span><span class="tl-s">'+p2(s.i+1)+'</span></a>').join('')+'<i class="tl-now" id="tlNow"><b></b></i>';
  $('#tlAxis').innerHTML=[0,3,6,9,12,15,18,21,24].map((h,k)=>'<span class="'+(k%2?'odd':'')+'" style="left:'+(h/.24)+'%">'+((h%12)||12)+(h%24<12?' AM':' PM')+'</span>').join('');
  $('#sched').innerHTML=S.map(s=>'<a class="card ses" id="ses'+s.i+'" href="'+esc(s.link)+'"><div class="cap"><span>'+esc(s.name)+'</span><span>'+esc(s.label)+'</span></div><div class="bd"><div class="when">'+f12(s.a)+' – '+f12(s.b)+'</div><div class="tz">IST'+(diff?'. That is '+f12(s.a+diff)+' – '+f12(s.b+diff)+' your time':'')+'</div><div class="st"><i class="dot"></i><span></span></div></div></a>').join('');
  const st=$('#status'),stx=$('#statusTxt'),nw=$('#tlNow');
  function upd(){const t=ist(),now=t.getUTCHours()*60+t.getUTCMinutes(),on=S.find(s=>now>=s.a&&now<s.b);let best=1e9;
    nw.style.left=(now/14.4)+'%';nw.querySelector('b').textContent='now, '+f12(now)+' IST';{const bw=nw.firstChild.offsetWidth/2+4,tw=nw.parentNode.clientWidth,px=now/1440*tw;nw.classList.toggle('l',px<bw);nw.classList.toggle('r',px>tw-bw)}   // keep the label inside the track on any screen width
   
    S.forEach(s=>{const live=on===s,w=((s.a-now)%1440+1440)%1440;if(!live)best=Math.min(best,w);
      $('#ses'+s.i).classList.toggle('on',live);$('#tlb'+s.i).classList.toggle('on',live);
      $('#ses'+s.i+' .st span').textContent=live?'On air now. Join the stream':'Starts in '+dur(w)});
    st.classList.toggle('on',!!on);$('.navlive').classList.toggle('on',!!on);
    if(on){stx.textContent='On air now: '+on.name+', until '+f12(on.b)+' IST';st.href=on.link;st.target='_blank'}
    else{stx.textContent=S.length?'Next live class in '+dur(best):'Streaming daily';st.href='#live';st.target='_self'}}
  upd();setInterval(upd,20000)});

// ---- Rocket Glider: collect the 5 tools, dodge data errors, answer the quiz
run('game',()=>{const cv=$('#life'),x=cv.getContext('2d'),W=200,H=100,RK=['ff........','fffbbbb...','.bbybbbbn.','.bbybbbbnn','.bbybbbbn.','fffbbbb...','ff........'];
const F={S:'111100111001111',Q:'111101101111001',L:'100100100100111',P:'111101111100100',Y:'101101111010010',X:'101101010101101',B:'110101110101110',I:'111010010010111',N:'110101101101101',U:'101101101101111',R:'110101110101101',E:'111100110100111',A:'010101111101101',F:'111100110100100','#':'101111101111101','0':'111101101101111','÷':'010000111000010','∑':'111100010100111'};
const TOOLS=[['SQL','#2f6bff'],['PY','#d99a00'],['XL','#1f9d4d'],['BI','#8a4be8'],['∑','#0aa3a3']],BAD=['NULL','NAN','#REF','÷0'];
const QB={
NULL:[["NULL = NULL in SQL returns…",["NULL (unknown)","TRUE"]],["Correct way to find missing values in SQL?",["WHERE col IS NULL","WHERE col = NULL"]],["Does COUNT(col) count NULL values?",["No","Yes"]],["Does COUNT(*) count rows that contain NULLs?",["Yes","No"]],["Which function replaces NULL with a default value?",["COALESCE()","CONCAT()"]],["NULL + 5 in SQL gives…",["NULL","5"]],["AVG(col) treats NULLs how?",["Ignores them","Counts them as 0"]],["NULL means…",["Missing / unknown value","Zero"]],["In a LEFT JOIN, unmatched right-side columns become…",["NULL","0"]],["In pandas, df.isnull() returns…",["A True/False mask","The number of rows"]]],
NAN:[["In Python, float('nan') == float('nan') is…",["False","True"]],["Pandas method to remove rows with NaN?",["dropna()","fillna()"]],["Pandas method to replace NaN with a value?",["fillna()","dropna()"]],["NaN stands for…",["Not a Number","Null and None"]],["What type is np.nan?",["float","int"]],["df.isna().sum() gives…",["NaN count per column","Total rows"]],["Does pandas .mean() skip NaN by default?",["Yes","No"]],["Correct way to test for NaN in NumPy?",["np.isnan(x)","x == np.nan"]],["np.float64(0)/0 gives…",["nan","0"]],["An int column with a NaN in pandas becomes…",["float64","int64"]]],
'#REF':[["Excel #REF! means…",["Invalid cell reference","Wrong data type"]],["Most common cause of #REF!?",["Deleting a referenced row/column","Dividing by zero"]],["Which symbol locks a cell reference?",["$","#"]],["VLOOKUP with col_index larger than the table gives…",["#REF!","#N/A"]],["Function to catch any formula error?",["IFERROR()","IFS()"]],["=A1 copied one row down becomes…",["=A2","=A1"]],["Does $A$1 change when the formula is copied?",["No","Yes"]],["VLOOKUP value not found gives…",["#N/A","#REF!"]],["Quickest fix right after deleting a needed column?",["Ctrl+Z (undo)","Ctrl+S (save)"]],["INDIRECT(\"Sheet9!A1\") on a missing sheet returns…",["#REF!","#VALUE!"]]],
'÷0':[["Excel's divide-by-zero error is…",["#DIV/0!","#NUM!"]],["Safe SQL division a / b?",["a / NULLIF(b, 0)","a / ISNULL(b)"]],["Python 5 / 0 raises…",["ZeroDivisionError","ValueError"]],["NumPy np.float64(1)/0 gives…",["inf","0"]],["Show 0 instead of #DIV/0! in Excel with…",["IFERROR(A1/B1, 0)","ROUND(A1/B1, 0)"]],["Excel AVERAGE() of an empty range gives…",["#DIV/0!","0"]],["Any number ÷ 0 is mathematically…",["Undefined","0"]],["0 ÷ 5 equals…",["0","Undefined"]],["PostgreSQL SELECT 1/0 gives…",["A division-by-zero error","NULL"]],["Mean = sum ÷ ?",["count","max"]]]};
let lives=3,vis=true;const heart=()=>'♥'.repeat(lives)+'♡'.repeat(3-lives),hint=t=>{$('#hint').textContent=t};
function ask(it){st=3;const pool=QB[it.t],pick=pool[Math.random()*pool.length|0],qq=pick[0],op=pick[1],ans=op[0],sh=[...op].sort(()=>Math.random()-.5);
 $('#qt').textContent='⚠ '+it.t+' error. Lives '+heart();$('#qq').textContent=qq;$('#qf').textContent='Answer correctly to keep going';
 const qo=$('#qo');qo.innerHTML='';sh.forEach(o=>{const b=document.createElement('button');b.textContent=o;b.onclick=()=>{
  [...qo.children].forEach(c=>{c.disabled=true;if(c.textContent===ans)c.className='ok'});const ok=o===ans;if(!ok){b.className='no';lives--}
  $('#qt').textContent='⚠ '+it.t+' error. Lives '+heart();
  $('#qf').textContent=ok?'✓ Correct! Error fixed.':lives>0?'✗ Wrong. '+lives+' chance'+(lives>1?'s':'')+' left':'✗ Out of chances. Back to the start';
  setTimeout(()=>{$('#qz').classList.remove('on');if(lives<=0){end();lives=3}else{items=items.filter(z=>z!==it);v=-1.5;st=1;hint('Collect the tools, dodge the errors')}cv.focus({preventScroll:true})},1100)};qo.appendChild(b)});
 $('#qz').classList.add('on')}
const txt=(t,px,py,c)=>{x.fillStyle=c;[...t].forEach((ch,i)=>{const g=F[ch];if(g)for(let k=0;k<15;k++)if(g[k]==='1')x.fillRect(px+i*4+k%3,py+((k/3)|0),1,1)})};
const sl=$('#slots');sl.innerHTML=TOOLS.map(t=>'<span>'+t[0]+'</span>').join('');
const CS=getComputedStyle(document.documentElement),css=n=>CS.getPropertyValue(n).trim();
let y,v,items,trail,sc,best=0,st=0,f,off=0,got=new Set();
const GS=[];for(let k=0;k<46;k++)GS.push({x:Math.random()*W,y:Math.random()*(H-24)|0,d:.12+Math.random()*.5,a:.3+Math.random()*.6,t:500+Math.random()*1400,p:Math.random()*6.28});
try{best=+localStorage.getItem('cwm-best')||0}catch(e){}
function slots(){[...sl.children].forEach((e,i)=>{const on=got.has(TOOLS[i][0]);e.className=on?'on':'';e.style.background=on?TOOLS[i][1]:''})}
function reset(){lives=3;y=40;v=0;items=[];trail=[];sc=0;f=0;got.clear();slots()}
function flap(){if(st===3)return;if(st===2||st===0){reset();st=1}v=-2.3;if(st===1)hint('Collect the tools, dodge the errors')}
function end(){st=2;if(sc>best){best=sc;try{localStorage.setItem('cwm-best',best)}catch(e){}}hint('Three wrong answers. Tap to restart')}
function tick(){if(!vis||document.hidden||document.body.classList.contains('hushed'))return;const sp=Math.min(2.2,1.1+sc*.025);off+=sp;
 const ink=css('--ink'),pen=css('--pen'),red=css('--red'),hl=css('--hl');
 if(st===1){f++;v+=.16;y+=v;if(y<0){y=0;v=0}if(y>H-9){y=H-9;v=0}
  if(f%50===1){const bad=Math.random()<.3+Math.min(sc,30)*.008;let it;
   if(bad)it={t:BAD[Math.random()*4|0],c:'#dc2626',bad:1};
   else{const m=TOOLS.filter(z=>!got.has(z[0])),p=m.length&&Math.random()<.7?m:TOOLS,z=p[Math.random()*p.length|0];it={t:z[0],c:z[1]}}
   it.w=it.t.length*4+3;it.h=9;it.x=W;it.y=6+Math.random()*(H-21);items.push(it)}
  items.forEach(i=>i.x-=sp);items=items.filter(i=>i.x>-24&&!i.done);
  trail.push({x:28,y:y+2+Math.random()*3,vy:(Math.random()-.5)*.4,a:.85,c:f%3});trail.forEach(t=>{t.x-=sp;t.y+=t.vy;t.a-=.035});trail=trail.filter(t=>t.a>0);
  items.forEach(i=>{if(i.x<40&&i.x+i.w>31&&i.y<y+7&&i.y+i.h>y){if(i.bad){if(st===1)ask(i)}else{i.done=1;sc++;got.add(i.t);if(got.size===5){sc+=5;got.clear();hint('★ Analyst unlocked! +5 ★')}slots()}}})}
 else if(st===0)y=40+Math.sin(Date.now()/300)*5;
 x.clearRect(0,0,W,H);
 // stars drifting past, and a bar chart on the horizon
 const tn=Date.now();x.fillStyle=ink;GS.forEach(s=>{x.globalAlpha=s.a*(.55+.45*Math.sin(tn/s.t+s.p));x.fillRect((((s.x-off*s.d)%W)+W)%W|0,s.y,1,1)});
 const sh=off*.25,bi=Math.floor(sh/16);x.fillStyle=pen;
 for(let k=0;k<15;k++){const px=Math.round(k*16-sh%16),r=(k+bi)*7919%11,hh=7+r*2;x.globalAlpha=.16;x.fillRect(px,H-hh,12,hh);x.globalAlpha=.6;x.fillRect(px,H-hh,12,1);x.fillStyle=hl;x.globalAlpha=.52;for(let a=0;a<3;a++){x.fillRect(px+2+3*a,H-hh+4,1,1)}x.fillStyle=pen}
 x.globalAlpha=.7;x.fillStyle=ink;x.fillRect(0,H-1,W,1);
 const TC=[hl,pen,red];trail.forEach(t=>{x.globalAlpha=t.a;x.fillStyle=TC[t.c];x.fillRect(t.x|0,t.y|0,1,1)});x.globalAlpha=1;
 items.forEach(i=>{x.fillStyle=i.c;x.fillRect(i.x|0,i.y|0,i.w,i.h);if(i.bad){x.fillStyle=ink;x.fillRect(i.x|0,i.y|0,1,1);x.fillRect((i.x+i.w-1)|0,(i.y+i.h-1)|0,1,1)}txt(i.t,(i.x+2)|0,(i.y+2)|0,'#fff')});
 const bd=st===2?'#dc2626':pen,fy=y|0;
 {x.fillStyle=Math.random()<.5?hl:red;x.fillRect(28,fy+2,2,3);x.globalAlpha=.7;x.fillStyle=red;x.fillRect(26-(Math.random()*2|0),fy+3,2,1);x.globalAlpha=1}
 RK.forEach((r,ry)=>{for(let rx=0;rx<10;rx++){const ch=r[rx];if(ch==='.')continue;x.fillStyle=(ch==='b'?bd:ch==='f'?red:hl);x.fillRect(30+rx,fy+ry,1,1)}});
 $('#score').textContent='Score '+sc+'   '+heart()+'   Best '+best}
cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.focus({preventScroll:true});flap()});
cv.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();flap()}});
if('IntersectionObserver' in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(cv);
reset();setInterval(tick,16)});

// ---- bell curve on the Maths card
run('bell',()=>{const cv=$('#bell'),x=cv.getContext('2d');let vis=true;
if('IntersectionObserver' in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(cv);
function draw(t){requestAnimationFrame(draw);if(!vis||document.hidden||document.body.classList.contains('hushed'))return;const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
const cs=getComputedStyle(cv),acc=cs.getPropertyValue('--bc-acc').trim()||'#ffe85a',ink=cs.getPropertyValue('--bc-ink').trim()||'#fff',mut=cs.getPropertyValue('--bc-mut').trim()||'#ccc',f=u=>Math.exp(-u*u/2),X=u=>w/2+u*w/7.5,Y=v=>h-18-v*(h-34);
const sw=RM?1:Math.sin(t/1400)*1.6+.3;
x.beginPath();x.moveTo(X(-3.5),Y(0));for(let u=-3.5;u<=sw;u+=.04)x.lineTo(X(u),Y(f(u)));x.lineTo(X(sw),Y(0));x.closePath();const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,acc);g.addColorStop(1,'transparent');x.globalAlpha=.5;x.fillStyle=g;x.fill();x.globalAlpha=1;
x.beginPath();for(let u=-3.5;u<=3.5;u+=.04)x[u===-3.5?'moveTo':'lineTo'](X(u),Y(f(u)));x.strokeStyle=ink;x.lineWidth=2;x.stroke();
x.fillStyle=mut;x.font='10px IBM Plex Mono, monospace';x.textAlign='center';[-3,-2,-1,0,1,2,3].forEach(k=>{x.fillRect(X(k),Y(0),1,4);x.fillText(k?k+'σ':'μ',X(k),h-3)});x.fillRect(X(-3.5),Y(0),X(3.5)-X(-3.5),1);
x.strokeStyle=acc;x.lineWidth=1.5;x.setLineDash([3,3]);x.beginPath();x.moveTo(X(sw),Y(0));x.lineTo(X(sw),Y(f(sw))-6);x.stroke();x.setLineDash([]);
const cdf=u=>{let s=0;for(let z=-4;z<u;z+=.01)s+=f(z)*.01;return s/Math.sqrt(2*Math.PI)};x.fillStyle=acc;x.textAlign='left';x.font='600 12px IBM Plex Mono, monospace';x.fillText('P(Z < '+sw.toFixed(2)+') = '+(cdf(sw)*100).toFixed(1)+'%',4,14)}
requestAnimationFrame(draw)});

// ---- ribbons
run('ribbons',()=>{const rib=(id,arr)=>{$(id).innerHTML=Array(2).fill(arr.map((a,k)=>'<span class="it"><span class="w'+(k%2?' o':'')+'">'+a[0]+'</span><span class="c">'+a[1]+'</span></span><span class="st">'+(k%2?'✦':'+')+'</span>').join('')).join('')};
rib('#tk',[['Excel','=XLOOKUP()'],['Light GBM','.fit()'],['Statistics','μ · σ · p&lt;0.05'],['DAX','CALCULATE()'],['Pie Charts','plt.pie()'],['SQL','GROUP BY'],['Power BI','.pbix'],['Python','df.groupby()']]);
rib('#tk2',[['Pivot Tables','Σ values'],['Regression','ŷ = βx + ε'],['Deep Learning','layers.Dense()'],['Time Intelligence','DATESYTD()'],['Probability','P(A|B)'],['Window Functions','OVER()'],['PostgreSQL','WITH cte AS'],['Machine Learning','.fit()']])});

// ---- the 365 register
run('heatmap',()=>{const hm=$('#hm');for(let n=0;n<365;n++){const e=document.createElement('i'),r=Math.abs(Math.sin(n*12.9898)*43758.5453)%1;if(r>.85)e.dataset.c='a';else if(r>.6)e.dataset.c='h';hm.appendChild(e)}
let started=0;const fill=()=>{if(started)return;started=1;let c=0;[...hm.children].forEach((e,k)=>setTimeout(()=>{e.className='on '+(e.dataset.c||'');$('#hmc').textContent=++c},RM?0:k*4))};
if('IntersectionObserver' in window)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){fill();o.disconnect()}},{threshold:.2}).observe($('#videos'));else fill()});

// ---- tap the sky in the hero to add stars; the page fits a least-squares line through them
run('plot',()=>{const hero=$('.plotbox'),svg=$('#plot'),pad=$('#pad'),clr=$('#plotClear'),fo=$('#fitout'),G=24;let pts=[],touched=false;
function draw(fresh){const W=hero.offsetWidth,H=hero.offsetHeight;svg.setAttribute('viewBox','0 0 '+W+' '+H);let h='',out='';
 if(pts.length>1){const u=pts.map(p=>({x:p.x/G,y:(H-p.y)/G})),n=u.length,mx=u.reduce((s,p)=>s+p.x,0)/n,my=u.reduce((s,p)=>s+p.y,0)/n;let sxx=0,sxy=0,syy=0;
  u.forEach(p=>{sxx+=(p.x-mx)*(p.x-mx);sxy+=(p.x-mx)*(p.y-my);syy+=(p.y-my)*(p.y-my)});
  if(sxx>.05){const b=sxy/sxx,a=my-b*mx,r=syy>.05?sxy/Math.sqrt(sxx*syy):0,Y=px=>H-(a+b*px/G)*G;
   const xs=pts.map(p=>p.x),x0=Math.max(0,Math.min(...xs)-46),x1=Math.min(W,Math.max(...xs)+46);
   h+='<line class="fit" x1="'+x0.toFixed(1)+'" y1="'+Y(x0).toFixed(1)+'" x2="'+x1.toFixed(1)+'" y2="'+Y(x1).toFixed(1)+'"/>';
   out='y = '+b.toFixed(2)+'x '+(a<0?'−':'+')+' '+Math.abs(a).toFixed(1)+(n>2?'<br>r = '+r.toFixed(2)+',  n = '+n:'')}}
 pts.forEach((p,k)=>{const last=k===pts.length-1;h+='<g class="pt'+(fresh&&last?' new':'')+'" transform="translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+')"><path d="M0-10 2.3-2.3 10 0 2.3 2.3 0 10-2.3 2.3-10 0-2.3-2.3Z"/>'+(last&&p.u?'<text x="12" y="-10">('+Math.round(p.x/G)+', '+Math.round((H-p.y)/G)+')</text>':'')+'</g>'});
 if(touched&&pts.length===1)out='one star so far.<br>tap again';
 svg.innerHTML=h;fo.innerHTML=out;clr.hidden=!touched}
function seed(now){const pr=pad.getBoundingClientRect(),hr=hero.getBoundingClientRect();if(!pr.width||touched)return;pts=[];
 [[.14,.84],[.3,.6],[.47,.63],[.63,.36],[.8,.3]].forEach((q,k)=>{const add=()=>{if(touched)return;pts.push({x:pr.left-hr.left+pr.width*q[0],y:pr.top-hr.top+pr.height*q[1]});draw(!now)};now?add():setTimeout(add,k*240)})}
hero.addEventListener('click',e=>{if(e.target.closest('a,button,canvas,input,.timer,.fitout,h1 span,p'))return;if(String(getSelection()).length)return;
 const r=hero.getBoundingClientRect();if(!touched){touched=true;pts=[]}pts.push({x:e.clientX-r.left,y:e.clientY-r.top,u:1});if(pts.length>14)pts.shift();draw(true)});
clr.onclick=()=>{touched=false;pts=[];draw();seed(true)};
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{touched?draw():seed(true)},150)});
whenGo(()=>setTimeout(()=>seed(RM),RM?0:1900))});

// ---- sticky-note data tips
run('tips',()=>{const T=[[0,"COALESCE(col, 0) turns a dark NULL into a friendly zero."],[0,"XLOOKUP can look left. VLOOKUP never could."],[0,"df.describe() shows a whole dataset at a glance."],[0,"CALCULATE() is the DAX function that rewrites filter context."],[0,"ROW_NUMBER() OVER (PARTITION BY …) ranks rows without losing any of them."],[0,"When outliers show up, trust the median over the mean."],[0,"Ctrl + T turns an Excel range into a Table. Instant superpowers."],[0,"Use a CTE to break a monster query into small, friendly steps."],[0,"Clean your data before the stakeholders arrive, not after."],[1,"SELECT * on a 10-million-row table. Name your columns."],[1,"A JOIN with no ON clause. The rows multiply fast."],[1,"Merged cells in a dataset. Nobody can sort that."],[1,"Correlation ≠ causation. Keep it out of your report."],[1,"#DIV/0! hides in every empty denominator."]];
const b=$('#tip'),n=$('#note');let hd,last=-1;
b.onclick=()=>{let k;do k=Math.random()*T.length|0;while(k===last);last=k;n.classList.remove('on');void n.offsetWidth;
 n.innerHTML='<b class="'+(T[k][0]?'bad':'')+'">'+(T[k][0]?'Careful!':'Pro tip')+'</b>'+esc(T[k][1]);n.style.rotate=(Math.random()*5-2.5).toFixed(1)+'deg';n.classList.add('on');b.classList.remove('hint');
 clearTimeout(hd);hd=setTimeout(()=>n.classList.remove('on'),6500)};
setTimeout(()=>b.classList.add('hint'),3400);setTimeout(()=>b.classList.remove('hint'),9400)});

// ---- the membership globe: a line from home to every country where YouTube sells channel memberships.
//      Tap it to open it big, drag to spin it. Its settings are under "globe" in the EDIT ZONE.
run('globe',()=>{
const cfg=SITE.globe||{},D=Math.PI/180,TAU=Math.PI*2,rnd=Math.random;
const num=(v,d)=>isFinite(parseFloat(v))?parseFloat(v):d,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const homeFull=String(cfg.home||'Chhattisgarh, India').trim()||'Home',hla=num(cfg.lat,21.25),hlo=num(cfg.lon,81.63);
const vec=(la,lo)=>{const c=Math.cos(la*D);return [c*Math.sin(lo*D),Math.sin(la*D),c*Math.cos(lo*D)]},HV=vec(hla,hlo);

// Countries and regions where viewers can buy a channel membership.
// Source: YouTube Help, "Pricing for channel memberships" (support.google.com/youtube/answer/9355861), read on 14 November 2026.
// Not on YouTube's list, so they get no line: Pakistan, Bangladesh, Nepal, Sri Lanka, Russia, China and others.
// Each entry is  Country|latitude|longitude  and, for an extra city in the same country, |Label
const ALIAS={usa:'united states',us:'united states',america:'united states',uk:'united kingdom',britain:'united kingdom',england:'united kingdom',uae:'united arab emirates',turkiye:'turkey','türkiye':'turkey',korea:'south korea',czechia:'czech republic',bosnia:'bosnia & herzegovina',macedonia:'north macedonia'};
const skip=(cfg.skip||[]).map(s=>{s=String(s).trim().toLowerCase();return ALIAS[s]||s});
const P=('Algeria|36.75|3.06;American Samoa|-14.28|-170.7;Argentina|-34.6|-58.38;Aruba|12.52|-70.03;Australia|-33.87|151.21|Sydney, Australia;Australia|-37.81|144.96|Melbourne, Australia;Australia|-31.95|115.86|Perth, Australia;'
 +'Austria|48.21|16.37;Bahrain|26.22|50.58;Belarus|53.9|27.57;Belgium|50.85|4.35;Bermuda|32.3|-64.78;Bolivia|-16.5|-68.15;Bosnia & Herzegovina|43.86|18.41;Brazil|-23.55|-46.63|São Paulo, Brazil;Brazil|-22.91|-43.17|Rio de Janeiro, Brazil;'
 +'Bulgaria|42.7|23.32;Canada|43.65|-79.38|Toronto, Canada;Canada|49.28|-123.12|Vancouver, Canada;Cayman Islands|19.3|-81.38;Chile|-33.45|-70.67;Colombia|4.71|-74.07;Costa Rica|9.93|-84.08;Croatia|45.81|15.98;Cyprus|35.17|33.36;'
 +'Czech Republic|50.08|14.44;Denmark|55.68|12.57;Dominican Republic|18.47|-69.9;Ecuador|-0.18|-78.47;Egypt|30.04|31.24;El Salvador|13.69|-89.22;Estonia|59.44|24.75;Finland|60.17|24.94;France|48.86|2.35;French Guiana|4.92|-52.31;'
 +'French Polynesia|-17.54|-149.57;Germany|52.52|13.4;Greece|37.98|23.73;Guadeloupe|16.24|-61.53;Guam|13.44|144.79;Guatemala|14.63|-90.51;Honduras|14.07|-87.19;Hong Kong|22.32|114.17;Hungary|47.5|19.04;Iceland|64.15|-21.94;'
 +'India|28.61|77.21|Delhi, India;India|19.08|72.88|Mumbai, India;India|12.97|77.59|Bengaluru, India;India|17.39|78.49|Hyderabad, India;India|13.08|80.27|Chennai, India;India|22.57|88.36|Kolkata, India;India|18.52|73.86|Pune, India;'
 +'India|23.02|72.57|Ahmedabad, India;India|26.91|75.79|Jaipur, India;India|26.85|80.95|Lucknow, India;India|25.59|85.14|Patna, India;India|23.26|77.41|Bhopal, India;India|26.14|91.74|Guwahati, India;India|9.93|76.27|Kochi, India;'
 +'Indonesia|-6.21|106.85;Ireland|53.35|-6.26;Israel|32.09|34.78;Italy|41.9|12.5;Japan|35.68|139.69;Jordan|31.95|35.93;Kenya|-1.29|36.82;Kuwait|29.38|47.98;Latvia|56.95|24.11;Lebanon|33.89|35.5;Liechtenstein|47.14|9.52;'
 +'Lithuania|54.69|25.28;Luxembourg|49.61|6.13;Malaysia|3.14|101.69;Malta|35.9|14.51;Mexico|19.43|-99.13;Morocco|33.57|-7.59;Netherlands|52.37|4.9;New Zealand|-36.85|174.76;Nicaragua|12.11|-86.24;Nigeria|6.52|3.38;'
 +'North Macedonia|42|21.43;Northern Mariana Islands|15.18|145.75;Norway|59.91|10.75;Oman|23.59|58.41;Panama|8.98|-79.52;Papua New Guinea|-9.44|147.18;Paraguay|-25.26|-57.58;Peru|-12.05|-77.04;Philippines|14.6|120.98;'
 +'Poland|52.23|21.01;Portugal|38.72|-9.14;Puerto Rico|18.47|-66.11;Qatar|25.29|51.53;Romania|44.43|26.1;Saudi Arabia|24.71|46.68;Senegal|14.72|-17.47;Serbia|44.79|20.45;Singapore|1.35|103.82;Slovakia|48.15|17.11;'
 +'Slovenia|46.06|14.51;South Africa|-26.2|28.05;South Korea|37.57|126.98;Spain|40.42|-3.7;Sweden|59.33|18.07;Switzerland|47.38|8.54;Taiwan|25.03|121.57;Thailand|13.76|100.5;Turkey|41.01|28.98;'
 +'Turks and Caicos Islands|21.69|-71.8;U.S. Virgin Islands|18.34|-64.93;Uganda|0.35|32.58;Ukraine|50.45|30.52;United Arab Emirates|25.2|55.27;United Kingdom|51.51|-0.13;United States|40.71|-74.01|New York, USA;'
 +'United States|37.77|-122.42|San Francisco, USA;United States|41.88|-87.63|Chicago, USA;United States|29.76|-95.37|Houston, USA;Uruguay|-34.9|-56.16;Vietnam|10.82|106.63')
 .split(';').map(s=>{const a=s.split('|'),v=vec(+a[1],+a[2]);return {c:a[0],l:a[3]||a[0],v,km:Math.round(Math.acos(clamp(v[0]*HV[0]+v[1]*HV[1]+v[2]*HV[2],-1,1))*637.1)*10}})
 .filter(p=>skip.indexOf(p.c.toLowerCase())<0);
const N=new Set(P.map(p=>p.c)).size;

// the words around the globe
$('#reachRows').textContent=N+' rows';$('#reachFrom').textContent='taught from '+homeFull;$('#reachHome').textContent=homeFull;
$('#gmHome').textContent=homeFull;$('#gmTitle').textContent=homeFull+' to the world';$('#gmCount').textContent=N+' locations';
// {dates} in the line: the same day last month up to yesterday, worked out in IST
const nI=new Date(Date.now()+OFF),yI=nI.getUTCFullYear(),mI=nI.getUTCMonth(),dI=nI.getUTCDate(),
 dFrom=new Date(Date.UTC(yI,mI-1,Math.min(dI,new Date(Date.UTC(yI,mI,0)).getUTCDate()))),dTo=new Date(Date.UTC(yI,mI,dI-1)),dm=d=>d.getUTCDate()+' '+MON[d.getUTCMonth()].slice(0,3);
const line=String(cfg.line==null?'':cfg.line).replace(/\{dates\}/gi,dm(dFrom)+' to '+dm(dTo)).trim(),lm=line.match(/^(\S*\d\S*)\s+(.+)$/);
$('#reachN').innerHTML=(line?'<div>'+(lm?'<b>'+esc(lm[1])+'</b><span>'+esc(lm[2])+'</span>':'<span style="font-size:1.15rem;font-weight:650;color:var(--head);max-width:22ch">'+esc(line)+'</span>')+'</div>':'')
 +'<div><b>'+N+'</b><span>locations from where you can join</span></div>';

// The land: a 360 x 180 grid (1 degree squares) stored as run lengths. It was drawn for this page, so no map file has to load.
const LAND='_nCHvJZIfiJdCyB2IaC0BiBEqCFiFXFyBcPmCJhFUC2BdLsCGlFOE3BgBGzCDkEGDDJDEBELIzB0DPkEKDFFNTqBtCDbZYM4CDGDUKXmBrCDcbYK4CHQECGBMUkBrCCahBHGqDHBVCEBPTiBqCENECFCvBLG5CEDUCDERRhBqCFKGBIBvBBUwBNTCJQGEF'
 +'TOgBsBJYBLGB2CjBcBRCPDIGDELPcpBQbEDGBpDBDKzBCEDCHJDFGIObqBXEDFDBSBvDK0CIJKXtBbDDBuEFrBDlBJLIURCccBBBxEDtBDhBBEFKCDJQNKaLCKFsEFCHuCBGDNNNQJZKDLCtETpCDGIIOKTEaMC9EQ2BBSOBICRIwBMD-EPzBDTPHWHvBM'
 +'EpECPUQC1BQIYDwBNEJB8DGKaJCBKuBQJDClCOFjEFEkBGQsBQP6BCJDCGH2DQFnBDBCQrBPQ4BELBCFFBB0DRGlBCXvBLQ3BEKDCDF2DRHiBDaxBHS2BEKGH0DSIiCxBCWxBDCEIDBBD4DTHhCCBfBQDXuBECEGnEBBNEkCBCeBQDXuBEBHCrENDpCeBQ'
 +'BXvBBEGCqEBBNCqClCBCzBECsEBC5C8BJE0BBBtEBC7C9BFGwBxECB8CjBFUGGyBuEDB9C8BDB6BnBBMD2CDC8ClBBCDV7BfDCCKG1CiDkBCDCOBD-BOCOFBDJE1CGC8CkBBEBMEB4BGBJDECNLID0CGF5ClBBGBJ-BMGBBEDKNHFuCJE8C2B9BMJEDKCF'
 +'FIEtCKB_CyBhCKHCFDBFCYDkCBHLC-CyBhCJICGBDDDYDiCCCCDMC-CxBiCJQBEDDWFgCHEKD_CwBiCIODFCEXEkCEDJDhDuBmCCFKSCB6CEEGFiDuBlCRNCHBC0CGDEIjDsBlCSZ0CLGpDnBnCUX2CJEtDlBnCYFEL2CJCvDkBnCaEHEBC4CIBxDCBgBn'
 +'CkE6DCBTBEFDnC6BCoC7DCBQNDkC9BCnC7DDBOODiCwBBODlC-DBCNPCiCwBCOEBC_BgEBCMQBhCyBCPDBC9BhECCLxCzBCPCDKzBCC_DBDJyC0BCVJxBDCkEIOG9B1BDVJuBFBmEIICHE7B2BCUKUDUuEJGEJD6B2BDTOOFPhDByBJFEOE1B1BERPNHND'
 +'CxEJBGKBEECByB2BDQQLKMDBLBoEOoC3BDORKLNNCrELnC4BEKUJMOMCwEKjC5BDJWHRLLCyEJiC6BCHYGSLLDzEHiC7BBEbGSLLBBC1EDjC8BgBFSCBIlFCKF1B8BFCYFSCDGNE0EDHKCCvBiCZESBFELBCCBB1EDCBDEBKvBhCZDBBRBGCLBGB2EEBTv'
 +'B_BbBCBRCRBFD5EBCTvB-BeCRCVF7EVuB8BfCSCOCGC8EYsBKFsBzBDMEkFarBBNqBwBCCDLEkFb9BlBxBDCDJFkFc8BkBzBEBCHHjFd8BjB2BDBBFKFBCC3Ee7BjB3BEGJDECC2EhB5BXCJ5BEFJhFkB2BXCI7BDGHCEIDxEmB1Bf8BEFHCDKDBFqEqBy'
 +'Bd-BEFCBCDBBCFCCMnEsBwBd_BDNEMKGB_DuBvBbhCCgBIDD_DuBvBbiCDeKkEtBwBbiCIYKlEsBwBbpCKPGCClErBxBbrDDkEqByBatDBkEpBzBblDBsEnBzBcIBxCGFCrEnBzBcHCwCGFDsElBzBdHCrCDBHFDtEkBzBdFFqCMEEuEiBzBcEGqCODFuE'
 +'hBzBaGGoCYfBvDgBzBZHFpCZvEe1BXIFoCbuEe1BWJFkCgBPB9Dd3BVIFjCjBPB8Dd3BVIFiClBqEa7BWIEiClBqEY-BUJDjCmBpEX_BSMBjCoBoEX_BSwCoBoEXgCRxCnBoEWhCQyCoBnEVjCPzCnBnEVjCO0CmBnEVlCM1CmBnEUmCL3CKISoETnCJ4C'
 +'JLRoESpCD9CEQBBOoEQjGNWBxDQkGLYBvDRlGKYCuDQoGCBCbEsDMsHDtDMtHCtDJyGDYCBBuDKxGDXDwDJzGCVExDJpHExDIqHEyDIrHCyDK-KJ_KIgLIhLGID3KHjLFlLFkLDtlDEhLFiLFuDHfeGQ6EGqDTRhCyEGnDeEtCqEJ0CnEhEM3BpF6DOwB2'
 +'FsDWsB6F3CrBpB8F9BlCnB9F1BwCjB_FvB5CdjGkBsDRoGOgnE';
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',M=new Uint8Array(64800);
{let p=0,v=0,sh=0,on=0;for(let i=0;i<LAND.length;i++){const d=AB.indexOf(LAND[i]);v|=(d&31)<<sh;if(d&32)sh+=5;else{if(on)M.fill(1,p,p+v);p+=v;on^=1;v=0;sh=0}}}
const dl=[];
for(let la=-89.2,row=0;la<89.5;la+=1.55,row++){const n=Math.max(1,Math.round(360*Math.cos(la*D)/1.55));
 for(let k=0;k<n;k++){const lo=-180+360*(k+(row&1?.5:0))/n;if(M[Math.min(179,Math.floor(90-la))*360+Math.min(359,Math.floor(lo+180))]){const v=vec(la,lo);dl.push(v[0],v[1],v[2])}}}
const DOT=new Float32Array(dl),ND=DOT.length/3;

const TH={dark:{glow:'96,126,255',ga:.5,s0:'#2437a6',s1:'#101b60',s2:'#070c30',dot:'#b9c8ff',arc:'255,228,92',head:'#fff',home:'#ff6b5e',core:'#ffe45c',txt:'#f3f6ff',halo:'rgba(6,10,34,.82)',rim:'rgba(143,167,255,.55)'},
 light:{glow:'26,59,214',ga:.26,s0:'#ffffff',s1:'#eef1ff',s2:'#cdd6ff',dot:'#1a3bd6',arc:'220,47,38',head:'#1a3bd6',home:'#dc2f26',core:'#ffe85a',txt:'#151f63',halo:'rgba(255,255,255,.88)',rim:'rgba(26,59,214,.5)'}};
Object.assign(TH.dark,{glow:'62,159,255',s0:'#29559b',s1:'#1a2c6a',s2:'#060b23',dot:'#bfe1ff',arc:'119,240,255',core:'#ffcf85',rim:'#b7d4ff99'});
let C=TH.dark;const theme=()=>{C=TH[document.documentElement.dataset.theme==='dark'?'dark':'light']};

// view: centre longitude (ry) and latitude (rx) in radians, drag momentum, the animation clock, and what is on the globe right now
let ry=(hlo-24)*D,rx=.33,vy=0,vx=0,drag=false,dragged=false,idle=0,T=0,last=0,next=200,open=false,closing=0,vis=false,back=null;
const arcs=[],rips=[],labs=[],feed=[];let feedAt=-9e9;
const small={cv:$('#globe'),big:false},large={cv:$('#gmCv'),big:true};small.x=small.cv.getContext('2d');large.x=large.cv.getContext('2d');
const gm=$('#gm'),st=$('#gmStage'),btn=$('#globeBtn');

const front=p=>{const z1=p.v[0]*Math.sin(ry)+p.v[2]*Math.cos(ry);return p.v[1]*Math.sin(rx)+z1*Math.cos(rx)>-.05};
// choose a place that has no line right now, mostly from the side of the globe that faces the viewer
function pick(){const free=P.filter(p=>!p.on);if(!free.length)return null;const f=free.filter(front),b=free.filter(p=>!front(p)),pool=f.length&&(rnd()<.8||!b.length)?f:b;return pool[rnd()*pool.length|0]}
// one line: a great-circle path from home to the place, lifted off the surface in the middle
function mkArc(p,still){if(!p)return null;const d=Math.acos(clamp(HV[0]*p.v[0]+HV[1]*p.v[1]+HV[2]*p.v[2],-1,1));if(d<.02||d>3.1)return null;
 const n=Math.max(10,Math.ceil(d/.045)),h=.045+.3*d/Math.PI,s=Math.sin(d),pts=new Float32Array((n+1)*3);
 for(let i=0;i<=n;i++){const t=i/n,a=Math.sin((1-t)*d)/s,b=Math.sin(t*d)/s,r=1+h*Math.sin(Math.PI*t);
  pts[i*3]=(a*HV[0]+b*p.v[0])*r;pts[i*3+1]=(a*HV[1]+b*p.v[1])*r;pts[i*3+2]=(a*HV[2]+b*p.v[2])*r}
 p.on=true;return {p,pts,n,still:!!still,t0:T,dur:650+1500*d/Math.PI,hold:3200,out:500+800*d/Math.PI,hit:false}}
function showFeed(fresh){const n=innerWidth<=860?4:6;$('#gmFeed').innerHTML=feed.slice(0,n).map((p,i)=>'<li'+(fresh&&!i?' class="new"':'')+'><i></i><span>'+esc(p.l)+'</span><em>'+p.km.toLocaleString('en-US')+' km</em></li>').join('')}
// when a line lands: a ring, sometimes its name (not for places right next to home, and never more names than fit), and one new row in the list about once a second
function landed(a){a.hit=true;if(!a.still)rips.push({v:a.p.v,t0:T});if(a.p.km>=720&&labs.length<(open?7:4))labs.push({p:a.p,t0:T,still:a.still});
 if((a.still||T-feedAt>1100)&&feed.indexOf(a.p)<0){feedAt=T;feed.unshift(a.p);if(feed.length>6)feed.pop();if(open)showFeed(!a.still)}}

function step(dt){
 if(!drag){
  if(vy||vx){ry+=vy*dt;rx+=vx*dt;const k=Math.pow(.92,dt/16);vy*=k;vx*=k;if(Math.abs(vy)+Math.abs(vx)<2e-6)vy=vx=0}
  // turn slowly by itself, and a little faster while home is round the back, so home is in view most of the time
  if(T>idle){ry-=6.2e-5*(1+2.6*(1-Math.cos(ry-hlo*D))/2)*dt;rx+=(.33-rx)*Math.min(1,dt*.0007)}}
 rx=clamp(rx,-1.25,1.25);
 // keep about 50 lines in the air in the big view and 36 in the page (change these two numbers for more or fewer)
 if(P.length&&T>=next&&arcs.length<(open?50:36)){const a=mkArc(pick());if(a)arcs.push(a);next=T+(open?85:125)*(.7+rnd()*.6)}}


function paint(v){const x=v.x,S=v.S,R=v.R,o=S/2,big=v.big,cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx),lw=big?1.7:1.25;
 x.setTransform(v.d,0,0,v.d,0,0);x.clearRect(0,0,S,S);

 // glow round the edge, then the ball itself
 let g=x.createRadialGradient(o,o,R*.86,o,o,R*1.28);g.addColorStop(0,'rgba('+C.glow+','+C.ga+')');g.addColorStop(.4,'rgba('+C.glow+','+(C.ga*.3).toFixed(3)+')');g.addColorStop(1,'rgba('+C.glow+',0)');
 x.fillStyle=g;x.beginPath();x.arc(o,o,R*1.28,0,TAU);x.fill();
 g=x.createRadialGradient(o-R*.42,o-R*.46,R*.04,o,o,R*1.03);g.addColorStop(0,C.s0);g.addColorStop(.55,C.s1);g.addColorStop(1,C.s2);
 x.fillStyle=g;x.beginPath();x.arc(o,o,R,0,TAU);x.fill();
 // land dots, lit from the top left, in five brightness steps
 const B=[new Path2D,new Path2D,new Path2D,new Path2D,new Path2D],dr=R*.0078+.25;
 for(let i=0;i<ND;i++){const X=DOT[i*3],Y=DOT[i*3+1],Z=DOT[i*3+2],z1=X*sy+Z*cy,z2=Y*sx+z1*cx;if(z2<=.02)continue;
  const x1=X*cy-Z*sy,y2=Y*cx-z1*sx,f=(.3+.7*Math.max(0,-.45*x1+.55*y2+.7*z2))*Math.min(1,z2*5),b=B[Math.min(4,f*5|0)],px=o+R*x1,py=o-R*y2,r=dr*(.55+.45*z2);
  b.moveTo(px+r,py);b.arc(px,py,r,0,TAU)}
 x.fillStyle=C.dot;for(let k=0;k<5;k++){x.globalAlpha=[.2,.36,.56,.78,1][k];x.fill(B[k])}
 x.globalAlpha=1;x.strokeStyle=C.rim;x.lineWidth=1;x.beginPath();x.arc(o,o,R,0,TAU);x.stroke();
 // the lines
 x.lineCap='round';x.lineJoin='round';
 for(let k=arcs.length-1;k>=0;k--){const a=arcs[k],e=a.still?1:(T-a.t0)/a.dur,he=ease(clamp(e,0,1)),q=a.still?0:ease(clamp((T-a.t0-a.dur-a.hold)/a.out,0,1));
  if(e>=1&&!a.hit)landed(a);
  if(q>=1){a.p.on=false;arcs.splice(k,1);continue}
  const i0=q*a.n,i1=he*a.n,pt=a.pts;let pen=false,any=false,fx=0,fy=0,lx=0,ly=0,hx=0,hy=0,hv=false;x.beginPath();
  for(let i=Math.floor(i0);i<=a.n+1;i++){const t=clamp(i,i0,i1),j=Math.min(a.n-1,Math.floor(t)),f=t-j,X=pt[j*3]+(pt[j*3+3]-pt[j*3])*f,Y=pt[j*3+1]+(pt[j*3+4]-pt[j*3+1])*f,Z=pt[j*3+2]+(pt[j*3+5]-pt[j*3+2])*f,
    z1=X*sy+Z*cy,x1=X*cy-Z*sy,y2=Y*cx-z1*sx,z2=Y*sx+z1*cx,px=o+R*x1,py=o-R*y2,ok=z2>0||x1*x1+y2*y2>1;
   if(ok){if(pen)x.lineTo(px,py);else x.moveTo(px,py);if(!any){fx=px;fy=py;any=true}lx=px;ly=py}
   pen=ok;if(t>=i1){hx=px;hy=py;hv=ok;break}}
  if(any&&Math.abs(lx-fx)+Math.abs(ly-fy)>1){const gr=x.createLinearGradient(fx,fy,lx,ly);gr.addColorStop(0,'rgba('+C.arc+',.24)');gr.addColorStop(1,'rgba('+C.arc+',1)');
   x.strokeStyle=gr;if(he<1){x.globalAlpha=.2;x.lineWidth=lw*3.4;x.stroke()}   // a soft glow only while the line is still flying
   x.globalAlpha=1-q*.35;x.lineWidth=lw;x.stroke()}
  if(hv){if(he<1){x.globalAlpha=.3;x.fillStyle='rgb('+C.arc+')';x.beginPath();x.arc(hx,hy,lw*3.2,0,TAU);x.fill();x.globalAlpha=1;x.fillStyle=C.head;x.beginPath();x.arc(hx,hy,lw*1.3,0,TAU);x.fill()}
   else{x.globalAlpha=1-q;x.fillStyle='rgb('+C.arc+')';x.beginPath();x.arc(hx,hy,lw*1.6,0,TAU);x.fill()}}
  x.globalAlpha=1}
 // a ring where each line lands
 for(let k=rips.length-1;k>=0;k--){const r=rips[k],ag=(T-r.t0)/1100;if(ag>=1){rips.splice(k,1);continue}
  const X=r.v[0],Y=r.v[1],Z=r.v[2],z1=X*sy+Z*cy,z2=Y*sx+z1*cx;if(z2<.05)continue;
  x.strokeStyle='rgba('+C.arc+','+((1-ag)*.9).toFixed(3)+')';x.lineWidth=lw;x.beginPath();x.arc(o+R*(X*cy-Z*sy),o-R*(Y*cx-z1*sx),R*(.012+.075*ag),0,TAU);x.stroke()}
 // names. Home's name is placed first, then the newest landings; a name that would cover another one is left out
 const fsL=Math.round(clamp(R*.04,11,13)),fsH=Math.round(clamp(R*.058,14,19)),box=[],fL='600 '+fsL+'px "IBM Plex Mono", ui-monospace, Menlo, monospace',fH='700 '+fsH+'px Kalam, "Bradley Hand", "Segoe Print", cursive';
 const hz1=HV[0]*sy+HV[2]*cy,hz=HV[1]*sx+hz1*cx,hpx=o+R*(HV[0]*cy-HV[2]*sy),hpy=o-R*(HV[1]*cx-hz1*sx),hleft=hpx>o+R*.3,htx=hpx+(hleft?-12:12),hty=hpy+fsH*.75+2;
 x.textBaseline='middle';
 if(hz>.03){x.font=fH;const w=x.measureText(homeFull).width;box.push([(hleft?htx-w:htx)-4,hty-fsH*.7,(hleft?htx:htx+w)+4,hty+fsH*.7],[hpx-10,hpy-10,hpx+10,hpy+10])}
 x.font=fL;x.lineWidth=3.5;x.strokeStyle=C.halo;x.fillStyle=C.txt;
 for(let k=labs.length-1;k>=0;k--){const l=labs[k],ag=l.still?.5:(T-l.t0)/2600;if(ag>=1){labs.splice(k,1);continue}
  const X=l.p.v[0],Y=l.p.v[1],Z=l.p.v[2],z1=X*sy+Z*cy,z2=Y*sx+z1*cx;if(z2<.12)continue;
  const px=o+R*(X*cy-Z*sy),py=o-R*(Y*cx-z1*sx),left=px>o+R*.35,tx=px+(left?-9:9),ty=py-9,w=x.measureText(l.p.l).width,a=(left?tx-w:tx)-3,b=ty-fsL*.75,c=(left?tx:tx+w)+3,d=ty+fsL*.75;
  if(box.some(r=>a<r[2]&&c>r[0]&&b<r[3]&&d>r[1]))continue;
  box.push([a,b,c,d]);x.globalAlpha=l.still?1:Math.min(1,ag*7)*Math.min(1,(1-ag)*4);x.textAlign=left?'right':'left';x.strokeText(l.p.l,tx,ty);x.fillText(l.p.l,tx,ty)}
 x.globalAlpha=1;
 // home: two pulsing rings, the dot, the name
 if(hz>.03){
  if(!RM)for(let k=0;k<2;k++){const ph=(T/1700+k*.5)%1;x.strokeStyle=C.home;x.globalAlpha=(1-ph)*.85;x.lineWidth=lw;x.beginPath();x.arc(hpx,hpy,R*(.02+.085*ph),0,TAU);x.stroke()}
  x.globalAlpha=1;x.fillStyle=C.core;x.strokeStyle=C.home;x.lineWidth=big?2.5:2;x.beginPath();x.arc(hpx,hpy,R*.016+2.2,0,TAU);x.fill();x.stroke();
  x.font=fH;x.textAlign=hleft?'right':'left';x.lineWidth=4;x.strokeStyle=C.halo;x.fillStyle=C.txt;x.strokeText(homeFull,htx,hty);x.fillText(homeFull,htx,hty)}
}

const fit=v=>{const s=v.cv.clientWidth;if(!s)return false;const d=Math.min(devicePixelRatio||1,2);if(v.S!==s||v.d!==d){v.S=s;v.d=d;v.cv.width=v.cv.height=Math.round(s*d);v.R=s*.39;v.sh=0}return true};
const cur=()=>open?large:vis?small:null;
const still=()=>{const v=cur();if(v&&fit(v))paint(v)};          // draw one frame (used when motion is switched off on the device)
function frame(t){requestAnimationFrame(frame);const v=cur();if(document.hidden||!v||document.body.classList.contains("hushed")){last=0;return}if(!drag&&t-last<(open?34:60))return;
 const dt=last?Math.min(50,t-last):16;last=t;T+=dt;step(dt);if(fit(v))paint(v)}

// drag to spin (a tap that does not move is left alone, so it can open the globe)
function grab(el,v){let id=null,x0=0,y0=0,px=0,py=0,pt=0,mv=false;
 el.addEventListener('pointerdown',e=>{if(e.button)return;id=e.pointerId;x0=px=e.clientX;y0=py=e.clientY;pt=performance.now();mv=false});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;
  if(!mv){if(Math.hypot(e.clientX-x0,e.clientY-y0)<6)return;mv=drag=true;vy=vx=0;el.classList.add('drag');try{el.setPointerCapture(id)}catch(_){}}
  const now=performance.now(),k=1/(v.R||150),dt=Math.max(4,now-pt),dx=e.clientX-px,dy=e.clientY-py;pt=now;px=e.clientX;py=e.clientY;
  ry-=dx*k;rx=clamp(rx+dy*k,-1.25,1.25);vy=clamp(-dx*k/dt,-.0035,.0035);vx=clamp(dy*k/dt,-.0035,.0035);if(RM)still()});
 const end=e=>{if(e.pointerId!==id)return;id=null;el.classList.remove('drag');if(!mv)return;drag=false;idle=T+2600;if(performance.now()-pt>80)vy=vx=0;dragged=true;setTimeout(()=>{dragged=false},0)};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
grab(btn,small);grab(st,large);

// tap: the globe grows out of its place on the page and comes to the front. Esc, the cross, or a tap outside sends it back.
const fly=()=>{const r=btn.getBoundingClientRect(),m=st.getBoundingClientRect();return 'translate('+(r.left+r.width/2-m.left-m.width/2).toFixed(1)+'px,'+(r.top+r.height/2-m.top-m.height/2).toFixed(1)+'px) scale('+(r.width/m.width).toFixed(4)+')'};
function openG(){if(open)return;back=document.activeElement;open=true;last=0;gm.classList.add('on');showFeed(false);
 if(!RM){st.style.transition='none';st.style.transform='none';st.style.transform=fly();void st.offsetWidth;st.style.transition='';st.style.transform=''}
 btn.classList.add('away');document.documentElement.style.overflow='hidden';setTimeout(()=>$('#gmX').focus({preventScroll:true}),80);if(RM)still()}
function closeG(){if(!open||closing)return;document.documentElement.style.overflow='';gm.classList.remove('on');if(!RM)st.style.transform=fly();
 closing=setTimeout(()=>{closing=0;open=false;last=0;btn.classList.remove('away');st.style.transition='none';st.style.transform='';void st.offsetWidth;st.style.transition='';while(labs.length>3)labs.shift();if(RM)still()},RM?0:430);
 if(back&&back.focus)back.focus({preventScroll:true})}
btn.addEventListener('click',e=>{if(dragged){e.preventDefault();return}openG()});
$('#gmX').addEventListener('click',closeG);
gm.addEventListener('click',e=>{if(e.target===gm||e.target.classList.contains('gm-in'))closeG()});
addEventListener('keydown',e=>{if(!open)return;
 if(e.key==='Escape'){e.preventDefault();closeG()}
 else if(e.key==='Tab'){const f=[...gm.querySelectorAll('button,a[href]')],i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i<0||i===f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}});

theme();
new MutationObserver(()=>{theme();if(RM)still()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(RM)still()},{rootMargin:'0px'}).observe(btn);else vis=true;
if(RM){ // no movement wanted: show a handful of finished lines instead, still draggable
 ['United States','United Kingdom','Germany','United Arab Emirates','Australia','Japan','South Africa'].forEach(c=>{const p=P.find(q=>q.c===c),a=p&&mkArc(p,true);if(a)arcs.push(a)});
 addEventListener('resize',still);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(still);still()}
else requestAnimationFrame(frame)});

// ---- thank-you card. It shows only the real members listed under "thanks" (# 4 of the EDIT ZONE); with no fresh lines there is no card.
//      A line is  "username | plan | date time"  (IST). The "... ago" text is worked out from that time.
run('thanks',()=>{const el=$('#ty'),list=Array.isArray(SITE.thanks)?SITE.thanks:[];if(!list.length)return;
const secs=Math.min(30,Math.max(1.5,parseFloat(SITE.thanksSeconds)||2));
// A name typed with stars is shown exactly as typed. A name typed in full is hidden here as a safety net (Amit -> A***t, rex2231 -> r***x2231).
const mask=n=>{n=String(n==null?'':n).trim().replace(/^@/,'');if(n.indexOf('*')>=0)return n;const c=Array.from(n.split(/\s+/)[0]||'');if(!c.length)return '';
 if(c.length<3)return c[0]+'***';let i=c.length-1;while(i>1&&/\d/.test(c[i]))i--;return c[0]+'***'+c.slice(Math.max(i,2)).join('')};
const when=s=>{const m=String(s==null?'':s).match(/(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T]+(\d{1,2}):(\d{2}))?/);if(!m)return null;
 return {t:Date.UTC(+m[1],m[2]-1,+m[3],m[4]==null?0:+m[4],m[4]==null?0:+m[5])-OFF,day:m[4]==null}};   // the time is read as IST
const ago=o=>{const ms=Date.now()-o.t;if(o.day)return ms<864e5?'today':'yesterday';const m=Math.floor(ms/6e4);if(m<1)return 'just now';if(m<60)return m+(m===1?' min ago':' mins ago');
 const h=Math.floor(m/60);return h<24?h+(h===1?' hour ago':' hours ago'):'1 day ago'};
const read=o=>{let n,p,w;if(typeof o==='string'){const a=o.split('|');n=a[0];p=a[1];w=a[2]}else if(o){n=o.name;p=o.plan;w=o.when}
 const t=when(w);p=String(p==null?'':p).trim();return t&&{n:mask(n),p:p.charAt(0).toUpperCase()+p.slice(1),t:t.t,day:t.day}};
// only lines from the last 2 days, newest first; a date in the future is ignored
const fresh=()=>list.map(read).filter(o=>o&&o.n&&Date.now()>=o.t&&Date.now()-o.t<1728e5).sort((a,b)=>b.t-a.t);
el.innerHTML='<div class="ty-in"></div><button aria-label="Hide this card">×</button>';
let L=[],i=0,off=false,tm;
el.querySelector('button').onclick=()=>{off=true;clearTimeout(tm);el.classList.remove('on')};
function start(){if(off)return;L=fresh();i=0;if(L.length)next();else tm=setTimeout(start,60000)}   // nothing fresh right now: look again in a minute
function next(){if(off)return;
 if(i>=L.length){el.classList.remove('on');tm=setTimeout(start,12000);return}                      // end of the list: rest, then go round again with fresh times
 const o=L[i++],d=document.createElement('div');d.className='ty-in';
 d.innerHTML='<b>Thank you!</b><span>YouTube username <i>'+esc(o.n)+'</i> joined the '+(o.p?esc(o.p)+' ':'')+'membership</span><small>'+ago(o)+'</small>';
 el.replaceChild(d,el.firstChild);el.classList.add('on');tm=setTimeout(next,(L.length===1?4:secs)*1000)}
whenGo(()=>{tm=setTimeout(start,4000)})});

// ---- scrolling: margin-line progress, current section in the nav, red-pen marks
run('scroll',()=>{const m=$('#prog'),f=()=>m.style.setProperty('--p',Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)).toFixed(4));
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()});
run('spy',()=>{if(!('IntersectionObserver' in window))return;const map={};$$('#links a[href^="#"]').forEach(a=>map[a.getAttribute('href').slice(1)]=a);
const io=new IntersectionObserver(es=>es.forEach(e=>{const a=map[e.target.id];a&&a.classList.toggle('cur',e.isIntersecting)}),{rootMargin:'-42% 0px -55% 0px'});
Object.keys(map).forEach(id=>{const s=document.getElementById(id);s&&io.observe(s)})});
run('ink',()=>{const all=$$('[data-draw]');if(!('IntersectionObserver' in window)){all.forEach(e=>e.classList.add('seen'));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.5});all.forEach(e=>io.observe(e))});

// -------- 3D flight experiment --------
const tau27=Math.PI*2;
function ray27(ctx,x1,y1,x2,y2,width,col,alpha){
 ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()
}
function dot27(ctx,x,y,size,col,alpha){
 ctx.globalAlpha=alpha;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,size,0,tau27);ctx.fill()
}
function glow27(g,x,y,r,color,a){
 const s=g.createRadialGradient(x,y,0,x,y,r);
 s.addColorStop(0,color);s.addColorStop(.25,color+'55');s.addColorStop(1,color+'00');
 g.fillStyle=s;g.globalAlpha=a;g.fillRect(x-r,y-r,2*r,2*r)
}
function fill27(cv){
 let d=Math.min(devicePixelRatio||1,cv.clientWidth>1000?1.5:2);
 let w=cv.clientWidth,h=cv.clientHeight;
 cv.width=Math.round(w*d);cv.height=Math.round(h*d);
 const ctx=cv.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.lineCap='round';
 return [ctx,w,h]
}
function shell27(count){
 const pts=[];
 for(let i=0;i<count;i++){
  const y=(i+.5)/count*2-1,a=i*2.399963,r=Math.sqrt(1-y*y),m=i%5?.86+.15*Math.random():.4+.34*Math.random();
  pts.push([m*r*Math.cos(a),m*y,m*r*Math.sin(a),Math.random()])
 }
 return pts
}
const sphere27=shell27(128);
const colors27=[['#ffae54','#ffe4a6'],['#aa66ff','#ffbcff'],['#ff6ba5','#ffd6ae'],['#679eff','#a5fcff']];
function flare27(g,x,y,u,sz,idx,rot=0,fall=.37,drift=0){
 if(u<0||u>1.42)return;
 const [a,b]=colors27[idx%4],s=Math.sin(rot),c=Math.cos(rot);
 const h=1-Math.exp(-u*3.3),u0=Math.max(0,u-.165),h0=1-Math.exp(-u0*3.3),h1=(h+h0)*.5,dim=Math.min(1,(1.42-u)*2.0);
 g.save();g.globalCompositeOperation='lighter';
 glow27(g,x,y,sz*.95,a,.22*dim);
 if(u<.34)glow27(g,x,y,sz*.31,'#fff3d6',1-u/.34);
 for(const [l,k,v,p] of sphere27){
  const f=Math.min(1,Math.max(0,(.87+.55*p-u)*3.5));
  if(f<=0)continue;
  const dx=c*l+s*v,z=c*v-s*l,d=1/(1-.18*z*h),r=d*sz,
   x1=x+(dx*h+drift*u)*r,y1=y+(k*h+fall*u*u)*r,
   x0=x+(dx*h0+drift*u0)*r,y0=y+(k*h0+fall*u0*u0)*r;
  const alpha=f*(.67+z*.26+.15*Math.sin(p*25+u*21)),w=.65+.62*(1+z)*p;
  ray27(g,x0,y0,x1,y1,2.4*w,a,alpha*.11);
  ray27(g,x0,y0,x1,y1,.78*w,p>.68?b:a,alpha*.85);
  if(p>.31)dot27(g,x1,y1,w*.85,'#fff2d4',alpha*.96);
  if(p>.57)dot27(g,x+(dx*h1+drift*(u+u0)/2)*r,y+(k*h1+fall*(u*u+u0*u0)/2)*r,.7,b,alpha*.68)
 }
 g.restore()
}
// The three models share the same particles. A small software rasteriser keeps
// the stars interactive even in browsers with hardware acceleration disabled.
function StarMap(canvas,newSurface,count,strength=1){
 const ctx=canvas.getContext('2d',{alpha:true});
 const PI=Math.PI,T=2*PI,{cos,sin,sqrt,abs,pow,exp,min,max}=Math;
 let seed=92753;
 const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 const gaussian=()=>rand()+rand()+rand()+rand()+rand()+rand()-3;
 const vec=()=>new Float32Array(count);
 const X=vec(),Y=vec(),Z=vec(),BX=vec(),BY=vec(),BZ=vec(),WX=vec(),WY=vec(),WZ=vec(),
       R=vec(),G=vec(),B=vec(),L=vec(),VX=vec(),VY=vec(),DX=vec(),DY=vec(),weight=vec(),phase=vec();
 const knots=[],pal=[
  [1,.83,.67],[.94,.83,1],[.61,.64,1],[.25,.57,1],[.26,.82,1],[.39,.57,1],[.65,.44,1],[.92,.49,.87],[.35,.55,1]
 ];
 function arm(r,i,noise){
   return 3.92*Math.log(.195+r)-.66+(i%2)*PI+(i%8===0?1.34:0)+noise;
 }
 // Streaks of stars, clusters along the arms, and a warm central bulge.
 for(let i=0;i<180;i++){
   const r=.12+rand()*.77,ang=arm(r,i,gaussian()*.19);
   knots.push([cos(ang)*r,sin(ang)*r,gaussian()*.047,.009+rand()*.031,rand()])
 }
 const columns=Math.ceil(Math.sqrt(count*1.8)),rows=Math.ceil(count/columns);
 for(let i=0;i<count;i++){
   const group=rand(),n=rand();
   let r=.019+.92*pow(rand(),.89),a=arm(r,i,gaussian()*(.149+.02/r));
   let h=gaussian()*(.042-.012*r),lum=.6+rand()*.52,clr=0;
   if(group<.105){
     r=pow(rand(),1.65)*.26;a=rand()*T;h=gaussian()*.068;lum=.19+.24*rand()
   }else if(group<.31){
     a=rand()*T;r=rand()*1.09;h=gaussian()*.142;lum=.28+.67*rand()
   }else if(group<.49){
     const k=knots[~~(rand()*knots.length)];
     const x=k[0]+gaussian()*k[3],z=k[1]+gaussian()*k[3];
     h=k[2]+gaussian()*k[3];a=Math.atan2(z,x);r=sqrt(x*x+z*z);lum=.55+rand()*.44;clr=k[4]-.5
   }
   if(group>.82){a=arm(r,i,gaussian()*.082+.076*sin(r*21+i%2*2));h*=.41;lum*=1.05}
   X[i]=cos(a)*r;Y[i]=h;Z[i]=sin(a)*r;
   const band=max(0,min(7.99,(r-.045)*8+.49*gaussian()+.45+.86*clr+.68*sin(a-1.1)));
   const hue=~~band,k=band-hue,lo=pal[hue],hi=pal[hue+1],white=rand()>.86?.62:0;
   R[i]=white+(lo[0]*(1-k)+hi[0]*k)*(1-white);
   G[i]=white+(lo[1]*(1-k)+hi[1]*k)*(1-white);
   B[i]=white+(lo[2]*(1-k)+hi[2]*k)*(1-white);
   L[i]=lum*(.27+n*n*.94+pow(n,18)*2.8)*max(.06,min(1,(1.09-r)*5.3))*(.25+min(1,r*3.33));
   weight[i]=.14+rand()*1.05;phase[i]=rand()*T;
   // Golden-angle sphere and a rectangular array of ripples.
   const b=2*(i+.5)/count-1,f=2.399963229728653*i;
   let rad=(i%9===0?.63*rand():.625+gaussian()*.004),l=sqrt(1-b*b)*rad;
   BX[i]=cos(f)*l;BY[i]=b*rad;BZ[i]=sin(f)*l;
   WX[i]=((i%columns)/(columns-1)-.5)*1.94;WZ[i]=(Math.floor(i/columns)/(rows-1)-.5)*1.18;
   WY[i]=.07*gaussian();
 }
 let width,height,w,h,cx,cy,zoom,dpr,img,pix,layer,lc,fog,fc,sky,sc;
 let clock=0,tilt=0,twist=0,spin=0,core=1,orb=0,wave=0,rotation=.36,impulses=[];
 let glints=[],mode=0,sample=16;
 const surf=()=>{const s=newSurface();return [s,s.getContext('2d')]};
 [layer,lc]=surf();[fog,fc]=surf();[sky,sc]=surf();
 // Cache the three stellar halos so the renderer can reuse them every frame.
 const halos=['#ffcc99','#79cfff','#ac8dff'].map(col=>{
   const [s,c]=surf();s.width=s.height=32;
   const g=c.createRadialGradient(16,16,0,16,16,16);
   g.addColorStop(0,col);g.addColorStop(.22,col+'68');g.addColorStop(.6,col+'13');g.addColorStop(1,col+'00');
   c.fillStyle=g;c.fillRect(0,0,32,32);return s
 });
 const touched=new Uint32Array(count*4);
 function resize(W,H,deviceScale,scale,originX=W/2,originY=H/2){
   width=W;height=H;dpr=min(deviceScale,1450/W,1340/H,Math.sqrt(1420000/(W*H)));
   w=canvas.width=Math.max(1,Math.round(W*dpr));h=canvas.height=Math.max(1,Math.round(H*dpr));
   cx=originX*dpr;cy=originY*dpr;zoom=scale*dpr;
   layer.width=w;layer.height=h;img=lc.createImageData(w,h);pix=img.data;
   fog.width=Math.max(1,w>>2);fog.height=Math.max(1,h>>2);
   sky.width=Math.max(1,w>>4);sky.height=Math.max(1,h>>4);
 }
 function glowSpot(x,y,r,col,amt){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,col);g.addColorStop(.22,col+'68');g.addColorStop(.6,col+'13');g.addColorStop(1,col+'00');
    ctx.fillStyle=g;ctx.globalAlpha=min(1,amt);ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 function sparkle(x,y,r,c,a){
   ctx.globalAlpha=a;ctx.fillStyle=c;ctx.beginPath();
   ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x+r*.045,y-r*.04,x+r*.74,y);
   ctx.quadraticCurveTo(x+r*.04,y+r*.05,x,y+r);
   ctx.quadraticCurveTo(x-r*.05,y+r*.04,x-r*.74,y);
   ctx.quadraticCurveTo(x-r*.05,y-r*.05,x,y-r);ctx.fill()
 }
 function draw(dt,mouse={on:false,x:0,y:0},stopped=false){
   if(!w||!h)return;
   const blend=1-exp(-dt*3.8),smooth=1-exp(-dt*3.3);
   if(stopped||!dt){core=+(mode===0);orb=+(mode===1);wave=+(mode===2)}
   else{
    clock+=dt;rotation+=dt*(.084+.08*orb+spin);spin*=exp(-dt*1.36);
    const tx=mouse.on?(mouse.x/width-.5)*2:0,ty=mouse.on?(mouse.y/height-.5)*2:0;
    tilt+=(max(-.2,min(.2,ty*.18))-tilt)*smooth;
    twist+=(max(-.18,min(.18,tx*.119))-twist)*smooth;
    core+=((mode===0?1:0)-core)*blend;orb+=((mode===1?1:0)-orb)*blend;wave=1-core-orb;
    if(core<.00015)core=0;if(orb<.00015)orb=0;if(wave<.00015)wave=0;
   }
   const ca=cos(rotation),sa=sin(rotation),angle=-.37+twist,cs=cos(angle),sn=sin(angle),
    inclination=.536+tilt+.023*sin(clock*.39),ci=cos(inclination),si=sin(inclination),
    ca2=cos(rotation*1.8),sa2=sin(rotation*1.8);
   const lens=1/5.8,mx=mouse.x*dpr,my=mouse.y*dpr,reach=min(zoom*.42,165*dpr)*strength,reach2=reach*reach;
   const push=mouse.on&&!stopped;
   const step=min(.04,dt),tension=step*103,damping=exp(-step*12.1);
   const energy=109*min(2.5,max(.64,zoom/366))*sqrt(41000/count)*(16/sample)**.79;
   let used=0;
   const sparks=glints;sparks.length=0;
   pix.fill(0);
   impulses=stopped?[]:impulses.filter(p=>clock-p.t<1.55);
   for(const p of impulses){const t=clock-p.t;p.r=t*zoom*1.53;p.force=(1-t/1.55)**2}
   const ripple=impulses.length;
   for(let i=0;i<count;i++){
    if(((i*13)&15)>=sample)continue;
    let x=0,y=0,z=0,red=0,green=0,blue=0,level=0;
    if(core){
     const u=ca*X[i]-sa*Z[i],v=sa*X[i]+ca*Z[i],dy=v*si+Y[i]*ci;
     x=core*(u*cs-dy*sn);y=core*(dy*cs+u*sn);z=core*(v*ci-Y[i]*si);
     red=core*R[i];green=core*G[i];blue=core*B[i];level=core*L[i]*(1+.33*z)
    }
    if(orb){
     const a=BX[i]*ca2-BZ[i]*sa2,b=BZ[i]*ca2+BX[i]*sa2,c=BY[i];
     const xx=a*.933+c*.36,yy=c*.933-a*.36;
     x+=orb*xx;y+=orb*(yy+tilt*b);z+=orb*(b-yy*tilt);
     red+=orb*(.55+xx*.54);green+=orb*(.65-xx*.44);blue+=orb;
     const ring=.35+.65*(.5+.5*cos(c*154+cos(a*6+b*4)*3));
     level+=orb*ring*(b<0?.22:.63)*(.55+L[i])*(1.85-abs(b)*1.8)
    }
    if(wave){
     const u=WX[i],v=WZ[i],p=sin(u*6.8+v*3.5+clock*1.2),q=cos(u*3.4-v*6.5-clock*.76);
     x+=wave*(u*.92+v*.17);y+=wave*(v*(.54+tilt)+p*.13+q*.125-u*.11+WY[i]*.063);
     z+=wave*v;red+=wave*(.5+.4*u+.16*q);green+=wave*(.7-.35*u+.14*p);blue+=wave;
     level+=wave*(.48+.34*(.6+v))*(.58+L[i])*(.38+.58*cos(v*72)**2)*(1-.82*u*u*u*u*u*u)
    }
    const persp=1/(1-z*lens),size=zoom*persp,px=cx+size*x,py=cy+size*y;
    let dx=0,dy=0;
    if(push||ripple){
      if(push){
       const ux=px-mx,uy=py-my,d2=ux*ux+uy*uy;
       if(d2<reach2){
        const d=sqrt(d2)+.001,n=1-d/reach,force=n*n*reach*(.18+weight[i]*weight[i]*.92)/d;
        dx=(ux-uy*.32)*force;dy=(uy+ux*.32)*force;
        level*=1+n*.9
       }
      }
      for(let j=0;j<ripple;j++){
       const p=impulses[j],ux=px-p.x,uy=py-p.y,d=sqrt(ux*ux+uy*uy)+.01,gap=abs(d-p.r);
       if(gap<reach*.76){
         const v=1-gap/(reach*.76),k=v*v*p.force;
         dx+=ux*k*reach*1.24*weight[i]/d;dy+=uy*k*reach*1.24*weight[i]/d;
         level*=1+k*3.25
       }
      }
    }
    if(stopped){DX[i]=0;DY[i]=0;VX[i]=0;VY[i]=0}
    else if(dx||dy||DX[i]||DY[i]){
     const vx=(VX[i]+(dx-DX[i])*tension)*damping,vy=(VY[i]+(dy-DY[i])*tension)*damping;
     VX[i]=vx;VY[i]=vy;DX[i]+=vx*step;DY[i]+=vy*step;
     if(!dx&&!dy&&abs(DX[i])+abs(DY[i])+abs(vx)+abs(vy)<.13)DX[i]=DY[i]=VX[i]=VY[i]=0;
    }
    const xx=px+DX[i],yy=py+DY[i],ix=xx|0,iy=yy|0;
    if(ix<2||iy<2||ix>=w-2||iy>=h-2)continue;
    let val=energy*level*min(1,(.5-abs(xx/w-.5))*8,(.5-abs(yy/h-.5))*10);
    if(i%6===0)val*=1+.26*sin(phase[i]+clock*2);
    const fx=xx-ix,fy=yy-iy,addr=4*(iy*w+ix);
    for(let c=0;c<4;c++){
     const idx=addr+((c&1)?4:0)+((c&2)?w*4:0);
     const flux=val*((c&1)?fx:1-fx)*((c&2)?fy:1-fy);
     if(!pix[idx+3])touched[used++]=idx;
     pix[idx]+=flux*red;pix[idx+1]+=flux*green;pix[idx+2]+=flux*blue;pix[idx+3]=255
    }
    if(L[i]>2.15&&i%3===0&&val>34)sparks.push(xx,yy,val,phase[i],red,green);
   }
   // Represent light as a colour plus opacity. Dim points let the sky show through.
   for(let j=0;j<used;j++){
    const p=touched[j],a=max(pix[p],pix[p+1],pix[p+2]);
    pix[p+3]=a;
    if(a>0&&a<255){const k=255/a;pix[p]*=k;pix[p+1]*=k;pix[p+2]*=k}
   }
   lc.putImageData(img,0,0);
   // Bloom is recomputed from displaced stars, so the cloud parts with the pointer.
   fc.clearRect(0,0,fog.width,fog.height);fc.drawImage(layer,0,0,fog.width,fog.height);
   sc.clearRect(0,0,sky.width,sky.height);sc.drawImage(fog,0,0,sky.width,sky.height);
   ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
   ctx.globalAlpha=.72;ctx.drawImage(sky,0,0,w,h);
   ctx.globalAlpha=.89;ctx.drawImage(fog,0,0,w,h);
   ctx.globalAlpha=.99;ctx.drawImage(layer,0,0);
   if(core>.01){
    const m=push?min(1,Math.hypot(mx-cx,my-cy)/reach):1;
    let a=(.022+.978*m)*core;
    for(const p of impulses)if(abs(Math.hypot(cx-p.x,cy-p.y)-p.r)<reach*.63)a*=1-p.force*.9;
    ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);ctx.scale(1,.57);
    glowSpot(0,0,zoom*.7,'#536bff',a*.74);glowSpot(0,0,zoom*.35,'#a5b8ff',a*.67);
    glowSpot(0,0,zoom*.24,'#ffaf69',a);glowSpot(0,0,zoom*.13,'#ffe5c8',a);
    ctx.scale(1,.15);glowSpot(0,0,zoom*.56,'#ffdbb3',a*.36);ctx.restore()
   }
   for(let k=0;k<sparks.length;k+=6){
    let x=sparks[k],y=sparks[k+1],v=sparks[k+2],a=sparks[k+3];
    const flash=(.7+.3*sin(a*9+clock*1.6)),r=min(1.7,(v/310)**.65)*flash;
    const halo=halos[sparks[k+4]>.85?0:sparks[k+5]>.63?1:2],t=3.4*r+1;
    ctx.globalAlpha=.46*flash;ctx.drawImage(halo,x-t,y-t,t*2,t*2);
    if(a<.37&&r>.47)sparkle(x,y,6.5*r,'#e6faff',flash);
   }
   ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
 }
 return {resize,draw,shape(i){mode=i},pulse(x,y){impulses.push({x:x*dpr,y:y*dpr,t:clock});if(impulses.length>3)impulses.shift();spin=.37},turn(dx){rotation+=dx},density(n){sample=n}}
}
run('Galaxy',()=>{
 const cfg=SITE.hero,home=$('#home'),zone=$('#cosmos'),cloud=$('#cluster'),
 trigger=$('#fieldTouch'),toggle=$('#holdSky'),modes=$$('[data-shape]'),icons=$$('.gem');
 const heading=$('#home h1'),tmpl=['galaxy','sphere','wave'];
 heading.firstChild.nodeValue=cfg.firstLine;heading.querySelector('span').firstChild.nodeValue=cfg.secondLine;
 $('#mission').textContent=cfg.intro;$('#occasion').textContent=cfg.eyebrow;$('#year').textContent=ist().getUTCFullYear();
 for(const a of icons){
  const box=$(a.getAttribute('href')+' .ic2');
  if(box)box.replaceChildren(a.querySelector('svg').cloneNode(true));
  if(cfg.toolIcons==='off')a.hidden=true
 }
 const mouse={x:0,y:0,on:false},input={x:-1e4,y:-1e4,on:false};
 const strength=({gentle:.65,normal:1,strong:1.36})[cfg.scatter]||1;
 const coarse=matchMedia('(pointer:coarse)').matches,small=innerWidth<770;
 const map=StarMap(cloud,()=>document.createElement('canvas'),small?23000:46700,strength);
 const {min,max,abs,sqrt,sin,random}=Math;
 let stopped=RM||cfg.motion==='off',vis=true,prev=0,raf=0,box,
     drag=null,orbitCentre=0,px=0,py=0,dragDistance=0,fastUntil=0,quality=0,slow=0;
 let field=$('#farfield'),stars=$('#stars'),fg,bg,W=0,H=0,sw=0,sh=0,far=[],back=[],drift=0,dark=true;
 const particle=()=>({x:random(),y:random(),v:.12+.88*random(),phi:6.28*random(),u:0,w:0,dx:0,dy:0,big:random()>.967});
 function place(){
  box=cloud.getBoundingClientRect();
  if(!box.width||!box.height)return;
  const narrow=box.width<=800;
  const z=narrow?min(box.width*.95,box.height*.74):min(box.width*.61,box.height*1.03);
  orbitCentre=min(box.height*.57,home.offsetHeight*(narrow?.636:.51));
  const mid=box.width*(narrow?.36:.467);
  const raster=min(devicePixelRatio||1,small?1.85:1.35,[2,1.1,.88][quality]);
  map.resize(box.width,box.height,raster,z,mid,orbitCentre);
  paint(0)
 }
 const coords=()=>{box=cloud.getBoundingClientRect()};
 function fit(c){
  const w=c.clientWidth,h=c.clientHeight,d=min(1.25,devicePixelRatio||1,1750/max(1,w),1400/max(1,h)),g=c.getContext('2d');
  c.width=Math.max(1,w*d);c.height=Math.max(1,h*d);g.setTransform(d,0,0,d,0,0);return [g,w,h]
 }
 function layout(){
   [fg,W,H]=fit(field);[bg,sw,sh]=fit(stars);
   if(!far.length)far=Array.from({length:small?390:840},particle);
   if(!back.length)back=Array.from({length:small?214:470},particle);
   place()
 }
 function paintSky(c,w,h,points,dt,front){
   const light=!front&&!dark,reach=(coarse?87:123)*strength,rr=reach*reach;
   c.clearRect(0,0,w,h);
   const yoff=front?-box.top:0;
   const rr2=Math.min(1,dt*66);
   for(let p of points){
    let x=p.x*w+px*p.v*9,y=front?p.y*h+py*9*p.v:((p.y*h-scrollY*(.019+p.v*.041))%h+h)%h;
    const a=x-input.x,b=y-input.y-yoff,d=a*a+b*b;
    let xg=0,yg=0,pull=0;
    if(input.on&&!stopped&&d<rr){
      const length=sqrt(d)+.1;pull=(1-length/reach)**2;
      const m=reach*pull*(.78+p.v)/length;
      xg=m*(a-b*.37);yg=m*(b+a*.37);
    }
    if(!stopped){
     p.u=(p.u+(xg-p.dx)*.083*rr2)*.79;p.w=(p.w+(yg-p.dy)*.083*rr2)*.79;
     x+=p.dx+=p.u*rr2;y+=p.dy+=p.w*rr2
    }
    const subject=front&&y>h*.22&&x>w*.54&&x<w*.93&&y<h*.87;
    const sv=sin(p.phi+drift*(.41+p.v)),intensity=.16+.6*p.v*p.v;
    const txt=front&&x<w*.448&&w>800&&y>h*.16&&y<h*.78;
    const r=.45+p.v*p.v*.69+pull*1.09;
    c.globalAlpha=min(.98,(.79+sv*.2)*intensity*(txt?.53:subject?.36:1)+pull);
    c.fillStyle=light?'#446ec0':p.phi<2?'#9ac6fa':p.phi<3.7?'#c5baff':'#f1fbff';
    c.beginPath();c.arc(x,y,r,0,6.284);c.fill();
    if(p.big||pull>.28){
     c.globalAlpha*=.69;const t=r*4.6;
     c.beginPath();c.moveTo(x,y-t);c.quadraticCurveTo(x+.3,y-.32,x+t*.72,y);c.quadraticCurveTo(x+.3,y+.3,x,y+t);c.quadraticCurveTo(x-.3,y+.3,x-t*.72,y);c.quadraticCurveTo(x-.3,y-.3,x,y-t);c.fill()
    }
   }
   c.globalAlpha=1;
   // Two pools of swept star dust track a moving pointer. Blank sky stays still when paused.
   if(input.on&&!stopped&&front){
    const x=input.x,y=input.y+yoff;
    const aura=c.createRadialGradient(x,y,0,x,y,reach*.8);
    aura.addColorStop(0,'#87e6ff22');aura.addColorStop(1,'#8addff00');
    c.fillStyle=aura;c.fillRect(x-reach,y-reach,2*reach,2*reach)
   }
 }
 function paint(dt){
   if(!box||!W||!sw)return;
   const alpha=1-Math.exp(-5.6*dt);
   drift+=dt;
   px+=((input.on?input.x/innerWidth*2-1:0)-px)*alpha;py+=((input.on?input.y/innerHeight*2-1:0)-py)*alpha;
   if(scrollY+innerHeight>zone.offsetHeight-80||dt===0)paintSky(bg,sw,sh,back,dt,false);
   if(vis||!dt){
    paintSky(fg,W,H,far,dt,true);
    mouse.x=input.x-box.x;mouse.y=input.y-box.y;
    mouse.on=input.on&&!stopped&&mouse.x>-100&&mouse.x<box.width+100&&mouse.y>-100&&mouse.y<box.height+100;
    map.draw(dt,mouse,stopped);
    if(!stopped){
     const u=(px*5.6).toFixed(2),v=(py*4.6).toFixed(2);
     home.style.setProperty('--offsetX',u+'px');
     home.style.setProperty('--offsetY',v+'px');
    }
   }
 }
 function live(){return !document.hidden&&!stopped&&!document.body.matches('.hushed,.docked')}
 function frame(t){
   raf=0;if(!live())return;
   const busy=vis;
   const delay=!busy?47:t<fastUntil?(quality||small?29:19):40;
   if(!prev||t-prev>=delay){
    const dt=prev?min(.055,(t-prev)*.001):1/60;prev=t;
    const start=performance.now();
    paint(dt);
    // Reduce the point budget on slower devices only after several expensive frames.
    if(busy&&quality<2){
      slow=performance.now()-start>29?slow+1:max(0,slow-1);
      if(slow>=9){quality++;slow=0;map.density(quality===1?12:8);place()}
    }
   }
   raf=requestAnimationFrame(frame)
 }
 function wake(){if(!raf&&live()){prev=0;raf=requestAnimationFrame(frame)}}
 function mark(el,txt){el.title=txt;el.setAttribute('aria-label',txt)}
 function setMode(idx,initial=false){
  fastUntil=performance.now()+1800;
  modes.forEach((btn,n)=>btn.setAttribute('aria-pressed',String(idx===n)));
  map.shape(idx);
  cloud.setAttribute('aria-label','Interactive 3D '+tmpl[idx]+' of stars');
  if(stopped&&!initial)paint(0);else if(!initial)wake()
 }
 function playMode(){
  document.body.classList.toggle('still',stopped);toggle.classList.toggle('paused',stopped);
  mark(toggle,stopped?'Play motion':'Pause motion');
  trigger.disabled=stopped;
  if(!stopped)wake()
 }
 modes.forEach((b,i)=>b.onclick=()=>setMode(i));
 toggle.onclick=()=>{stopped=!stopped;input.on=false;playMode()};
 function track(e){
   if(stopped)return;
   input.x=e.clientX;input.y=e.clientY;input.on=true;
   fastUntil=performance.now()+1200;
   if(drag&&e.pointerId===drag.id){
    const dx=e.clientX-drag.x;dragDistance+=abs(dx)+abs(e.clientY-drag.y);
    map.turn(dx*.003);drag.x=e.clientX;drag.y=e.clientY
   }
 }
 function lose(){input.on=false;drag=null}
 window.addEventListener('pointermove',track,{passive:true});
 document.documentElement.addEventListener('pointerleave',lose);
 window.addEventListener('blur',lose);
 window.addEventListener('pointercancel',lose);
 // Cursor interaction uses event listeners on the page. The actual canvas
 // sits behind the content, so links, simulators and games keep their clicks.
 function ordinary(target){
   return target===trigger||!target.closest('a,button,input,textarea,select,summary,label,.card,.game,.scatter,.timer,.oldLabBar,.arcHeading,.upbar,.ribbons')
 }
 zone.addEventListener('pointerdown',e=>{
   if(stopped||e.button!==0||!ordinary(e.target))return;
   coords();track(e);dragDistance=0;
   if(e.target===trigger)drag={x:e.clientX,y:e.clientY,id:e.pointerId}
 });
 window.addEventListener('pointerup',e=>{
   if(e.pointerType!=='mouse')input.on=false;
   drag=null
 });
 zone.addEventListener('click',e=>{
   if(stopped||!ordinary(e.target)||e.detail&&dragDistance>10||String(getSelection()).length)return;
   coords();fastUntil=performance.now()+1700;
   map.pulse(e.detail?e.clientX-box.left:box.width*.46,e.detail?e.clientY-box.top:orbitCentre)
 });
 function shifted(){
   if(!vis)return;
   coords();
   if(stopped)paintSky(fg,W,H,far,0,true)
 }
 addEventListener('scroll',shifted,{passive:true});
 addEventListener('resize',layout);
 document.addEventListener('visibilitychange',()=>{lose();wake()});
 if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{
   vis=e.isIntersecting;if(vis)coords();else lose();wake()
 }).observe(zone);
 if('ResizeObserver'in window)new ResizeObserver(()=>{
   if(cloud.clientWidth&&(!box||abs(cloud.clientWidth-W)>1||abs(cloud.clientHeight-H)>1))layout();
   else coords()
 }).observe(zone);
 new MutationObserver(wake).observe(document.body,{attributes:true,attributeFilter:['class']});
 function theme(){dark=document.documentElement.dataset.theme==='dark';if(bg)paintSky(bg,sw,sh,back,0,false)}
 new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 theme();setMode(max(0,tmpl.indexOf(cfg.shape)),true);layout();playMode();
});


// -------- Projectile motion. Distances in metres, angles in degrees. --------
function flight27(speed,degrees){
 const angle=degrees*Math.PI/180,vx=Math.cos(angle)*speed,vy=Math.sin(angle)*speed,t=vy/9.81;
 return {vx,vy,t,h:vy*t/2,dx:vx*t}
}
run('3D firework lab',()=>{
 const cv=$('#arcplot'),speed=$('#speed'),elev=$('#elev'),btn=$('#fire');
 let s=34,a=68,K=flight27(s,a),g,w,h,rot=-.47,drag=null,start=null,raf=0,view=true,anim=0,style=0;
 function adjust(){
  s=+speed.value;a=+elev.value;K=flight27(s,a);
  $('#vel').value=s+' m/s';$('#ang').value=a+'°';
  speed.setAttribute('aria-valuetext',s+' metres per second');elev.setAttribute('aria-valuetext',a+' degrees');
  $('#peak').textContent=K.h.toFixed(1)+' m';$('#apex').textContent=K.t.toFixed(2)+' s';
  $('#workout').textContent='At '+a+'°, vertical speed is '+K.vy.toFixed(2)+' m/s. The shell takes '+K.t.toFixed(2)+' seconds to reach the top. Peak height = vertical speed squared ÷ (2 × 9.81) = '+K.h.toFixed(1)+' m.';
  start=null;anim=0;draw()
 }
 function draw(){
  if(!w||!h)return;
  const tt=anim,ct=Math.cos(rot),st=Math.sin(rot),scale=Math.min((w-58)/Math.max(65,K.dx+42),(h-86)/Math.max(K.h+22,48));
  const ground=h-69,center=w*.5;
  const project=(x,y,z)=>{
   const u=x*ct+z*st,v=z*ct-x*st,pers=1/(1-.00118*v*scale);
   return [center+u*scale*pers,ground+(v*.245-y)*scale*pers,pers]
  };
  const line=(u,v,width,col,opacity)=>ray27(g,u[0],u[1],v[0],v[1],width,col,opacity);
  const disk=(x,y,z,r,col,al,lw)=>{
   g.beginPath();for(let j=0;j<=80;j++){const aa=j*tau27/80,p=project(x+r*Math.cos(aa),y,z+r*Math.sin(aa));g.lineTo(p[0],p[1])}
   g.lineWidth=lw;g.strokeStyle=col;g.globalAlpha=al;g.stroke()
  };
  g.clearRect(0,0,w,h);
  const extent=Math.min(w*.4,134)/scale;
  for(let i=-10;i<=10;i++){
   const z=i*extent/10,x=Math.sqrt(Math.max(0,extent*extent-z*z));
   line(project(z,0,-x),project(z,0,x),1,'#b193fd',.21);
   line(project(-x,0,z),project(x,0,z),1,'#9e95ff',.21)
  }
  disk(0,0,0,extent,'#c3adff',.3,1);
  const origin=-K.dx*.5,px=-origin,ap=project(px,K.h,0);
  const pos=t=>project(origin+K.vx*t,K.vy*t-4.905*t*t,0);
  const base=pos(0),mark=project(px,0,0);
  glow27(g,base[0],base[1],34,'#ffbe68',.47);
  for(let j=0;j<3;j++)disk(origin,j*.53,0,3.2,'#ffcf75',.5+j*.24,1.65);
  disk(px,.01,0,2,'#c8a4ff',.94,1.5);
  g.setLineDash([3,5]);line(mark,ap,1.4,'#cea8ff',.7);g.setLineDash([]);
  let prev=base;
  const progress=start===null?1:Math.min(1,tt/K.t);
  for(let i=1;i<=96;i++){
   const p=pos(i*K.t/96);
   if(i/96<=progress){
    line(prev,p,6,'#ffa64c',.105);line(prev,p,2,'#ffcb6a',.93)
   }else if(i%4<2)line(prev,p,1.6,'#ffe6af',.78);
   if(i%12===0)dot27(g,p[0],p[1],2.45,'#fff5cc',.95);
   prev=p
  }
  if(progress<1){
   const p=pos(tt);glow27(g,p[0],p[1],19,'#ffaa47',1);dot27(g,p[0],p[1],3.5,'#fffbd9',1);
  }else{
   const u=start===null?.39:(tt-K.t)/1.38;
   flare27(g,ap[0],ap[1],u,Math.min(w*.26,scale*18),style,rot,.53,0);
   dot27(g,ap[0],ap[1],3,'#fff',.98)
  }
  const x=Math.min(w-47,Math.max(47,ap[0]+(ap[0]<w*.62?70:-70))),y=Math.max(24,ap[1]-20);
  g.globalAlpha=.95;g.beginPath();if(g.roundRect)g.roundRect(x-39,y-14,78,28,9);else g.rect(x-39,y-14,78,28);
  g.fillStyle='#191036e8';g.fill();g.lineWidth=1;g.strokeStyle='#f1d49e85';g.stroke();
  g.textAlign='center';g.textBaseline='middle';g.font='bold 14px system-ui';g.fillStyle='#ffdc9e';g.fillText(K.h.toFixed(1)+' m',x,y);
 }
 function resize(){[g,w,h]=fill27(cv);draw()}
 function frame(now){
  raf=0;if(start===null||document.hidden||!view)return;
  anim=(now-start)/1000;draw();
  if(anim<K.t+2.02)raf=requestAnimationFrame(frame);
  else{start=null;draw()}
 }
 btn.onclick=()=>{
  style=(style+1)%4;anim=0;
  if(RM){start=null;rot+=.31;draw();return}
  start=performance.now();if(!raf)raf=requestAnimationFrame(frame)
 };
 speed.oninput=elev.oninput=adjust;
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,angle:rot};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(drag){rot=drag.angle+(e.clientX-drag.x)*.013;draw()}});
 cv.onlostpointercapture=()=>drag=null;
 cv.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();rot+=e.key==='ArrowRight'?.16:-.16;draw()}});
 if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{view=e.isIntersecting;if(view&&!raf&&start!==null)raf=requestAnimationFrame(frame)}).observe(cv);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&view&&!raf&&start!==null)raf=requestAnimationFrame(frame)});
 resize();adjust();
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(cv);else addEventListener('resize',resize)
});

run('Polish',()=>{
 const update=()=>document.body.classList.toggle('deep',scrollY>$('#home').offsetHeight*.72);
 addEventListener('scroll',update,{passive:true});update();
 const hide=()=>{$('#links').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 document.addEventListener('click',e=>{if(!e.target.closest('.navin'))hide()});
 if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  for(const card of $$('.plan,.fcard,.cs,.co,.sk .t:not(.core),.ses')){
   card.addEventListener('pointermove',e=>{const b=card.getBoundingClientRect(); card.style.setProperty('--tilty',((e.clientX-b.x)/b.width-.5)*7+'deg');card.style.setProperty('--tiltx',(.5-(e.clientY-b.y)/b.height)*7+'deg')},{passive:true});
   card.onpointerleave=()=>{card.style.removeProperty('--tilty');card.style.removeProperty('--tiltx')};
  }
 }
});

if('IntersectionObserver' in window){
  const sleeper=new IntersectionObserver(rows=>rows.forEach(q=>q.target.classList.toggle('sleep',!q.isIntersecting)),{rootMargin:'70px'});
  $$('main>section,#cosmos>section,.ribbons,footer').forEach(el=>sleeper.observe(el))
}


// ---------- The member video lists and the firework ----------
run('Member videos',()=>{
  const dialog=$('#library'),list=$('#petals'),month=$('#release'),scrollbox=$('.libscroll'),close=$('#libX');
  const shapes=['0deg','90deg','180deg','270deg'];
  $$('.parcel').forEach(p=>{
    p.innerHTML='<div class="pack">'+shapes.map(a=>'<i class="face" style="--angle:'+a+'"></i>').join('')+'<i class="face lid"></i><i class="tie"></i><i class="tie"></i></div>';
    const fit=()=>{p.style.setProperty('--half',p.offsetWidth*.33+'px');p.style.setProperty('--bow',p.offsetWidth*.064+'px')};
    fit();if('ResizeObserver'in window)new ResizeObserver(fit).observe(p);
  });
  const tiers=[SITE.price,SITE.price2],tabs=$$('#choices button');
  const label=['Freshers','AI + Case Study'];
  const pagesize=16,seen=new Set(),base=[],extra=[],months=[];
  function collect(arr,group,target){
    for(const line of arr||[]){
      const [u,...caption]=String(line).split('|'),url=u.trim();let id=ytId(url);
      if(!id&&/^[\w-]{11}$/.test(url))id=url;
      if(!id||seen.has(id))continue;
      seen.add(id);
      target.push({id,url:'https://youtu.be/'+id,group,title:caption.join('|').trim()||FULLNAMES[id]||''});
    }
  }
  collect(SITE.fresherVideos,'Freshers',base);
  for(const m of [...MON].reverse()){
    const before=extra.length;collect(SITE.premium2027[m],m+' 2027',extra);
    if(extra.length>before)months.push(m+' 2027');
  }
  const library=[base,[...extra,...base]];
  const count=n=>n+' video'+(n===1?'':'s');
  let tier=0,page=0,origin=null,armed=true,trigger=null,timer=0,frameId=0,freedom=0,lastScroll=0;
  const fetching=new Map();
  function lookup(v,card){
    if(v.title||!navigator.onLine)return;
    // For future bare links, request only public oEmbed metadata. No API key.
    if(!fetching.has(v.id))fetching.set(v.id,fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(v.url),{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.ok?r.json():{}).then(r=>r.title||'').catch(()=>''));
    fetching.get(v.id).then(t=>{
      if(!t)return;v.title=t;card.title=t;card.querySelector('.caption').textContent=t;
    })
  }
  function tile(v,i){
    const a=document.createElement('a');a.className='petal';a.target='_blank';a.rel='noopener noreferrer';a.href=v.url;
    const title=v.title||v.group+' · Video '+(i+page*pagesize+1);
    a.title=FULLNAMES[v.id]||title;
    a.innerHTML='<span class="coverpic"><svg aria-hidden="true"><use href="#yout"/></svg><img alt=""></span><span class="caption"></span>';
    a.lastElementChild.textContent=title;
    const pic=a.querySelector('img');
    pic.onerror=()=>{pic.remove()};
    pic.src=COVERS[v.id]||'https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg';
    a.style.setProperty('--turn',([6,3,-3,-6][i%4])+'deg');
    a.style.setProperty('--lean',(i<4?3:i>11?-3:0)+'deg');
    lookup(v,a);return a
  }
  function firework(x,y,points){
    if(RM)return;
    const cv=$('#firework'),c=cv.getContext('2d'),d=Math.min(devicePixelRatio,1.6),w=cv.clientWidth,h=cv.clientHeight;
    cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);
    const rn=Math.random,colors=['#fffbea','#ffc34d','#ff7678','#86e6ff','#ffdd92','#fff4cc'];
    const parts=Array.from({length:245},(_,k)=>{
       const a=Math.PI*2*k/245,vel=(.3+rn()*.73)*Math.min(w,h)*.8;
       return {vx:Math.cos(a)*vel,vy:Math.sin(a)*vel,p:rn()*.12,c:colors[k%colors.length],r:rn()*2+1,life:.56+rn()*.64};
    });
    const t0=performance.now();cancelAnimationFrame(frameId);
    function step(now){
      c.clearRect(0,0,w,h);if(!dialog.open)return;
      const t=(now-t0)/1000;c.globalCompositeOperation='lighter';
      if(t<.5){
        const R=Math.max(2,190*t+.1),gl=c.createRadialGradient(x,y,0,x,y,R);
        gl.addColorStop(0,'#fffad7');gl.addColorStop(.35,'#ffd36cc2');gl.addColorStop(1,'#ffa73900');
        c.globalAlpha=Math.max(0,1-2*t);c.fillStyle=gl;c.fillRect(x-R,y-R,2*R,2*R)
      }
      for(let i=0;i<parts.length;i++){
        const p=parts[i],q=t-p.p;if(q<0||q>p.life)continue;
        const f=1-Math.exp(-q*3.6),f0=1-Math.exp(-Math.max(0,q-.032)*3.6);
        const X=x+p.vx*f,Y=y+p.vy*f+q*q*155;
        c.globalAlpha=(1-q/p.life)*(.65+.32*Math.cos(q*15+i));
        c.strokeStyle=p.c;c.fillStyle=p.c;c.lineWidth=p.r*.52;c.beginPath();c.moveTo(x+p.vx*f0,y+p.vy*f0+q*q*149);c.lineTo(X,Y);c.stroke();
        c.fillRect(X-1,Y-1,p.r,p.r);if(i%8===0){c.fillRect(X-5,Y,10,1);c.fillRect(X,Y-5,1,10)}
      }
      if(t<.88){
        let f=1-Math.pow(1-t/.88,3);
        for(let i=0;i<points.length;i++){
         const p=points[i];if(p.y>h+110)continue;
         c.globalAlpha=.7*(1-f);c.strokeStyle=colors[i%6];c.lineWidth=1.7;
         c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(p.x-x)*f*.48,y+(p.y-y)*f*.5-80*f,x+(p.x-x)*f,y+(p.y-y)*f);c.stroke()
        }
      }
      if(t<1.45)frameId=requestAnimationFrame(step);else c.clearRect(0,0,w,h)
    }
    frameId=requestAnimationFrame(step)
  }
  function draw(launch){
    const all=library[tier],choice=month.value;
    const videos=choice?all.filter(v=>v.group===choice):all,n=Math.ceil(videos.length/pagesize);
    const set=videos.slice(page*pagesize,page*pagesize+pagesize);
    list.replaceChildren(...set.map(tile));list.classList.toggle('partial',set.length!==16);
    $('#hubprice').textContent=tiers[tier];$('#hubcount').textContent=count(all.length);
    $('#hub .parcel').dataset.color=tier?'gold':'ruby';
    $('#libcount').textContent=videos.length?count(videos.length)+(tier&&extra.length===0?' · Freshers included':''):'No videos yet';
    if(!videos.length){list.innerHTML='<p style="grid-column:1/-1;text-align:center">No videos have been added yet.</p>'}
    $('.pages').hidden=n<=1;
    $('#pagecount').textContent=(page+1)+' / '+n;
    $('#earlier').disabled=page<=0;$('#later').disabled=page>=n-1;
    scrollbox.scrollTop=0;
    const rect=scrollbox.getBoundingClientRect();
    const x=launch?origin.x:innerWidth/2,y=launch?origin.y:rect.top+rect.height*.5;
    const points=Array.from(list.children).map(el=>{const b=el.getBoundingClientRect();return {x:b.x+b.width*.5,y:b.y+b.height*.5}});
    if(RM)return;
    firework(x,y,points);
    Array.from(list.children).forEach((el,i)=>{
      const dx=x-points[i].x,dy=y-points[i].y;
      if(points[i].y>innerHeight+110)return;
      const sign=dx>0?-1:1;
      el.animate([
        {opacity:0,transform:'translate3d('+dx+'px,'+dy+'px,-65px) rotateZ('+sign*70+'deg) rotateY(72deg) scale(.04)'},
        {offset:.14,opacity:1},
        {offset:.68,opacity:1,transform:'translate3d('+(-.033*dx)+'px,'+(-.033*dy-11)+'px,18px) rotateZ('+sign*3+'deg) scale(1.02)'},
        {opacity:1,transform:getComputedStyle(el).transform}
      ],{duration:launch?805:590,delay:(i*47)%140,fill:'backwards',easing:'cubic-bezier(.15,.65,.28,1)'});
    });
  }
  function change(k,launch=false){
   tier=k;page=0;
   tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(k===i)));
   const allow=tier&&months.length;
   month.hidden=!allow;month.replaceChildren(new Option('All videos',''));
   if(allow){for(let m of [...months,'Freshers'])month.add(new Option(m,m))}
   draw(launch)
  }
  function open(btn,k){
    if(dialog.open)return;
    clearTimeout(timer);trigger=btn;
    const b=btn.getBoundingClientRect();origin={x:b.left+b.width*.5,y:Math.max(0,Math.min(innerHeight,b.top+b.height*.5))};
    document.body.classList.add('hushed');dialog.showModal();close.focus({preventScroll:true});change(k,true);
  }
  tabs.forEach((b,i)=>{b.textContent=label[i]+' · '+tiers[i];b.onclick=()=>change(i)});
  month.onchange=()=>{page=0;draw(false)};
  $('#earlier').onclick=()=>{if(page>0){page--;draw(false)}};
  $('#later').onclick=()=>{page++;draw(false)};
  addEventListener('scroll',()=>{lastScroll=performance.now();clearTimeout(timer)},{passive:true});
  $$('.plan[data-plan]').forEach((panel,k)=>{
    const btn=panel.querySelector('.reveal');
    btn.querySelector('.viewcta span').textContent='View '+count(library[k].length);
    btn.onclick=()=>open(btn,k);
    // Only the price control triggers a hover preview. Scrolling past a card is safe.
    btn.addEventListener('pointerenter',e=>{
      if(e.pointerType!=='mouse'||dialog.open||!armed)return;
      clearTimeout(timer);timer=setTimeout(()=>{if(btn.matches(':hover')&&armed&&performance.now()-lastScroll>140)open(btn,k)},245)
    });
    btn.addEventListener('pointerleave',()=>clearTimeout(timer));
  });
  close.onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog||e.target===scrollbox||e.target===list)dialog.close()});
  dialog.addEventListener('close',()=>{
    document.body.classList.remove('hushed');cancelAnimationFrame(frameId);armed=false;clearTimeout(timer);clearTimeout(freedom);
    freedom=setTimeout(()=>armed=true,420);list.replaceChildren();trigger?.focus({preventScroll:true})
  });
});


function briefData(arc,lang){
 const schema=['id','ship','sector','cargo','fuel'];
 const crewCols=['ship','pilot'];
 const literal=x=>typeof x==='number'?String(x):"'"+String(x).replaceAll("'","''")+"'";
 function load(name,rows){
   return 'INSERT INTO '+name+' VALUES '+rows.map(row=>'('+row.map(literal).join(',')+')').join(',')+';';
 }
 const flightLists=rows=>({ships:rows.map(r=>r[1]),sectors:rows.map(r=>r[2]),cargo:rows.map(r=>r[3]),fuel:rows.map(r=>r[4])});
 const inputs=[arc.sample,arc.check].map(rows=>lang==='sql'?
  'CREATE TABLE flights(id INTEGER PRIMARY KEY, ship TEXT, sector TEXT, cargo INTEGER, fuel INTEGER);'+
  'CREATE TABLE crew(ship TEXT PRIMARY KEY, pilot TEXT);'+load('flights',rows)+load('crew',arc.crew):JSON.stringify(flightLists(rows)));
 return {inputs,schema,crewCols,lists:flightLists(arc.sample)}
}
run('Space arcade',()=>{
 const arc=SITE.arcade,port=$('#playroom'),body=$('#playBody'),classic=$('#classic');
 let stop=()=>{},sourceBtn,session={},cache={},saved=true;
 const pageDrafts={py:{},sql:{}};
 const key='classeswithme.space.questions.v1';
 try{const data=JSON.parse(localStorage.getItem(key));if(data&&typeof data==='object'&&!Array.isArray(data))session=data}catch(e){saved=false}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(session))}catch(e){saved=false}};
 const solved=(lang,q)=>session[lang+'|'+q.title]===q.answer;
 function progress(){
  let done=0,total=0;
  for(const id of ['py','sql']){
   const n=arc[id].filter(q=>solved(id,q)).length,m=arc[id].length;
   $('#'+id+'Count').textContent=n?n+' of '+m+' solved':m+' questions';
   done+=n;total+=m
  }
  $('#totalDone').textContent=done+' / '+total+' solved';
  $('#earned').max=total;$('#earned').value=done
 }
 progress();
 classic.onclick=()=>{
  const closed=!$('#classicLab').hidden;
  $('#classicLab').hidden=closed;classic.setAttribute('aria-expanded',String(!closed));
  if(!closed){window.dispatchEvent(new Event('resize'));if($('#classicLab').getBoundingClientRect().bottom>innerHeight)classic.scrollIntoView({block:'start',behavior:RM?'auto':'smooth'})}
 };
 function leave(){
   stop();stop=()=>{};body.replaceChildren();document.body.classList.remove('docked');sourceBtn?.focus({preventScroll:true})
 }
 $('.exitPort').onclick=()=>port.close();port.addEventListener('close',leave);
 port.addEventListener('click',e=>{if(e.target===port){const r=port.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)port.close()}});
 for(const card of $$('.station')){
   const id=card.dataset.game;
   card.onclick=()=>{
    if(port.open)return;
    sourceBtn=card;port.dataset.game=id;$('#playTitle').textContent=card.querySelector('strong').textContent;
    document.body.classList.add('docked');
    if(id==='sql'||id==='py')sim(id);else if(id==='pairs')pairs();else meteors();
    port.showModal();port.scrollTop=0;
   };
   if(!RM&&matchMedia('(hover:hover)').matches){
    card.onpointermove=e=>{const r=card.getBoundingClientRect();card.style.setProperty('--spin',((e.clientX-r.left)/r.width-.5)*10+'deg');card.style.setProperty('--pitch',((e.clientY-r.top)/r.height-.5)*-10+'deg')};
    card.onpointerleave=()=>{card.style.removeProperty('--spin');card.style.removeProperty('--pitch')}
   }
 }
 // Download only the selected simulator, when it is first needed.
 // A plain script works on GitHub Pages and when index.html is opened locally.
 const pendingEngines=Object.create(null);
 function getEngine(lang){
   if(cache[lang])return Promise.resolve(cache[lang]);
   if(pendingEngines[lang])return pendingEngines[lang];
   const filename=lang==='sql'?'sqlite.js':'python.js';
   const error='Could not load '+filename+'. Check your connection and make sure cwm-assets is alongside index.html. Then try Run again.';
   pendingEngines[lang]=new Promise((resolve,reject)=>{
     const tag=document.createElement('script');
     const timer=setTimeout(()=>done(false),30000);
     function done(ok){
       clearTimeout(timer);
       tag.onload=tag.onerror=null;
       tag.remove();
       const data=tag.cwmEngine;
       if(ok&&data?.source&&data?.bytes?.length){
         cache[lang]=data;
         resolve(data);
       }else reject(new Error(error));
     }
     tag.onload=()=>done(true);
     tag.onerror=()=>done(false);
     tag.src='./cwm-assets/'+filename;
     document.head.append(tag);
   }).finally(()=>{delete pendingEngines[lang]});
   return pendingEngines[lang]
 }
 function sandbox(lang,job,finish){
   let stopped=false,terminate;
   getEngine(lang).then(()=>{
     if(!stopped)terminate=executeJob(lang,job,finish)
   }).catch(err=>{if(!stopped)finish({error:err.message})});
   return ()=>{stopped=true;if(terminate)terminate()}
 }
 // A fresh, isolated frame and worker executes each job.
 function executeJob(lang,job,finish){
  const frame=document.createElement('iframe');
  frame.hidden=true;frame.title='Local code execution';frame.setAttribute('sandbox','allow-scripts');
  const channel=new MessageChannel();let ended=false;
  const cancel=()=>{
    if(ended)return;ended=true;
    clearTimeout(timer);channel.port1.postMessage('stop');channel.port1.close();frame.remove()
  };
  const end=data=>{if(!ended){cancel();finish(data)}};
  const timer=setTimeout(()=>end({error:'Time limit reached. Check for an endless loop or a large result, then try again.'}),6500);
  channel.port1.onmessage=e=>end(e.data);
  frame.onload=()=>{if(!ended)frame.contentWindow.postMessage({...job,...cache[lang]},'*',[channel.port2])};
  frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; worker-src blob:; connect-src 'none'"><script>
  window.onmessage=e=>{
   if(e.source!==parent||!e.ports[0])return;
   window.onmessage=null;
   const port=e.ports[0], {source,...job}=e.data;
   try{
    const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    const worker=new Worker(url);
    const close=()=>{worker.terminate();URL.revokeObjectURL(url)};
    port.onmessage=close;
    worker.onerror=ev=>{port.postMessage({error:ev.message||'This browser could not start the simulator. Try a recent version of Chrome, Edge, Firefox or Safari.'});close()};
    worker.onmessage=ev=>{port.postMessage(ev.data);close()};
    worker.postMessage(job)
   }catch(err){port.postMessage({error:err.message})}
  }
  <\/script>`;
  document.body.append(frame);
  return cancel
 }
 function grid(header,rows){
  const cell=(v,k)=>'<'+k+'>'+esc(v===null?'NULL':String(v))+'</'+k+'>';
  return '<div class="dataWrap"><table><thead><tr>'+header.map(x=>cell(x,'th')).join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>cell(x,'td')).join('')+'</tr>').join('')+'</tbody></table></div>'+(rows.length?'':'<p>No rows returned.</p>')
 }
 const textout=r=>typeof r==='string'?'<pre>'+esc(r||'(no output)')+'</pre>':grid(r.header,r.rows);
 function sim(id){
   const sql=id==='sql',pool=arc[id],lang=sql?'SQL':'Python',data=briefData(arc,id),openAt=pool.findIndex(q=>!solved(id,q));
   let ix=Number.isInteger(session[id])&&pool[session[id]]&&!solved(id,pool[session[id]])?session[id]:Math.max(0,openAt),item,active=null;
   body.replaceChildren($('#simUI').content.cloneNode(true));
   const el=$('#source'),sel=$('#chooseQ'),log=$('#runOut'),status=$('#verdict'),go=$('#runCode'),next=$('#advance'),nums=$('#numbers'),side=$('.simSide');
   $('#editorLabel').textContent=sql?'mission.sql':'mission.py';
   $('#version').textContent=sql?'SQLite':'MicroPython';
   function number(){
     nums.textContent=Array.from({length:el.value.split('\n').length},(_,i)=>i+1).join('\n');nums.scrollTop=el.scrollTop;
   }
   el.onscroll=()=>nums.scrollTop=el.scrollTop;
   const note=(text,tone='')=>{status.dataset.tone=tone;status.textContent=text};
   const clear=()=>{note('Output');log.innerHTML='<p>Run your code to check it on two datasets.</p>'};
   const initialHTML=go.innerHTML;
   function cancel(){if(active)active();active=null;go.innerHTML=initialHTML;el.readOnly=false}
   stop=()=>{cancel();drafts[ix]=el.value};
   function options(){
     sel.innerHTML=pool.map((q,i)=>'<option value="'+i+'">'+(solved(id,q)?'✓ ':'')+(i+1)+'. '+esc(q.title)+'</option>').join('');
     sel.value=ix;$('#completed').textContent=solved(id,item)?'✓ Solved':'';
     $('#questionNum').textContent=pool.filter(q=>solved(id,q)).length+' / '+pool.length+' solved'
   }
   const drafts=pageDrafts[id];
   function move(i){
     cancel();if(item)drafts[ix]=el.value;
     ix=i;session[id]=ix;item=pool[ix];save();options();
     next.textContent=ix===pool.length-1?'First question':'Next question';
     $('#level').textContent=item.level;$('#qTitle').textContent=item.title;$('#brief').textContent=item.task;
     $('#transmit').innerHTML=sql?
      '<div class="tableName">flights <small>Sample data</small></div>'+grid(data.schema,arc.sample)+
      '<details class="crew" '+(/\bcrew\b/i.test(item.answer)?'open':'')+'><summary>crew</summary>'+grid(data.crewCols,arc.crew)+'</details>':
      '<div class="tableName">Input lists <small>Already loaded</small></div><pre>'+esc(item.variables.map(k=>k+' = '+JSON.stringify(data.lists[k]).replaceAll(',',', ')).join('\n'))+'</pre><p>Use the variables directly. Print the result with <code>print()</code>.</p>';
     $('#clue').open=false;$('#revealCode').open=false;$('#clue p').textContent=item.hint;$('#revealCode pre').textContent=item.answer;
     el.value=drafts[ix]??item.start;el.scrollTop=0;el.scrollLeft=0;number();clear();
     port.scrollTop=0;body.scrollTop=0;side.scrollTop=0;$('.simBench').scrollTop=0;
   }
   function runNow(){
     if(active){cancel();note('Run stopped.');return}
     const code=el.value;
     if(!code.trim()){note('Enter some code first.','bad');log.replaceChildren();el.focus();return}
     log.replaceChildren();note(cache[id]?'Checking both datasets…':'Loading '+lang+' and checking both datasets…');go.textContent='Stop';el.readOnly=true;
     active=sandbox(id,{inputs:data.inputs,answer:item.answer,code},result=>{
       cancel();log.replaceChildren();
       const {ok,error,target,output,feedback}=result||{};
       if(ok){
         session[id+'|'+item.title]=item.answer;save();options();progress();
         const all=pool.every(q=>solved(id,q));
         note(all?'✓ All '+lang+' questions solved!':'✓ Correct! Both datasets passed.','good');
       }else note(error?'Check your code':'Try again','bad');
       if(error)log.innerHTML='<pre class="err">'+esc(error)+'</pre>';
       if(feedback)log.innerHTML+='<p>'+esc(feedback)+'</p>';
       if(output!==undefined)log.innerHTML+='<h4>Your output</h4>'+textout(output);
       if(!ok&&target!==undefined&&!feedback?.includes('sample passed'))log.innerHTML+='<h4>Expected output</h4>'+textout(target);
       if(ok&&!saved)log.innerHTML+='<p>Progress stays in this tab while browser storage is unavailable.</p>';
       if(status.getBoundingClientRect().bottom>innerHeight-98)go.scrollIntoView({block:'center'})
     })
   }
   move(ix);
   sel.onchange=()=>move(Number(sel.value));next.onclick=()=>move((ix+1)%pool.length);
   $('#startOver').onclick=()=>{cancel();el.value=item.start;number();clear();el.focus()};
   $('#pasteSol').onclick=()=>{cancel();el.value=item.answer;number();clear();el.focus();el.scrollIntoView({block:'nearest'})};
   go.onclick=runNow;
   el.oninput=()=>{number();if(status.dataset.tone)clear()};
   el.onkeydown=e=>{
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();if(!active)runNow();return}
    if(e.key==='Enter'&&!sql&&!el.readOnly){
      const prev=el.value.slice(0,el.selectionStart).split('\n').pop(),spaces=prev.match(/^ */)[0]+(prev.trim().endsWith(':')?'    ':'');
      if(spaces){e.preventDefault();el.setRangeText('\n'+spaces,el.selectionStart,el.selectionEnd,'end');el.oninput()}
    }
   }
 }
 function shuffle(a){
   for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
 }
 function pairs(){
   let waiting;
   stop=()=>clearTimeout(waiting);
   function start(){
     clearTimeout(waiting);
     const deck=shuffle(arc.pairs.slice()).slice(0,6);
     let first=null,matched=0,moves=0,locked=false;
     body.innerHTML='<div class="miniStats"><b id="pScore"></b><span id="matchBest"></span><button class="portBtn" id="shuffle">New round</button></div><p id="pBrief" role="status">Flip a purple code card and a blue meaning card to make a pair.</p><div class="pairboard"></div>';
     const board=$('.pairboard'),hint=$('#pBrief'),score=$('#pScore'),update=()=>{
       score.textContent=matched+' / '+deck.length+' pairs · '+moves+(moves===1?' move':' moves');
       $('#matchBest').textContent=session.match?'Best '+session.match+' moves':''
     };
     $('#shuffle').onclick=start; update();
     const choices=[0,1].map(side=>shuffle(deck.map((duo,idx)=>({idx,side,label:duo[side]}))));
     function reveal(b,item,on){b.classList.toggle('flip',on);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?item.label:b.dataset.label)}
     for(let a=0;a<deck.length;a++)for(const side of [0,1]){
       const item=choices[side][a],b=document.createElement('button');
       b.className='flipCard color'+side;
       b.dataset.label=(side?'Meaning card ':'Code card ')+(a+1);
       b.innerHTML='<span><i>'+(side?'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="14" cy="14" r="8"/><ellipse cx="14" cy="14" rx="14" ry="4" transform="rotate(-27 14 14)"/></svg>':'&lt;/&gt;')+'</i><b>'+esc(item.label)+'</b></span>';
       reveal(b,item,false);board.append(b);
       b.onclick=()=>{
         if(locked||b.disabled)return;
         if(first?.b===b){reveal(b,item,false);first=null;hint.textContent='Pick either card colour to start.';return}
         if(first?.item.side===side){reveal(first.b,first.item,false);first=null}
         reveal(b,item,true);
         if(!first){first={b,item};hint.textContent=side?'Find the purple code card.':'Find the blue meaning card.';return}
         moves++;const prev=first;first=null;
         if(item.idx===prev.item.idx){
           matched++;b.disabled=prev.b.disabled=true;
           hint.textContent='✓ '+deck[item.idx].join(' · ');
           if(matched===deck.length){
            session.match=Math.min(session.match||Infinity,moves);save();
            hint.textContent='All pairs matched in '+moves+' moves! Play another round for a fresh set.';
            $('#shuffle').textContent='Play again';$('#shuffle').focus({preventScroll:true})
           }
         }else{
           locked=true;hint.textContent='Different meanings. Remember these two and try again.';
           waiting=setTimeout(()=>{reveal(b,item,false);reveal(prev.b,prev.item,false);locked=false},1100)
         }
         update()
       }
     }
   }
   start()
 }
 function meteors(){
  const seconds=Math.max(4,Math.min(90,Number(arc.seconds)||12));
  let clock,wait,round,lives,hits,relaxed,paused,playing,deadline,remaining;
  const rand=n=>Math.floor(Math.random()*n);
  const cleanup=()=>{clearInterval(clock);clearTimeout(wait)};
  const meteorTask=i=>{
    const x=rand(10)+3,y=rand(9)+2,k=rand(6)+2,n=rand(8)+1;
    switch(i%6){
      case 0:return [x+' + '+y,x+y];
      case 1:return [x+' × '+y,x*y];
      case 2:return ['Mean of '+(x-k+5)+', '+(x+5)+', '+(x+k+5),x+5];
      case 3:return [10*n+'% of '+(10*y),n*y];
      case 4:return ['Median of '+shuffle([x,x+y,x+y+k]).join(', '),x+y];
      default:return [x*y+' ÷ '+y+' + '+k,x+k]
    }
  };
  const ship='<svg class="starship" viewBox="0 0 90 90"><defs><linearGradient id="hull"><stop stop-color="#658baa"/><stop offset=".45" stop-color="#fff"/><stop offset=".78" stop-color="#b9d0de"/><stop offset="1" stop-color="#456284"/></linearGradient></defs><path fill="#3fc4ff" d="m35 62 10 27 10-27Z"/><path fill="#c9ffff" d="m39 62 6 19 6-19Z"/><path d="M45 3 57 34 80 60 55 56 51 66 39 66 35 56 10 60 33 34Z" fill="url(#hull)" stroke="#f7fbff"/><path d="M33 34 35 56 10 60zm24 0-2 22 25 4z" fill="#f77438"/><path d="M45 20q-8 11-5 22l5 4 5-4q3-11-5-22" fill="#032134" stroke="#57e9ff"/><path d="M39 63h12" stroke="#36404e" stroke-width="5"/></svg>';
  function startScreen(last){
    cleanup();playing=false;paused=false;
    body.innerHTML='<div class="meteorIntro"><h3>'+(last||'Defend your ship')+'</h3><p>Blast 10 meteors with mental maths. Pick the correct answer before impact. You have three shields.</p><div class="startBtns"><button class="ignite" id="countdownPlay">Timed · '+seconds+'s each</button><button class="portBtn" id="zenPlay">Relaxed · No timer</button></div><p class="record"></p></div>';
    $('.record').textContent='Best hits   ·   Timed '+(session.timed||0)+' / 10   ·   Relaxed '+(session.relaxed||0)+' / 10';
    $('#countdownPlay').onclick=()=>start(false);$('#zenPlay').onclick=()=>start(true)
  }
  function start(easy){
    relaxed=easy;round=0;lives=3;hits=0;paused=false;
    body.innerHTML='<div class="miniStats"><b id="mScore"></b><span id="shield"></span><button class="portBtn" id="holdRound">Pause</button><button class="portBtn" id="again">Restart</button></div><div class="flightArea"><div id="rock"></div><div class="shotBeam"></div>'+ship+'<div id="equation"></div><div id="mTime"></div><div id="mBar"></div></div><div id="answers"></div><p id="respond" role="status"></p>';
    $('#holdRound').onclick=pause;$('#again').onclick=()=>startScreen();shoot()
  }
  function pause(){
   if(!playing)return;
   if(paused){deadline=performance.now()+remaining;paused=false}else{paused=true;remaining=Math.max(0,deadline-performance.now())}
   $('#holdRound').textContent=paused?'Resume':'Pause';$('.flightArea').classList.toggle('freeze',paused);
   $$('#answers button').forEach(b=>b.disabled=paused);
   $('#respond').textContent=paused?'Round paused.':relaxed?'Choose an answer when you are ready.':'Choose the answer or press 1, 2, 3 or 4.';
  }
  function score(){
    $('#mScore').textContent='Hits '+hits+' / 10';$('#shield').textContent='Shields '+lives+' / 3';
  }
  function shoot(){
    cleanup();playing=true;round++;score();
    const [question,correct]=meteorTask(round-1),options=new Set([correct]);
    while(options.size<4)options.add(Math.abs(correct+rand(13)-6));
    const card=$('.flightArea'),ans=$('#answers'),msg=$('#respond'),bar=$('#mBar'),rock=$('#rock');
    $('#holdRound').disabled=false;$('#equation').textContent=question;ans.replaceChildren();
    card.classList.remove('hit','miss');msg.textContent=relaxed?'Choose an answer when you are ready.':'Choose the answer or press 1, 2, 3 or 4.';
    function answer(val){
      if(!playing||paused)return;
      clearInterval(clock);playing=false;
      const good=val===correct;
      if(good)hits++;else lives--;
      score();card.classList.add(good?'hit':'miss');
      $('#holdRound').disabled=true;
      msg.textContent=good?'Direct hit! '+question+' = '+correct:(val===null?'Time up. ':'Shield lost. ')+question+' = '+correct;
      $$('#answers button').forEach(b=>{b.disabled=true;b.classList.toggle('right',+b.dataset.n===correct);b.classList.toggle('wrong',!good&&+b.dataset.n===val)});
      const key=relaxed?'relaxed':'timed';session[key]=Math.max(session[key]||0,hits);save();
      wait=setTimeout(()=>{if(hits===10||!lives)startScreen((hits===10?'Sector cleared! ':'Mission over. ')+hits+' / 10 hits');else shoot()},good?940:2050)
    }
    for(const [i,val] of shuffle([...options]).entries()){
      const b=document.createElement('button');b.innerHTML='<small>'+(i+1)+'</small>'+val;b.dataset.n=val;b.onclick=()=>answer(val);ans.append(b)
    }
    deadline=performance.now()+1000*seconds;
    function update(){
      if(paused||!playing)return;
      const ms=deadline-performance.now(),f=relaxed?1:Math.max(0,ms/(seconds*1000));
      $('#mTime').textContent=relaxed?'Relaxed':Math.max(0,Math.ceil(ms/1000))+'s';
      bar.style.transform='scaleX('+f+')';rock.style.top=(RM?29:20+39*(1-f))+'%';
      if(!relaxed&&ms<=0)answer(null)
    }
    update();if(!relaxed)clock=setInterval(update,45)
  }
  const keys=e=>{if(playing&&!paused&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&/^[1-4]$/.test(e.key))$$('#answers button')[Number(e.key)-1]?.click()};
  const hide=()=>{if(document.hidden&&playing&&!paused)pause()};
  document.addEventListener('visibilitychange',hide);port.addEventListener('keydown',keys);
  stop=()=>{cleanup();port.removeEventListener('keydown',keys);document.removeEventListener('visibilitychange',hide)};
  startScreen()
 }
});
}

(function () {
'use strict';
const PANEL_MARKUP = "<style>:host {\n  display:block; margin:clamp(1.1rem,3vw,2.4rem) 0; scroll-margin-top:7rem;\n  font:400 1rem/1.5 var(--f,system-ui,sans-serif);\n  color:var(--ink,#152a40); text-align:left;\n  --local-edge:var(--edge,#bfcbd1); --local-muted:var(--pencil,#435a69);\n}\n*,*::before,*::after { box-sizing:border-box; }\n[hidden] { display:none !important; }\n.shell {\n  background:var(--tile,var(--card,#f8fafb)); border:1px solid var(--local-edge);\n  border-radius:var(--r,20px); padding:clamp(.9rem,2.8vw,2.2rem);\n}\nh3,h4,p,pre { margin:0; }\nh3 { color:var(--head,#112a41); font-size:clamp(1.65rem,4vw,2.65rem); line-height:1.15; letter-spacing:-.04em; }\nheader p { margin:.45rem 0 1.15rem; color:var(--local-muted); }\nbutton {\n  color:inherit; background:transparent; border:1px solid var(--local-edge);\n  font:600 .92rem/1.25 var(--f,system-ui,sans-serif); padding:.58em .95em;\n  border-radius:.65rem; min-height:42px; cursor:pointer;\n}\nbutton:hover:not(:disabled) { border-color:var(--pen,#1d677c); }\nbutton:focus-visible { outline:3px solid var(--pen,#166a83); outline-offset:3px; }\nbutton:disabled { opacity:.45; cursor:default; }\nbutton.main, .topics [aria-pressed=\"true\"] { background:var(--hl,#98e6e0); color:var(--on-hl,#0c2131); border-color:transparent; }\n.topics,.samples,.controls,.values { display:flex; flex-wrap:wrap; align-items:center; gap:.45rem; }\n.topics button,.samples button,.values,.listing,.console pre { font-family:var(--mono,ui-monospace,monospace); }\n.topics { padding-bottom:1.1rem; border-bottom:1px solid var(--local-edge); }\n.problem { margin:1rem 0 .75rem; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:.65rem; }\nh4 {font-size:clamp(1.02rem,2vw,1.22rem); color:var(--head,#142e44); line-height:1.4; }\n.samples button { min-height:36px; padding:.35em .7em; font-size:.86rem; }\n.samples [aria-pressed=\"true\"] { border-color:var(--pen,#166a83); box-shadow:inset 0 0 0 1px var(--pen,#166a83); }\n.panels { display:grid; grid-template-columns:minmax(0,1.3fr) minmax(0,1fr); gap:1rem; align-items:stretch; }\n.editor { background:#0d1a28; border:1px solid #314153; border-radius:14px; color:#f3f5fa; overflow:hidden; }\n.editor-head { display:flex; justify-content:space-between; padding:.65rem .9rem; color:#afc6d2; font:500 .85rem/1.35 var(--mono,ui-monospace,monospace); border-bottom:1px solid #2c4050; }\n.listing { position:relative; margin:.55rem 0 .75rem; }\n.row { display:flex; align-items:center; min-height:2.18em; padding: .2em .3em .2em 3em; font-size:clamp(.82rem,1.4vw,1rem); }\n.row code { font:inherit; white-space:pre; tab-size:4; }\n.row[aria-current=\"step\"] { background:#193746; }\n.kw { color:#92e4e1; } .num { color:#ffc68c; } .str { color:#c6dca3; }\n.cursor { position:absolute; left:1.45rem; color:#ffd59a; transform:translateY(-50%); transition:top .24s ease; }\n.route { position:absolute; inset:0; pointer-events:none; overflow:visible; }\n.route path { fill:none; stroke:#98c4d1; stroke-width:1.45; stroke-linecap:round; stroke-linejoin:round; }\n.inspect { padding:.15rem .25rem; display:grid; align-content:start; gap:.75rem; min-width:0; }\n.readout,.console { display:grid; gap:.35rem; }\n.label { font-size:.85rem; font-weight:700; color:var(--local-muted); }\n.values { font-size:1.03rem; font-variant-numeric:tabular-nums; }\n.values span { background:var(--card,#fff); border:1px solid var(--local-edge); padding:.14rem .45rem; border-radius:.35rem; }\n.explain { min-height:4.1em; }\n.decision { font:700 .85rem/1.5 var(--mono,ui-monospace,monospace); margin-right:.4rem; color:var(--pen,#166278); }\n.console { padding-top:.55rem; border-top:1px solid var(--local-edge); }\n.console pre { white-space:pre-wrap; font-size:.94rem; line-height:1.25; }\n.controls { margin-top:1rem; }\n@media(max-width:700px) {\n  .panels { grid-template-columns:minmax(0,1fr); }\n  .inspect { gap:.5rem; }\n  .explain { min-height:0; }\n  .row { padding-left:3.25em; }\n}\n@media(pointer:coarse){button,.samples button{min-height:44px;}}\n@media(prefers-reduced-motion:reduce){.cursor{transition:none;}}\n</style><div class=\"shell\">\n  <header>\n    <h3>Python in motion</h3>\n    <p>Play dabao, ya ek-ek line samajhne ke liye Next line chuno.</p>\n  </header>\n  <div class=\"topics\" role=\"group\" aria-label=\"Python topic\">\n    <button type=\"button\" data-topic=\"if/else\" aria-pressed=\"true\">if/else</button>\n    <button type=\"button\" data-topic=\"for\" aria-pressed=\"false\">for</button>\n    <button type=\"button\" data-topic=\"while\" aria-pressed=\"false\">while</button>\n    <button type=\"button\" data-topic=\"def\" aria-pressed=\"false\">def</button>\n  </div>\n  <div class=\"problem\">\n    <h4 data-question></h4>\n    <div class=\"samples\" role=\"group\" aria-label=\"if/else input\" data-samples>\n      <button type=\"button\" data-sample=\"3\" aria-pressed=\"true\">n = 3</button>\n      <button type=\"button\" data-sample=\"4\" aria-pressed=\"false\">n = 4</button>\n    </div>\n  </div>\n  <div class=\"panels\">\n    <div class=\"editor\">\n      <div class=\"editor-head\"><span>Python</span><span data-location></span></div>\n      <div class=\"listing\">\n        <div class=\"code-rows\"></div>\n        <span class=\"cursor\" aria-hidden=\"true\">➜</span>\n        <svg class=\"route\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><path class=\"rail\"></path><path class=\"tip\"></path></svg>\n      </div>\n    </div>\n    <div class=\"inspect\">\n      <div class=\"readout\"><span class=\"label\">Variables</span><div class=\"values\" data-values></div></div>\n      <div class=\"explain\" aria-live=\"polite\" aria-atomic=\"true\"><span class=\"decision\" data-decision hidden></span><span data-note></span></div>\n      <div class=\"console\"><span class=\"label\">Output</span><pre data-output></pre></div>\n    </div>\n  </div>\n  <div class=\"controls\" role=\"group\" aria-label=\"Playback\">\n    <button type=\"button\" data-play class=\"main\">▶ Play</button>\n    <button type=\"button\" data-back>Back</button>\n    <button type=\"button\" data-next>Next line</button>\n    <button type=\"button\" data-restart>Restart</button>\n  </div>\n</div>\n";
function pythonLesson(topic, sample = 3) {
  const steps = [];
  const output = [];
  const show = (line, values, note, decision = '') => {
    steps.push({line, values, note, decision, output: [...output]});
  };
  let code, question;
  if (topic === 'if/else') {
    question = 'Even print hoga ya Odd?';
    code = ['n = ' + sample, 'if n % 2 == 0:', '    print("Even")', 'else:', '    print("Odd")', 'print("Done")'];
    const v = {n:sample};
    show(0, v, 'n mein ' + sample + ' rakha. Ab dekho, 2 se divide karne par kya bachta hai.');
    if (sample % 2 === 0) {
      show(1, v, sample + ' % 2 = 0. Condition sahi hai, isliye if ke andar jao.', 'YES');
      output.push('Even');
      show(2, v, 'Even print hua. Ab else ko skip karke aakhri line par jao.');
    } else {
      show(1, v, sample + ' % 2 = 1. Condition galat hai. Even wali line chhod kar else ke andar jao.', 'NO');
      output.push('Odd');
      show(4, v, 'else ke andar Odd print hua. Ab aakhri line par jao.');
    }
    output.push('Done');
    show(5, v, 'Done dono cases mein print hota hai. Yeh line if/else ke bahar hai.');
  } else if (topic === 'for') {
    question = '1 se 8 tak kitne numbers 4 se poore divide hote hain?';
    code = ['count = 0', 'for i in range(1, 9):', '    if i % 4 == 0:', '        count += 1', 'print(count)'];
    let count = 0;
    show(0, {count}, 'Shuru mein count 0 hai. Yeh line sirf ek baar chalegi.');
    for (let i = 1; i <= 8; i++) {
      show(1, {i, count}, 'for ne ' + i + ' liya. Ab if check karega ki 4 se divide karne par kitna bachta hai.');
      const r = i % 4;
      if (r === 0) {
        show(2, {i, count}, i + ' % 4 = 0. Neeche count += 1 chalega.', 'YES');
        count += 1;
        show(3, {i, count}, 'count ' + (count - 1) + ' se ' + count + ' hua. Ab wapas for par.');
      } else {
        show(2, {i, count}, i + ' % 4 = ' + r + '. count ' + count + ' hi rahega. Agla number lene ke liye wapas for par.', 'NO');
      }
    }
    show(1, {i:8, count}, '8 aakhri value thi. range(1, 9) mein 9 include nahi hota. Ab loop ke bahar jao.');
    output.push(String(count));
    show(4, {i:8, count}, '4 aur 8 dono match hue. print(count) ne 2 dikhaya.');
  } else if (topic === 'while') {
    question = 'Countdown kab rukega?';
    code = ['left = 3', 'while left > 0:', '    print(left)', '    left -= 1', 'print("Done")'];
    let left = 3;
    show(0, {left}, 'left mein 3 rakha. Ab while apni condition check karega.');
    while (left > 0) {
      show(1, {left}, left + ' > 0 sahi hai. Loop ke andar jao.', 'YES');
      output.push(String(left));
      show(2, {left}, left + ' print hua. Ab left ko 1 kam karo.');
      left -= 1;
      show(3, {left}, 'left ' + (left + 1) + ' se ' + left + ' hua. Wapas while par jaakar condition dobara check karo.');
    }
    show(1, {left}, '0 > 0 galat hai. Loop se bahar niklo. 0 print nahi hoga.', 'NO');
    output.push('Done');
    show(4, {left}, 'Loop khatam. Aakhri print ne Done dikhaya.');
  } else if (topic === 'def') {
    question = 'Function ka jawaab wapas kahan jaata hai?';
    code = ['def double(n):', '    return n * 2', '', 'answer = double(3)', 'print(answer)'];
    show(0, {}, 'Python ne double naam ka function bana liya. Andar ka code tab chalega jab double(3) call hoga.');
    show(3, {}, 'double(3) call hua. 3 function ke andar n ko milega.');
    show(0, {n:3}, 'Ab function ke andar hain. n ki value 3 hai. Agli line return hai.');
    show(1, {n:3}, '3 × 2 = 6. return yeh 6 wapas double(3) wali line ko bhejta hai.');
    show(3, {answer:6}, 'Function se 6 aaya. Ab answer mein 6 store hua.');
    output.push('6');
    show(4, {answer:6}, 'print(answer) ne screen par 6 dikhaya.');
  } else {
    throw new Error('Unknown Python walkthrough');
  }
  return {code, question, steps};
}

function paintPythonLine(el, text) {
  const pattern = /("(?:[^"]*)"|\b(?:if|else|for|in|while|def|return|print|range)\b|\b\d+\b)/g;
  let start = 0;
  for (const token of text.matchAll(pattern)) {
    el.append(text.slice(start, token.index));
    const part = document.createElement('span');
    part.className = token[0][0] === '"' ? 'str' : /^\d/.test(token[0]) ? 'num' : 'kw';
    part.textContent = token[0];
    el.append(part);
    start = token.index + token[0].length;
  }
  el.append(text.slice(start));
}

class CWMPythonSteps extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this.shadowRoot.innerHTML = PANEL_MARKUP;
    this.topic = 'if/else';
    this.sample = 3;
    this.timer = null;
    this.position = 0;
    this.shadowRoot.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button || button.disabled) return;
      if (button.hasAttribute('data-play')) { this.togglePlay(); return; }
      this.stop();
      if (button.dataset.topic) { this.topic = button.dataset.topic; this.loadLesson(); return; }
      if (button.dataset.sample) { this.sample = Number(button.dataset.sample); this.loadLesson(); return; }
      if (button.hasAttribute('data-next')) this.position++;
      if (button.hasAttribute('data-back')) this.position--;
      if (button.hasAttribute('data-restart')) this.position = 0;
      this.render();
    });
    this.onHide = () => { if (document.hidden && this.timer !== null) { this.stop(); this.render(); } };
    this.resize = new ResizeObserver(() => this.placeArrows());
  }
  el(selector) { return this.shadowRoot.querySelector(selector); }
  connectedCallback() {
    this.loadLesson();
    this.resize.observe(this.el('.listing'));
    document.addEventListener('visibilitychange', this.onHide);
  }
  disconnectedCallback() {
    this.stop();
    this.resize.disconnect();
    document.removeEventListener('visibilitychange', this.onHide);
  }
  loadLesson() {
    this.stop();
    this.lesson = pythonLesson(this.topic, this.sample);
    this.position = 0;
    this.el('[data-question]').textContent = this.lesson.question;
    this.el('[data-samples]').hidden = this.topic !== 'if/else';
    for (const b of this.shadowRoot.querySelectorAll('[data-topic]')) b.setAttribute('aria-pressed', String(b.dataset.topic === this.topic));
    for (const b of this.shadowRoot.querySelectorAll('[data-sample]')) b.setAttribute('aria-pressed', String(Number(b.dataset.sample) === this.sample));
    this.rows = this.lesson.code.map(text => {
      const row = document.createElement('div');
      row.className = 'row';
      const code = document.createElement('code');
      paintPythonLine(code, text);
      row.append(code);
      return row;
    });
    this.el('.code-rows').replaceChildren(...this.rows);
    this.render();
  }
  stop() {
    clearTimeout(this.timer);
    this.timer = null;
  }
  queue() {
    const delay = this.lesson.steps[this.position].decision ? 2300 : 1750;
    this.timer = setTimeout(() => {
      this.position++;
      if (this.position === this.lesson.steps.length - 1) this.stop();
      else this.queue();
      this.render();
    },delay);
  }
  togglePlay() {
    if (this.timer !== null) this.stop();
    else {
      if (this.position === this.lesson.steps.length - 1) this.position = 0;
      this.queue();
    }
    this.render();
  }
  placeArrows() {
    if (!this.lesson || !this.isConnected) return;
    const step = this.lesson.steps[this.position];
    const next = this.lesson.steps[this.position + 1];
    const center = i => this.rows[i].offsetTop + this.rows[i].offsetHeight / 2;
    const at = center(step.line);
    this.el('.cursor').style.top = at + 'px';
    const rail = this.el('.rail'), tip = this.el('.tip');
    if (!next) { rail.setAttribute('d',''); tip.setAttribute('d',''); return; }
    const to = center(next.line);
    rail.setAttribute('d','M 17 ' + at + ' H 6 V ' + to + ' H 17');
    tip.setAttribute('d','M 13 ' + (to - 3) + ' L 17 ' + to + ' L 13 ' + (to + 3));
  }
  render() {
    const s = this.lesson.steps[this.position], last = this.position === this.lesson.steps.length - 1;
    this.rows.forEach((row,i) => {
      if (i === s.line) row.setAttribute('aria-current','step');
      else row.removeAttribute('aria-current');
    });
    this.el('[data-location]').textContent = 'Line ' + (s.line + 1);
    const values = Object.entries(s.values).map(([label,value]) => {
      const node = document.createElement('span');
      node.textContent = label + ' = ' + value;
      return node;
    });
    this.el('[data-values]').replaceChildren(...(values.length ? values : ['—']));
    this.el('[data-decision]').hidden = !s.decision;
    this.el('[data-decision]').textContent = s.decision;
    this.el('[data-note]').textContent = s.note;
    this.el('[data-output]').textContent = s.output.join('\n') || '—';
    this.el('[data-back]').disabled = this.position === 0;
    this.el('[data-next]').disabled = last;
    this.el('[data-restart]').disabled = this.position === 0 && this.timer === null;
    this.el('[data-play]').textContent = this.timer !== null ? 'Ⅱ Pause' : last ? '↻ Replay' : '▶ Play';
    this.placeArrows();
  }
}
if (!customElements.get('cwm-python-steps')) customElements.define('cwm-python-steps', CWMPythonSteps);

})();

function mountPythonSteps() {
  const stack = document.getElementById('stack');
  const maths = stack && stack.querySelector('#rocketlab, #tree-lesson');
  if (!maths || stack.querySelector('cwm-python-steps')) return;
  const host = document.createElement('cwm-python-steps');
  host.id = 'python-in-motion';
  host.setAttribute('role', 'region');
  host.setAttribute('aria-label', 'Python in motion');
  maths.after(host);
  const pythonCard = stack.querySelector('#tool-py');
  if (pythonCard) {
    const link = document.createElement('a');
    link.href = '#python-in-motion';
    link.textContent = 'Explore Python animations';
    link.style.cssText = 'display:inline-block;margin:.7rem 0 0;color:var(--pen);font-weight:650;text-decoration:underline;text-underline-offset:.2em';
    pythonCard.append(link);
  }
}

// Select one edition on page load. A running lesson is never interrupted.
(function startPage(){
  const root=document.documentElement;
  const space=()=>{root.dataset.edition='space';startSpaceAcademy();mountPythonSteps()};
  const edition=editionFor(Date.now(),location.search);
  if(edition==='space'||typeof SITE!=='object'||!SITE?.today){space();return}
  const original=document.querySelector('link[rel="stylesheet"][href$="cwm-assets/academy.css"]');
  const base='./cwm-assets/holidays/'+edition;
  const tag=document.createElement('script'), sheet=document.createElement('link');
  let done=false,styleReady=false,scriptReady=false;
  const timeout=setTimeout(fallback,7000);
  const oldTitle=document.title;
  const old=Array.from(document.body.childNodes);
  const show=()=>{document.body.style.removeProperty('visibility')};
  function fallback(){
    if(done)return;
    done=true;
    clearTimeout(timeout);
    sheet.remove();tag.remove();
    if(original)original.disabled=false;
    root.classList.remove('xmas');
    document.title=oldTitle;
    show();space()
  }
  function useTheme(){
    if(done||!styleReady||!scriptReady)return;
    if(typeof tag.runHoliday!=='function'||!tag.holidayHTML){fallback();return}
    const template=document.createElement('template');
    template.innerHTML=tag.holidayHTML;
    const play=document.getElementById('playroom'), sim=document.getElementById('simUI');
    if(!template.content.querySelector('#home')||!play||!sim){fallback();return}
    const anchor=location.hash.slice(1);
    try{
      if(original)original.disabled=true;
      root.classList.toggle('xmas',edition==='christmas');
      root.dataset.edition=edition;
      sheet.media='all';
      document.body.replaceChildren(template.content,play,sim);
      document.title=tag.holidayTitle;
      const config={...SITE,hero:{...SITE.hero,...CWM_HOLIDAYS[edition]}};
      tag.runHoliday(config);
      mountPythonSteps();
      clearTimeout(timeout);
      done=true;
      tag.remove();
      show();
      if(anchor)requestAnimationFrame(()=>document.getElementById(anchor)?.scrollIntoView({behavior:'instant'}));
    }catch(error){
      console.error('Holiday edition unavailable',error);
      document.body.replaceChildren(...old);
      fallback()
    }
  }
  document.body.style.visibility='hidden';
  tag.onload=()=>{scriptReady=true;useTheme()};
  sheet.onload=()=>{styleReady=true;useTheme()};
  tag.onerror=sheet.onerror=fallback;
  sheet.rel='stylesheet';sheet.media='print';sheet.href=base+'.css';
  tag.src=base+'.js';
  document.head.append(sheet,tag);
})();

let qIdx=0,qAns=new Array(Q.length).fill(null),qOk=new Array(Q.length).fill(null),done=false;

function showPage(p,btn){
  ['teoria','quiz'].forEach(id=>document.getElementById('page-'+id).classList.toggle('hidden',id!==p));
  document.querySelectorAll('.ntab').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  if(p==='quiz'&&!done)renderQ();
}
function renderDots(){
  document.getElementById('qDots').innerHTML=Q.map((_,i)=>`<div class="qdot ${i===qIdx?'active':qOk[i]===true?'qok':qOk[i]===false?'qno':''}" onclick="goQ(${i})"></div>`).join('');
  document.getElementById('qBar').style.width=(qAns.filter(a=>a!==null).length/Q.length*100)+'%';
}
function goQ(i){qIdx=i;renderQ();}
function renderQ(){
  if(done){showResults();return;}
  const q=Q[qIdx];const answered=qAns[qIdx]!==null;
  const dmap={easy:'Fácil',med:'Medio',hard:'Difícil'};
  const dcls={easy:'qb-easy',med:'qb-med',hard:'qb-hard'};
  const codeHtml=q.code?`<div class="qcode">${q.code.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</div>`:'';
  const optsHtml=q.opts.map((o,i)=>{
    let cls='opt';
    if(answered){cls+=' ';if(i===q.ans)cls+='ok';else if(i===qAns[qIdx])cls+='no';}
    return `<button class="${cls}" onclick="ansQ(${i})" ${answered?'disabled':''}><div class="opt-l">${o.l}</div><div class="opt-main">${o.t}</div></button>`;
  }).join('');
  const fbHtml=answered?`<div class="fb ${qOk[qIdx]?'fb-ok':'fb-no'} show"><div class="fb-tag">${qOk[qIdx]?'✓ CORRECTO':'✗ INCORRECTO'}</div><div class="fb-exp">${q.exp}</div><div class="trap"><div class="trap-tag">⚠ TRAMPA</div><div class="trap-txt">${q.trap}</div></div></div>`:'';
  const navHtml=answered?`<div class="qnav">${qIdx>0?`<button class="btn btn-g" onclick="goQ(${qIdx-1})">← Anterior</button>`:''} ${qIdx<Q.length-1?`<button class="btn btn-p" onclick="goQ(${qIdx+1})">Siguiente →</button>`:`<button class="btn btn-p" onclick="finish()">Ver resultados</button>`}</div>`:'';
  document.getElementById('qWrap').innerHTML=`<div class="qcard"><div class="qmeta"><span class="qnum">PREGUNTA ${qIdx+1}/${Q.length}</span><span class="qbadge ${dcls[q.diff]}">${dmap[q.diff]}</span><span class="qbadge qb-topic">${q.seg} · ${q.topic}</span></div><div class="qintro">${q.intro}</div>${codeHtml}<div class="qtxt">${q.q}</div><div class="opts">${optsHtml}</div>${fbHtml}${navHtml}</div>`;
  renderDots();window.scrollTo(0,0);
}
function ansQ(i){
  if(qAns[qIdx]!==null)return;
  qAns[qIdx]=i;qOk[qIdx]=i===Q[qIdx].ans;
  if(qAns.every(a=>a!==null))done=true;
  renderQ();
}
function finish(){done=true;showResults();}
function showResults(){
  const total=Q.length,correct=qOk.filter(Boolean).length,pct=Math.round(correct/total*100);
  const cls=pct>=80?'var(--green)':pct>=60?'var(--amber)':'var(--red)';
  const segs=['2.1','2.2','2.3'];
  const segData=segs.map(s=>{const qs=Q.filter(q=>q.seg===s);const c=qs.filter(q=>qOk[Q.indexOf(q)]).length;return{s,c,t:qs.length};});
  const cats=[
    {id:'Estilos arquitectónicos',l:'Estilos arquitectónicos',c:'#4338ca'},
    {id:'Estilos arquitectónicos — Broker',l:'Broker',c:'#4338ca'},
    {id:'ATAM',l:'ATAM',c:'#6d28d9'},
    {id:'ATAM — árbol de utilidad',l:'ATAM árbol de utilidad',c:'#6d28d9'},
    {id:'Modelo 4+1',l:'Modelo 4+1',c:'#1a5fa8'},
    {id:'Atributos de calidad y tácticas',l:'Tácticas arquitectónicas',c:'#0d9488'},
    {id:'Atributos de calidad — ISO 25010 en diseño',l:'ISO 25010 en diseño',c:'#0d9488'},
    {id:'SOLID',l:'Principios SOLID',c:'#b45309'},
    {id:'SOLID — DIP',l:'SOLID — DIP',c:'#b45309'},
    {id:'Patrones GoF — Creacionales',l:'GoF Creacionales',c:'#4338ca'},
    {id:'Patrones GoF — Estructurales',l:'GoF Estructurales',c:'#6d28d9'},
    {id:'Patrones GoF — Comportamiento',l:'GoF Comportamiento',c:'#1a5fa8'},
    {id:'Patrones GoF — distinción',l:'GoF distinción',c:'#c0392b'},
    {id:'Patrones GoF — distinción Facade/Adapter',l:'Facade vs Adapter',c:'#c0392b'},
    {id:'Cohesión y acoplamiento',l:'Cohesión y acoplamiento',c:'#0d9488'},
    {id:'Fragmentación y replicación',l:'Fragmentación y replicación',c:'#b45309'},
    {id:'NoSQL — selección',l:'NoSQL selección',c:'#6d28d9'},
    {id:'Heurísticas de Nielsen',l:'Heurísticas de Nielsen',c:'#1a5fa8'},
    {id:'Prototipos',l:'Prototipos',c:'#4338ca'},
    {id:'Wireframes y diseño de interfaz',l:'Wireframes',c:'#0d9488'},
    {id:'Evaluación de usabilidad',l:'Evaluación de usabilidad',c:'#b45309'},
  ];
  const catRows=cats.map(cat=>{
    const qs=Q.filter(q=>q.topic===cat.id);if(!qs.length)return'';
    const nc=qs.filter(q=>qOk[Q.indexOf(q)]).length;const p=Math.round(nc/qs.length*100);
    return `<div class="cat-row"><span class="cat-name">${cat.l}</span><div class="cat-track"><div class="cat-fill" style="width:${p}%;background:${cat.c}"></div></div><span class="cat-val">${c}/${qs.length}</span></div>`;
  }).join('');
  document.getElementById('qWrap').innerHTML=`<div class="results">
    <div class="r-score" style="color:${cls}">${pct}%</div>
    <div class="r-lbl">${correct} de ${total} correctas · Área 2 — Diseño</div>
    <div class="r-grid">${segData.map(d=>`<div class="r-item"><div class="r-num" style="color:${d.c/d.t>=.8?'var(--green)':d.c/d.t>=.6?'var(--amber)':'var(--red)'}">${d.c}/${d.t}</div><div class="r-nm-lbl">${d.s}</div></div>`).join('')}</div>
    <div class="cat-rows">${catRows}</div>
    <button class="btn btn-p" onclick="restart()">🔄 Repetir</button>
  </div>`;
  document.getElementById('qBar').style.width='100%';
  document.getElementById('qDots').innerHTML='';
}
function restart(){qIdx=0;qAns=new Array(Q.length).fill(null);qOk=new Array(Q.length).fill(null);done=false;renderQ();}
function toggleTheme(){
  const d=document.body.classList.toggle('dark');
  document.getElementById('themeBtn').textContent=d?'☀️':'🌙';
  localStorage.setItem('t-a2rep',d?'dark':'light');
}
(function(){
  if(localStorage.getItem('t-a2rep')==='dark'){document.body.classList.add('dark');document.getElementById('themeBtn').textContent='☀️';}
})();

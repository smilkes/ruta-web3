/* Interfaz: renderiza el currículo y gestiona el calendario. */
const $=id=>document.getElementById(id);
function element(tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;}
function link(url,text,cls){const a=element('a',text,cls);a.href=url;a.target='_blank';a.rel='noopener';return a;}
function renderCurriculum(){
  for(const w of CURRICULUM){
    const details=element('details',undefined,'week');details.dataset.week=w.week;
    const summary=element('summary'); const topic=element('span',w.title,'topic');topic.append(element('small',`Semana ${w.week}`,'dates'));
    summary.append(element('span',String(w.week).padStart(2,'0'),'num'),topic,element('span','+','plus'));
    const body=element('div',undefined,'body');
    body.append(element('h4','Explora y practica'),element('p',w.activity,'activity'),element('h4','Tu proyecto o práctica'),element('p',w.project,'project'),element('h4','Lo que aprenderás a hacer'),element('p',w.objective),element('h4','Recursos'),link(w.primary,'Abrir curso principal ↗','primary'));
    const refs=element('div',undefined,'resources');for(const r of w.resources){if(r.label)refs.append(document.createTextNode(r.label+': '));refs.append(link(r.url,r.url),element('br'));}body.append(refs);details.append(summary,body);$(w.phase).append(details);
  }
}
function config(){return {start:$('start').value,pace:Number($('pace').value),frequency:Number($('frequency').value),meetday:Number($('meetday').value),time:$('time').value,offset:Number($('offset').value)};}
function refresh(){
  const c=config(),valid=!!c.start,span=c.pace*7; const fmt=i=>formatDate(dateAt(c.start,i));
  document.querySelectorAll('.download').forEach(b=>b.disabled=!valid);
  document.querySelectorAll('.week').forEach((w,i)=>w.querySelector('.dates').textContent=valid?fmt(i*span)+' — '+fmt((i+1)*span-1):`Semana ${i+1}`);
  document.querySelectorAll('.phase-date').forEach(e=>e.textContent=valid?fmt((+e.dataset.first-1)*span)+' — '+fmt(+e.dataset.last*span-1):'');
  $('end').textContent=valid?'Inicio: '+fmt(0)+' · Cierre estimado: '+fmt(CURRICULUM.length*span-1):'Elige una fecha para ver tu calendario.';
}
function downloadCalendar(kind){
  if(!$('start').value)return;
  try{const content=buildCalendar(kind,config(),CURRICULUM);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));a.download=kind==='study'?'ruta-web3-estudio.ics':'ruta-web3-encuentros.ics';document.body.append(a);a.click();const url=a.href;a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){alert(e.message);}
}
renderCurriculum();['start','pace'].forEach(id=>$(id).addEventListener('change',refresh));$('study').onclick=()=>downloadCalendar('study');$('meet').onclick=()=>downloadCalendar('meet');refresh();

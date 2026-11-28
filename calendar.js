/* Funciones puras: fechas UTC, eventos y serialización iCalendar. */
const DAY = 86400000;
function dateAt(start, days = 0) {
  const date = new Date(Date.parse(start + 'T00:00:00Z') + days * DAY);
  if (!Number.isFinite(date.getTime())) throw new Error('Fecha inválida');
  return date;
}
const dateStamp = date => date.toISOString().slice(0,10).replace(/-/g,'');
const timeStamp = date => date.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
const formatDate = date => new Intl.DateTimeFormat('es-CO',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(date);
function escapeICS(s) {return String(s).replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');}
function foldICS(s) {
  let out='', n=0; const encoder=new TextEncoder();
  for (const c of s) {const b=encoder.encode(c).length; if(n+b>75){out+='\r\n ';n=1;} out+=c;n+=b;}
  return out;
}
function buildCalendar(kind, config, curriculum, now=new Date()) {
  const {start,pace,frequency=2,meetday=6,time='17:00',offset=-5}=config;
  if (![1,2,3].includes(pace)) throw new Error('Ritmo inválido');
  dateAt(start); const span=pace*7;
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ruta Web3//Calendario//ES','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
  function event(id,title,desc,begin,end,timed=false) {
    lines.push('BEGIN:VEVENT','UID:'+id+'@ruta-web3.local','DTSTAMP:'+timeStamp(now),'SUMMARY:'+escapeICS(title),'DESCRIPTION:'+escapeICS(desc));
    const suffix=timed?':':';VALUE=DATE:'; const stamp=timed?timeStamp:dateStamp;
    lines.push('DTSTART'+suffix+stamp(begin),'DTEND'+suffix+stamp(end),'END:VEVENT');
  }
  if(kind==='study') {
    curriculum.forEach((w,i)=>event(`study-${start}-${pace}-${i}`,`Ruta Web3 · ${w.week} · ${w.title}`,`${w.activity}\nProyecto: ${w.project}\n${[w.primary,...w.resources.map(r=>r.url)].join('\n')}`,dateAt(start,i*span),dateAt(start,(i+1)*span)));
  } else if(kind==='meet') {
    if (![1,2].includes(frequency)||![0,3,6].includes(meetday)||!Number.isFinite(offset)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new Error('Revisa la hora y frecuencia del encuentro.');
    const [h,m]=time.split(':').map(Number);
    for(let i=meetday;i<curriculum.length*span;i+=frequency*7){
      const begin=new Date(dateAt(start,i).getTime()+(h*60+m-offset*60)*60000);
      event(`meeting-${start}-${i}`,'Ruta Web3 · Encuentro de seguimiento','Compartir avances, ideas, preguntas y próximos pasos.',begin,new Date(begin.getTime()+20*60000),true);
    }
  } else throw new Error('Calendario desconocido');
  lines.push('END:VCALENDAR');return lines.map(foldICS).join('\r\n')+'\r\n';
}

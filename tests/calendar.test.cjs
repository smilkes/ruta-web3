const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const ctx=vm.createContext({TextEncoder});for(const f of ['curriculum.js','calendar.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx);
const run=(s)=>vm.runInContext(s,ctx);const make=(kind,pace=1,frequency=2)=>run(`buildCalendar('${kind}',{start:'2027-01-04',pace:${pace},frequency:${frequency},meetday:6,time:'17:00',offset:-5},CURRICULUM,new Date('2026-11-28T00:00:00Z'))`);
test('57 ordered modules',()=>assert.equal(run('CURRICULUM.length===57 && CURRICULUM.every((w,i)=>w.week===i+1)'),true));
test('57 study events and exclusive end date',()=>{let s=make('study');assert.equal((s.match(/BEGIN:VEVENT/g)||[]).length,57);assert.match(s,/DTSTART;VALUE=DATE:20270104\r\nDTEND;VALUE=DATE:20270111/);assert.ok(s.includes('DTEND;VALUE=DATE:20280207'));});
test('pace doubles study interval',()=>assert.match(make('study',2),/DTSTART;VALUE=DATE:20270104\r\nDTEND;VALUE=DATE:20270118/));
test('biweekly and weekly meetings, Colombia time, 20 minutes',()=>{const s=make('meet');assert.equal((s.match(/BEGIN:VEVENT/g)||[]).length,29);assert.equal((make('meet',1,1).match(/BEGIN:VEVENT/g)||[]).length,57);assert.match(s,/DTSTART:20270110T220000Z\r\nDTEND:20270110T222000Z/);});
test('UTF-8 line folding and CRLF',()=>{for(const l of make('study').split('\r\n'))assert.ok(Buffer.byteLength(l)<=75);assert.ok(!make('study').replace(/\r\n/g,'').includes('\n'));});
test('unique event identifiers',()=>{let ids=make('study').match(/^UID:.+$/gm);assert.equal(new Set(ids).size,57);});

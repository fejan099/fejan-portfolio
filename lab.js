(()=>{
const el=id=>document.getElementById(id),modal=el('lab'),editor=el('query'),level=el('level'),task=el('exercise'),msg=el('feedback'),result=el('resultTable'),run=el('runSQL');
let worker,timer,index=0;
function stop(){clearTimeout(timer);if(worker)worker.terminate();worker=null;run.disabled=false}
function clear(){msg.textContent='';msg.className='';result.replaceChildren()}
function choose(i){
 stop();clear();index=i;level.selectedIndex=Math.floor(i/10);task.replaceChildren();
 const start=level.selectedIndex*10;
 exercises.slice(start,start+10).forEach((e,n)=>task.add(new Option((n+1)+'. '+e.topic,start+n)));
 task.value=i;
 el('promptSQL').textContent=exercises[i].question;
 el('expected').textContent='Expected output · '+targets[i]+'.';
 el('hintSQL').textContent=exercises[i].hint;
 el('answerSQL').textContent=answers[i]+';';
 editor.value=i===0?'SELECT * FROM Customers;':'';
 modal.querySelectorAll('details').forEach(d=>d.open=false);
 el('nextSQL').textContent=i===29?'Start over':'Next question';
}
for(const [name,cols] of Object.entries(tables)){const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=name+'  ';p.append(strong,cols.join(', '));el('schemaSQL').append(p)}
function display(data){
 clear();run.disabled=false;clearTimeout(timer);
 if(data.error){msg.className='problem';msg.textContent=data.error;return}
 msg.textContent=data.rows.length+' rows · '+(data.match?'Matches the sample answer.':'Results differ from the sample answer. Check the columns and rows.');
 msg.className=data.match?'correct':'';
 const table=document.createElement('table');
 for(const [i,row] of [data.columns,...data.rows].entries()){
 const tr=table.insertRow();
 row.forEach(value=>{const cell=document.createElement(i?'td':'th');cell.textContent=value??'NULL';tr.append(cell)})
 }
 result.append(table);
}
function execute(){
 if(run.disabled)return;
 const sql=editor.value.trim();
 if(!sql){editor.focus();return display({error:'Type a SELECT query first.'})}
 if(sql.length>4000)return display({error:'Please shorten your query.'});
 clear();run.disabled=true;msg.textContent='Running query…';
 try{
 if(!worker)worker=new Worker('engine.js');
 worker.onmessage=e=>display(e.data);
 worker.onerror=()=>{stop();display({error:'Could not load SQLite. Try again or open Streamlit.'})};
 timer=setTimeout(()=>{stop();display({error:'Query timed out. Try a smaller result or a simpler join.'})},7000);
 worker.postMessage({sql,answer:answers[index],ordered:[4,6,25,29].includes(index)});
 }catch(e){stop();display({error:'SQLite could not start. Try the Streamlit link.'})}
}
level.onchange=()=>choose(level.selectedIndex*10);
task.onchange=()=>choose(+task.value);
el('nextSQL').onclick=()=>choose((index+1)%30);
el('resetSQL').onclick=()=>choose(index);
editor.oninput=()=>{if(run.disabled)stop();clear()};
editor.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();execute()}};
run.onclick=execute;
el('launchLab').onclick=()=>modal.showModal();
el('closeLab').onclick=()=>modal.close();modal.onclose=stop;
choose(0);
})();

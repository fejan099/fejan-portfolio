importScripts('sql-asm.js','lab-data.js');
const ready=initSqlJs().then(SQL=>{
 const db=new SQL.Database();
 db.exec(seedSQL);
 db.exec('PRAGMA query_only=ON');
 return db;
});
onmessage=async ({data:{sql,answer,ordered}})=>{
 try{
 const db=await ready;
 function run(text){
 if(!/^\s*(select|with)\b/i.test(text))throw Error('Start with SELECT or WITH. This practice database is read-only.');
 const stmt=db.prepare(text);
 try{
 const columns=stmt.getColumnNames(),rows=[];
 while(stmt.step()){
 const row=stmt.get();
 if(row.some(v=>typeof v==='object'&&v!==null||String(v).length>2500))throw Error('Use shorter text or numeric values.');
 rows.push(row);
 if(rows.length>500)throw Error('More than 500 rows. Add LIMIT 500 or narrow your query.');
 }
 return {columns,rows};
 }finally{stmt.free()}
 }
 const result=run(sql), expected=run(answer);
 function key(rows){const values=rows.map(row=>JSON.stringify(row.map(v=>typeof v==='number'?+v.toFixed(5):v)));return JSON.stringify(ordered?values:values.sort())}
 postMessage({...result,match:result.columns.length===expected.columns.length&&key(result.rows)===key(expected.rows)});
 }catch(e){postMessage({error:e.message||String(e)})}
};

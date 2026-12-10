function grade(qs,answers){
  if(!qs.length||qs.some(q=>!Number.isInteger(answers[q.id])))return null;
  const wrong=qs.filter(q=>answers[q.id]!==q.a).map(q=>q.id);
  return {total:qs.length,correct:qs.length-wrong.length,wrong};
}
function applyResult(s,qs,answers,mode){
  const r=grade(qs,answers);if(!r)return s;
  const tested=new Set(qs.map(q=>q.id));
  return {...s,wrong:[...new Set([...s.wrong.filter(id=>!tested.has(id)),...r.wrong])],history:[...s.history,{...r,mode,date:new Date().toISOString()}]};
}
if(typeof module!=='undefined')module.exports={grade,applyResult};

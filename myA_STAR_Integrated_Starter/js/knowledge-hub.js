const aiMode=document.getElementById('aiMode'),expertMode=document.getElementById('expertMode');
const aiPanel=document.getElementById('aiPanel'),expertPanel=document.getElementById('expertPanel');
function showMode(mode){const ai=mode==='ai';aiPanel.hidden=!ai;expertPanel.hidden=ai;aiMode.classList.toggle('selected',ai);expertMode.classList.toggle('selected',!ai);aiMode.setAttribute('aria-pressed',String(ai));expertMode.setAttribute('aria-pressed',String(!ai))}
aiMode.addEventListener('click',()=>showMode('ai'));expertMode.addEventListener('click',()=>showMode('expert'));
const question=document.getElementById('question'),charCount=document.getElementById('charCount');
question.addEventListener('input',()=>charCount.textContent=`${question.value.length} / 2000`);
document.getElementById('aiForm').addEventListener('submit',async e=>{
 e.preventDefault();const q=question.value.trim(),level=document.getElementById('studentLevel').value;if(!q)return;
 const result=document.getElementById('aiResult');result.hidden=false;result.innerHTML='<p>STAR AI is researching and preparing an explanation…</p>';
 try{
  const response=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,level})});
  const data=await response.json();if(!response.ok)throw new Error(data.error||'The service is not available.');
  const answer=document.createElement('div');answer.innerHTML='<h3>STAR AI explanation</h3>';const p=document.createElement('p');p.textContent=data.answer;answer.appendChild(p);
  if(data.sources?.length){const h=document.createElement('h3');h.textContent='Sources to explore';answer.appendChild(h);const list=document.createElement('ul');
   data.sources.forEach(s=>{const li=document.createElement('li'),a=document.createElement('a');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=s.title||s.url;li.appendChild(a);if(s.content){const d=document.createElement('p');d.textContent=s.content.slice(0,260);li.appendChild(d)}list.appendChild(li)});answer.appendChild(list)}
  result.replaceChildren(answer);
 }catch(err){result.textContent=`STAR AI could not answer: ${err.message} Check the backend setup and try again.`}
});
document.getElementById('expertForm').addEventListener('submit',async e=>{
 e.preventDefault();const result=document.getElementById('expertResult');result.hidden=false;result.textContent='Preparing your request…';
 const file=document.getElementById('attachment').files[0];if(file){result.textContent='Image upload is not enabled yet. The secure upload service must be configured before attachments can be sent.';return}
 const payload={level:document.getElementById('expertLevel').value,topic:document.getElementById('topic').value,question:document.getElementById('expertQuestion').value.trim(),difficulty:document.getElementById('attempt').value};
 try{const r=await fetch('/api/expert-request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw new Error(d.error||'Expert service is not configured.');result.textContent=d.message}
 catch(err){result.textContent=`Expert requests are not live yet: ${err.message}`}
});

import { TASKS, gradeRun, memoHashHex, verifyPayment, ReplayGuard, HORIZON, PRICE_XLM, receiptFingerprint } from "./core.js";
const $ = (id) => document.getElementById(id);
const subtle = crypto.subtle;
let proof = null, lastReceipt = null, quote = null;
const guard = new ReplayGuard(JSON.parse(localStorage.getItem("orbitgrade.claimed") || "[]"));

function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderGrade(name, answers){
  const g = gradeRun(answers);
  const rows = g.rows.map(r=>`<tr><td>${esc(r.title)}</td><td>${esc(answers[r.id]||"")}</td><td>${r.score.toFixed(2)}</td><td>${esc(r.reasons.join("; "))}</td></tr>`).join("");
  return {g, html:`<h3>${esc(name)}: composite ${g.composite} (${esc(g.verdict)})</h3><table><tr><th>Task</th><th>Answer</th><th>Score</th><th>Reason</th></tr>${rows}</table>`};
}
async function horizon(path){ const r = await fetch(HORIZON+path); if(!r.ok) throw new Error("Horizon "+r.status); return r.json(); }
async function checkChain(){
  try{ const root = await horizon("/"); $("chain").innerHTML = `<span class="ok">Connected.</span> Latest ledger ${esc(root.history_latest_ledger)} on Stellar testnet.`; }
  catch(e){ $("chain").innerHTML = `<span class="bad">Horizon unavailable right now.</span> ${esc(e.message)}`; }
}
async function loadProof(){
  proof = await (await fetch("examples/proof.json")).json();
  const a=$("proofLink"); a.href=proof.explorer; a.textContent=proof.txHash.slice(0,16)+"… ledger "+proof.ledger;
}
$("verifyProof").onclick = async () => {
  $("proofResult").textContent="Verifying on Horizon…";
  try{
    const tx = await horizon("/transactions/"+proof.txHash);
    const ops = await horizon("/transactions/"+proof.txHash+"/operations?limit=10");
    const v = verifyPayment({tx, operations: ops._embedded.records, seller: proof.seller, priceXlm: proof.priceXlm, memoHash: proof.memoHashHex, buyer: proof.buyer, nowMs: Date.now(), maxAgeMs: 0});
    $("proofResult").innerHTML = v.ok ? `<span class="ok">Verified.</span> Payer, seller, amount and memo binding all match.` : `<span class="bad">Not verified:</span> ${esc(v.reasons.join("; "))}`;
  }catch(e){ $("proofResult").innerHTML=`<span class="bad">${esc(e.message)}</span>`; }
};
$("loadRun").onclick = async () => {
  const run = await (await fetch("examples/recordedrun.json")).json();
  let html = `<p>${esc(run.note)}</p>`; const summary=[];
  for(const c of run.candidates){ const r=renderGrade(c.name,c.answers); html+=r.html; summary.push({name:c.name,composite:r.g.composite,verdict:r.g.verdict}); }
  $("results").innerHTML=html;
  lastReceipt={kind:"recorded live run",captured:run.captured,summary,proofTx:proof?.txHash};
  lastReceipt.fingerprint = await receiptFingerprint(lastReceipt, subtle);
  $("exportBtn").disabled=false;
};
$("exportBtn").onclick=()=>{
  const blob=new Blob([JSON.stringify(lastReceipt,null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="orbitgrade-receipt.json"; a.click();
};
$("ownForm").innerHTML = TASKS.map(t=>`<label>${esc(t.title)}: ${esc(t.prompt)}<textarea id="ans-${t.id}" rows="2"></textarea></label>`).join("");
function ownAnswers(){ const o={}; for(const t of TASKS) o[t.id]=$("ans-"+t.id).value; return o; }
$("quoteBtn").onclick=async()=>{
  try{
    const answers=ownAnswers();
    const req={task:"grade four agent answers",answer:JSON.stringify(answers),nonce:"q"+Date.now().toString(36)};
    quote={req, memoHash: await memoHashHex(req,subtle), seller: proof.seller, priceXlm: PRICE_XLM, answers, createdMs: Date.now()};
    $("quote").textContent=`Pay ${PRICE_XLM} XLM on Stellar testnet\nTo seller: ${quote.seller}\nMemo type: hash\nMemo hash hex: ${quote.memoHash}\nQuote valid for 30 minutes. Then paste the transaction hash below.`;
  }catch(e){ $("quote").textContent=e.message; }
};
$("payGradeBtn").onclick=async()=>{
  const out=$("ownResults");
  try{
    if(!quote) throw new Error("Create a quote first");
    const hash=$("txhash").value.trim().toLowerCase();
    if(guard.has(hash)) throw new Error("This transaction was already claimed. Replay refused.");
    const tx=await horizon("/transactions/"+hash);
    const ops=await horizon("/transactions/"+hash+"/operations?limit=10");
    const v=verifyPayment({tx,operations:ops._embedded.records,seller:quote.seller,priceXlm:quote.priceXlm,memoHash:quote.memoHash,buyer:$("buyer").value.trim()||undefined,nowMs:Date.now(),maxAgeMs:30*60*1000});
    if(!v.ok) throw new Error("Payment not verified: "+v.reasons.join("; "));
    if(!guard.claim(hash)) throw new Error("This transaction was already claimed. Replay refused.");
    localStorage.setItem("orbitgrade.claimed",JSON.stringify(guard.toJSON()));
    const r=renderGrade("Your agent",quote.answers);
    out.innerHTML=`<p class="ok">Payment verified on Stellar testnet. Grading released.</p>`+r.html;
    lastReceipt={kind:"paid evaluation",txHash:hash,composite:r.g.composite,verdict:r.g.verdict};
    lastReceipt.fingerprint=await receiptFingerprint(lastReceipt,subtle);
    $("exportBtn").disabled=false;
  }catch(e){ out.innerHTML=`<p class="bad">${esc(e.message)}</p>`; }
};
checkChain(); loadProof();

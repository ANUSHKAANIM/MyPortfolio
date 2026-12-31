(()=>{"use strict";

const img=document.getElementById('cutout');const fallback=document.querySelector('.portrait-full');function showOriginal(){img.hidden=true;fallback.hidden=false}img.addEventListener('error',showOriginal);if(img.complete&&!img.naturalWidth)showOriginal();
document.querySelector('.theme').onclick=()=>{document.body.classList.toggle('night');document.querySelector('.theme').textContent=document.body.classList.contains('night')?'☀':'◐'};
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.project-row').forEach(p=>p.hidden=b.dataset.filter!=='all'&&p.dataset.category!==b.dataset.filter)});
const detail=document.getElementById('detail'),title=document.getElementById('detail-title'),body=document.getElementById('detail-body');
const content={cyclone:['Rolling-horizon cyclone evacuation','<p>UGP supervised by Prof. Faiz Hamid. A rolling-horizon framework re-solves the team orienteering problem as new information arrives, using exact, learned and greedy re-planners.</p><p>In the controlled simulation, updated forecasts increased mean reward by 78% for greedy and 89% for the learned re-planner versus stale forecasts, and won all ten paired trials. The learned solver averaged 6.4 ms on Idalia tract-location-based snapshots, with synthetic populations and shelters; its mean gap was 2% relative to MILP solutions within a 1% tolerance.</p><p>Source: November 2026 undergraduate project report, Tables 4–6. These are research simulation results.</p>'],seva:['SevaSetu','<p>A self-initiated domestic workforce platform with salary logic, configurable contracts, and rule-based job matching. Payments and identity checks are mocked in the MVP.</p><a class="modal-link" href="https://github.com/ANUSHKAANIM/Sevasetu.app">Repository</a>'],amex:['American Express Default Prediction','<p>Team course project comparing six models on a 5.5M-row dataset. Tuned XGBoost achieved 87.88% accuracy and 0.938 ROC-AUC.</p><a class="modal-link" href="https://github.com/ANUSHKAANIM/American-Express">Repository</a>'],nexa:['NEXA','<p>Full-stack event management with test-mode payments, OTP sign-in, QR check-in and waitlist management.</p><a class="modal-link" href="https://github.com/ANUSHKAANIM/Nexa.ai">Repository</a>']};
document.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>{const item=content[b.dataset.detail];title.textContent=item[0];body.innerHTML=item[1];detail.showModal()});
document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>{title.textContent=b.dataset.caption;body.replaceChildren();const photo=new Image();photo.src=b.dataset.photo;photo.alt=b.dataset.caption;photo.className='dialog-photo';body.append(photo);detail.showModal()});

detail.querySelector(".close").addEventListener("click",()=>detail.close());
const topButton=document.getElementById("back-top");
const updateTop=()=>{topButton.hidden=window.scrollY<300};
window.addEventListener("scroll",updateTop,{passive:true});updateTop();topButton.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

})();

const products = [
  ["CT-01","Sleeveless basketball jersey","court","jersey",1],
  ["CT-02","Basketball shorts","court","shorts",1],
  ["CT-03","Short-sleeve performance T-shirt","court","tee",1],
  ["CT-04","Long-sleeve performance T-shirt","court","tee",1],
  ["CT-05","Women’s basketball jersey","court","jersey",1],
  ["PF-01","Fitted performance T-shirt","performance","tee",1],
  ["PF-02","Compression shorts","performance","shorts",1],
  ["PF-03","Capri leggings","performance","leggings",1],
  ["PF-04","Racerback sports bra","performance","bra",1],
  ["LS-01","Oversized hoodie","lifestyle","hoodie",1],
  ["LS-02","Core T-shirt","lifestyle","tee",0],
  ["LS-03","Crewneck sweatshirt","lifestyle","tee",0],
  ["LS-04","Windbreaker","lifestyle","jacket",0],
  ["LS-05","Track pants","lifestyle","leggings",0],
  ["LS-06","Longline track shorts","lifestyle","shorts",0],
  ["LS-07","Heritage football polo","lifestyle","tee",0],
  ["WL-01","Fitted zip-up jacket","lifestyle","jacket",0],
  ["WL-02","Flared pants","lifestyle","leggings",0],
  ["WL-03","Quarter-zip top","lifestyle","tee",0],
  ["WL-04","Performance skort","lifestyle","skirt",0],
  ["AC-01","Performance skull cap","accessories","cap",1],
  ["AC-02","Performance headband","accessories","cap",1],
  ["AC-03","Crew socks","accessories","socks",1],
  ["AC-04","Field cap","accessories","cap",0],
  ["AC-05","Sports bag","accessories","bag",1],
  ["TR-01","Training and running sneakers","footwear","shoe",2]
];
const catalog=document.querySelector('#catalog');
const dialog=document.querySelector('#productDialog');
const count=document.querySelector('#listCount');
let saved=new Set(JSON.parse(localStorage.getItem('rovify-interest')||'[]'));
count.textContent=saved.size;

function render(filter='all'){
  catalog.innerHTML='';
  products.filter(p=>filter==='all'||p[2]===filter).forEach((p,i)=>{
    const button=document.createElement('button');
    button.className=`product ${p[4]===1?'priority':p[4]===2?'development':''}`;
    button.innerHTML=`<span class="product-code">${p[0]}</span><div class="shape ${p[3]}"></div><span class="product-info"><span class="product-name">${p[1]}</span><span class="product-index">${String(i+1).padStart(2,'0')}</span></span>`;
    button.addEventListener('click',()=>openProduct(p));
    catalog.appendChild(button);
  });
}
function openProduct(p){
  dialog.querySelector('.dialog-code').textContent=`DROP 001 / ${p[0]}`;
  dialog.querySelector('.dialog-name').textContent=p[1];
  dialog.querySelector('.dialog-status').textContent=p[4]===2?'STATUS: IN DEVELOPMENT — PERFORMANCE TESTING REQUIRED':p[4]===1?'STATUS: FIRST-DROP PRIORITY':'STATUS: PROPOSED CATALOG';
  dialog.querySelector('.shape').className=`shape ${p[3]}`;
  const add=dialog.querySelector('.add');
  add.dataset.code=p[0];
  add.classList.toggle('saved',saved.has(p[0]));
  add.textContent=saved.has(p[0])?'ADDED TO INTEREST LIST':'ADD TO INTEREST LIST';
  dialog.showModal();
}
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelector('.add').addEventListener('click',e=>{
  const code=e.currentTarget.dataset.code;
  saved.has(code)?saved.delete(code):saved.add(code);
  localStorage.setItem('rovify-interest',JSON.stringify([...saved]));
  count.textContent=saved.size;
  e.currentTarget.classList.toggle('saved',saved.has(code));
  e.currentTarget.textContent=saved.has(code)?'ADDED TO INTEREST LIST':'ADD TO INTEREST LIST';
});
document.querySelectorAll('.filter-panel button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filter-panel button').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');render(b.dataset.filter);
}));
document.querySelector('.filter-trigger').addEventListener('click',()=>document.querySelector('.filter-panel').scrollIntoView({behavior:'smooth'}));
render();

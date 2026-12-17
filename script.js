
const hamb=document.querySelector('.hamb'),header=document.querySelector('header');
hamb.addEventListener('click',()=>{header.classList.toggle('navopen');hamb.textContent=header.classList.contains('navopen')?'×':'☰'});
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{const target=document.querySelector(link.getAttribute('href'));if(target){e.preventDefault();header.classList.remove('navopen');hamb.textContent='☰';target.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'',link.getAttribute('href'));}}));

const grid=document.querySelector('.cards');
const items=[...document.querySelectorAll('.cards article')];
const categoryButtons=[...document.querySelectorAll('.category-filters button')];
const smartButtons=[...document.querySelectorAll('.smart-filters button')];
const search=document.querySelector('#menuSearch');
const sort=document.querySelector('#menuSort');
const empty=document.querySelector('.empty-state');
let category='all', smart='all';
function applyMenu(){
  const q=(search.value||'').trim().toLowerCase();
  let visible=0;
  items.forEach(item=>{
    const name=item.querySelector('h3')?.innerText.toLowerCase()||'';
    const desc=item.querySelector('p')?.innerText.toLowerCase()||'';
    const catOK=category==='all'||item.dataset.cat===category;
    const dietOK=smart==='all'||(smart==='veg'&&item.dataset.diet==='veg')||(smart==='nonveg'&&item.dataset.diet==='nonveg')||(smart!=='veg'&&smart!=='nonveg'&&(item.dataset.tags||'').split(' ').includes(smart));
    const searchOK=!q||name.includes(q)||desc.includes(q);
    item.classList.toggle('hide',!(catOK&&dietOK&&searchOK));
    if(catOK&&dietOK&&searchOK)visible++;
  });
  const ordered=[...items].sort((a,b)=>{
    const pa=Number(a.dataset.price||0),pb=Number(b.dataset.price||0);
    if(sort.value==='low')return pa-pb;
    if(sort.value==='high')return pb-pa;
    if(sort.value==='az')return a.querySelector('h3').innerText.localeCompare(b.querySelector('h3').innerText);
    return items.indexOf(a)-items.indexOf(b);
  });
  ordered.forEach(item=>grid.appendChild(item));
  empty.classList.toggle('show',visible===0);
}
categoryButtons.forEach(btn=>btn.addEventListener('click',()=>{category=btn.dataset.filter;categoryButtons.forEach(x=>x.classList.toggle('active',x===btn));applyMenu();}));
smartButtons.forEach(btn=>btn.addEventListener('click',()=>{smart=btn.dataset.smart;smartButtons.forEach(x=>x.classList.toggle('active',x===btn));applyMenu();}));
search.addEventListener('input',applyMenu);sort.addEventListener('change',applyMenu);

const toast=document.querySelector('.toast');let timer;
document.querySelectorAll('.food button').forEach(button=>button.addEventListener('click',()=>{
  toast.textContent=button.dataset.item+' added to your sample enquiry list';
  toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2400);
}));
applyMenu();

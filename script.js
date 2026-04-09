// CURSOR
const dot = document.getElementById('dot'), ring = document.getElementById('ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove', e=>{mx=e.clientX;my=e.clientY;});
(function anim(){
  dot.style.left=mx+'px'; dot.style.top=my+'px';
  rx+=(mx-rx)*0.14; ry+=(my-ry)*0.14;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(anim);
})();
document.querySelectorAll('button,a,.cat-card,.product-card,.filter-pill,.social-pill,.pay-badge,.sz').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hovered'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hovered'));
});

// PRODUCTS DATA
const products = [
  {id:1,brand:'ZYRO',name:'Sculptural Wool Overcoat',emoji:'🧥',price:1290,orig:null,badge:'new',cat:'women',sizes:['XS','S','M','L']},
  {id:2,brand:'ZYRO',name:'Draped Silk Midi Dress',emoji:'👗',price:680,orig:null,badge:'new',cat:'women',sizes:['XS','S','M']},
  {id:3,brand:'ZYRO',name:'Cashmere Turtleneck',emoji:'🧤',price:420,orig:590,badge:'sale',cat:'men',sizes:['S','M','L','XL']},
  {id:4,brand:'ZYRO',name:'Structured Leather Tote',emoji:'👜',price:890,orig:null,badge:null,cat:'accessories',sizes:['One']},
  {id:5,brand:'ZYRO',name:'Wide-Leg Linen Trousers',emoji:'👖',price:310,orig:null,badge:'new',cat:'women',sizes:['XS','S','M','L']},
  {id:6,brand:'ZYRO',name:'Derby Leather Shoes',emoji:'👞',price:560,orig:780,badge:'sale',cat:'accessories',sizes:['38','40','42']},
  {id:7,brand:'ZYRO',name:'Relaxed Linen Blazer',emoji:'🥼',price:740,orig:null,badge:null,cat:'men',sizes:['S','M','L','XL']},
  {id:8,brand:'ZYRO',name:'Sculptural Gold Cuff',emoji:'💍',price:290,orig:null,badge:'new',cat:'accessories',sizes:['One']},
];

let cart=[];
function renderProducts(filter){
  const g=document.getElementById('productsGrid');
  const list = filter==='all'?products:filter==='sale'?products.filter(p=>p.badge==='sale'):products.filter(p=>p.cat===filter);
  g.innerHTML=list.map(p=>`
    <div class="product-card">
      <div class="product-img">
        <div class="product-img-emoji">${p.emoji}</div>
        ${p.badge?`<div class="product-badge badge-${p.badge}">${p.badge==='new'?'New':'Sale'}</div>`:''}
        <div class="product-wishlist">♡</div>
        <div class="product-quick-add" onclick="addToCart(${p.id})">Quick Add +</div>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-pricing">
          <span class="price-now">$${p.price.toLocaleString()}</span>
          ${p.orig?`<span class="price-was">$${p.orig.toLocaleString()}</span><span class="price-save">Save $${(p.orig-p.price).toLocaleString()}</span>`:''}
        </div>
        <div class="product-sizes">${p.sizes.map(s=>`<div class="sz">${s}</div>`).join('')}</div>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to Bag</button>
      </div>
    </div>
  `).join('');
}
renderProducts('all');

function filterProducts(btn,filter){
  document.querySelectorAll('.filter-pill').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(filter);
}

function addToCart(id){
  const p=products.find(x=>x.id===id);
  const ex=cart.find(x=>x.id===id);
  if(ex) ex.qty++; else cart.push({...p,qty:1});
  updateCart(); showToast(p.name+' added to bag');
}
function changeQty(id,d){
  const item=cart.find(x=>x.id===id);
  if(!item)return; item.qty+=d;
  if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  updateCart();
}
function updateCart(){
  const count=cart.reduce((a,i)=>a+i.qty,0);
  document.getElementById('cartCount').textContent=count;
  const total=cart.reduce((a,i)=>a+i.price*i.qty,0);
  document.getElementById('cartTotal').textContent='$'+total.toLocaleString();
  const body=document.getElementById('cartBody');
  if(!cart.length){body.innerHTML='<p style="color:var(--text-3);font-size:13px;text-align:center;padding:48px 0;font-weight:300;">Your bag is beautifully empty</p>';return;}
  body.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <div class="ci-img">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-brand">${item.brand}</div>
        <div class="ci-name">${item.name}</div>
        <div class="ci-meta">Size: M · Qty</div>
        <div class="ci-controls">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-n">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <div class="ci-price">$${(item.price*item.qty).toLocaleString()}</div>
    </div>
  `).join('');
}
function toggleCart(){
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartSidebar').classList.toggle('open');
}
function showToast(msg){
  const t=document.getElementById('toast');
  document.getElementById('toastMsg').textContent=msg;
  t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000);
}
function subscribe(){
  const v=document.getElementById('emailInput').value;
  if(v&&v.includes('@')){showToast('Welcome to the inner circle ✦');document.getElementById('emailInput').value='';}
}

// SCROLL REVEAL
const revealObserver = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');}),{threshold:0.08});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const categories = [
  {id:1, name:"Vegetables and fruits", icon:"🥑"},
  {id:2, name:"Bakery and biscuits", icon:"🍪"},
  {id:3, name:"Snacks and drinks", icon:"🍿"},
  {id:4, name:"Sweets and chocolates", icon:"🍫"},
  {id:5, name:"Household essentials", icon:"🧹"},
  {id:6, name:"Beauty and personal care", icon:"🧴"},
  {id:7, name:"Electronics", icon:"🎧"},
  {id:8, name:"Non-veg items", icon:"🍗"},
];

const products = [
  {id:1, name:"Avacado", price:80, stock:20, cat:1, emoji:"🥑"},
  {id:2, name:"Banana", price:70, stock:30, cat:1, emoji:"🍌"},
  {id:3, name:"Onion", price:100, stock:25, cat:1, emoji:"🧅"},
  {id:4, name:"Potato", price:50, stock:40, cat:1, emoji:"🥔"},

  {id:5, name:"Hide & Seek", price:40, stock:28, cat:2, emoji:"🍪"},
  {id:6, name:"Britannia Good Day", price:60, stock:24, cat:2, emoji:"🍪"},
  {id:7, name:"Chocolate Cake", price:500, stock:15, cat:2, emoji:"🍰"},
  {id:8, name:"Winkies Chocolate Roll", price:96, stock:23, cat:2, emoji:"🥐"},

  {id:9, name:"Lay's Potato Chips", price:20, stock:57, cat:3, emoji:"🍟"},
  {id:10, name:"Haldiram Bhujia", price:60, stock:43, cat:3, emoji:"🥨"},
  {id:11, name:"Doritos Cheese Nachos", price:35, stock:75, cat:3, emoji:"🌽"},
  {id:12, name:"Act II Butter Popcorn", price:35, stock:42, cat:3, emoji:"🍿"},

  {id:13, name:"Amul Dark Chocolate", price:99, stock:23, cat:4, emoji:"🍫"},
  {id:14, name:"Cadbury Dairy Milk", price:89, stock:34, cat:4, emoji:"🍫"},
  {id:15, name:"Kaju Katli", price:599, stock:25, cat:4, emoji:"🍬"},
  {id:16, name:"Rasgulla", price:199, stock:40, cat:4, emoji:"🍡"},

  {id:17, name:"Vacuum Cleaner", price:2999, stock:8, cat:5, emoji:"🧹"},
  {id:18, name:"Non-stick Pan", price:999, stock:10, cat:5, emoji:"🍳"},
  {id:19, name:"Lamp", price:699, stock:25, cat:5, emoji:"💡"},
  {id:20, name:"Waterbath Cleaner", price:999, stock:20, cat:5, emoji:"🧴"},

  {id:21, name:"Cetaphil Gentle Skin Cleanser", price:459, stock:37, cat:6, emoji:"🧼"},
  {id:22, name:"Minimalist Vitamin C Serum", price:299, stock:17, cat:6, emoji:"💧"},
  {id:23, name:"Vaseline Cocoa Body Oil", price:599, stock:29, cat:6, emoji:"🧴"},
  {id:24, name:"Treseme Keratin Shampoo", price:399, stock:20, cat:6, emoji:"🧴"},

  {id:25, name:"Hair Dryer", price:799, stock:43, cat:7, emoji:"💨"},
  {id:26, name:"Realme Airpods", price:2999, stock:18, cat:7, emoji:"🎧"},
  {id:27, name:"JBL Speakers", price:5999, stock:3, cat:7, emoji:"🔊"},
  {id:28, name:"Keyboard", price:899, stock:24, cat:7, emoji:"⌨️"},

  {id:29, name:"Chicken", price:270, stock:20, cat:8, emoji:"🍗"},
  {id:30, name:"Rohu Fish", price:280, stock:30, cat:8, emoji:"🐟"},
  {id:31, name:"Mutton", price:1299, stock:40, cat:8, emoji:"🥩"},
  {id:32, name:"Eggs", price:250, stock:30, cat:8, emoji:"🥚"},
];

const deliveryAgents = [
  {id:1, name:"Piyush", phone:"8628310972", vehicle:"DL-01-CA-1234"},
  {id:2, name:"Sonu", phone:"8907136190", vehicle:"UP-03-MP-8921"},
  {id:3, name:"Utkarsh", phone:"7829301937", vehicle:"HR-09-OQ-9021"},
  {id:4, name:"Gopal", phone:"9028492740", vehicle:"DL-02-CB-6230"},
  {id:5, name:"Prince", phone:"8239103921", vehicle:"DL-09-BC-9023"},
  {id:6, name:"Manik", phone:"920193910", vehicle:"WB-02-NC-0921"},
];

const customers = [
  {id:1, name:"Abhishek", email:"abhishek@gmail.com", phone:"920183089", address:"Noida"},
  {id:2, name:"Tanish", email:"tanish@gmail.com", phone:"8290102517", address:"UP"},
  {id:3, name:"Shivam", email:"shivam@gmail.com", phone:"9201920184", address:"Gurgaon"},
  {id:4, name:"Aditya", email:"aditya@gmail.com", phone:"7629012318", address:"New-delhi"},
  {id:5, name:"Ankit", email:"ankit@gmail.com", phone:"6719040182", address:"Delhi"},
];

// existing orders (subset) with item summaries for the "Your orders" view
let orders = [
  {id:1, customer:1, agent:1, date:"2026-05-02", total:380, status:"Delievered", items:["2x Avacado","4x Banana"]},
  {id:6, customer:6, agent:6, date:"2026-06-22", total:8995, status:"Out for Delievery", items:["1x Realme Airpods","2x JBL Speakers"]},
  {id:7, customer:1, agent:1, date:"2026-02-18", total:370, status:"Delievered", items:["2x Avacado","3x Banana"]},
  {id:12, customer:1, agent:5, date:"2026-06-15", total:140, status:"Order Confirmed", items:["3x Doritos Cheese Nachos","1x Act II Butter Popcorn"]},
];

const STATUS_STEPS = ["Order Confirmed","Packed","Shipped","Out for Delievery","Delievered"];

/* ============== STATE ============== */
let cart = {}; // {productId: qty}
let nextOrderId = 21;

/* ============== RENDER: CATEGORY NAV ============== */
const catNav = document.getElementById('catNav');
function renderCatNav(){
  catNav.innerHTML = `<button class="cat-chip active" data-cat="all">🛍️ All</button>` +
    categories.map(c=>`<button class="cat-chip" data-cat="${c.id}">${c.icon} ${c.name}</button>`).join('');
  catNav.querySelectorAll('.cat-chip').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      catNav.querySelectorAll('.cat-chip').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.cat-section').forEach(sec=>{
        sec.style.display = (cat==='all' || sec.dataset.cat===cat) ? '' : 'none';
      });
      if(cat!=='all'){
        document.querySelector(`.cat-section[data-cat="${cat}"]`).scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });
}
renderCatNav();

/* ============== RENDER: PRODUCT SECTIONS ============== */
const catSections = document.getElementById('categorySections');
function productCardHTML(p){
  const qty = cart[p.id] || 0;
  const low = p.stock < 20;
  return `
  <div class="product-card" data-pid="${p.id}">
    <div class="pc-img">${p.emoji}</div>
    ${low ? `<div class="pc-badge low">Only ${p.stock} left</div>` : `<div class="pc-badge">In stock</div>`}
    <div class="pc-name">${p.name}</div>
    <div class="pc-sub">${categories.find(c=>c.id===p.cat).name}</div>
    <div class="pc-bottom">
      <div class="pc-price">₹${p.price}</div>
      <div class="qty-zone">
        ${qty===0
          ? `<button class="add-btn" onclick="addToCart(${p.id})">ADD</button>`
          : `<div class="qty-stepper">
               <button onclick="changeQty(${p.id},-1)">−</button>
               <span>${qty}</span>
               <button onclick="changeQty(${p.id},1)">+</button>
             </div>`
        }
      </div>
    </div>
  </div>`;
}

function renderProducts(){
  catSections.innerHTML = categories.map(c=>{
    const items = products.filter(p=>p.cat===c.id);
    return `
    <section class="section cat-section" data-cat="${c.id}">
      <div class="section-head">
        <h2>${c.icon} ${c.name}</h2>
        <div class="sub">${items.length} items</div>
      </div>
      <div class="grid">
        ${items.map(productCardHTML).join('')}
      </div>
    </section>`;
  }).join('');
}
renderProducts();

/* ============== SEARCH ============== */
document.getElementById('searchInput').addEventListener('input', e=>{
  const q = e.target.value.trim().toLowerCase();
  if(q===''){
    document.querySelectorAll('.cat-chip').forEach((b,i)=>b.classList.toggle('active', i===0));
    document.querySelectorAll('.cat-section').forEach(sec=>sec.style.display='');
    document.querySelectorAll('.product-card').forEach(c=>c.style.display='');
    return;
  }
  document.querySelectorAll('.cat-chip').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.cat-section').forEach(sec=>{
    let visibleCount = 0;
    sec.querySelectorAll('.product-card').forEach(card=>{
      const pid = +card.dataset.pid;
      const name = products.find(p=>p.id===pid).name.toLowerCase();
      const match = name.includes(q);
      card.style.display = match ? '' : 'none';
      if(match) visibleCount++;
    });
    sec.style.display = visibleCount>0 ? '' : 'none';
  });
});

/* ============== CART LOGIC ============== */
function addToCart(pid){
  cart[pid] = (cart[pid]||0)+1;
  refreshAll();
}
function changeQty(pid, delta){
  cart[pid] = (cart[pid]||0)+delta;
  if(cart[pid]<=0) delete cart[pid];
  refreshAll();
}
function refreshAll(){
  renderProducts();
  renderCart();
  updateCartCount();
}
function updateCartCount(){
  const total = Object.values(cart).reduce((a,b)=>a+b,0);
  document.getElementById('cartCount').textContent = total;
}

/* ============== CART DRAWER ============== */
const drawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
function openCart(){ drawer.classList.add('open'); overlay.classList.add('open'); renderCart(); }
function closeCart(){ drawer.classList.remove('open'); overlay.classList.remove('open'); }

function renderCart(){
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  const entries = Object.entries(cart);

  if(entries.length===0){
    body.innerHTML = `<div class="cart-empty"><div class="emoji">🛒</div>Your cart is empty.<br>Add some groceries to get started.</div>`;
    foot.innerHTML = '';
    return;
  }

  body.innerHTML = entries.map(([pid,qty])=>{
    const p = products.find(x=>x.id===+pid);
    return `
    <div class="cart-item">
      <div class="ci-icon">${p.emoji}</div>
      <div class="ci-info">
        <h4>${p.name}</h4>
        <p>₹${p.price} × ${qty} = ₹${p.price*qty}</p>
      </div>
      <div class="qty-stepper">
        <button onclick="changeQty(${p.id},-1)">−</button>
        <span>${qty}</span>
        <button onclick="changeQty(${p.id},1)">+</button>
      </div>
    </div>`;
  }).join('');

  const subtotal = entries.reduce((sum,[pid,qty])=>sum + products.find(x=>x.id===+pid).price*qty, 0);
  const deliveryFee = subtotal >= 199 ? 0 : 25;
  const handling = 4;
  const total = subtotal + deliveryFee + handling;

  foot.innerHTML = `
    <div class="bill-row"><span>Items total</span><span>₹${subtotal}</span></div>
    <div class="bill-row"><span>Delivery fee</span><span>${deliveryFee===0?'FREE':'₹'+deliveryFee}</span></div>
    <div class="bill-row"><span>Handling charge</span><span>₹${handling}</span></div>
    <div class="bill-row total"><span>To pay</span><span>₹${total}</span></div>
    <button class="checkout-btn" onclick="placeOrder(${total})">Place order · ₹${total}</button>
  `;
}

/* ============== CHECKOUT ============== */
function placeOrder(total){
  const entries = Object.entries(cart);
  if(entries.length===0) return;

  const items = entries.map(([pid,qty])=>{
    const p = products.find(x=>x.id===+pid);
    p.stock = Math.max(0, p.stock - qty);
    return `${qty}x ${p.name}`;
  });

  const agent = deliveryAgents[Math.floor(Math.random()*deliveryAgents.length)];
  const order = {
    id: nextOrderId++,
    customer: 1,
    agent: agent.id,
    date: new Date().toISOString().slice(0,10),
    total: total,
    status: "Order Confirmed",
    items: items
  };
  orders.unshift(order);

  cart = {};
  closeCart();
  refreshAll();

  document.getElementById('modalOrderId').innerHTML =
    `Order #${order.id} · ₹${order.total}<br><span style="color:var(--muted); font-weight:400;">Assigned to ${agent.name} (${agent.vehicle})</span>`;
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal(){
  document.getElementById('modalOverlay').classList.remove('open');
  showView('orders');
}

/* ============== VIEW SWITCHING ============== */
function showView(view){
  document.getElementById('storeView').style.display = view==='store' ? '' : 'none';
  document.getElementById('ordersView').style.display = view==='orders' ? '' : 'none';
  document.getElementById('adminView').style.display = view==='admin' ? '' : 'none';
  if(view==='orders') renderOrders();
  if(view==='admin') renderAdmin();
  window.scrollTo({top:0, behavior:'smooth'});
}
document.querySelector('.logo').addEventListener('click', ()=>showView('store'));

/* ============== ORDERS / TRACKING VIEW ============== */
function renderOrders(){
  const list = document.getElementById('ordersList');
  const myOrders = orders.filter(o=>o.customer===1).sort((a,b)=> b.id-a.id);
  if(myOrders.length===0){
    list.innerHTML = `<div class="cart-empty"><div class="emoji">📦</div>No orders yet.</div>`;
    return;
  }
  list.innerHTML = myOrders.map(o=>{
    const agent = deliveryAgents.find(a=>a.id===o.agent);
    let stepIndex = STATUS_STEPS.indexOf(o.status);
    if(stepIndex<0) stepIndex = STATUS_STEPS.indexOf("Out for Delievery");
    const statusClass = o.status==='Delievered' ? 'status-delivered'
                        : o.status.includes('Out') ? 'status-out'
                        : o.status==='Shipped' ? 'status-shipped'
                        : 'status-confirmed';
    return `
    <div class="track-card">
      <div class="track-top">
        <div>
          <h4>Order #${o.id}</h4>
          <div class="meta">Placed on ${o.date} · Delivery partner: ${agent ? agent.name+' ('+agent.vehicle+')' : '—'}</div>
        </div>
        <div style="text-align:right;">
          <span class="status-pill ${statusClass}">${o.status}</span>
          <div class="meta" style="margin-top:6px;">₹${o.total}</div>
        </div>
      </div>
      <div class="progress-track">
        ${STATUS_STEPS.map((s,i)=>`
          <div class="p-step ${i<stepIndex?'done':''} ${i===stepIndex?'current':''}">
            <div class="p-line"></div>
            <div class="p-dot"></div>
            <div class="p-label">${s}</div>
          </div>
        `).join('')}
      </div>
      <div class="track-items">${o.items.map(i=>`<span>${i}</span>`).join('')}</div>
    </div>`;
  }).join('');
}

/* ============== ADMIN DASHBOARD ============== */
function renderAdmin(){
  const totalRevenue = orders.reduce((s,o)=>s+o.total,0);
  const lowStock = products.filter(p=>p.stock<20).length;
  document.getElementById('adminStats').innerHTML = `
    <div class="stat-card"><div class="num">${products.length}</div><div class="lbl">Products listed</div></div>
    <div class="stat-card"><div class="num">${orders.length}</div><div class="lbl">Total orders</div></div>
    <div class="stat-card"><div class="num">₹${totalRevenue.toLocaleString()}</div><div class="lbl">Revenue tracked</div></div>
    <div class="stat-card"><div class="num" style="${lowStock>0?'color:var(--accent)':''}">${lowStock}</div><div class="lbl">Low-stock alerts (&lt;20 units)</div></div>
    <div class="stat-card"><div class="num">${deliveryAgents.length}</div><div class="lbl">Delivery agents on roster</div></div>
    <div class="stat-card"><div class="num">${customers.length}</div><div class="lbl">Registered customers</div></div>
  `;
  setActiveAdminTab('inventory');
}

function setActiveAdminTab(tab){
  document.querySelectorAll('#adminTabs .tab').forEach(t=>t.classList.toggle('active', t.dataset.tab===tab));
  const content = document.getElementById('adminTabContent');

  if(tab==='inventory'){
    content.innerHTML = `<div class="table-wrap"><table>
      <tr><th>ID</th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th></tr>
      ${products.map(p=>`
        <tr>
          <td>#${p.id}</td>
          <td>${p.emoji} ${p.name}</td>
          <td>${categories.find(c=>c.id===p.cat).name}</td>
          <td>₹${p.price}</td>
          <td class="${p.stock<20?'low-stock':''}">${p.stock}${p.stock<20?' ⚠':''}</td>
        </tr>`).join('')}
    </table></div>`;
  }
  else if(tab==='orders'){
    content.innerHTML = `<div class="table-wrap"><table>
      <tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Agent</th><th>Status</th><th>Total</th></tr>
      ${orders.slice().sort((a,b)=>b.id-a.id).map(o=>{
        const cust = customers.find(c=>c.id===o.customer);
        const agent = deliveryAgents.find(a=>a.id===o.agent);
        return `<tr>
          <td>#${o.id}</td>
          <td>${cust?cust.name:'Customer #'+o.customer}</td>
          <td>${o.date}</td>
          <td>${agent?agent.name:'—'}</td>
          <td>${o.status}</td>
          <td>₹${o.total}</td>
        </tr>`;
      }).join('')}
    </table></div>`;
  }
  else if(tab==='customers'){
    content.innerHTML = `<div class="table-wrap"><table>
      <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Address</th></tr>
      ${customers.map(c=>`
        <tr><td>#${c.id}</td><td>${c.name}</td><td>${c.email}</td><td>${c.phone}</td><td>${c.address}</td></tr>
      `).join('')}
    </table></div>`;
  }
  else if(tab==='agents'){
    content.innerHTML = `<div class="table-wrap"><table>
      <tr><th>ID</th><th>Name</th><th>Phone</th><th>Vehicle no.</th><th>Active orders</th></tr>
      ${deliveryAgents.map(a=>{
        const active = orders.filter(o=>o.agent===a.id && o.status!=='Delievered').length;
        return `<tr><td>#${a.id}</td><td>${a.name}</td><td>${a.phone}</td><td>${a.vehicle}</td><td>${active}</td></tr>`;
      }).join('')}
    </table></div>`;
  }
  else if(tab==='payments'){
    content.innerHTML = `<div class="table-wrap"><table>
      <tr><th>Order ID</th><th>Amount</th><th>Mode</th><th>Status</th></tr>
      ${orders.slice().sort((a,b)=>b.id-a.id).map(o=>{
        const modes = ["UPI","Cash on Delievery","Credit card","Debit card","Wallet","Net banking"];
        const mode = modes[o.id % modes.length];
        const status = o.id>20 ? "Pending" : ["Completed","Pending","Completed","Failed","Cancelled","Completed","Completed","Refunded","Completed","Pending","Failed","Completed","Failed","Refunded","Pending","Refunded","Completed","Completed","Completed","Failed"][o.id-1] || "Completed";
        return `<tr><td>#${o.id}</td><td>₹${o.total}</td><td>${mode}</td><td>${status}</td></tr>`;
      }).join('')}
    </table></div>`;
  }
}

document.getElementById('adminTabs').addEventListener('click', e=>{
  if(e.target.classList.contains('tab')) setActiveAdminTab(e.target.dataset.tab);
});

/* ============== INIT ============== */
updateCartCount();
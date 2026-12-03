const products = [
 {id:1,name:"Air Force 1 '07",brand:"Nike",category:"Nike",price:4295,image:"shoe-air-force-white.png",tag:"BESTSELLER",color:"Triple White"},
 {id:2,name:"Air Force 1 Navy",brand:"Nike",category:"Nike",price:4595,image:"shoe-air-force-navy.png",tag:"POPULAR",color:"White / Navy"},
 {id:3,name:"P-6000 White",brand:"Nike",category:"Nike",price:3895,image:"shoe-running-white.png",tag:"NEW",color:"White / Silver"},
 {id:4,name:"Air Huarache",brand:"Nike",category:"Nike",price:4995,image:"shoe-training-black.png",tag:"",color:"Black / White"},
 {id:5,name:"Samba OG",brand:"Adidas",category:"Adidas",price:5495,image:"shoe-adidas-samba.png",tag:"TRENDING",color:"White / Black"},
 {id:6,name:"Runfalcon Navy",brand:"Adidas",category:"Adidas",price:2995,image:"shoe-adidas-runner-navy.png",tag:"",color:"Navy / White"},
 {id:7,name:"Superstar Classic",brand:"Adidas",category:"Classic",price:4995,image:"shoe-adidas-superstar.png",tag:"ICONIC",color:"Black / White"},
 {id:8,name:"Duramo White",brand:"Adidas",category:"Adidas",price:3295,image:"shoe-adidas-runner-white.png",tag:"",color:"White / Grey"},
 {id:9,name:"Speedcat OG",brand:"Puma",category:"Puma",price:4295,image:"shoe-puma-red.png",tag:"",color:"Red / White"},
 {id:10,name:"Chuck Taylor High",brand:"Converse",category:"Classic",price:3295,image:"shoe-converse-high.png",tag:"TIMELESS",color:"Black / White"},
 {id:11,name:"GEL-1130",brand:"ASICS",category:"Other",price:4595,image:"shoe-asics-black.png",tag:"",color:"Black / White"},
 {id:12,name:"Mexico 66",brand:"Onitsuka Tiger",category:"Other",price:5295,image:"shoe-onitsuka-yellow.png",tag:"STATEMENT",color:"Yellow / Black"},
 {id:13,name:"530 White",brand:"New Balance",category:"Other",price:4995,image:"shoe-new-balance-white.png",tag:"",color:"White / Silver"}
];
let activeCategory="all";
let cart=JSON.parse(localStorage.getItem("justryle-cart")||"[]");
const grid=document.getElementById("productGrid");
const peso=n=>"₱"+n.toLocaleString("en-PH");
function renderProducts(){
 let q=document.getElementById("searchInput").value.trim().toLowerCase();
 let list=products.filter(p=>(activeCategory==="all"||p.category===activeCategory||p.brand===activeCategory)&&(`${p.name} ${p.brand} ${p.color}`.toLowerCase().includes(q)));
 const sort=document.getElementById("sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);
 if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
 document.getElementById("resultCount").textContent=`${list.length} ${list.length===1?"pair":"pairs"}`;
 document.getElementById("emptyState").hidden=list.length!==0;
 grid.innerHTML=list.map(p=>`<article class="product-card">
  <div class="product-image">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<img src="assets/${p.image}" alt="${p.name} sneakers"><button class="quick-add" data-add="${p.id}">ADD TO BAG　＋</button></div>
  <div class="product-info"><div><h3>${p.name}</h3><p>${p.brand} · ${p.color}</p></div><span class="product-price">${peso(p.price)}</span></div>
 </article>`).join("");
}
function saveCart(){localStorage.setItem("justryle-cart",JSON.stringify(cart));renderCart();}
function addToCart(id){let item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast("Added to your bag ✳");}
function renderCart(){
 let count=cart.reduce((s,x)=>s+x.qty,0);
 document.getElementById("cartCount").textContent=count;
 document.getElementById("drawerCount").textContent=`(${count})`;
 let items=document.getElementById("cartItems");
 if(!cart.length){items.innerHTML='<div class="cart-empty">Your bag is taking a little breather.<br><span>Find something you love.</span></div>';}
 else items.innerHTML=cart.map(x=>{let p=products.find(y=>y.id===x.id);return `<div class="cart-row"><img src="assets/${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><p>${peso(p.price)}</p><div class="qty-controls"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><strong>${peso(p.price*x.qty)}</strong></div>`}).join("");
 document.getElementById("subtotal").textContent=peso(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));
}
function showToast(message){let t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2200);}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");document.getElementById("overlay").classList.remove("show");}
document.getElementById("filters").addEventListener("click",e=>{let b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("selected",x===b));renderProducts();});
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("sortSelect").addEventListener("change",renderProducts);
grid.addEventListener("click",e=>{let b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add));});
document.getElementById("cartItems").addEventListener("click",e=>{let b=e.target.closest("[data-qty]");if(!b)return;let item=cart.find(x=>x.id===Number(b.dataset.qty));item.qty+=Number(b.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x!==item);saveCart();});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{if(!cart.length){showToast("Your bag is empty.");return;}showToast("Demo checkout — connect a payment service to accept orders.");});
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchInput").focus();document.getElementById("shop").scrollIntoView({behavior:"smooth"});});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="You're on the list — thanks for joining JustRyle!";e.target.reset();});
renderProducts();renderCart();

const WHATSAPP_NUMBER = "8801333162597";
const products = [
 {id:1,name:"CeraVe Vitamin C Face Wash",category:"Beauty & Cosmetics",description:"Brightening facial cleanser · Sample listing",price:3250,tag:"Popular",style:"dark",symbol:"CeraVe"},
 {id:2,name:"CeraVe Moisturizing Cream",category:"Beauty & Cosmetics",description:"Daily moisturizing care · Sample listing",price:3990,tag:"Pre-booking",style:"",symbol:"CeraVe"},
 {id:3,name:"Bioderma Atoderm Baume",category:"Personal Care",description:"Intensive skin care · Sample listing",price:5150,tag:"Popular",style:"rose",symbol:"BIODERMA"},
 {id:4,name:"The Ordinary Hyaluronic Acid",category:"Beauty & Cosmetics",description:"Hydration serum · Sample listing",price:3400,tag:"Pre-booking",style:"",symbol:"THE ORDINARY"},
 {id:5,name:"Everyday Fragrance",category:"Perfume",description:"Fragrance collection · Sample listing",price:2450,tag:"New",style:"dark",symbol:"B2D"},
 {id:6,name:"Fashion Accessories",category:"Fashion",description:"Selected accessories · Sample listing",price:1850,tag:"Pre-booking",style:"rose",symbol:"STYLE"},
 {id:7,name:"Home Essentials",category:"Home & Kitchen",description:"Useful home products · Sample listing",price:2150,tag:"Selected",style:"",symbol:"HOME"},
 {id:8,name:"Personal Care Essentials",category:"Personal Care",description:"Daily care products · Sample listing",price:1290,tag:"Popular",style:"dark",symbol:"CARE"}
];
let cart = [];
let activeCategory = "সব";
const money = n => "৳ " + Number(n).toLocaleString("en-BD");
const grid = document.getElementById("productGrid");
function renderProducts(){
 const q = document.getElementById("searchInput").value.trim().toLowerCase();
 const category = document.getElementById("categoryFilter").value;
 const chosen = products.filter(p => (activeCategory==="সব" || p.category===activeCategory) && (category==="সব" || p.category===category) && (p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
 grid.innerHTML = chosen.length ? chosen.map(p=>`<article class="product-card"><div class="product-visual"><span class="product-tag">${p.tag}</span><div class="visual-symbol ${p.style}">${p.symbol}</div></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><div class="product-foot"><strong class="product-price">${money(p.price)}</strong><button class="add-btn" data-add="${p.id}">কার্টে যোগ +</button></div></div></article>`).join("") : '<p>এই নামে কোনো পণ্য পাওয়া যায়নি।</p>';
 grid.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(Number(btn.dataset.add))));
}
function addToCart(id){const p=products.find(x=>x.id===id);const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});updateCart();showToast("পণ্যটি কার্টে যোগ হয়েছে।")}
function updateCart(){
 document.getElementById("cartCount").textContent=cart.reduce((s,p)=>s+p.qty,0);
 document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price*p.qty,0));
 const box=document.getElementById("cartItems");
 box.innerHTML=cart.length?cart.map(p=>`<div class="cart-item"><div class="cart-thumb">B2D</div><div class="cart-item-info"><b>${p.name}</b><small>${money(p.price)} × ${p.qty}</small></div><div class="qty-controls"><button data-dec="${p.id}" aria-label="কমিয়ে দিন">−</button><span>${p.qty}</span><button data-inc="${p.id}" aria-label="বাড়িয়ে দিন">+</button></div></div>`).join(""):'<p class="empty-cart">আপনার কার্ট এখনো খালি।</p>';
 box.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>changeQty(+b.dataset.inc,1));
 box.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>changeQty(+b.dataset.dec,-1));
}
function changeQty(id,delta){const p=cart.find(x=>x.id===id);if(!p)return;p.qty+=delta;if(p.qty<=0)cart=cart.filter(x=>x.id!==id);updateCart()}
function openCart(){document.getElementById("cartDrawer").classList.add("show");document.getElementById("cartOverlay").classList.add("show")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("show");document.getElementById("cartOverlay").classList.remove("show")}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("categoryFilter").addEventListener("change",e=>{activeCategory="সব";document.querySelectorAll(".category-tile").forEach(x=>x.classList.toggle("active",x.dataset.category==="সব"));renderProducts()});
document.querySelectorAll(".category-tile").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;document.getElementById("categoryFilter").value="সব";document.querySelectorAll(".category-tile").forEach(x=>x.classList.toggle("active",x===b));document.getElementById("products").scrollIntoView({behavior:"smooth"});renderProducts()}));
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("cartOverlay").onclick=closeCart;
document.getElementById("checkoutBtn").onclick=()=>{
 if(!cart.length){showToast("অর্ডার করার আগে কার্টে পণ্য যোগ করুন।");return}
 const lines=cart.map(p=>`• ${p.name} — ${p.qty} × ${money(p.price)} = ${money(p.qty*p.price)}`).join("\n");
 const total=cart.reduce((s,p)=>s+p.qty*p.price,0);
 const message=`আসসালামু আলাইকুম, Border To Door। আমি এই পণ্যগুলো অর্ডার করতে চাই:\n\n${lines}\n\nআনুমানিক মোট: ${money(total)}\nপেমেন্ট: ৩৫% অগ্রিম + ৬৫% Cash on Delivery\n\nদয়া করে প্রাপ্যতা, ডেলিভারি চার্জ ও সম্ভাব্য সময় নিশ্চিত করবেন।`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
};
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("open");
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();updateCart();
const DEFAULT_PRODUCTS=[{"name": "Plain Paratha 1300g", "trade": 292, "mrp": 340}, {"name": "Mega Deshi Paratha 1600g", "trade": 344, "mrp": 400}, {"name": "Plain Paratha 650g (10 Pcs)", "trade": 155, "mrp": 180}, {"name": "KFK Low Fat Paratha 600g", "trade": 120, "mrp": 140}, {"name": "KFK Low Fat Paratha 1200g", "trade": 224, "mrp": 260}, {"name": "Chicken Samosa 250 gm", "trade": 193, "mrp": 220}, {"name": "Chicken Samosa 500gm", "trade": 382, "mrp": 440}, {"name": "Chicken Nuggets Kids 250g", "trade": 203, "mrp": 230}, {"name": "Chicken Nuggets Original 250g", "trade": 193, "mrp": 220}, {"name": "Chicken Nuggets Spicy 250g", "trade": 193, "mrp": 220}, {"name": "Chicken Sausage Plain 340 gm", "trade": 237, "mrp": 270}, {"name": "Chicken Sausage - Spicy 340gm", "trade": 237, "mrp": 270}, {"name": "Chicken Meat Ball 250g", "trade": 175, "mrp": 200}, {"name": "Chicken Meat ball Spicy 250g", "trade": 175, "mrp": 200}, {"name": "Chicken Spring Roll 250gm", "trade": 203, "mrp": 230}, {"name": "Vegetable Spring Roll 400g", "trade": 142, "mrp": 160}, {"name": "Chicken Strips 250g", "trade": 245, "mrp": 280}, {"name": "Dal Puri 450 gm", "trade": 132, "mrp": 150}, {"name": "Shami Kabab 200g", "trade": 220, "mrp": 250}, {"name": "Chicken Lollypop", "trade": 237, "mrp": 270}, {"name": "Crispy Chicken Wings 500gm", "trade": 300, "mrp": 350}, {"name": "Filo Pastry Sheet", "trade": 158, "mrp": 180}, {"name": "KFK Rice Flour Roti 500g retail", "trade": 138, "mrp": 160}, {"name": "Aloo Puri 450 gm", "trade": 132, "mrp": 150}, {"name": "Vegetable Samosa 400g", "trade": 142, "mrp": 160}, {"name": "Vegetable Singara 300g", "trade": 124, "mrp": 140}, {"name": "Vegetable Singara 500gm", "trade": 177, "mrp": 200}, {"name": "French Fry 500g", "trade": 190, "mrp": 220}, {"name": "French Fries - 1000g", "trade": 344, "mrp": 400}, {"name": "Chicken Pop Corn 250gm", "trade": 237, "mrp": 270}, {"name": "Chicken Burger 200g", "trade": 177, "mrp": 200}, {"name": "Chicken Teasers 250g", "trade": 203, "mrp": 230}, {"name": "Chicken Cutlet 200g", "trade": 177, "mrp": 200}, {"name": "Keema Paratha - 250g", "trade": 132, "mrp": 150}, {"name": "Sweet & Sour Wings 500gm", "trade": 325, "mrp": 380}, {"name": "Crispy Shrimp 250g", "trade": 255, "mrp": 300}, {"name": "KFK Chicken Samosa 1000g HORECA", "trade": 630, "mrp": 720}, {"name": "KFK Chicken Nuggets Original 1000g HORECA", "trade": 630, "mrp": 720}, {"name": "KFK Chicken Nuggets Spicy 1000g HORECA", "trade": 630, "mrp": 720}, {"name": "KFK Chicken Meat Ball Plain 1000g HORECA", "trade": 500, "mrp": 570}, {"name": "KFK Chicken Spring Roll 1000g HORECA", "trade": 630, "mrp": 720}, {"name": "KFK Chicken Momo 1000g HORECA", "trade": 870, "mrp": 1000}, {"name": "KFK Chicken Sausage Spicy 1000g HORECA", "trade": 630, "mrp": 720}, {"name": "KFK Chicken Strips 1000g", "trade": 785, "mrp": 900}, {"name": "KFK Dressed Chicken With", "trade": 364, "mrp": 400}, {"name": "KFK Dressed Chicken Without", "trade": 387, "mrp": 425}, {"name": "KFK Frozen Wings - 500g", "trade": 183, "mrp": 200}, {"name": "KFK Breast Boneless Pack", "trade": 310, "mrp": 340}, {"name": "KFK Chicken Liver - 500g", "trade": 91, "mrp": 100}, {"name": "KFK Frozen Drumstick with", "trade": 275, "mrp": 300}, {"name": "Fish Tenders Box 250g", "trade": 245, "mrp": 280}, {"name": "KFK Chicken Momo 300g", "trade": 255, "mrp": 300}];
const CATS={bread:'Bread & Paratha',snack:'Chicken Snack',veg:'Vegetable',fish:'Fish & Seafood',fries:'Fries',raw:'Raw Chicken',ice:'Ice Cream',other:'Other'};
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const DAYS_S=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const PAGES=[['home','🏠','Home'],['new','📝','New Order'],['catalog','🛍️','Product Catalog'],['stock','📦','Stock'],['route','🗺️','Route Checklist'],['att','🕘','Attendance'],['dash','📊','Dashboard'],['orders','📋','Orders'],['dues','💰','Dues & Collection'],['report','📈','Reports'],['shops','🏪','Shops'],['products','🏷️','Products & Prices'],['bin','🗑️','Bin'],['prof','👤','Profile'],['more','⋯','More']];
const ICON={
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 new:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>',
 catalog:'<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
 orders:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
 stock:'<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
 route:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
 shops:'<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M10 20v-5h4v5"/>',
 att:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 dash:'<path d="M4 20v-8M10 20V5M16 20v-5M21 20H3"/>',
 report:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
 products:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
 bin:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 prof:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
 dues:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1"/>',
 share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"/>',
 tada:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
 more:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
 offer:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'
};
const ico=k=>`<svg viewBox="0 0 24 24">${ICON[k]||''}</svg>`;
let dashR={mode:LS('kfk_drange','today')};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>{n=Number(n||0);return (n<0?'-':'')+'৳'+Math.abs(n).toLocaleString('en-BD',{maximumFractionDigits:2})};
const dayStr=dt=>new Date(dt.getTime()-dt.getTimezoneOffset()*60000).toISOString().slice(0,10);
const today=()=>dayStr(new Date());
const fmtDate=d=>d?String(d).split('-').reverse().join('/'):'';
const lc=s=>String(s||'').trim().toLowerCase();
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9ঀ-৿]/g,'');
const num=v=>{let n=Number(v);return isFinite(n)?n:0};
function LS(k,d){try{let v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function guessCat(n){
 let s=n.toLowerCase();
 if(/ice\s*cream|cone|cup|kulfi|sundae|choco bar|vanilla|strawberry/.test(s)&&!/chicken/.test(s))return'ice';
 if(/vegetable/.test(s))return'veg';
 if(/fish|shrimp/.test(s))return'fish';
 if(/french fr/.test(s))return'fries';
 if(/dressed|breast|liver|drumstick|frozen wings/.test(s))return'raw';
 if(/paratha|roti|puri|filo/.test(s))return'bread';
 return'snack';
}
const MIN_ROADS=1;
function fixRoads(a){a=a.slice();if(!a.length)for(let i=0;i<6;i++)a.push({name:'Road '+(i+1),days:[],sr:''});return a.map((r,i)=>({name:((r.name||'').replace(/^রোড\s*(\d+)$/,'Road $1'))||('Road '+(i+1)),sr:r.sr||'',days:Array.isArray(r.days)?r.days.map(String):((r.day===''||r.day==null)?[]:[String(r.day)])}));}
const ORDER_STATUSES=['Pending','Confirmed','Dispatched','Delivered','Returned'];
function itemTotal(t,q,p){return t==='free'?0:(t==='return'?-q*p:q*p)}
function normOrder(o){
 o.items=(o.items||[]).map(i=>{let t=i.type||'sale';return {name:i.name,qty:num(i.qty),price:num(i.price),type:t,reason:i.reason||'',total:i.total!=null?num(i.total):itemTotal(t,num(i.qty),num(i.price))}});
 o.discount=num(o.discount);if(o.subtotal==null)o.subtotal=o.items.reduce((a,x)=>a+x.total,0);
 if(o.total==null)o.total=o.subtotal-o.discount;o.total=num(o.total);
 o.status=ORDER_STATUSES.includes(o.status)?o.status:'Confirmed';
 o.ordType=o.ordType==='primary'?'primary':'secondary';
 return o;
}
function nextOrderNo(d){
 let mx=0;orders.forEach(o=>{if(o.date===(d||today())){let m=String(o.no||'').match(/\d+/);if(m)mx=Math.max(mx,Number(m[0])||0)}});
 return String(mx+1).padStart(3,'0');
}
let shops=LS('kfk_shops',[]),orders=LS('kfk_orders',[]).map(normOrder),payments=LS('kfk_payments',[]),visits=LS('kfk_visits',{}),profile=LS('kfk_profile',{}),lastBackup=LS('kfk_lastBackup',null),att=LS('kfk_att',{});
let ta=LS('kfk_ta',[]);if(!Array.isArray(ta))ta=[];
let products=LS('kfk_products',null);
let offers=LS('kfk_offers',[]);if(!Array.isArray(offers))offers=[];
if(!Array.isArray(products))products=DEFAULT_PRODUCTS.map(p=>({name:p.name,trade:p.trade,mrp:p.mrp,cat:guessCat(p.name)}));
(function(){if(LS('kfk_catver',0)<1&&window.KFK_CATALOG){let have=new Set(products.map(p=>lc(p.name)));KFK_CATALOG.forEach(i=>{if(!have.has(lc(i.n))){products.push({name:i.n,trade:i.tr,mrp:i.m,cat:i.pc});have.add(lc(i.n))}});try{localStorage.setItem('kfk_catver','1');localStorage.setItem('kfk_products',JSON.stringify(products))}catch(e){}}})();
let roads=fixRoads(LS('kfk_roads',null)||[1,2,3,4,5,6].map(i=>({name:'Road '+i,days:[]})));
let stock=normStock(LS('kfk_stock',null));
let bin=LS('kfk_bin',[]).filter(b=>b&&Date.now()-b.at<2592e6);
let syncMeta=Object.assign({on:false,rev:'',dirty:false,at:0,email:''},LS('kfk_sync',{}));
let cloudSup=0,syncTimer=null;
let cart=[],editShopIdx=-1,editProdIdx=-1,editingId=null,lineType='sale',currentPage='home';
function save(){
 try{
  localStorage.setItem('kfk_shops',JSON.stringify(shops));localStorage.setItem('kfk_orders',JSON.stringify(orders));
  localStorage.setItem('kfk_roads',JSON.stringify(roads));localStorage.setItem('kfk_profile',JSON.stringify(profile));
  localStorage.setItem('kfk_products',JSON.stringify(products));localStorage.setItem('kfk_payments',JSON.stringify(payments));
  localStorage.setItem('kfk_visits',JSON.stringify(visits));localStorage.setItem('kfk_att',JSON.stringify(att));localStorage.setItem('kfk_ta',JSON.stringify(ta));localStorage.setItem('kfk_lastBackup',JSON.stringify(lastBackup));localStorage.setItem('kfk_bin',JSON.stringify(bin));localStorage.setItem('kfk_offers',JSON.stringify(offers));
 }catch(e){alert('Could not save data: storage may be full.')}
 cloudDirty();
}
/* ---------- helpers ---------- */
const sroad=s=>(typeof s.road==='number'&&s.road>=0&&roads[s.road])?s.road:-1;
const oroad=o=>(typeof o.road==='number'&&o.road>=0&&roads[o.road])?o.road:-1;
function roadName(i){return i>=0&&roads[i]?roads[i].name:'No road set';}
function findShop(name){let k=lc(name);return shops.find(s=>lc(s.name)===k);}
function balanceOf(name,excludeOrderId){
 let k=lc(name),s=shops.find(x=>lc(x.name)===k),b=s?num(s.opening):0;
 orders.forEach(o=>{if(lc(o.shop)===k&&o.id!==excludeOrderId)b+=o.total});
 payments.forEach(p=>{if(lc(p.shop)===k&&!(excludeOrderId&&p.orderId===excludeOrderId))b-=p.amount});
 return Math.round(b*100)/100;
}
function allBalances(){
 let m={};shops.forEach(s=>{m[lc(s.name)]=num(s.opening)});
 orders.forEach(o=>{let k=lc(o.shop);m[k]=(m[k]||0)+o.total});
 payments.forEach(p=>{let k=lc(p.shop);m[k]=(m[k]||0)-p.amount});
 Object.keys(m).forEach(k=>m[k]=Math.round(m[k]*100)/100);return m;
}
function lev(a,b){
 let m=a.length,n=b.length;if(!m)return n;if(!n)return m;let d=[];for(let i=0;i<=m;i++){d[i]=[i]}for(let j=0;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 return d[m][n];
}
function similarShop(name){
 let n=norm(name);if(!n)return null;
 for(let s of shops){if(norm(s.name)===n)return{shop:s,exact:true}}
 let best=null,lim=n.length>=8?2:(n.length>=5?1:0);
 for(let s of shops){let d=lev(n,norm(s.name));if(d<=lim&&(!best||d<best.d))best={shop:s,d,exact:false}}
 return best;
}
function resolveShopName(name){
 let r=similarShop(name);if(!r)return name;
 if(r.exact)return r.shop.name;
 return confirm(`A similar shop "${r.shop.name}" already exists.\n\nOK = use "${r.shop.name}"\nCancel = create new shop "${name}"`)?r.shop.name:name;
}
function inPeriod(d,per,ref){if(per==='all')return true;if(per==='month')return (d||'').slice(0,7)===(ref||'').slice(0,7);return d===ref}
function todayRoad(){let d=String(new Date().getDay());let i=roads.findIndex(r=>r.days.includes(d));return i>=0?i:0;}
function normPhone(p){let d=String(p||'').replace(/\D/g,'');if(d.startsWith('880'))return d;if(d.startsWith('0'))return '88'+d;return d;}
let toastTimer;
function toast(msg,actLabel,actFn){
 $('toastMsg').textContent=msg;let b=$('toastBtn');
 if(actLabel){b.style.display='';b.textContent=actLabel;b.onclick=()=>{$('toast').classList.remove('show');actFn&&actFn()};}else{b.style.display='none';b.onclick=null}
 $('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),actLabel?8000:3000);
}
function setOpts(id,h){let el=$(id),v=el.value;el.innerHTML=h;if([...el.options].some(o=>o.value===v))el.value=v;}
function roadOpts(all,allLabel,none){
 let h=all?`<option value="all">${allLabel}</option>`:'';
 h+=roads.map((r,i)=>`<option value="${i}">${esc(r.name)}${r.days.length?' ('+r.days.slice().sort().map(d=>DAYS_S[d]).join(', ')+')':''}</option>`).join('');
 if(none)h+='<option value="-1">No road set</option>';return h;
}
function download(name,data,type){let a=document.createElement('a'),u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);}
/* ---------- navigation ---------- */
function buildMenu(){
 $('menu').innerHTML=`<div class="mhead2"><img src="logo.jpg" alt=""><div><b>${esc(profile.name||'Kazi Farms Kitchen')}</b><small>${esc(profile.role||'Order Manager')}</small><small id="mUser"></small></div></div><div id="menuUpdSlot"></div><div class="mlist">`+PAGES.filter(p=>p[0]!=='more').map(p=>`<button data-tab="${p[0]}" class="${p[0]===currentPage?'active':''}"><i>${ico(p[0])}</i>${p[2]}</button>`).join('')+'</div>';
 document.querySelectorAll('nav#menu .mlist button[data-tab]').forEach(b=>b.onclick=()=>showPage(b.dataset.tab));
 if(window.addMenuAuth)addMenuAuth();
 if(window.renderMenuUpdate)window.renderMenuUpdate();
}
function toggleMenu(f){let o=f===undefined?!$('menu').classList.contains('open'):f;$('menu').classList.toggle('open',o);$('backdrop').classList.toggle('show',o);}
function showPage(k){
 currentPage=k;
 document.querySelectorAll('.panel').forEach(x=>x.classList.toggle('active',x.id===k));
 document.querySelectorAll('nav#menu button').forEach(x=>x.classList.toggle('active',x.dataset.tab===k));
 let p=PAGES.find(x=>x[0]===k);$('pageTitle').textContent=(k==='new'&&editingId)?'Edit Order':p[2];
 toggleMenu(false);renderAll();window.scrollTo(0,0);
}
/* ---------- suggestions ---------- */
function setupSuggest(){
 function attach(inputId,sugId,getItems,onPick){
  const inp=$(inputId),box=$(sugId);let t;
  function show(){
   let q=lc(inp.value),words=q.split(/\s+/).filter(Boolean);
   let list=getItems().filter(it=>words.every(w=>lc(it.label+' '+(it.tag||'')).includes(w))).slice(0,40);
   if(!list.length||(list.length===1&&lc(list[0].label)===q)){box.classList.remove('show');box.innerHTML='';return}
   box.innerHTML=list.map((it,i)=>`<div data-i="${i}" class="s-${it.cls||'shop'}"><span class="sn"><b>${esc(it.label)}</b>${it.tag?'<em>'+esc(it.tag)+'</em>':''}</span>${it.price?'<span class="sp">'+esc(it.price)+'</span>':''}</div>`).join('');
   box._list=list;box.classList.add('show');
  }
  function hide(){box.classList.remove('show')}
  inp.addEventListener('input',show);
  inp.addEventListener('focus',()=>{show();setTimeout(()=>{try{inp.scrollIntoView({block:'start',behavior:'smooth'})}catch(e){}},350)});
  inp.addEventListener('blur',()=>{t=setTimeout(hide,250)});
  box.addEventListener('click',e=>{let d=e.target.closest('div[data-i]');if(!d)return;clearTimeout(t);let it=box._list[Number(d.dataset.i)];inp.value=it.value;hide();onPick(it);});
 }
 attach('productSearch','productSug',()=>products.filter(p=>!p.hidden).map(p=>({label:p.name,tag:(CATS[p.cat]||'Other')+(p.oos?' · Out of Stock':'')+stkTag(p.name),cls:p.cat||'other',price:money(p.trade),value:p.name})),()=>{$('productSearch').dispatchEvent(new Event('input'));$('productSug').classList.remove('show');$('qty').focus();});
 attach('shopName','shopSug',()=>{let r=Number($('orderRoad').value);return shops.filter(s=>sroad(s)===r||sroad(s)<0).map(s=>({label:s.name,tag:s.address||'',cls:'shop',value:s.name}))},()=>{onShopInput();$('shopSug').classList.remove('show');});
 attach('payShop','paySug',()=>{let b=allBalances();return shops.map(s=>({label:s.name,tag:(s.address||'')+(b[lc(s.name)]>0?' · Due '+money(b[lc(s.name)]):''),cls:'shop',value:s.name}))},()=>{renderPayInfo();$('paySug').classList.remove('show');$('payAmount').focus();});
}
/* ---------- order form ---------- */
function calcLine(){let q=num($('qty').value),p=num($('unitPrice').value);$('lineTotal').textContent=money(itemTotal(lineType,q,p));}
function onProductInput(){
 let p=products.find(x=>lc(x.name)===lc($('productSearch').value));
 $('unitPrice').value=p?p.trade:'';calcLine();
}
function addItem(){
 let p=products.find(x=>lc(x.name)===lc($('productSearch').value));
 let q=num($('qty').value);
 if(!p){alert('Please select a valid product from the list.');return}
 if(!(q>0)){alert('Enter a valid quantity.');return}
 let g=stkGuard(p.name,q,lineType);if(g.stop){alert(g.msg);return}
 let ln={name:p.name,qty:q,price:p.trade,type:lineType,total:itemTotal(lineType,q,p.trade)};
 if(lineType==='return'&&$('retReason'))ln.reason=$('retReason').value;
 cart.push(ln);
 $('productSearch').value='';$('qty').value='';$('unitPrice').value='';calcLine();renderCart();if(g.msg)toast('⚠ '+g.msg);
}
const orderOnly=()=>profile.orderOnly===true;
const geoRadius=()=>Math.max(20,num(profile.geoRadius)||100);
const visitTarget=()=>Math.max(1,num(profile.visitTarget)||20);
let ordType='secondary';
function applyMode(){document.body.classList.toggle('orderonly',orderOnly());let c=$('orderOnlyChk');if(c)c.checked=orderOnly();let sk=$('skipDayChk');if(sk)sk.checked=profile.skipDayAllowed!==false;let cb=$('creditBlockChk');if(cb)cb.checked=profile.creditBlock===true;let pw=$('pPrintWidth');if(pw)pw.value=String(num(profile.printWidth)===80?80:58);let pl=$('pLang');if(pl&&window.getLang)pl.value=getLang();}
/* ---------- product offers & trade promotions ---------- */
const OF_SCOPE={all:'',ice:' on Ice Cream',frozen:' on Frozen'};
function offerQty(o){return o.unit==='ctn'?o.qty*ppcOf(o.product):o.qty}
function offerGift(o){let q=o.qty,u=o.unit==='ctn'?(q>1?'cartons':'carton'):(q>1?'pcs':'pc');return q+' '+u+' '+o.product}
function offerText(o){if(o.type==='disc')return 'Spend '+money(o.min)+(OF_SCOPE[o.scope]||'')+' → Auto '+o.pct+'% Trade Discount';return 'Spend '+money(o.min)+(OF_SCOPE[o.scope]||'')+' → '+offerGift(o)+' free'}
function offerBase(o){return cart.reduce((a,x)=>{if(x.type==='free')return a;let p=products.find(y=>lc(y.name)===lc(x.name)),ice=!!(p&&p.cat==='ice');if(o.scope==='ice'&&!ice)return a;if(o.scope==='frozen'&&ice)return a;return a+x.total},0)}
function autoPromoDiscount(sub){
 let best=0,label='';
 offers.filter(o=>o.on!==false&&o.type==='disc').forEach(o=>{
  let base=offerBase(o);
  if(base>=o.min){let d=Math.round(Math.max(0,base)*num(o.pct))/100;if(d>best){best=d;label=o.pct+'% Trade Promo';}}
 });
 return{amt:best,label};
}
function offerPerf(o){
 let hits=0,sales=0;
 orders.forEach(ord=>{
  if(o.type==='disc'){
   if(ord.promoId===o.id||(ord.discount>0&&ord.subtotal>=o.min)){hits++;sales+=ord.total;}
  }else if((ord.items||[]).some(i=>i.offerId===o.id)){hits++;sales+=ord.total;}
 });
 return{hits,sales};
}
function renderOffers(){
 let el=$('offerBox');if(!el)return;let h='';
 offers.filter(o=>o.on!==false).forEach(o=>{
  let base=offerBase(o);
  if(o.type==='disc'){
   if(base>=o.min)h+=`<div class="offer ok">✓ Trade Promo active: ${o.pct}% auto discount (${money(Math.round(base*num(o.pct))/100)})</div>`;
   else if(base>0)h+=`<div class="offer hint">Add ${money(o.min-base)} more${OF_SCOPE[o.scope]||''} → Auto ${o.pct}% Trade Discount</div>`;
   return;
  }
  let n=Math.floor(base/o.min+1e-9),per=offerQty(o),need=n*per,ln=cart.find(x=>x.offerId===o.id),have=ln?ln.qty:0;
  if(n>=1&&have===need)h+=`<div class="offer ok">✓ Offer added: ${need} × ${esc(o.product)} free${n>1?' (×'+n+')':''}</div>`;
  else if(n>=1)h+=`<div class="offer"><b>🎁 ${esc(offerText(o))}</b><div>You qualify${n>1?' ×'+n:''}: ${need} × ${esc(o.product)} free</div><button type="button" class="primary" onclick="applyOffer(${o.id})">${have?'Update':'Add'} free item</button></div>`;
  else if(have)h+=`<div class="offer"><b>Offer no longer applies</b> (${esc(o.product)})<br><button type="button" class="secondary" onclick="applyOffer(${o.id})">Remove free item</button></div>`;
  else if(base>0)h+=`<div class="offer hint">Add ${money(o.min-base)} more${OF_SCOPE[o.scope]||''} → ${esc(offerGift(o))} free</div>`;
 });
 el.innerHTML=h;
}
window.applyOffer=id=>{
 let o=offers.find(x=>x.id===id);if(!o)return;
 let p=products.find(y=>lc(y.name)===lc(o.product));if(!p){alert('Offer product "'+o.product+'" is not in your Products list.');return}
 let n=Math.floor(offerBase(o)/o.min+1e-9),need=n*offerQty(o),old=cart.filter(x=>x.offerId===id);
 cart=cart.filter(x=>x.offerId!==id);
 if(need>0){let g=stkGuard(p.name,need,'free');if(g.stop){cart=cart.concat(old);alert(g.msg);return}
  cart.push({name:p.name,qty:need,price:p.trade,type:'free',total:0,offerId:id});if(g.msg)toast('⚠ '+g.msg);}
 renderCart();
};
function renderOfferSettings(){
 let el=$('offerList');if(!el)return;
 let dl=$('ofProdList');if(dl&&!dl.children.length)dl.innerHTML=products.map(p=>`<option value="${esc(p.name)}">`).join('');
 el.innerHTML=offers.length?offers.map(o=>{let pf=offerPerf(o);return `<div class="ofrow ${o.on===false?'off':''}"><div><span>${esc(offerText(o))}${o.on===false?' <i>(off)</i>':''}</span><div class="sfa-meta">Applied ${pf.hits} times · Sales ${money(pf.sales)}</div></div><span class="acts"><button class="secondary" onclick="toggleOffer(${o.id})">${o.on===false?'Turn on':'Turn off'}</button><button class="secondary" onclick="delOffer(${o.id})">Delete</button></span></div>`}).join(''):'<p class="muted">No promotions yet.</p>';
}
window.toggleOffer=id=>{let o=offers.find(x=>x.id===id);if(o){o.on=o.on===false;save();renderOfferSettings();updateTotals()}};
window.delOffer=id=>{if(!confirm('Delete this promotion?'))return;offers=offers.filter(x=>x.id!==id);save();renderOfferSettings();updateTotals()};
function addOffer(){
 let min=num($('ofMin').value),tp=$('ofType')?$('ofType').value:'gift';
 if(!(min>0)){alert('Enter the minimum purchase amount.');return}
 if(tp==='disc'){
  let pct=num($('ofPct').value);if(!(pct>0&&pct<=100)){alert('Enter discount % between 0.5 and 100.');return}
  offers.push({id:Date.now(),type:'disc',min,scope:$('ofScope').value,pct,on:true});
  save();$('ofMin').value='';$('ofPct').value='';renderOfferSettings();updateTotals();toast('Auto trade discount added.');return;
 }
 let q=Math.round(num($('ofQty').value)),name=$('ofProd').value.trim();
 let p=products.find(y=>lc(y.name)===lc(name));
 if(!p){alert('Pick the free product from the list (it must be in Products & Prices).');return}
 if(!(q>0)){alert('Enter the free quantity.');return}
 offers.push({id:Date.now(),type:'gift',min,scope:$('ofScope').value,product:p.name,qty:q,unit:$('ofUnit').value,on:true});
 save();$('ofMin').value=$('ofProd').value=$('ofQty').value='';renderOfferSettings();updateTotals();toast('Promotion added.');
}
function discInfo(sub){
 let v=String($('discount').value||'').trim().replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[٪％]/g,'%');
 if(!v){let ap=autoPromoDiscount(sub);return{pct:0,amt:ap.amt,auto:ap.label}}
 if(v.indexOf('৳')>=0)return{pct:0,amt:Math.max(0,num(v.replace(/[৳,\s]/g,'')))};
 let p=Math.max(0,num(v.replace(/[%\s]/g,'')));
 return{pct:p,amt:Math.round(Math.max(0,sub)*p)/100};
}
function orderTotals(){
 let sub=cart.reduce((a,x)=>a+x.total,0),di=discInfo(sub),disc=di.amt,total=sub-disc,paid=Math.max(0,num($('paidNow').value));
 let prev=$('shopName').value.trim()?balanceOf($('shopName').value,editingId):0;
 return{sub,disc,pct:di.pct||0,auto:di.auto||'',total,paid,prev,after:Math.round((prev+total-paid)*100)/100};
}
function updateTotals(){renderOffers();let t=orderTotals();let dh=$('discHint');if(dh)dh.textContent=t.auto?(t.auto+': -'+money(t.disc)):(t.pct?(t.pct+'% of '+money(t.sub)+' = '+money(t.disc)):'');$('subTotal').textContent=money(t.sub);$('grandTotal').textContent=money(t.total);$('prevDue').textContent=money(t.prev);$('dueAfter').textContent=money(t.after);if(window.updateCartBar)updateCartBar();}
function renderCart(){
 $('cart').innerHTML=cart.length?cart.map((x,i)=>`<div class="item"><div class="itemtop"><b>${esc(x.name)}${x.type!=='sale'?'<span class="badge b-'+x.type+'">'+(x.type==='free'?'Free':'Return'+(x.reason?' · '+esc(x.reason):''))+'</span>':''}</b><button class="danger" onclick="removeCart(${i})">Remove</button></div><div class="muted">${x.qty} × ${money(x.price)} = <span class="price">${money(x.total)}</span></div></div>`).join(''):'<div class="empty">No products added yet</div>';
 updateTotals();
}
window.removeCart=i=>{cart.splice(i,1);renderCart()};
function onShopInput(){
 let s=findShop($('shopName').value);
 if(s){$('shopAddress').value=s.address||'';$('shopPhone').value=s.phone||'';if(sroad(s)>=0)$('orderRoad').value=String(sroad(s));}
 renderShopNames();renderShopInfo();updateTotals();
}
function renderShopNames(){
 let r=Number($('orderRoad').value);
 $('shopHint').textContent=r>=0?`${shops.filter(s=>sroad(s)===r).length} shops saved in ${roadName(r)}`:'';
}
function freezerBadge(f){
 if(f==='Company')return'<span class="chip frz-co">❄️ Company Freezer</span>';
 if(f==='Own')return'<span class="chip frz-own">🧊 Own Freezer</span>';
 if(f==='Service')return'<span class="chip frz-srv">⚠ Freezer Service</span>';
 if(f==='None')return'<span class="chip gray">No Freezer</span>';
 return'';
}
function renderShopInfo(){
 let name=$('shopName').value.trim(),s=findShop(name),h='';
 if(s){
  let b=balanceOf(s.name,editingId);
  h+=`<span class="dueonly chip ${b>0?'due':'ok'}">${b>0?'Due '+money(b):(b<0?'Advance '+money(-b):'No due')}</span>`;
  if(window.creditBadgeHtml)h+=creditBadgeHtml(s.name,0,editingId);
  if(s.type)h+=`<span class="chip gray">${esc(s.type)}</span>`;
  h+=freezerBadge(s.freezer);
  if(s.lat!=null)h+=mapLink(s);
  let last=lastOrderOf(s.name,editingId);
  if(last&&!editingId)h+=`<button class="mini" onclick="repeatLast()">↻ Repeat last order (${fmtDate(last.date)}, ${money(last.total)})</button>`;
  let k=lc(s.name),hs=orders.filter(o=>lc(o.shop)===k&&o.id!==editingId).sort((x,y)=>(y.date||'').localeCompare(x.date||'')||y.id-x.id);
  if(hs.length){
   let tm=today().slice(0,7),d0=new Date();d0.setDate(1);d0.setMonth(d0.getMonth()-1);let lm=dayStr(d0).slice(0,7);
   const mline=(lab,ym)=>{let a=hs.filter(o=>(o.date||'').slice(0,7)===ym);return `<div><b>${lab}:</b> ${a.length} order${a.length===1?'':'s'}${a.length?' · '+money(a.reduce((t,o)=>t+o.total,0)):''}</div>`};
   h+=`<div class="shist">${mline('This month',tm)}${mline('Last month',lm)}<details><summary>Order history (${hs.length})</summary>${hs.slice(0,15).map(o=>`<div class="muted">${fmtDate(o.date)} · ${money(o.total)} · ${o.items.length} items</div>`).join('')}</details></div>`;
  }
 }
 $('shopInfo').innerHTML=h;
}
function lastOrderOf(name,excludeId){
 let k=lc(name),l=orders.filter(o=>lc(o.shop)===k&&o.id!==excludeId).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||b.id-a.id);return l[0]||null;
}
window.repeatLast=()=>{
 let last=lastOrderOf($('shopName').value);if(!last)return;
 let items=last.items.filter(i=>i.type==='sale');
 if(!items.length){toast('Last order has no sale items');return}
 if(cart.length&&!confirm('Replace the current items with the last order?'))return;
 cart=items.map(i=>{let p=products.find(x=>lc(x.name)===lc(i.name));let price=p?p.trade:i.price;return{name:i.name,qty:i.qty,price,type:'sale',total:i.qty*price}});
 renderCart();toast('Last order loaded. Check quantities, then save.');
};
function resetOrderForm(){
 cart=[];editingId=null;ordType='secondary';
 document.querySelectorAll('#ordTypeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.ot==='secondary'));
 ['orderNo','orderNote','shopName','shopAddress','shopPhone','discount','paidNow','productSearch','qty','unitPrice'].forEach(id=>$(id).value='');
 $('orderNo').dataset.manual='';$('orderNo').value=nextOrderNo($('orderDate').value||today());
 if($('orderStatus'))$('orderStatus').value='Confirmed';
 $('orderTitle').textContent='Create New Order';$('editBanner').style.display='none';$('cancelOrderEdit').style.display='none';$('saveOrder').textContent='Save Order';
 calcLine();renderCart();renderShopInfo();
 if(currentPage==='new')$('pageTitle').textContent='New Order';
}
function saveOrder(){
 let name=$('shopName').value.trim();
 if(!name){alert('Enter the shop name.');return}
 if(!cart.length){alert('Add at least one product.');return}
 name=resolveShopName(name);
 let t=orderTotals();
 if(t.disc>t.sub){alert('Discount cannot be more than the subtotal.');return}
 if(!stkSaveCheck())return;
 if(window.creditSaveGuard&&!creditSaveGuard(name,t.total,t.paid,editingId))return;
 let road=Number($('orderRoad').value);
 let id=editingId||Date.now();
 let status=$('orderStatus')?$('orderStatus').value:'Confirmed';
 let d=$('orderDate').value||today();
 let no=$('orderNo').value.trim()||nextOrderNo(d);
 let order={id,date:d,no,road,ordType,shop:name,address:$('shopAddress').value.trim(),phone:$('shopPhone').value.trim(),note:$('orderNote').value.trim(),status,deliveredAt:status==='Delivered'?new Date().toISOString():'',items:cart.map(x=>({...x})),subtotal:t.sub,discount:t.disc,discPct:t.pct||0,total:t.total};
 if(editingId){
  let i=orders.findIndex(o=>o.id===editingId);
  if(i>=0){if(orders[i].checkin)order.checkin=orders[i].checkin;if(orders[i].deliveredAt&&status==='Delivered')order.deliveredAt=orders[i].deliveredAt;orders[i]=order;}else orders.push(order);
  payments=payments.filter(p=>p.orderId!==editingId);
 }else orders.push(order);
 if(t.paid>0)payments.push({id:id+1,date:order.date,shop:name,amount:t.paid,kind:'due',method:'Cash',status:'Settled',note:'Paid with order',orderId:id});
 let ex=findShop(name);
 if(!ex)shops.push({name,address:order.address,phone:order.phone,road});
 else{if(!ex.address)ex.address=order.address;if(!ex.phone)ex.phone=order.phone;if(sroad(ex)<0)ex.road=road;}
 save();let wasEdit=!!editingId;resetOrderForm();
 toast(wasEdit?'Order updated.':'Order saved (#'+no+').','Share bill',()=>shareBillImage(id));
 renderAll();
}
function startEdit(id){
 let o=orders.find(x=>x.id===id);if(!o)return;
 if(o.status==='Delivered'&&!confirm('This order is already marked Delivered. Edit before settlement?'))return;
 editingId=id;cart=o.items.map(x=>({...x}));ordType=o.ordType||'secondary';
 document.querySelectorAll('#ordTypeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.ot===ordType));
 $('orderDate').value=o.date;$('orderNo').value=o.no||'';$('shopName').value=o.shop;$('shopAddress').value=o.address||'';$('shopPhone').value=o.phone||'';$('orderNote').value=o.note||'';
 if($('orderStatus'))$('orderStatus').value=o.status||'Confirmed';
 if(oroad(o)>=0)$('orderRoad').value=String(oroad(o));
 $('discount').value=o.discPct?String(o.discPct):(o.discount?'৳'+o.discount:'');
 let paid=payments.filter(p=>p.orderId===id).reduce((a,p)=>a+p.amount,0);$('paidNow').value=paid||'';
 $('orderTitle').textContent='Edit Order';$('saveOrder').textContent='Update Order';$('cancelOrderEdit').style.display='';
 $('editBanner').style.display='';$('editBanner').innerHTML=`Editing order for <b>${esc(o.shop)}</b> (${fmtDate(o.date)}). Change items, then press Update Order.`;
 showPage('new');renderCart();renderShopInfo();
}
window.editOrder=startEdit;
window.cycleOrderStatus=id=>{
 let o=orders.find(x=>x.id===id);if(!o)return;
 let i=ORDER_STATUSES.indexOf(o.status||'Confirmed');
 o.status=ORDER_STATUSES[(i+1)%ORDER_STATUSES.length];
 if(o.status==='Delivered')o.deliveredAt=new Date().toISOString();
 save();renderOrders();renderDash();toast('Order marked as '+o.status);
};
/* ---------- orders list ---------- */
function orderCard(o){
 let paid=payments.filter(p=>p.orderId===o.id).reduce((a,p)=>a+p.amount,0);
 let st=o.status||'Confirmed';
 let nxt=ORDER_STATUSES[(ORDER_STATUSES.indexOf(st)+1)%ORDER_STATUSES.length];
 let stCls=st==='Delivered'?'ok':(st==='Pending'?'warn':(st==='Returned'?'due':'info'));
 let meta=[roadName(oroad(o)),fmtDate(o.date)];
 if(o.ordType==='primary')meta.unshift('Primary');
 if(o.no)meta.push('#'+o.no);if(o.address)meta.push(o.address);meta.push(o.items.length+' items');
 if(o.discount)meta.push('Disc '+(o.discPct?o.discPct+'% ':'')+money(o.discount));
 if(paid)meta.push('Paid '+money(paid));
 return `<div class="orderrow"><div class="itemtop"><b>${esc(o.shop)}</b><strong>${money(o.total)}</strong></div>
 <div class="sfa-meta"><span class="sfa-st ${stCls}">${esc(st)}</span> · ${meta.map(esc).join(' · ')}</div>
 <details><summary>View order items</summary>${o.items.map(i=>`<div class="muted">${esc(i.name)}${i.type!=='sale'?' ('+(i.type==='free'?'Free':'Return'+(i.reason?' · '+esc(i.reason):''))+')':''} — ${i.qty} × ${money(i.price)} = ${money(i.total)}</div>`).join('')}${o.note?`<div class="muted">Note: ${esc(o.note)}</div>`:''}</details>
 <div class="actions bill-actions" style="margin-top:8px"><button class="secondary" onclick="cycleOrderStatus(${o.id})">→ ${nxt}</button><button class="secondary" onclick="openPrintModal(${o.id})">🖨️ Print</button><button class="secondary" onclick="editOrder(${o.id})">Edit</button><button class="secondary" onclick="shareBillImage(${o.id})">Bill</button><button class="secondary" onclick="shareBillText(${o.id})">WhatsApp</button><button class="danger" onclick="delOrder(${o.id})">Del</button></div></div>`;
}
function renderOrders(){
 let per=$('ordPeriod').value,d=$('filterDate').value,r=$('filterRoad').value,st=$('ordStatusFilter')?$('ordStatusFilter').value:'all',ot=$('ordTypeFilter')?$('ordTypeFilter').value:'all',q=lc($('ordSearch').value);
 $('filterDate').disabled=per==='all';
 let list=orders.filter(o=>inPeriod(o.date,per,d)&&(r==='all'||String(oroad(o))===r)&&(st==='all'||(o.status||'Confirmed')===st)&&(ot==='all'||(o.ordType||'secondary')===ot)&&(!q||lc(o.shop).includes(q))).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||b.id-a.id);
 if($('ordSummaryKpis')){
  let pend=list.filter(o=>o.status==='Pending'||o.status==='Confirmed'||o.status==='Dispatched').length;
  let deliv=list.filter(o=>o.status==='Delivered').reduce((a,o)=>a+o.total,0);
  let ret=list.reduce((a,o)=>a+o.items.filter(x=>x.type==='return').reduce((t,x)=>t+(-x.total),0),0);
  $('ordSummaryKpis').innerHTML=`<div class="sfa-kpi"><small>Pending / Dispatch</small><b>${pend}</b><em>Orders</em></div><div class="sfa-kpi"><small>Delivered</small><b>${money(deliv)}</b><em>Completed</em></div><div class="sfa-kpi"><small>Returns</small><b>${money(ret)}</b><em>Deductions</em></div>`;
 }
 $('ordersCount').textContent=`${list.length} orders`;$('ordersSum').textContent=money(list.reduce((a,o)=>a+o.total,0));
 $('ordersList').innerHTML=list.length?list.map(orderCard).join(''):'<div class="empty">No orders</div>';
}
window.delOrder=id=>{
 let i=orders.findIndex(o=>o.id===id);if(i<0)return;
 let o=orders[i],pays=payments.filter(p=>p.orderId===id);
 let bid=binAdd('order',o,{pays},o.shop+' · '+money(o.total));
 orders.splice(i,1);payments=payments.filter(p=>p.orderId!==id);save();renderAll();
 toast('Moved to Bin.','Undo',()=>binRestore(bid));
};
/* ---------- bills ---------- */
function billTotals(o){
 let prev=balanceOf(o.shop,o.id),paid=payments.filter(p=>p.orderId===o.id).reduce((a,p)=>a+p.amount,0);
 return{prev,paid,balance:Math.round((prev+o.total-paid)*100)/100};
}
function billText(o){
 let t=billTotals(o),co=profile.company||'Kazi Farms Kitchen';
 let L=[`*${co}*`,`Order Bill - ${fmtDate(o.date)}${o.no?' (#'+o.no+')':''}`,`Shop: ${o.shop}`+(o.address?`, ${o.address}`:''),''];
 let fr=o.items.filter(i=>i.type==='free');o.items.filter(i=>i.type!=='free').forEach((i,n)=>L.push(`${n+1}. ${i.name}${i.type==='return'?' (Return)':''} - ${i.qty} x ${money(i.price)} = ${money(i.total)}`));
 L.push('');if(o.discount)L.push(`Discount${o.discPct?' ('+o.discPct+'%)':''}: -${money(o.discount)}`);
 L.push(`*Total: ${money(o.total)}*`);
 if(!orderOnly()){if(t.prev)L.push(`Previous due: ${money(t.prev)}`);
 if(t.paid)L.push(`Paid: ${money(t.paid)}`);
 L.push(`*Balance due: ${money(t.balance)}*`);}
 if(fr.length){L.push('','*FREE ITEMS (No charge)*');fr.forEach(i=>L.push(`- ${i.name} x ${i.qty}`))}
 if(profile.name)L.push('',`${profile.name}${profile.phone?' · '+profile.phone:''}`);
 L.push('Thank you!');return L.join('\n');
}
window.shareBillText=id=>{
 let o=orders.find(x=>x.id===id);if(!o)return;
 let ph=normPhone(o.phone||(findShop(o.shop)||{}).phone);
 window.open('https://wa.me/'+(ph?ph:'')+'?text='+encodeURIComponent(billText(o)),'_blank');
};
async function billImage(o){
 let t=billTotals(o),W=640,P=28,rowH=34,pay=o.items.filter(i=>i.type!=='free'),fr=o.items.filter(i=>i.type==='free'),rows=pay.length;
 let extra=[['Subtotal',money(o.subtotal)]];if(o.discount)extra.push(['Discount'+(o.discPct?' ('+o.discPct+'%)':''),'-'+money(o.discount)]);
 extra.push(['Total',money(o.total),1]);if(!orderOnly()){if(t.prev)extra.push(['Previous due',money(t.prev)]);if(t.paid)extra.push(['Paid',money(t.paid)]);extra.push(['Balance due',money(t.balance),1]);}
 let H=P+90+90+40+rows*rowH+20+extra.length*rowH+110+(fr.length?52+fr.length*rowH:0);
 let c=document.createElement('canvas');c.width=W;c.height=H;let x=c.getContext('2d');
 const F=(s,w)=>`${w||'400'} ${s}px system-ui,"Noto Sans Bengali",Arial,sans-serif`;
 x.fillStyle='#fff';x.fillRect(0,0,W,H);
 let img=new Image();await new Promise(r=>{img.onload=r;img.onerror=r;img.src='logo.jpg'});
 if(img.width){let h=62,w=img.width*h/img.height;x.drawImage(img,P,P,w,h);}
 x.fillStyle='#c8141f';x.font=F(24,'800');x.textAlign='right';x.fillText('ORDER BILL',W-P,P+30);
 x.fillStyle='#555';x.font=F(14,'500');x.fillText(fmtDate(o.date)+(o.no?'   #'+o.no:''),W-P,P+54);
 x.textAlign='left';x.fillStyle='#c8141f';x.fillRect(P,P+78,W-2*P,3);
 let y=P+112;x.fillStyle='#222';x.font=F(22,'800');x.fillText(o.shop,P,y);
 x.font=F(14,'500');x.fillStyle='#555';y+=26;if(o.address){x.fillText(o.address,P,y);y+=22}
 if(o.phone){x.fillText(o.phone,P,y);y+=22}
 y=P+90+90;
 x.fillStyle='#fdeaea';x.fillRect(P,y,W-2*P,32);x.fillStyle='#7a2020';x.font=F(13,'800');
 x.fillText('ITEM',P+10,y+21);x.textAlign='right';x.fillText('QTY',W-P-260,y+21);x.fillText('RATE',W-P-150,y+21);x.fillText('AMOUNT',W-P-10,y+21);x.textAlign='left';
 y+=32;
 pay.forEach((i,n)=>{
  if(n%2){x.fillStyle='#faf6f5';x.fillRect(P,y,W-2*P,rowH);}
  x.fillStyle='#222';x.font=F(14,'600');
  let nm=i.name+(i.type==='free'?' (Free)':(i.type==='return'?' (Return)':''));let maxW=W-2*P-300;
  while(x.measureText(nm).width>maxW&&nm.length>4)nm=nm.slice(0,-2);
  x.fillText(nm,P+10,y+22);x.textAlign='right';x.font=F(14,'500');
  x.fillText(String(i.qty),W-P-260,y+22);x.fillText(money(i.price),W-P-150,y+22);x.fillText(money(i.total),W-P-10,y+22);x.textAlign='left';y+=rowH;
 });
 y+=14;x.fillStyle='#eadfdd';x.fillRect(P,y-8,W-2*P,2);
 extra.forEach(e=>{x.fillStyle=e[2]?'#c8141f':'#333';x.font=F(e[2]?18:15,e[2]?'800':'600');x.textAlign='left';x.fillText(e[0],W-P-300,y+rowH/2+4);x.textAlign='right';x.fillText(e[1],W-P-10,y+rowH/2+4);y+=rowH;});
 if(fr.length){y+=10;x.fillStyle='#2d7a34';x.fillRect(P,y,W-2*P,38);x.fillStyle='#fff';x.font=F(17,'800');x.textAlign='left';x.fillText('FREE ITEMS  (No charge)',P+12,y+25);x.textAlign='right';x.fillText('QTY',W-P-12,y+25);x.textAlign='left';y+=38;
  fr.forEach((i,n)=>{x.fillStyle=n%2?'#eef8ef':'#e4f5e6';x.fillRect(P,y,W-2*P,rowH);x.fillStyle='#1f5a26';x.font=F(15,'700');let nm=i.name;let mw=W-2*P-120;while(x.measureText(nm).width>mw&&nm.length>4)nm=nm.slice(0,-2);x.fillText(nm,P+12,y+23);x.textAlign='right';x.fillText(String(i.qty),W-P-12,y+23);x.textAlign='left';y+=rowH});
  x.strokeStyle='#2d7a34';x.lineWidth=2;x.strokeRect(P,y-38-fr.length*rowH,W-2*P,38+fr.length*rowH);y+=4}
 x.textAlign='left';y+=26;x.fillStyle='#777';x.font=F(13,'500');
 let foot=[(profile.company||'Kazi Farms Kitchen'),[profile.name,profile.phone].filter(Boolean).join(' · ')].filter(Boolean);
 foot.forEach(f=>{x.fillText(f,P,y);y+=20});x.fillStyle='#c8141f';x.font=F(15,'800');x.fillText('Thank you!',P,y+6);
 return await new Promise(r=>c.toBlob(r,'image/png'));
}
window.billImage=billImage;
window.shareBillImage=async id=>{
 let o=orders.find(x=>x.id===id);if(!o)return;
 try{
  let blob=await billImage(o);if(!blob)throw new Error('no image');
  let fname='bill-'+o.shop.replace(/[^a-z0-9]+/gi,'-').slice(0,30)+'-'+o.date+'.png';
  let file=new File([blob],fname,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Order bill - '+o.shop});return}catch(e){if(e&&e.name==='AbortError')return}}
  download(fname,blob);toast('Bill image downloaded. Send it from your Downloads.');
 }catch(e){shareBillText(id)}
};
/* ---------- shops ---------- */
let shopGps=null,shopTab='list',shopNear=false;
window.setShopTab=t=>{
 shopTab=t;
 document.querySelectorAll('#shopTabs button').forEach(b=>b.classList.toggle('on',b.dataset.st===t));
 if($('shopListSec'))$('shopListSec').style.display=t==='list'?'':'none';
 if($('shopAddSec'))$('shopAddSec').style.display=t==='add'?'':'none';
 if($('shopRoadsSec'))$('shopRoadsSec').style.display=t==='roads'?'':'none';
 if($('shopAssetsSec'))$('shopAssetsSec').style.display=t==='assets'?'':'none';
 if(t==='assets'&&window.renderAssets)renderAssets();
};
async function toggleNearestShop(){
 let btn=$('shopNearBtn');
 if(shopNear){shopNear=false;if(btn)btn.classList.remove('on');renderShopList();return;}
 if(btn){btn.disabled=true;btn.textContent='📍 GPS...';}
 let pos=await getPos();
 if(btn){btn.disabled=false;btn.textContent='📍 Nearby';}
 if(!pos){toast('Enable GPS for nearby sorting');return;}
 userPos=pos;shopNear=true;if(btn)btn.classList.add('on');renderShopList();
}
function showShopGpsInfo(){
 let el=$('sGpsInfo');if(!el)return;
 el.innerHTML=shopGps&&shopGps.lat!=null?`<a href="https://www.google.com/maps?q=${shopGps.lat},${shopGps.lng}" target="_blank" rel="noopener">📍 ${shopGps.lat}, ${shopGps.lng}</a> <button class="mini" type="button" onclick="clearShopGps()">✕</button>`:'No GPS saved';
}
window.clearShopGps=()=>{shopGps=null;showShopGpsInfo();};
async function captureShopGps(){
 let btn=$('sGpsBtn');if(!btn)return;
 let old=btn.textContent;btn.disabled=true;btn.textContent='Getting GPS...';
 let pos=await getPos();btn.disabled=false;btn.textContent=old;
 if(!pos){toast('Location unavailable. Turn on GPS.');return}
 shopGps={lat:pos.lat,lng:pos.lng};showShopGpsInfo();toast('Shop GPS captured!');
}
function resetShopForm(){
 editShopIdx=-1;shopGps=null;
 ['sName','sOwner','sSeq','sAssetId','sAddress','sPhone','sOpening','sCreditLimit','sCreditDays'].forEach(id=>{if($(id))$(id).value='';});
 if($('sCat'))$('sCat').value='Retail';
 if($('sType'))$('sType').value='';if($('sFreezer'))$('sFreezer').value='';
 showShopGpsInfo();
 $('saveShop').textContent='Save Outlet';$('cancelEdit').style.display='none';$('shopFormTitle').textContent='Create New Outlet';
}
function saveShop(){
 let name=$('sName').value.trim();if(!name){alert('Enter the shop name');return}
 let s={name,owner:$('sOwner')?$('sOwner').value.trim():'',address:$('sAddress').value.trim(),phone:$('sPhone').value.trim(),road:Number($('sRoad').value),opening:num($('sOpening').value)};
 if($('sCreditLimit')&&num($('sCreditLimit').value)>0)s.creditLimit=num($('sCreditLimit').value);
 if($('sCreditDays')&&num($('sCreditDays').value)>0)s.creditDays=Math.round(num($('sCreditDays').value));
 if($('sCat')&&$('sCat').value)s.cat=$('sCat').value;
 if($('sSeq')&&num($('sSeq').value)>0)s.seq=Math.round(num($('sSeq').value));
 if($('sType')&&$('sType').value)s.type=$('sType').value;
 if($('sFreezer')&&$('sFreezer').value)s.freezer=$('sFreezer').value;
 if($('sAssetId')&&$('sAssetId').value.trim())s.assetId=$('sAssetId').value.trim();
 if(shopGps&&shopGps.lat!=null){s.lat=shopGps.lat;s.lng=shopGps.lng;}
 if(editShopIdx>=0){
  let old=shops[editShopIdx];
  if(old.auditDate&&!s.auditDate)s.auditDate=old.auditDate;
  if(lc(old.name)!==lc(name)){
   if(shops.some((x,i)=>i!==editShopIdx&&lc(x.name)===lc(name))){alert('Another shop already has this name.');return}
   if(confirm(`Rename "${old.name}" to "${name}" in all orders and payments too?`)){orders.forEach(o=>{if(lc(o.shop)===lc(old.name))o.shop=name});payments.forEach(p=>{if(lc(p.shop)===lc(old.name))p.shop=name});}
  }
  shops[editShopIdx]=s;
 }else{
  let r=similarShop(name);
  if(r&&r.exact){let i=shops.indexOf(r.shop);s.name=r.shop.name;if(!s.lat&&r.shop.lat!=null){s.lat=r.shop.lat;s.lng=r.shop.lng}shops[i]=s;}
  else{
   if(r&&!confirm(`A similar shop "${r.shop.name}" already exists. Save "${name}" as a new shop anyway?`))return;
   shops.push(s);
  }
 }
 save();resetShopForm();setShopTab('list');renderAll();toast('Outlet saved.');
}
window.editShop=i=>{
 let s=shops[i];editShopIdx=i;
 setShopTab('add');
 $('sName').value=s.name;if($('sOwner'))$('sOwner').value=s.owner||'';$('sAddress').value=s.address||'';$('sPhone').value=s.phone||'';$('sOpening').value=s.opening||'';$('sRoad').value=String(sroad(s));
 if($('sCreditLimit'))$('sCreditLimit').value=s.creditLimit||'';if($('sCreditDays'))$('sCreditDays').value=s.creditDays||'';
 if($('sCat'))$('sCat').value=s.cat||'Retail';if($('sSeq'))$('sSeq').value=s.seq||'';if($('sAssetId'))$('sAssetId').value=s.assetId||'';
 if($('sType'))$('sType').value=s.type||'';if($('sFreezer'))$('sFreezer').value=s.freezer||'';
 shopGps=s.lat!=null?{lat:s.lat,lng:s.lng}:null;showShopGpsInfo();
 $('saveShop').textContent='Update Outlet';$('cancelEdit').style.display='';$('shopFormTitle').textContent='Edit Outlet';$('shopFormTitle').scrollIntoView({behavior:'smooth'});
};
window.delShop=i=>{
 let s=shops[i];if(!s)return;let bid=binAdd('shop',s,null,s.name);shops.splice(i,1);if(editShopIdx===i)resetShopForm();else if(editShopIdx>i)editShopIdx--;save();renderAll();
 toast('Moved to Bin.','Undo',()=>binRestore(bid));
};
function bulkAdd(){
 let road=Number($('bulkRoad').value),lines=$('bulkText').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),added=0,updated=0,maybe=[];
 if(!lines.length){alert('Enter the list.');return}
 lines.forEach(line=>{
  let parts=line.split(/[\t|,]/).map(x=>x.trim()).filter(Boolean);if(!parts.length)return;
  let name=parts[0],phone='',address='';
  if(parts.length>1&&/^[\d\s+\-]{9,}$/.test(parts[parts.length-1])){phone=parts[parts.length-1];address=parts.slice(1,-1).join(', ');}
  else address=parts.slice(1).join(', ');
  let r=similarShop(name);
  if(r&&r.exact){let s=r.shop;s.road=road;if(address)s.address=address;if(phone)s.phone=phone;updated++;}
  else{if(r)maybe.push(name+' ~ '+r.shop.name);shops.push({name,address,phone,road,cat:'Retail'});added++;}
 });
 save();$('bulkText').value='';
 alert(`${added} new shops added, ${updated} updated.`+(maybe.length?`\n\nPossible duplicates (please check):\n`+maybe.slice(0,8).join('\n'):''));renderAll();
}
function renderShopList(){
 let r=$('shopRoadFilter').value,cf=$('shopCatFilter')?$('shopCatFilter').value:'all',q=lc($('shopSearch').value),bal=allBalances();
 let mon=today().slice(0,7),covSet=new Set(orders.filter(o=>(o.date||'').slice(0,7)===mon).map(o=>lc(o.shop)));
 let covCnt=shops.filter(s=>covSet.has(lc(s.name))).length,covPct=shops.length?Math.round(covCnt/shops.length*100):0;
 if($('shopCovBar'))$('shopCovBar').innerHTML=`<div class="sfa-cov-box"><div class="sfa-cov-top"><span>Monthly Outlet Coverage</span><b>${covCnt} / ${shops.length} (${covPct}%)</b></div><div class="prog"><i style="width:${covPct}%"></i></div></div>`;
 let rows=shops.map((s,i)=>({s,i,dist:(userPos&&s.lat!=null)?geoDistMeters(userPos.lat,userPos.lng,s.lat,s.lng):null})).filter(x=>(r==='all'||String(sroad(x.s))===r)&&(cf==='all'||(x.s.cat||'Retail')===cf)&&(!q||lc(x.s.name).includes(q)||lc(x.s.address).includes(q)||lc(x.s.owner||'').includes(q)||lc(x.s.phone||'').includes(q)));
 if(shopNear&&userPos)rows.sort((a,b)=>(a.dist==null?1e9:a.dist)-(b.dist==null?1e9:b.dist)||a.s.name.localeCompare(b.s.name));
 else rows.sort((a,b)=>sroad(a.s)-sroad(b.s)||((a.s.seq||9999)-(b.s.seq||9999))||a.s.name.localeCompare(b.s.name));
 $('shopTotal').textContent=`(Total ${shops.length})`;
 let counts=roads.map((rd,i)=>`${esc(rd.name)}: ${shops.filter(s=>sroad(s)===i).length}`);let un=shops.filter(s=>sroad(s)<0).length;if(un)counts.push('No road set: '+un);
 $('roadCounts').innerHTML=counts.join(' · ');
 $('shopList').innerHTML=rows.length?rows.map(({s,i,dist})=>{
  let b=bal[lc(s.name)]||0,m=[roadName(sroad(s))];
  if(s.seq)m.push('#'+s.seq);
  if(s.cat)m.push(s.cat);
  if(s.type)m.push(s.type);
  if(s.freezer)m.push(s.freezer==='Company'?'❄️ Co. Freezer':s.freezer==='Own'?'🧊 Own Freezer':s.freezer==='Service'?'⚠ Freezer Service':'No Freezer');
  let sub=[];if(s.owner)sub.push('Owner: '+esc(s.owner));if(s.address)sub.push(esc(s.address));if(s.phone)sub.push(esc(s.phone));
  if(dist!=null)sub.push(`<span class="sfa-dist ${dist<=geoRadius()?'ok':'warn'}">${fmtDist(dist)} away</span>`);
  if(s.lat!=null)sub.push(mapLink(s));
  let cov=covSet.has(lc(s.name));
  let cr=window.checkCreditStatus?checkCreditStatus(s.name,0):null;
  let crTag=(cr&&(cr.overLimit||cr.overAge))?`<span class="sfa-st due">⚠ ${cr.overLimit?'Over Limit':'Due '+cr.ageDays+'d'}</span>`:'';
  return `<div class="orderrow"><div class="itemtop"><button type="button" class="sfa-link-name" onclick="openOutlet360(${i})">${esc(s.name)}</button>${b>0?`<span class="sfa-st due">Due ${money(b)}</span>`:(cov?'<span class="sfa-st ok">✔ Ordered</span>':'')}</div><div class="sfa-meta">${m.map(esc).join(' · ')}${crTag?' · '+crTag:''}</div><div class="sfa-meta">${sub.join(' · ')||'No address'}</div><div class="actions" style="margin-top:6px"><button class="secondary" onclick="openOutlet360(${i})">Details</button><button class="secondary" onclick="editShop(${i})">Edit</button><button class="danger" onclick="delShop(${i})">Delete</button></div></div>`;
 }).join(''):'<div class="empty">No shops</div>';
}
function renderRoadSettings(){
 if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#roadSettings'))return;
 $('roadSettings').innerHTML=roads.map((r,i)=>{
  let cnt=shops.filter(s=>sroad(s)===i).length;
  return `<div class="roadbox"><div class="grid"><div><input value="${esc(r.name)}" placeholder="Route name" onchange="setRoad(${i},'name',this.value)"></div><div><input value="${esc(r.sr||'')}" placeholder="Assigned SR" onchange="setRoad(${i},'sr',this.value)"></div></div><div class="sfa-meta" style="margin-top:5px">${cnt} outlets assigned${roads.length>1?` · <button type="button" class="danger" style="padding:3px 8px;font-size:11px" onclick="delRoad(${i})">Delete Route</button>`:''}</div><div class="days">${DAYS.map((d,k)=>{let on=r.days.includes(String(k));return `<label class="daychip ${on?'on':''}"><input type="checkbox" ${on?'checked':''} onchange="toggleDay(${i},${k},this.checked)">${DAYS_S[k]}</label>`}).join('')}</div></div>`;
 }).join('');
}
window.addRoad=()=>{
 roads.push({name:'Road '+(roads.length+1),days:[],sr:profile.name||''});
 save();renderAll();toast('New sales route added');
};
window.delRoad=i=>{
 if(roads.length<=1){toast('Keep at least 1 route');return;}
 if(!confirm(`Delete route "${roads[i].name}"? Outlets on this route will be unassigned.`))return;
 roads.splice(i,1);
 shops.forEach(s=>{if(sroad(s)===i)s.road=-1;else if(sroad(s)>i)s.road--;});
 orders.forEach(o=>{if(oroad(o)===i)o.road=-1;else if(oroad(o)>i)o.road--;});
 save();renderAll();toast('Route deleted');
};
window.toggleDay=(i,k,on)=>{let d=String(k),a=roads[i].days.filter(x=>x!==d);if(on)a.push(d);roads[i].days=a;save();document.activeElement&&document.activeElement.blur();renderAll();};
window.setRoad=(i,k,v)=>{if(k==='name')v=v.trim()||('Road '+(i+1));else v=v.trim();roads[i][k]=v;save();document.activeElement&&document.activeElement.blur();renderAll();};
/* ---------- products ---------- */
function catOpts(all){return (all?'<option value="all">All categories</option>':'')+Object.entries(CATS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}
function resetProdForm(){editProdIdx=-1;$('pdName').value=$('pdTrade').value=$('pdMrp').value='';$('saveProd').textContent='Save Product';$('cancelProd').style.display='none';$('prodFormTitle').textContent='Add Product';}
function saveProd(){
 let name=$('pdName').value.trim(),trade=num($('pdTrade').value),mrp=num($('pdMrp').value)||trade,cat=$('pdCat').value;
 if(!name){alert('Enter the product name.');return}if(!(trade>0)){alert('Enter a valid Trade Price.');return}
 if(editProdIdx>=0){
  let dup=products.findIndex((p,i)=>i!==editProdIdx&&lc(p.name)===lc(name));if(dup>=0){alert('Another product already has this name.');return}
  let old=products[editProdIdx]||{};
  products[editProdIdx]=Object.assign({},old,{name,trade,mrp,cat});
 }else{
  if(products.some(p=>lc(p.name)===lc(name))){alert('This product already exists. Use Edit to change its price.');return}
  products.push({name,trade,mrp,cat});
 }
 save();resetProdForm();renderAll();toast('Product saved.');
}
window.editProd=i=>{let p=products[i];editProdIdx=i;$('pdName').value=p.name;$('pdCat').value=p.cat||'other';$('pdTrade').value=p.trade;$('pdMrp').value=p.mrp;$('saveProd').textContent='Update Product';$('cancelProd').style.display='';$('prodFormTitle').textContent='Edit Product';$('prodFormTitle').scrollIntoView({behavior:'smooth'});};
window.delProd=i=>{let p=products[i];if(!p)return;let bid=binAdd('product',p,null,p.name);products.splice(i,1);if(editProdIdx===i)resetProdForm();else if(editProdIdx>i)editProdIdx--;save();renderAll();toast('Moved to Bin.','Undo',()=>binRestore(bid));};
function bulkProdAdd(){
 let cat=$('bulkProdCat').value,lines=$('bulkProdText').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),added=0,updated=0,bad=[];
 if(!lines.length){alert('Enter the list.');return}
 lines.forEach(line=>{
  let parts=line.split(/[\t|,]/).map(x=>x.trim()).filter(Boolean),n=parts.length;
  let isN=v=>v!==undefined&&v!==''&&isFinite(Number(v));
  let name,trade,mrp;
  if(n>=3&&isN(parts[n-1])&&isN(parts[n-2])){mrp=Number(parts[n-1]);trade=Number(parts[n-2]);name=parts.slice(0,n-2).join(', ');}
  else if(n>=2&&isN(parts[n-1])){trade=Number(parts[n-1]);mrp=trade;name=parts.slice(0,n-1).join(', ');}
  else{bad.push(line);return}
  if(!name||!(trade>0)){bad.push(line);return}
  let i=products.findIndex(p=>lc(p.name)===lc(name));
  if(i>=0){products[i]={name:products[i].name,trade,mrp,cat};updated++;}else{products.push({name,trade,mrp,cat});added++;}
 });
 save();if(!bad.length)$('bulkProdText').value='';else $('bulkProdText').value=bad.join('\n');
 alert(`${added} products added, ${updated} updated.`+(bad.length?`\n\nCould not read ${bad.length} line(s). They are left in the box. Use: Name, Trade Price, MRP`:''));renderAll();
}
function renderProducts(){
 let q=lc($('productFilter').value),cat=$('prodCatFilter').value;
 let rows=products.map((p,i)=>({p,i})).filter(x=>(cat==='all'||x.p.cat===cat)&&(!q||lc(x.p.name).includes(q)));
 rows.sort((a,b)=>String(a.p.cat).localeCompare(String(b.p.cat))||a.p.name.localeCompare(b.p.name));
 $('prodTotal').textContent=`(${products.length})`;
 $('productList').innerHTML=rows.length?rows.map(({p,i})=>`<div class="orderrow"><div class="pl"><button type="button" class="sfa-link-name" onclick="openProduct360(${i})">${esc(p.name)}</button><span class="sfa-st ${p.hidden?'due':(p.oos?'warn':'ok')}">${p.hidden?'Hidden':(p.oos?'Out of Stock':'Active')}</span></div><div class="sfa-meta">${esc(CATS[p.cat]||'Other')} · Trade ${money(p.trade)} · MRP ${money(p.mrp)}</div><div class="actions" style="margin-top:6px"><button class="secondary" onclick="openProduct360(${i})">Details</button><button class="secondary" onclick="editProd(${i})">Edit</button><button class="danger" onclick="delProd(${i})">Delete</button></div></div>`).join(''):'<div class="empty">No products</div>';
}
/* ---------- route checklist (Sokrio PJP + Geofence) ---------- */
const vkey=(d,name)=>d+'|'+lc(name);
const NO_ORDER_REASONS=['Stock Full (স্টক আছে)','Owner Absent (মালিক নেই)','Freezer Problem (ফ্রিজার সমস্যা)','Cash / Credit Issue (বাকি সমস্যা)','Price / Offer Issue (দাম/অফার)','Competitor Stock (অন্য ব্র্যান্ড)','Other (অন্যান্য)'];
let routeFilter='all',routeNear=false,userPos=null;
function visitObj(v){if(!v)return null;return typeof v==='string'?{s:v}:v;}
function visitStatus(v){let o=visitObj(v);return o?o.s||'':'';}
function geoDistMeters(a1,o1,a2,o2){
 const R=6371000,r=x=>x*Math.PI/180,dA=r(a2-a1),dO=r(o2-o1);
 const s=Math.sin(dA/2)**2+Math.cos(r(a1))*Math.cos(r(a2))*Math.sin(dO/2)**2;
 return Math.round(R*2*Math.atan2(Math.sqrt(s),Math.sqrt(1-s)));
}
function fmtDist(m){return m==null?'':(m<1000?m+'m':(m/1000).toFixed(1)+'km');}
function renderPjpStrip(d){
 let el=$('routePjp');if(!el)return;
 let dow=new Date((d||today())+'T12:00:00').getDay();
 el.innerHTML=DAYS_S.map((lb,k)=>{
  let ri=roads.findIndex(r=>r.days.includes(String(k)));
  let rname=ri>=0?roads[ri].name:'';
  return `<button type="button" class="${k===dow?'on':''}" onclick="pickPjpDay(${k})">${lb}${rname?' · '+esc(rname):''}</button>`;
 }).join('');
}
window.pickPjpDay=k=>{
 let cur=new Date(($('routeDate').value||today())+'T12:00:00');
 let diff=k-cur.getDay();cur.setDate(cur.getDate()+diff);
 $('routeDate').value=dayStr(cur);
 let ri=roads.findIndex(r=>r.days.includes(String(k)));
 if(ri>=0)$('routeRoad').value=String(ri);
 renderRoute();
};
async function toggleNearestRoute(){
 let btn=$('routeNearBtn');
 if(routeNear){routeNear=false;if(btn)btn.classList.remove('on');renderRoute();return;}
 if(btn){btn.disabled=true;btn.textContent='📍 GPS...';}
 let pos=await getPos();
 if(btn){btn.disabled=false;btn.textContent='📍 Nearest';}
 if(!pos){toast('Enable GPS to sort by nearest outlet');return;}
 userPos=pos;routeNear=true;if(btn)btn.classList.add('on');renderRoute();
 toast('Sorted by nearest outlets');
}
async function autoSequenceRoute(){
 let r=Number($('routeRoad').value),pos=await getPos()||userPos;
 let list=shops.filter(s=>sroad(s)===r);
 if(!list.length){toast('No outlets on this route');return;}
 if(pos){
  userPos=pos;
  let cur={lat:pos.lat,lng:pos.lng},rem=list.slice(),seq=1;
  while(rem.length){
   rem.sort((a,b)=>((a.lat!=null?geoDistMeters(cur.lat,cur.lng,a.lat,a.lng):1e9)-(b.lat!=null?geoDistMeters(cur.lat,cur.lng,b.lat,b.lng):1e9))||a.name.localeCompare(b.name));
   let nxt=rem.shift();nxt.seq=seq++;
   if(nxt.lat!=null)cur={lat:nxt.lat,lng:nxt.lng};
  }
 }else{
  list.sort((a,b)=>a.name.localeCompare(b.name)).forEach((s,idx)=>s.seq=idx+1);
 }
 save();renderRoute();toast('Outlet visit sequence optimized ✔');
}
function renderRoute(){
 let d=$('routeDate').value,r=Number($('routeRoad').value),rad=geoRadius();
 if($('routeGeoBadge'))$('routeGeoBadge').textContent='Radius '+rad+'m';
 renderPjpStrip(d);
 let list=shops.map((s,i)=>({s,i,dist:(userPos&&s.lat!=null)?geoDistMeters(userPos.lat,userPos.lng,s.lat,s.lng):null}));
 list=list.filter(x=>sroad(x.s)===r);
 if(routeNear&&userPos)list.sort((a,b)=>(a.dist==null?1e9:a.dist)-(b.dist==null?1e9:b.dist)||a.s.name.localeCompare(b.s.name));
 else list.sort((a,b)=>((a.s.seq||9999)-(b.s.seq||9999))||a.s.name.localeCompare(b.s.name));
 let cnt={ok:0,closed:0,no:0,pend:0},roadSales=0;
 let rows=list.map(({s,i,dist})=>{
  let os=orders.filter(o=>o.date===d&&lc(o.shop)===lc(s.name)),vo=visitObj(visits[vkey(d,s.name)]),vs=vo?vo.s:'';
  let st=os.length?'ok':(vs==='closed'?'closed':(vs==='no'?'no':'pend'));
  cnt[st]++;
  let ordSum=os.reduce((a,o)=>a+o.total,0);roadSales+=ordSum;
  return{s,i,os,vo,vs,st,ordSum,dist};
 });
 let done=cnt.ok+cnt.closed+cnt.no,tot=list.length,strike=tot?Math.round(cnt.ok/tot*100):0,vt=visitTarget();
 if($('routeKpis'))$('routeKpis').innerHTML=`<div class="sfa-kpi"><small>Strike Rate</small><b>${strike}%</b><em>${cnt.ok}/${tot} ordered</em></div><div class="sfa-kpi"><small>Visited / Tgt</small><b>${done}/${vt}</b><em>${cnt.pend} missed/pend</em></div><div class="sfa-kpi"><small>Road Sales</small><b>${money(roadSales)}</b><em>${cnt.no} no-order</em></div>`;
 if($('routeFilter')){
  let fl=[['all','All ('+tot+')'],['pend','Pending ('+cnt.pend+')'],['ok','Ordered ('+cnt.ok+')'],['miss','Missed / No ('+(cnt.no+cnt.closed)+')']];
  $('routeFilter').innerHTML=fl.map(([k,l])=>`<button type="button" class="${routeFilter===k?'on':''}" onclick="setRouteFilter('${k}')">${l}</button>`).join('');
 }
 let shown=rows.filter(x=>{
  if(routeFilter==='pend')return x.st==='pend';
  if(routeFilter==='ok')return x.st==='ok';
  if(routeFilter==='miss')return x.st==='no'||x.st==='closed'||x.st==='pend';
  return true;
 });
 let html=shown.map(({s,i,vo,st,ordSum,dist})=>{
  let activeIn=vo&&vo.s==='in'&&!vo.out;
  let elapsed=activeIn&&vo.t?Math.max(0,Math.round((Date.now()-new Date(vo.t).getTime())/60000)):null;
  let stLabel=st==='ok'?`<span class="sfa-st ok">Ordered ${money(ordSum)}</span>`:st==='closed'?'<span class="sfa-st due">Shop closed</span>':st==='no'?`<span class="sfa-st warn">No order${vo&&vo.r?' · '+esc(vo.r.split(' (')[0]):''}</span>`:(activeIn?`<span class="sfa-st ok">⏱ In ${elapsed}m</span>`:(vo&&vo.out?`<span class="sfa-st info">✔ Visited (${vo.durMin||0}m)</span>`:'<span class="sfa-st gray">Pending</span>'));
  let last=!ordSum?lastOrderOf(s.name):null;
  let meta=[];
  if(s.seq)meta.push('Seq #'+s.seq);
  if(s.owner)meta.push(esc(s.owner));
  if(s.address)meta.push(esc(s.address));
  if(s.type)meta.push(esc(s.type));
  if(s.freezer)meta.push(s.freezer==='Company'?'❄️ Co. Freezer':s.freezer==='Own'?'🧊 Own Freezer':s.freezer==='Service'?'⚠ Freezer Service':'No Freezer');
  if(dist!=null)meta.push(`<span class="sfa-dist ${dist<=rad?'ok':'warn'}">${fmtDist(dist)} away</span>`);
  if(vo&&vo.dist!=null)meta.push(`<span class="sfa-dist ${vo.dist<=rad?'ok':'warn'}">${vo.dist<=rad?'✔ In range':'⚠ '+fmtDist(vo.dist)}</span>`);
  if(vo&&vo.t)meta.push('In '+tm(vo.t)+(vo.out?' → Out '+tm(vo.out):''));
  if(s.lat!=null)meta.push(mapLink(s));
  let inOutBtn=activeIn?`<button class="mini on-ok" onclick="routeCheckOut(${i})">🏁 Out</button>`:`<button class="mini ${vo&&vo.out?'on-ok':''}" onclick="routeCheckIn(${i})">📍 In</button>`;
  return `<div class="orderrow"><div class="itemtop"><button type="button" class="sfa-link-name" onclick="openOutlet360(${i})">${esc(s.name)}</button>${stLabel}</div><div class="sfa-meta">${meta.join(' · ')||'No address'}</div>${vo&&vo.note?`<div class="sfa-meta">Note: ${esc(vo.note)}</div>`:''}<div class="srow"><button class="mini ${st==='ok'?'on-ok':''}" onclick="takeOrder(${i})">${st==='ok'?'+ Another':'Take order'}</button>${last?`<button class="mini" onclick="routeQuickRepeat(${i})">↻ Repeat</button>`:''}<button class="mini" onclick="openVisitSheet(${i})">🧊 Audit</button>${st==='ok'?'':`${inOutBtn}<button class="mini ${st==='closed'?'on-closed':''}" onclick="setVisit(${i},'closed')">Closed</button><button class="mini ${st==='no'?'on-no':''}" onclick="openNoOrderModal(${i})">No order</button>${vo?`<button class="mini" onclick="setVisit(${i},'')">Clear</button>`:''}`}</div></div>`;
 }).join('');
 $('routeList').innerHTML=shown.length?html:`<div class="empty">${list.length?'No shops in this filter':'No shops on this road yet'}</div>`;
 $('routeSummary').innerHTML=`<b>${done}/${tot}</b> visited · Ordered ${cnt.ok} · Closed ${cnt.closed} · No order ${cnt.no} · Pending ${cnt.pend}`;
 $('routeBar').style.width=(tot?Math.round(done/tot*100):0)+'%';
}
window.setRouteFilter=f=>{routeFilter=f;renderRoute();};
window.setVisit=(i,st,reason,note,pos,dist,extra)=>{
 let s=shops[i],k=vkey($('routeDate').value,s.name),prev=visitObj(visits[k])||{};
 if(!st){delete visits[k];}
 else{
  let o=Object.assign({},prev,{s:st,t:prev.t||new Date().toISOString()});
  if(st==='in'){o.t=new Date().toISOString();delete o.out;delete o.durMin;}
  if(reason)o.r=reason;if(note)o.note=note;if(pos&&pos.lat!=null){o.lat=pos.lat;o.lng=pos.lng;}
  if(dist!=null)o.dist=dist;
  if(extra)Object.assign(o,extra);
  visits[k]=o;
 }
 save();renderRoute();renderHome();
};
window.routeCheckIn=async i=>{
 let s=shops[i];if(!s)return;
 toast('Checking in at '+s.name+'...');
 let pos=await getPos(),rad=geoRadius();
 let dist=null;
 if(pos){
  userPos=pos;
  if(s.lat!=null)dist=geoDistMeters(pos.lat,pos.lng,s.lat,s.lng);
  else{s.lat=pos.lat;s.lng=pos.lng;dist=0;}
 }
 setVisit(i,'in','','',pos,dist);
 if(dist!=null)toast(dist<=rad?`Checked in ✔ (${dist}m · timer started)`:`Checked in ⚠ (${fmtDist(dist)} > ${rad}m radius)`);
 else toast('Checked in at '+s.name+' (timer started)');
};
window.routeCheckOut=i=>{
 let s=shops[i];if(!s)return;
 let k=vkey($('routeDate').value,s.name),vo=visitObj(visits[k]);
 if(!vo){toast('Not checked in yet');return;}
 let outIso=new Date().toISOString();
 let durMin=vo.t?Math.max(1,Math.round((Date.now()-new Date(vo.t).getTime())/60000)):0;
 setVisit(i,'out',vo.r||'',vo.note||'',null,vo.dist,{out:outIso,durMin});
 toast(`Checked out of ${s.name} (${durMin} min)`);
};
window.openAuditModal=i=>{if(window.openVisitSheet)openVisitSheet(i);};
window.openNoOrderModal=i=>{
 let s=shops[i];if(!s)return;
 let cur=visitObj(visits[vkey($('routeDate').value,s.name)]),sel=(cur&&cur.r)||NO_ORDER_REASONS[0];
 showModal(`<h3>No Order Reason</h3><p class="muted"><b>${esc(s.name)}</b></p><div class="reason-grid" id="noReasGrid">${NO_ORDER_REASONS.map(r=>`<button type="button" class="reason-btn ${sel===r?'on':''}" data-r="${esc(r)}">${esc(r)}</button>`).join('')}</div><label>Remark (optional)</label><input id="noReasNote" placeholder="e.g. Will order next week" value="${esc(cur&&cur.note||'')}">
 <div class="actions"><button class="primary" id="noReasSave" style="flex:1">Save No Order</button><button class="secondary" data-x>Cancel</button></div>`);
 $('noReasGrid').onclick=e=>{let b=e.target.closest('[data-r]');if(!b)return;sel=b.dataset.r;$('noReasGrid').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));};
 $('noReasSave').onclick=async()=>{
  let note=($('noReasNote').value||'').trim();
  let m=$('mdl');if(m)m.classList.remove('show');
  let pos=await Promise.race([getPos(),new Promise(r=>setTimeout(()=>r(null),2500))]);
  let dist=(pos&&s.lat!=null)?geoDistMeters(pos.lat,pos.lng,s.lat,s.lng):null;
  setVisit(i,'no',sel,note,pos,dist);toast('Saved: '+sel.split(' (')[0]);
 };
};
window.takeOrder=i=>{
 let s=shops[i],d=$('routeDate').value;resetOrderForm();
 $('orderDate').value=d;$('orderNo').value=nextOrderNo(d);$('orderRoad').value=String(sroad(s));$('shopName').value=s.name;onShopInput();
 showPage('new');setTimeout(()=>{try{$('productSearch').focus()}catch(e){}},300);
};
window.routeQuickRepeat=i=>{
 let s=shops[i],d=$('routeDate').value,last=lastOrderOf(s.name);
 if(!last){toast('No previous order found');return}
 resetOrderForm();
 $('orderDate').value=d;$('orderNo').value=nextOrderNo(d);$('orderRoad').value=String(sroad(s));$('shopName').value=s.name;onShopInput();
 cart=last.items.filter(x=>x.type==='sale').map(x=>{let p=products.find(y=>lc(y.name)===lc(x.name));let price=p?p.trade:x.price;return{name:x.name,qty:x.qty,price,type:'sale',total:x.qty*price}});
 renderCart();showPage('new');toast('Last order loaded for '+s.name);
};
/* ---------- attendance, TA/DA & EOD report ---------- */
const tm=iso=>iso?new Date(iso).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}):'--:--';
function getPos(){return new Promise(res=>{if(!navigator.geolocation)return res(null);navigator.geolocation.getCurrentPosition(p=>res({lat:+p.coords.latitude.toFixed(6),lng:+p.coords.longitude.toFixed(6),acc:Math.round(p.coords.accuracy)}),()=>res(null),{enableHighAccuracy:true,timeout:15000,maximumAge:0});});}
function mapLink(x){return x&&x.lat!=null?`<a href="https://www.google.com/maps?q=${x.lat},${x.lng}" target="_blank" rel="noopener">📍 Map</a>`:'<span class="muted">No location</span>';}
let attTab='duty',pendingSelfie='';
window.setAttTab=t=>{
 attTab=t;
 document.querySelectorAll('#attTabs button').forEach(b=>b.classList.toggle('on',b.dataset.at===t));
 if($('attDutySec'))$('attDutySec').style.display=t==='duty'?'':'none';
 if($('attTadaSec'))$('attTadaSec').style.display=t==='tada'?'':'none';
 if($('attHistSec'))$('attHistSec').style.display=t==='hist'?'':'none';
 if(t==='hist'&&window.renderAttMonthReport)renderAttMonthReport();
};
window.openTaDa=()=>{showPage('att');setAttTab('tada');};
function handleSelfieFile(e){
 let f=e.target.files&&e.target.files[0];if(!f)return;
 let rd=new FileReader();
 rd.onload=()=>{
  let im=new Image();
  im.onload=()=>{
   let c=document.createElement('canvas'),mw=200,sc=Math.min(1,mw/Math.max(im.width,im.height));
   c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
   c.getContext('2d').drawImage(im,0,0,c.width,c.height);
   pendingSelfie=c.toDataURL('image/jpeg',0.65);
   if($('attSelfieInfo'))$('attSelfieInfo').innerHTML=`<img class="sfa-selfie-thumb" src="${pendingSelfie}" alt=""> Selfie ready`;
  };
  im.src=rd.result;
 };
 rd.readAsDataURL(f);e.target.value='';
}
function dayTaTotal(d){return ta.filter(x=>x.date===d).reduce((a,x)=>a+num(x.amt),0);}
function addTa(){
 let amt=num($('taAmt').value),type=$('taType').value,km=num($('taKm')?$('taKm').value:0),status=$('taStatus')?$('taStatus').value:'Claimed',note=$('taNote').value.trim();
 if(!(amt>0)){toast('Enter valid expense amount');return;}
 ta.unshift({id:Date.now(),date:today(),type,amt,km,status,note});
 save();$('taAmt').value='';if($('taKm'))$('taKm').value='';$('taNote').value='';renderTa();toast('TA/DA bill saved: '+money(amt));
}
window.delTa=id=>{ta=ta.filter(x=>x.id!==id);save();renderTa();toast('Expense deleted');};
window.toggleTaStatus=id=>{let x=ta.find(t=>t.id===id);if(!x)return;x.status=x.status==='Approved'?'Claimed':'Approved';save();renderTa();};
function shareTaReport(){
 let mon=today().slice(0,7),list=ta.filter(x=>(x.date||'').slice(0,7)===mon);
 let tot=list.reduce((a,x)=>a+num(x.amt),0),km=list.reduce((a,x)=>a+num(x.km),0);
 let txt=`*TA / DA Expense Report (${mon})*\nSR: ${profile.name||'Sales Rep'}\nTotal Claim: *${money(tot)}* (${km} km)\n\n`+list.slice(0,25).map(x=>`• ${fmtDate(x.date)} | ${x.type}: ${money(x.amt)}${x.km?' ('+x.km+'km)':''}${x.note?' - '+x.note:''} [${x.status||'Claimed'}]`).join('\n');
 window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
}
function renderTa(){
 let el=$('taList');if(!el)return;
 let t=today(),mon=t.slice(0,7);
 let list=ta.filter(x=>(x.date||'').slice(0,7)===mon);
 let mtot=list.reduce((a,x)=>a+num(x.amt),0);
 if($('taMonthTot'))$('taMonthTot').textContent='Month: '+money(mtot);
 el.innerHTML=list.length?list.slice(0,25).map(x=>`<div class="sfa-ta-row"><div><b>${esc(x.type)}</b> · <span class="sfa-st ${x.status==='Approved'?'ok':'info'}" onclick="toggleTaStatus(${x.id})">${esc(x.status||'Claimed')}</span><div class="sfa-meta">${fmtDate(x.date)}${x.km?' · '+x.km+' km':''}${x.note?' · '+esc(x.note):''}</div></div><div style="display:flex;align-items:center;gap:8px"><b>${money(x.amt)}</b><button type="button" class="danger" onclick="delTa(${x.id})">✕</button></div></div>`).join(''):'<div class="empty" style="padding:10px">No TA/DA expenses this month</div>';
}
function daySummary(d){
 let os=orders.filter(o=>o.date===d),sales=os.reduce((a,o)=>a+o.total,0),lines=os.reduce((a,o)=>a+o.items.filter(i=>i.type!=='free').length,0);
 let dow=String(new Date(d+'T12:00:00').getDay()),schedRoads=roads.map((r,i)=>r.days.includes(dow)?i:-1).filter(i=>i>=0);
 let sched=shops.filter(s=>schedRoads.includes(sroad(s))).length;
 let prod=new Set(os.map(o=>lc(o.shop))).size;
 let no=0,closed=0,checked=0,reasons={};
 Object.keys(visits).forEach(k=>{if(!k.startsWith(d+'|'))return;let vo=visitObj(visits[k]);if(!vo)return;if(vo.s==='no'){no++;let rk=vo.r||'Other';reasons[rk]=(reasons[rk]||0)+1}else if(vo.s==='closed')closed++;else if(vo.s==='in'||vo.s==='out')checked++;});
 let visited=new Set([...os.map(o=>lc(o.shop)),...Object.keys(visits).filter(k=>k.startsWith(d+'|')).map(k=>k.slice(d.length+1))]).size;
 let frozen=0,ice=0,ret=0,disc=0;
 os.forEach(o=>{disc+=o.discount;o.items.forEach(i=>{if(i.type==='return')ret+=-i.total;else if(i.type==='sale'){let p=products.find(x=>lc(x.name)===lc(i.name));if(p&&p.cat==='ice')ice+=i.total;else frozen+=i.total;}})});
 return{orders:os.length,shops:prod,visited,sched,no,closed,checked,reasons,sales,drop:os.length?Math.round(sales/os.length):0,lpc:os.length?(lines/os.length):0,strike:sched?Math.round(prod/sched*100):0,frozen,ice,ret,disc,ta:dayTaTotal(d),collected:payments.filter(p=>p.date===d).reduce((a,p)=>a+p.amount,0)};
}
function workHours(a){if(!a||!a.in||!a.out)return '';let m=Math.max(0,Math.round((new Date(a.out.t)-new Date(a.in.t))/60000));return Math.floor(m/60)+'h '+(m%60)+'m';}
async function markAtt(kind){
 let d=today(),a=att[d]||{};
 if(kind==='in'&&a.in){toast('Day already started at '+tm(a.in.t));return}
 if(kind==='out'&&!a.in){alert('Please press Day In first.');return}
 if(kind==='out'&&a.out&&!confirm('Day Out is already recorded. Update it now?'))return;
 let btn=$(kind==='in'?'attStart':'attClose'),old=btn?btn.textContent:'';
 if(btn){btn.disabled=true;btn.textContent='Getting location...';}
 let pos=await getPos();
 if(btn){btn.disabled=false;btn.textContent=old;}
 if(!pos&&!confirm('Location not available. Turn on GPS and allow location.\n\nOK = save with time only\nCancel = try again'))return;
 let rec=Object.assign({t:new Date().toISOString()},pos||{});
 if(pendingSelfie){rec.photo=pendingSelfie;pendingSelfie='';if($('attSelfieInfo'))$('attSelfieInfo').textContent='No photo attached';}
 if(pos&&profile.hubLat!=null)rec.hubDist=geoDistMeters(pos.lat,pos.lng,profile.hubLat,profile.hubLng);
 a[kind]=rec;delete a.skip;att[d]=a;save();renderAtt();renderHome();
 toast(kind==='in'?'Day started at '+tm(rec.t):'Day closed at '+tm(rec.t));
}
window.skipDayIn=()=>{
 if(profile.skipDayAllowed===false){toast('Skip Day In is disabled in Profile');return;}
 let d=today();if(att[d]&&att[d].in){toast('Day already started');return;}
 showModal(`<h3>Skip Day In (Exception)</h3><p class="muted">Select permitted reason to proceed without morning Day In:</p>
 <select id="skReas"><option>Emergency Field Visit</option><option>GPS / Network Issue</option><option>Supervisor Approved</option><option>Half Day Duty</option></select>
 <div class="actions"><button class="primary" id="skSave" style="flex:1">Confirm Skip</button><button class="secondary" data-x>Cancel</button></div>`);
 $('skSave').onclick=()=>{
  att[d]={in:{t:new Date().toISOString()},skip:true,reason:$('skReas').value};
  save();let m=$('mdl');if(m)m.classList.remove('show');
  renderAtt();renderHome();toast('Day In skipped ('+$('skReas').value+')');
 };
};
function attText(d){
 let a=att[d]||{},s=daySummary(d),co=profile.company||'Kazi Farms Kitchen';
 let rd=roads[todayRoad()],rn=rd?rd.name:'';
 let L=[`*${co} — Daily EOD Report*`,`Date: ${fmtDate(d)}${rn?' · '+rn:''}`,profile.name?`SR: ${profile.name}${profile.role?' ('+profile.role+')':''}`:'',''];
 L.push(`🕘 Duty: ${a.skip?'SKIPPED ('+a.reason+')':(tm(a.in&&a.in.t)+' → '+tm(a.out&&a.out.t)+(workHours(a)?' ('+workHours(a)+')':''))}`);
 if(a.in&&a.in.lat!=null)L.push(`📍 Start GPS: https://www.google.com/maps?q=${a.in.lat},${a.in.lng}`);
 if(a.out&&a.out.lat!=null)L.push(`📍 Close GPS: https://www.google.com/maps?q=${a.out.lat},${a.out.lng}`);
 L.push('','*Outlet Coverage*');
 L.push(`Scheduled: ${s.sched} | Visited: ${s.visited} | Ordered: ${s.shops}`);
 L.push(`Strike Rate: ${s.strike}% | Closed: ${s.closed} | No Order: ${s.no}`);
 let rks=Object.entries(s.reasons);if(rks.length)L.push('Reasons: '+rks.map(([k,v])=>`${k.split(' (')[0]} (${v})`).join(', '));
 L.push('','*Sales & Productivity*');
 L.push(`Memos (Orders): ${s.orders}`);
 L.push(`Net Sales: *${money(s.sales)}*`);
 L.push(`Drop Size (Avg/Memo): ${money(s.drop)} | LPC: ${s.lpc.toFixed(1)}`);
 if(s.frozen||s.ice)L.push(`❄️ Frozen: ${money(s.frozen)} | 🍦 Ice Cream: ${money(s.ice)}`);
 if(s.disc)L.push(`Discount: ${money(s.disc)}`);
 if(s.ret)L.push(`Returns/Damage: ${money(s.ret)}`);
 if(!orderOnly())L.push(`Cash Collected: ${money(s.collected)}`);
 if(s.ta)L.push(`TA/DA Expense: ${money(s.ta)}`);
 return L.filter((x,i)=>!(x===''&&i>0&&L[i-1]==='')).join('\n');
}
function shareAtt(d){d=typeof d==='string'?d:today();window.open('https://wa.me/?text='+encodeURIComponent(attText(d)),'_blank');}
window.shareAttDay=d=>shareAtt(d);
function showEodModal(d){
 d=typeof d==='string'&&d?d:today();
 let txt=attText(d);
 showModal(`<h3>📋 EOD Supervisor Report</h3><p class="muted">${fmtDate(d)} · Ready for WhatsApp / Copy</p><div class="sfa-pre">${esc(txt)}</div><div class="actions"><button class="primary" id="eodWa" style="flex:1">WhatsApp</button><button class="secondary" id="eodCopy" style="flex:1">Copy Text</button><button class="secondary" data-x>Close</button></div>`);
 $('eodWa').onclick=()=>shareAtt(d);
 $('eodCopy').onclick=()=>{if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('EOD report copied!'),()=>toast('Copy failed'));else toast('Copy unavailable');};
}
function renderAtt(){
 let d=today(),a=att[d]||{},s=daySummary(d);
 let hubIn=a.in&&a.in.hubDist!=null?` (${fmtDist(a.in.hubDist)} from Hub)`:'';
 $('attStatus').innerHTML=`<div class="row2"><span>Day In</span><b>${a.skip?'Skipped ('+esc(a.reason)+')':(a.in?tm(a.in.t)+hubIn:'Not started')}</b></div>${a.in&&a.in.photo?`<div style="margin:4px 0"><img class="sfa-selfie-thumb" src="${a.in.photo}" alt=""></div>`:''}${a.in&&a.in.lat!=null?`<div class="muted">${mapLink(a.in)}</div>`:''}<div class="row2"><span>Day Out</span><b>${a.out?tm(a.out.t):'Not closed'}</b></div>${a.out&&a.out.lat!=null?`<div class="muted">${mapLink(a.out)}</div>`:''}${workHours(a)?`<div class="row2"><span>Working time</span><b>${workHours(a)}</b></div>`:''}`;
 $('attStart').style.display=a.in?'none':'';
 if($('attSkip'))$('attSkip').style.display=(!a.in&&profile.skipDayAllowed!==false)?'':'none';
 $('attClose').textContent=a.out?'Update Day Out':'🏁 Day Out';$('attClose').style.display=(a.in&&!a.skip)?'':'none';
 $('attSummary').innerHTML=`<div class="row2"><span>Orders today</span><b>${s.orders}</b></div><div class="row2"><span>Outlets (Ordered / Visited)</span><b>${s.shops} / ${s.visited}</b></div><div class="row2"><span>Strike Rate / Drop Size</span><b>${s.strike}% · ${money(s.drop)}</b></div><div class="row2"><span>Sales</span><b>${money(s.sales)}</b></div><div class="row2 dueonly"><span>Collected</span><b>${money(s.collected)}</b></div>`;
 renderTa();
 if(window.renderAttMonthReport)renderAttMonthReport();
 let ds=Object.keys(att).sort().reverse().slice(0,31);
 $('attList').innerHTML=ds.length?ds.map(k=>{let x=att[k];return `<div class="orderrow"><div class="itemtop"><b>${fmtDate(k)}</b><span class="sfa-st ${x.skip?'warn':(x.out?'ok':'info')}">${x.skip?'Skipped':(x.out?workHours(x)||'Closed':'On Duty')}</span></div><div class="sfa-meta">${x.skip?esc(x.reason||'Skipped'):`In ${tm(x.in&&x.in.t)} ${x.in&&x.in.lat!=null?mapLink(x.in):''} · Out ${tm(x.out&&x.out.t)} ${x.out&&x.out.lat!=null?mapLink(x.out):''}`}</div><div class="srow"><button class="mini" onclick="showEodModal('${k}')">View EOD</button><button class="mini" onclick="shareAttDay('${k}')">WhatsApp</button></div></div>`}).join(''):'<div class="empty">No attendance yet</div>';
 let da=$('dAtt');if(da)da.innerHTML=a.in?(a.skip?`🕘 Day In Skipped (${esc(a.reason)})`:`🕘 Started ${tm(a.in.t)}${a.out?' · Closed '+tm(a.out.t):' · Day active'}`):'🕘 Day not started. Open Attendance and press Day In.';
}
function csvAtt(){
 let rows=[['Date','Status','Start Time','Start Lat','Start Lng','Close Time','Close Lat','Close Lng','Working Time','Orders','Sales','Collected','TA_DA']];
 Object.keys(att).sort().forEach(k=>{let x=att[k],s=daySummary(k);rows.push([k,x.skip?'Skipped':'Present',tm(x.in&&x.in.t),x.in?x.in.lat:'',x.in?x.in.lng:'',tm(x.out&&x.out.t),x.out?x.out.lat:'',x.out?x.out.lng:'',workHours(x),s.orders,s.sales,s.collected,s.ta])});
 download('KFK-attendance.csv',csvText(rows),'text/csv;charset=utf-8');
}
/* ---------- dues & advance payments ---------- */
function renderPayInfo(){
 let s=findShop($('payShop').value);
 if(!s){$('payInfo').innerHTML='';return}
 let b=balanceOf(s.name);$('payInfo').innerHTML=`<span class="chip ${b>0?'due':'ok'}">${b>0?'Due '+money(b):(b<0?'Advance '+money(-b):'No due')}</span>${b>0?`<button class="mini" onclick="$('payAmount').value=${b}">Fill full due</button>`:''}`;
}
function savePay(){
 let s=findShop($('payShop').value),amt=num($('payAmount').value);
 if(!s){alert('Select a saved shop.');return}if(!(amt>0)){alert('Enter a valid amount.');return}
 let kind=$('payKind')?$('payKind').value:'due',method=$('payMethod')?$('payMethod').value:'Cash',status=$('payStatus')?$('payStatus').value:'Settled';
 payments.push({id:Date.now(),date:$('payDate').value||today(),shop:s.name,amount:amt,kind,method,status,note:$('payNote').value.trim()});
 save();$('payAmount').value='';$('payNote').value='';renderPayInfo();renderAll();toast((kind==='advance'?'Advance ':'Payment ')+money(amt)+' saved.');
}
window.togglePayStatus=id=>{let p=payments.find(x=>x.id===id);if(!p)return;p.status=p.status==='Pending'?'Settled':'Pending';save();renderDues();};
function renderDues(){
 let bal=allBalances(),r=$('dueRoad').value,q=lc($('dueSearch').value);
 let tot=0,cnt=0;shops.forEach(s=>{let b=bal[lc(s.name)]||0;if(b>0.009){tot+=b;cnt++}});
 $('duesTotal').textContent=money(tot);$('duesCount').textContent=cnt;
 let rows=shops.map((s,i)=>({s,i,b:bal[lc(s.name)]||0})).filter(x=>Math.abs(x.b)>0.009&&(r==='all'||String(sroad(x.s))===r)&&(!q||lc(x.s.name).includes(q))).sort((a,b)=>b.b-a.b);
 $('dueList').innerHTML=rows.length?rows.map(({s,i,b})=>{let cb=window.creditBadgeHtml?creditBadgeHtml(s.name,0):'';return `<div class="orderrow"><div class="itemtop"><button type="button" class="sfa-link-name" onclick="openOutlet360(${i})">${esc(s.name)}</button><strong style="color:${b>0?'#b42318':'#1f6e34'}">${b>0?money(b):'Adv '+money(-b)}</strong></div><div class="sfa-meta">${esc(roadName(sroad(s)))}${s.address?' · '+esc(s.address):''}</div>${cb?`<div class="srow" style="margin-top:4px">${cb}</div>`:''}<div class="srow"><button class="mini" onclick="collectFrom(${i})">Collect</button></div></div>`;}).join(''):'<div class="empty">No dues</div>';
 let pl=payments.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')||b.id-a.id).slice(0,30);
 $('payList').innerHTML=pl.length?pl.map(p=>`<div class="orderrow"><div class="itemtop"><b>${esc(p.shop)}</b><strong style="color:#2d7a34">${money(p.amount)}</strong></div><div class="sfa-meta"><span class="sfa-st ${p.status==='Pending'?'warn':'ok'}" onclick="togglePayStatus(${p.id})">${esc(p.status||'Settled')}</span> · ${fmtDate(p.date)} · ${esc(p.method||'Cash')} · ${p.kind==='advance'?'Advance':'Due'}${p.note?' · '+esc(p.note):''}</div><div class="srow"><button class="danger" onclick="delPay(${p.id})">Delete</button></div></div>`).join(''):'<div class="empty">No payments yet</div>';
}
window.collectFrom=i=>{$('payShop').value=shops[i].name;renderPayInfo();$('payAmount').focus();$('payShop').scrollIntoView({behavior:'smooth',block:'center'});};
window.delPay=id=>{let i=payments.findIndex(p=>p.id===id);if(i<0)return;let p=payments[i];let bid=binAdd('payment',p,null,p.shop+' · '+money(p.amount));payments.splice(i,1);save();renderAll();toast('Moved to Bin.','Undo',()=>binRestore(bid));};
/* ---------- reports ---------- */
function repFilter(){let per=$('repPeriod').value,d=$('reportDate').value,r=$('reportRoad').value;return{per,d,r,list:orders.filter(o=>inPeriod(o.date,per,d)&&(r==='all'||String(oroad(o))===r)),all:orders.filter(o=>inPeriod(o.date,per,d))};}
function renderReport(){
 let f=repFilter(),day=f.list,items=day.flatMap(o=>o.items.map(i=>({...i,o})));
 let sum=l=>l.reduce((a,o)=>a+o.total,0);
 $('rSales').textContent=money(sum(day));
 if($('rDeliv'))$('rDeliv').textContent=money(sum(day.filter(o=>o.status==='Delivered')));
 $('rCount').textContent=day.length;
 $('rShops').textContent=new Set(day.map(o=>lc(o.shop))).size;
 $('rDisc').textContent=money(day.reduce((a,o)=>a+o.discount,0));
 $('rRet').textContent=money(-items.filter(x=>x.type==='return').reduce((a,x)=>a+x.total,0));
 let rr=roads.map((rd,i)=>{let os=f.all.filter(o=>oroad(o)===i);return{name:rd.name,total:shops.filter(s=>sroad(s)===i).length,ordered:new Set(os.map(o=>lc(o.shop))).size,sum:sum(os)}});
 let none=f.all.filter(o=>oroad(o)<0);if(none.length)rr.push({name:'No road set',total:shops.filter(s=>sroad(s)<0).length,ordered:new Set(none.map(o=>lc(o.shop))).size,sum:sum(none)});
 $('roadReport').innerHTML=`<table><tr><th>Road</th><th>Shops (ordered/total)</th><th>Sales</th></tr>${rr.map(x=>`<tr><td>${esc(x.name)}</td><td>${x.ordered}/${x.total}</td><td>${money(x.sum)}</td></tr>`).join('')}</table>`;
 let pend='';
 if(f.r!=='all'){let ri=Number(f.r),done=new Set(f.all.filter(o=>oroad(o)===ri).map(o=>lc(o.shop)));let p=shops.filter(s=>sroad(s)===ri&&!done.has(lc(s.name)));pend=`<h3 style="margin-top:14px">Pending on this road (${p.length} shops)</h3>`+(p.length?p.map(s=>`<div class="orderrow"><b>${esc(s.name)}</b><div class="muted">${esc(s.address)}</div></div>`).join(''):'<div class="empty">All shops have ordered</div>');}
 $('pendingShops').innerHTML=pend;
 let pm={};items.forEach(x=>{pm[x.name]??={qty:0,total:0};pm[x.name].qty+=(x.type==='return'?-x.qty:x.qty);pm[x.name].total+=x.total});
 $('productReport').innerHTML=Object.keys(pm).length?`<table><tr><th>Product</th><th>Qty</th><th>Total</th></tr>${Object.entries(pm).sort((a,b)=>b[1].qty-a[1].qty).map(([n,v])=>`<tr><td>${esc(n)}</td><td>${v.qty}</td><td>${money(v.total)}</td></tr>`).join('')}</table>`:'<div class="empty">No data</div>';
 let sm={};day.forEach(o=>{sm[o.shop]??={address:o.address,total:0,count:0};sm[o.shop].total+=o.total;sm[o.shop].count++});
 $('shopReport').innerHTML=Object.keys(sm).length?`<table><tr><th>Shop</th><th>Orders</th><th>Total</th></tr>${Object.entries(sm).sort((a,b)=>b[1].total-a[1].total).map(([n,v])=>`<tr><td>${esc(n)}<div class="muted">${esc(v.address)}</div></td><td>${v.count}</td><td>${money(v.total)}</td></tr>`).join('')}</table>`:'<div class="empty">No data</div>';
}
function csvText(rows){return '﻿'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');}
function repLabel(f){return f.per==='month'?f.d.slice(0,7):f.d;}
function csvLines(){
 let f=repFilter(),rows=[['Date','Order No','Road','Shop','Address','Type','Product','Quantity','Rate','Line Total','Order Discount','Order Total','Note']];
 f.list.forEach(o=>o.items.forEach(i=>rows.push([o.date,o.no,roadName(oroad(o)),o.shop,o.address,i.type,i.name,i.qty,i.price,i.total,o.discount,o.total,o.note])));
 download('KFK-order-lines-'+repLabel(f)+'.csv',csvText(rows),'text/csv;charset=utf-8');
}
function csvShops(){
 let f=repFilter(),bal=allBalances(),m={};
 f.list.forEach(o=>{let k=lc(o.shop);m[k]??={name:o.shop,road:roadName(oroad(o)),orders:0,sales:0};m[k].orders++;m[k].sales+=o.total});
 let rows=[['Shop','Road','Orders','Sales','Collected (all time)','Current Due']];
 Object.values(m).sort((a,b)=>b.sales-a.sales).forEach(x=>{let k=lc(x.name),col=payments.filter(p=>lc(p.shop)===k).reduce((a,p)=>a+p.amount,0);rows.push([x.name,x.road,x.orders,x.sales,col,bal[k]||0])});
 download('KFK-shop-summary-'+repLabel(f)+'.csv',csvText(rows),'text/csv;charset=utf-8');
}
/* ---------- dashboard ---------- */
function renderDash(){
 let t=today(),mon=t.slice(0,7);
 $('dashHello').textContent=profile.name?('Welcome, '+profile.name):'Dashboard';
 renderDashTop();
 let sum=l=>l.reduce((a,o)=>a+o.total,0);
 let days=[];for(let i=6;i>=0;i--){let d=new Date();d.setDate(d.getDate()-i);days.push(dayStr(d));}
 let byDay=days.map(d=>sum(orders.filter(o=>o.date===d)));
 let month=orders.filter(o=>(o.date||'').slice(0,7)===mon);
 $('dToday').textContent=money(sum(orders.filter(o=>o.date===t)));
 $('dWeek').textContent=money(byDay.reduce((a,x)=>a+x,0));
 $('dMonth').textContent=money(sum(month));$('dOrders').textContent=month.length;
 $('dCollected').textContent=money(payments.filter(p=>(p.date||'').slice(0,7)===mon).reduce((a,p)=>a+p.amount,0));
 let bal=allBalances(),due=0;Object.values(bal).forEach(b=>{if(b>0)due+=b});$('dDue').textContent=money(due);
 let tg=num(profile.target),tMode=profile.targetMode==='delivered'?'delivered':'invoice';
 let msInv=sum(month),msDel=sum(month.filter(o=>o.status==='Delivered')),ms=tMode==='delivered'?msDel:msInv;
 if(tg>0){
  let pct=Math.min(100,Math.round(ms/tg*100)),now=new Date(),dim=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),left=dim-now.getDate()+1,need=Math.max(0,tg-ms);
  $('dTarget').innerHTML=`<div class="row2"><span>Target (${tMode==='delivered'?'Delivered':'Invoice'})</span><b>${money(tg)}</b></div><div class="row2"><span>Achieved</span><b>${money(ms)} (${Math.round(ms/tg*100)}%)</b></div><div class="sfa-meta" style="margin:2px 0 6px">Invoice: ${money(msInv)} · Delivered: ${money(msDel)}</div><div class="prog"><i style="width:${pct}%"></i></div>`+(need>0?`<div class="muted">${money(need)} remaining · ${left} days left · about ${money(Math.ceil(need/left))} per day needed</div>`:'<div class="muted" style="color:#2d7a34;font-weight:700">Target achieved 🎉</div>')+`<div class="srow" style="margin-top:8px"><button type="button" class="mini" onclick="openTargetModal()">🎯 Adjust Target</button></div>`;
 }else $('dTarget').innerHTML=`<div class="empty">No monthly target set yet.</div><button type="button" class="primary" style="width:100%" onclick="openTargetModal()">🎯 Set Monthly Target</button>`;
 let mx=Math.max(...byDay,1);
 $('dBars').innerHTML=days.map((d,i)=>`<div class="bar"><small>${byDay[i]?Math.round(byDay[i]):''}</small><i style="height:${Math.round(byDay[i]/mx*85)}%"></i><b>${d.slice(8)}/${d.slice(5,7)}</b></div>`).join('');
 let pm={};month.flatMap(o=>o.items).forEach(x=>{pm[x.name]??={qty:0,total:0};pm[x.name].qty+=(x.type==='return'?-x.qty:x.qty);pm[x.name].total+=x.total});
 let top=Object.entries(pm).sort((a,b)=>b[1].total-a[1].total).slice(0,5),tm=top.length?Math.max(top[0][1].total,1):1;
 $('dTop').innerHTML=top.length?top.map(([n,v])=>`<div class="orderrow"><div class="itemtop"><b>${esc(n)}</b><span class="price">${money(v.total)}</span></div><div class="muted">Qty: ${v.qty}</div><div class="hbar"><i style="width:${Math.max(0,Math.round(v.total/tm*100))}%"></i></div></div>`).join(''):'<div class="empty">No data this month</div>';
 let rs=roads.map((r,i)=>({n:r.name,v:sum(month.filter(o=>oroad(o)===i))}));let nr=sum(month.filter(o=>oroad(o)<0));if(nr)rs.push({n:'No road set',v:nr});
 let rm=Math.max(...rs.map(x=>x.v),1);
 $('dRoads').innerHTML=rs.map(x=>`<div class="orderrow"><div class="itemtop"><b>${esc(x.n)}</b><span class="price">${money(x.v)}</span></div><div class="hbar"><i style="width:${Math.round(x.v/rm*100)}%"></i></div></div>`).join('');
 let sm={};month.forEach(o=>{sm[o.shop]=(sm[o.shop]||0)+o.total});
 let ts=Object.entries(sm).sort((a,b)=>b[1]-a[1]).slice(0,5);
 $('dShops').innerHTML=ts.length?ts.map(([n,v])=>`<div class="orderrow"><div class="itemtop"><b>${esc(n)}</b><span class="price">${money(v)}</span></div></div>`).join(''):'<div class="empty">No data this month</div>';
 if(window.renderLeaderboard)renderLeaderboard();
}
/* ---------- profile & backup ---------- */
function showHubInfo(){
 let el=$('pHubInfo');if(!el)return;
 el.innerHTML=profile.hubLat!=null?`<a href="https://www.google.com/maps?q=${profile.hubLat},${profile.hubLng}" target="_blank" rel="noopener">📍 ${profile.hubLat}, ${profile.hubLng}</a> <button type="button" class="mini" onclick="clearHubGps()">✕</button>`:'No hub pinned';
}
window.clearHubGps=()=>{delete profile.hubLat;delete profile.hubLng;save();showHubInfo();};
async function captureHubGps(){
 let btn=$('pHubGpsBtn');if(!btn)return;
 let old=btn.textContent;btn.disabled=true;btn.textContent='Getting GPS...';
 let pos=await getPos();btn.disabled=false;btn.textContent=old;
 if(!pos){toast('Turn on GPS to pin Hub');return;}
 profile.hubLat=pos.lat;profile.hubLng=pos.lng;save();showHubInfo();toast('Base / Hub GPS saved!');
}
function saveProfile(){
 profile=Object.assign({},profile,{
  name:$('pName').value.trim(),
  role:$('pRole').value.trim(),
  company:$('pCompany').value.trim(),
  phone:$('pPhone').value.trim(),
  target:num($('pTarget').value),
  visitTarget:Math.max(1,num($('pVisitTarget')?$('pVisitTarget').value:20)||20),
  targetMode:$('pTgtMode')?$('pTgtMode').value:'invoice',
  geoRadius:num($('pRadius')?$('pRadius').value:100)||100
 });
 save();document.activeElement&&document.activeElement.blur();renderAll();toast('Account & Targets saved.');
}
function daysSince(iso){if(!iso)return null;return Math.floor((Date.now()-new Date(iso).getTime())/86400000);}
function renderProfile(){
 let ae=document.activeElement;
 if(!(ae&&['pName','pRole','pCompany','pPhone','pTarget','pVisitTarget','pTgtMode','pRadius'].includes(ae.id))){
  $('pName').value=profile.name||'';
  $('pRole').value=profile.role||'Sales Representative (SR)';
  $('pCompany').value=profile.company||'';
  $('pPhone').value=profile.phone||'';
  $('pTarget').value=profile.target||'';
  if($('pVisitTarget'))$('pVisitTarget').value=profile.visitTarget||20;
  if($('pTgtMode'))$('pTgtMode').value=profile.targetMode==='delivered'?'delivered':'invoice';
  if($('pRadius'))$('pRadius').value=String(geoRadius());
 }
 showHubInfo();
 if(window.renderBioSettings)renderBioSettings();
 $('pStats').innerHTML=`Total orders: ${orders.length}<br>Total shops: ${shops.length}<br>Total products: ${products.length}<br>Total sales: ${money(orders.reduce((a,o)=>a+o.total,0))}`;
 let ds=daysSince(lastBackup);$('bkInfo').textContent=lastBackup?`Last backup: ${new Date(lastBackup).toLocaleDateString('en-GB')} (${ds===0?'today':ds+' days ago'}). Send the file to yourself on WhatsApp or save it to Google Drive.`:'No backup taken yet. Press Backup Data and keep the file safe (WhatsApp / Google Drive).';
 let un=document.getElementById('mUser');if(un)un.textContent=profile.name||'Kazi Farms Kitchen';
 document.querySelector('.ht p').textContent=profile.name?(profile.name+(profile.role?' · '+profile.role:'')):'Order Manager';
}
function renderBanner(){
 let b=$('bkBanner'),ds=daysSince(lastBackup),has=orders.length||shops.length;
 if(cloudOn()){if(syncState==='need'||syncState==='err'){b.style.display='';b.innerHTML=`<span>☁ ${syncState==='err'?'Cloud sync problem.':'Your latest changes are not backed up yet.'}</span><button onclick="cloudSync('manual')">Sync now</button>`}else b.style.display='none';return}
 if(!cloudOn()&&cloudAvail()&&has&&!syncMeta.on&&localStorage.getItem('kfk_cloudskip')!=='1'){b.style.display='';b.innerHTML=`<span>☁ Keep your data safe in Google Drive.</span><button onclick="cloudConnect()">Connect</button>`;return}
 if(has&&(lastBackup===null||ds>=7)){b.style.display='';b.innerHTML=`<span>⚠ ${lastBackup===null?'You have not taken a backup yet.':'Your last backup was '+ds+' days ago.'}</span><button onclick="backup()">Backup now</button>`;}
 else b.style.display='none';
}
function backup(){
 let data=snapshot();
 download('KFK-backup-'+today()+'.json',JSON.stringify(data,null,2),'application/json');
 lastBackup=new Date().toISOString();save();renderProfile();renderBanner();toast('Backup file downloaded. Keep it safe.');
}
function restore(e){
 let f=e.target.files[0];if(!f)return;let rd=new FileReader();
 rd.onload=()=>{try{
  let x=JSON.parse(rd.result);if(!Array.isArray(x.orders)||!Array.isArray(x.shops))throw 0;
  if(!confirm('Replace ALL current data with this backup?'))return;
  applySnapshot(x,false);resetOrderForm();renderAll();alert('Backup restored');
 }catch(err){alert('This file is not a valid backup')}};
 rd.readAsText(f);e.target.value='';
}
async function shareApp(){
 const url=location.origin+'/';
 const text='Kazi Farms Kitchen Order Manager app: '+url+'\nOpen the link in Chrome and tap the menu > "Install app".';
 if(navigator.share){try{await navigator.share({title:'Kazi Farms Order Manager',text});}catch(e){}}
 else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
}
/* ---------- render all & init ---------- */
function renderRoadSelects(){
 setOpts('orderRoad',roadOpts(false,'',true));setOpts('sRoad',roadOpts(false,'',true));setOpts('bulkRoad',roadOpts(false,'',false));setOpts('routeRoad',roadOpts(false,'',false));
 setOpts('shopRoadFilter',roadOpts(true,'All roads',true));setOpts('filterRoad',roadOpts(true,'All roads',true));setOpts('reportRoad',roadOpts(true,'All roads',true));setOpts('dueRoad',roadOpts(true,'All roads',true));
}
function renderAll(){
 applyMode();stkInval();renderRoadSelects();renderRoadSettings();renderShopNames();renderShopInfo();updateTotals();renderShopList();renderOrders();renderRoute();renderAtt();renderDues();renderReport();renderDash();renderProducts();renderProfile();renderOfferSettings();renderBanner();renderHome();renderMore();
 if(window.renderAssets)renderAssets();
 if(window.renderAttMonthReport)renderAttMonthReport();
 if(currentPage==='catalog')renderCatalog();
 if(currentPage==='stock')renderStock();
 if(currentPage==='bin')renderBin();
 renderSyncCard();
 syncBnav();
 if(window.applyLang)applyLang();
}
function init(){
 let t=today();
 ['orderDate','reportDate','filterDate','routeDate','payDate'].forEach(id=>$(id).value=t);
 setOpts('pdCat',catOpts(false));setOpts('bulkProdCat',catOpts(false));setOpts('prodCatFilter',catOpts(true));
 $('pdCat').value='ice';$('bulkProdCat').value='ice';
 buildMenu();renderRoadSelects();$('orderRoad').value=String(todayRoad());$('routeRoad').value=String(todayRoad());
 $('orderNo').value=nextOrderNo(t);
 $('orderDate').onchange=()=>{if(!editingId&&!$('orderNo').dataset.manual)$('orderNo').value=nextOrderNo($('orderDate').value);};
 $('orderNo').oninput=()=>{$('orderNo').dataset.manual=$('orderNo').value.trim()?'1':'';};
 $('productSearch').addEventListener('input',onProductInput);
 $('qty').addEventListener('input',calcLine);
 $('orderRoad').onchange=()=>{renderShopNames()};
 $('shopName').addEventListener('input',onShopInput);
 $('discount').addEventListener('input',updateTotals);$('ofAdd').addEventListener('click',addOffer);
 $('orderOnlyChk').addEventListener('change',e=>{profile.orderOnly=e.target.checked;save();renderAll();});
 if($('skipDayChk'))$('skipDayChk').addEventListener('change',e=>{profile.skipDayAllowed=e.target.checked;save();renderAtt();renderHome();});
 $('paidNow').addEventListener('input',updateTotals);
 document.querySelectorAll('#ordTypeSeg button').forEach(b=>b.onclick=()=>{ordType=b.dataset.ot;document.querySelectorAll('#ordTypeSeg button').forEach(x=>x.classList.toggle('on',x===b));});
 document.querySelectorAll('#lineType button').forEach(b=>b.onclick=()=>{lineType=b.dataset.t;document.querySelectorAll('#lineType button').forEach(x=>x.classList.toggle('on',x===b));if($('retReasonBox'))$('retReasonBox').style.display=lineType==='return'?'':'none';calcLine();});
 if($('ofType'))$('ofType').onchange=()=>{let d=$('ofType').value==='disc';if($('ofGiftFields'))$('ofGiftFields').style.display=d?'none':'';if($('ofDiscField'))$('ofDiscField').style.display=d?'':'none';};
 $('addItem').onclick=addItem;$('saveOrder').onclick=saveOrder;$('cancelOrderEdit').onclick=()=>{resetOrderForm();toast('Edit cancelled');};
 $('saveShop').onclick=saveShop;$('cancelEdit').onclick=resetShopForm;$('bulkAdd').onclick=bulkAdd;
 if($('sGpsBtn'))$('sGpsBtn').onclick=captureShopGps;
 if($('pHubGpsBtn'))$('pHubGpsBtn').onclick=captureHubGps;
 if($('addRoadBtn'))$('addRoadBtn').onclick=addRoad;
 document.querySelectorAll('#shopTabs [data-st]').forEach(b=>b.onclick=()=>setShopTab(b.dataset.st));
 document.querySelectorAll('#attTabs [data-at]').forEach(b=>b.onclick=()=>setAttTab(b.dataset.at));
 $('saveProd').onclick=saveProd;$('cancelProd').onclick=resetProdForm;$('bulkProdAdd').onclick=bulkProdAdd;
 $('savePay').onclick=savePay;$('payShop').addEventListener('input',renderPayInfo);
 ['reportDate','repPeriod','reportRoad'].forEach(id=>$(id).onchange=renderReport);
 ['filterDate','ordPeriod','filterRoad','ordStatusFilter','ordTypeFilter'].forEach(id=>{if($(id))$(id).onchange=renderOrders;});$('ordSearch').oninput=renderOrders;
 ['routeDate','routeRoad'].forEach(id=>$(id).onchange=renderRoute);
 $('dueRoad').onchange=renderDues;$('dueSearch').oninput=renderDues;
 ['shopRoadFilter','shopCatFilter'].forEach(id=>{if($(id))$(id).onchange=renderShopList;});$('shopSearch').oninput=renderShopList;
 if($('shopNearBtn'))$('shopNearBtn').onclick=toggleNearestShop;
 $('productFilter').oninput=renderProducts;$('prodCatFilter').onchange=renderProducts;
 $('attStart').onclick=()=>markAtt('in');$('attClose').onclick=()=>markAtt('out');$('attShare').onclick=shareAtt;$('attCsv').onclick=csvAtt;$('csvLines').onclick=csvLines;$('csvShops').onclick=csvShops;
 if($('attSelfie'))$('attSelfie').onchange=handleSelfieFile;
 if($('attSkip'))$('attSkip').onclick=skipDayIn;
 if($('taAddBtn'))$('taAddBtn').onclick=addTa;
 if($('taShareBtn'))$('taShareBtn').onclick=shareTaReport;
 if($('routeNearBtn'))$('routeNearBtn').onclick=toggleNearestRoute;
 if($('routeAutoSeqBtn'))$('routeAutoSeqBtn').onclick=autoSequenceRoute;
 if($('attEod'))$('attEod').onclick=()=>showEodModal(today());
 if($('routeChallanBtn'))$('routeChallanBtn').onclick=()=>showChallanModal($('routeDate').value,$('routeRoad').value);
 if($('ordChallanBtn'))$('ordChallanBtn').onclick=()=>showChallanModal($('filterDate').value,$('filterRoad').value);
 if($('repChallanBtn'))$('repChallanBtn').onclick=()=>showChallanModal($('reportDate').value,$('reportRoad').value);
 if($('repEodBtn'))$('repEodBtn').onclick=()=>showEodModal($('reportDate').value);
 $('backup').onclick=backup;$('restoreFile').onchange=restore;$('saveProfile').onclick=saveProfile;$('shareApp').onclick=shareApp;
 $('menuBtn').onclick=()=>toggleMenu();$('backdrop').onclick=()=>toggleMenu(false);
 showShopGpsInfo();
 setupSuggest();renderCart();renderAll();
}
/* ================= Catalog: Frozen Items / Ice Cream Items ================= */
const CAT_TABS=[{id:'frozen',label:'Frozen Items',icon:'❄️'},{id:'ice',label:'Ice Cream',icon:'🍦'}];
const BRAND_INFO={'Bellissimo':{logo:'cat/bel.webp',tag:'Premium Ice Cream',cls:'bel'},'Zanzee':{logo:'cat/zz.webp',tag:"Za'n'Zee Ice Cream",cls:'zz',label:"Za'n'Zee"}};
const CAT_ITEMS=window.KFK_CATALOG||[];
const catById={};CAT_ITEMS.forEach(i=>catById[i.id]=i);
let catState={tab:LS('kfk_cattab','frozen'),brand:'all',group:'all',q:'',view:LS('kfk_catview','list'),filter:false};
if(!CAT_TABS.some(t=>t.id===catState.tab))catState.tab='frozen';
const bname=b=>(BRAND_INFO[b]&&BRAND_INFO[b].label)||b;
function cm(n){return n%1?'৳'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):money(n)}
function catProd(i){return products.find(p=>lc(p.name)===lc(i.n))}
function catPrice(i){let p=catProd(i),tr=p?num(p.trade):i.tr,mr=p?num(p.mrp):i.m;
 return{tr,mr,ctn:i.ppc>1?Math.round(tr*i.ppc*100)/100:null,margin:mr>0?Math.round((mr-tr)/mr*100):0}}
function catInCart(i){return cart.filter(x=>lc(x.name)===lc(i.n)&&x.type==='sale').reduce((a,x)=>a+x.qty,0)}
function packText(i){
 if(i.c==='ice')return i.s+(i.ppc>1?' · '+i.ppc+' pcs / carton':'');
 return i.s+(i.p?' · '+i.p+' pcs':'');
}
function imgTag(src){return `<img src="${src}" alt="" loading="lazy" decoding="async" onload="this.classList.add('ld');this.parentNode.classList.add('done')">`}
function isPromoCatalogItem(i){
 return offers.some(o=>{
  if(o.on===false)return false;
  if(o.product&&lc(o.product)===lc(i.n))return true;
  if(o.scope==='all')return true;
  if(o.scope==='ice'&&i.c==='ice')return true;
  if(o.scope==='frozen'&&i.c==='frozen')return true;
  return false;
 });
}
function catFiltered(){
 let words=lc(catState.q).split(/\s+/).filter(Boolean);
 return CAT_ITEMS.filter(i=>{
  let pr=catProd(i);if(pr&&pr.hidden)return false;
  if(i.c!==catState.tab)return false;
  if(i.c==='ice'&&catState.brand!=='all'&&i.b!==catState.brand)return false;
  if(catState.group==='__promo__'){if(!isPromoCatalogItem(i))return false;}
  else if(catState.group!=='all'&&i.g!==catState.group)return false;
  if(!words.length)return true;
  let hay=lc([i.n,i.t,i.b||'',bname(i.b||''),i.g,i.s].join(' '));
  return words.every(w=>hay.includes(w));
 });
}
function renderCatalog(){
 if(!$('catalog'))return;
 $('catSwitch').innerHTML=CAT_TABS.map(t=>`<button data-tab="${t.id}" class="${catState.tab===t.id?'on':''}"><span>${t.icon}</span>${t.label}<em>${CAT_ITEMS.filter(i=>i.c===t.id&&!(catProd(i)&&catProd(i).hidden)).length}</em></button>`).join('');
 let inTab=CAT_ITEMS.filter(i=>i.c===catState.tab&&!(catProd(i)&&catProd(i).hidden));
 let chips='';
 if(catState.tab==='ice'){
  chips+=`<div class="chips-row">`+[['all','All Brands'],...Object.keys(BRAND_INFO).map(b=>[b,bname(b)])].map(([v,l])=>`<button data-brand="${esc(v)}" class="${catState.brand===v?'on':''}">${esc(l)}</button>`).join('')+`</div>`;
  inTab=inTab.filter(i=>catState.brand==='all'||i.b===catState.brand);
 }
 let groups=[...new Set(inTab.map(i=>i.g))];
 let hasPromo=inTab.some(isPromoCatalogItem);
 if(catState.group!=='all'&&catState.group!=='__promo__'&&!groups.includes(catState.group))catState.group='all';
 if(catState.group==='__promo__'&&!hasPromo)catState.group='all';
 let gList=[['all','All'],...(hasPromo?[['__promo__','🎁 On Offer']]:[]),...groups.map(g=>[g,g])];
 chips+=`<div class="chips-row">`+gList.map(([v,l])=>`<button data-group="${esc(v)}" class="${catState.group===v?'on':''}">${esc(l)}</button>`).join('')+`</div>`;
 $('catChips').innerHTML=chips;$('catChips').style.display=catState.filter?'':'none';renderCatBar();
 $('catSearch').placeholder=catState.tab==='frozen'?'Search frozen items…':'Search ice cream…';
 $('catClr').classList.toggle('show',!!catState.q);
 let list=catFiltered(),h='';
 $('catNote').textContent=(catState.tab==='frozen'?'Kazi Farms Kitchen · Price list 25 Aug 2026':'Kazi Foods Industries · Ice Cream Catalogue')+' · '+list.length+' items · Trade price per pc';
 if(!list.length){h=`<div class="cat-empty"><span>🔍</span>No products found</div>`}
 else if(catState.view!=='grid'){h=listRows(list)}
 else if(catState.tab==='frozen'){
  let gs=[...new Set(list.map(i=>i.g))],d=0;
  gs.forEach(g=>{
   let its=list.filter(i=>i.g===g);
   h+=`<div class="cat-gh"><b>${esc(g)}</b><small>${its.length} items</small></div><div class="pgrid">`+its.map(i=>{
    let p=catPrice(i),q=catInCart(i);
    return `<button class="pcard" style="animation-delay:${Math.min(d++,12)*25}ms" data-id="${i.id}"><div class="pimg">${imgTag(i.im)}</div>${q?`<span class="pq">× ${q}</span>`:''}${stkBadge(i.n)}<div class="pbody"><div class="pname">${esc(i.t)}</div><div class="pmeta">${esc(packText(i))}</div><div class="pprice"><b>${cm(p.tr)}</b><s>MRP ${cm(p.mr)}</s></div></div><span class="padd">+</span></button>`}).join('')+`</div>`;
  });
 }else{
  let lastBrand='';
  let keys=[];list.forEach(i=>{let k=i.b+'|'+i.g;if(!keys.includes(k))keys.push(k)});
  keys.forEach((k,idx)=>{
   let its=list.filter(i=>i.b+'|'+i.g===k),f=its[0],bi=BRAND_INFO[f.b]||{};
   if(f.b!==lastBrand&&catState.brand==='all'){h+=`<div class="brandbar ${bi.cls||''}"><img src="${bi.logo||''}" alt=""><div><b>${esc(bname(f.b))}</b><small>${esc(bi.tag||'')}</small></div></div>`}
   lastBrand=f.b;
   let sizes=[...new Set(its.map(i=>i.s))].join(' / ');
   let ppcs=[...new Set(its.map(i=>i.ppc))];
   h+=`<div class="series" style="animation-delay:${Math.min(idx,8)*30}ms"><div class="shead"><div class="himg">${imgTag(f.im)}</div><div><h3>${esc(f.g)}</h3><p>${esc(sizes)}${ppcs.length===1&&ppcs[0]>1?' · '+ppcs[0]+' pcs / carton':''}</p><p>${its.length} ${its.length>1?'variants':'variant'}</p>${f.d&&its.length>0&&its.every(x=>x.d===f.d)?`<p>${esc(f.d)}</p>`:''}</div></div><div class="srows">`+its.map(i=>{
    let p=catPrice(i),q=catInCart(i);
    return `<button class="sr" data-id="${i.id}"><div class="nm"><b>${esc(i.t)}${q?`<span class="pq3">× ${q}</span>`:''}</b><small>${esc(i.s)}${p.ctn?' · Carton '+cm(p.ctn)+' ('+i.ppc+' pcs)':''}${stkBadge(i.n)}</small></div><div class="pr"><b>${cm(p.tr)}</b><small>MRP ${cm(p.mr)}</small></div><span class="padd">+</span></button>`}).join('')+`</div></div>`;
  });
 }
 $('catBody').innerHTML=h;
}
function bindCatalog(){
 $('catalog').addEventListener('click',e=>{
  let t=e.target.closest('[data-tab],[data-brand],[data-group],[data-id],#catClr');if(!t||!$('catalog').contains(t))return;
  if(t.id==='catClr'){catState.q='';$('catSearch').value='';renderCatalog();return}
  if(t.dataset.tab){catState.tab=t.dataset.tab;catState.brand='all';catState.group='all';try{localStorage.setItem('kfk_cattab',JSON.stringify(catState.tab))}catch(_){}renderCatalog();window.scrollTo({top:0,behavior:'smooth'});return}
  if(t.dataset.brand){catState.brand=t.dataset.brand;catState.group='all';renderCatalog();return}
  if(t.dataset.group){catState.group=t.dataset.group;renderCatalog();return}
  if(t.dataset.id)openSheet(t.dataset.id);
 });
 $('catSearch').addEventListener('input',e=>{catState.q=e.target.value;renderCatalog()});
 $('shBg').onclick=closeSheet;
 $('cartbarGo').onclick=()=>showPage('new');
}
/* ---------- product bottom sheet ---------- */
let sh=null;
function shPieces(){let i=catById[sh.id];return sh.unit==='ctn'?sh.qty*i.ppc:sh.qty}
function openSheet(id){
 let i=catById[id];if(!i)return;
 let unit=i.ppc>1?'ctn':'pc';
 sh={id,unit,qty:1,type:'sale'};
 let bi=BRAND_INFO[i.b]||{},p=catPrice(i);
 $('shBody').innerHTML=`<div class="grab" id="shGrab"></div>
 <div class="sh-top"><div class="sh-img"><img src="${i.im}" alt="" onload="this.classList.add('ld')"></div><div class="sh-info"><div class="sh-brand">${esc(i.c==='ice'?bname(i.b)+' · '+i.g:i.g)}</div><h3>${esc(i.t)}</h3><div class="muted" style="font-size:12.5px;font-weight:600">${esc(packText(i))}</div>${stkLine(i.n)}${i.d?`<p class="sh-desc">${esc(i.d)}</p>`:''}</div><button class="sh-x" id="shX" aria-label="Close">✕</button></div>
 <div class="sh-stats"><div class="st"><small>Trade / pc</small><b>${cm(p.tr)}</b></div><div class="st"><small>MRP / pc</small><b>${cm(p.mr)}</b></div><div class="st"><small>${p.ctn?'Carton':'Margin'}</small><b>${p.ctn?cm(p.ctn):p.margin+'%'}</b></div></div>
 <div id="shDyn"></div>`;
 renderSheetDyn();
 $('shX').onclick=closeSheet;
 let s=$('sheet');s.classList.add('show');document.body.style.overflow='hidden';
 requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add('in')));
 bindSheetDrag();
}
function renderSheetDyn(){
 let i=catById[sh.id],p=catPrice(i);
 let unitSeg=i.ppc>1?`<div class="seg" id="shUnit"><button data-u="ctn" class="${sh.unit==='ctn'?'on':''}">Carton (${i.ppc} pcs)</button><button data-u="pc" class="${sh.unit==='pc'?'on':''}">Piece</button></div>`:'';
 $('shDyn').innerHTML=unitSeg+`<div class="seg" id="shType"><button data-t="sale" class="${sh.type==='sale'?'on':''}">Sale</button><button data-t="free" class="${sh.type==='free'?'on':''}">Free item</button><button data-t="return" class="${sh.type==='return'?'on':''}">Return / Damage</button></div>
 <div class="stepper"><button id="shMinus" aria-label="Decrease">−</button><input id="shQty" type="number" inputmode="numeric" min="1" value="${sh.qty}"><button id="shPlus" aria-label="Increase">+</button></div>
 <div class="sh-sum"><div><span id="shPcs"></span><small id="shCalc"></small></div><div class="tot" id="shTot"></div></div>
 <button class="primary" id="shAdd"></button>`;
 $('shMinus').onclick=()=>{sh.qty=Math.max(1,(parseInt(sh.qty)||1)-1);$('shQty').value=sh.qty;sheetSum()};
 $('shPlus').onclick=()=>{sh.qty=(parseInt(sh.qty)||0)+1;$('shQty').value=sh.qty;sheetSum()};
 $('shQty').oninput=e=>{sh.qty=Math.max(0,parseInt(e.target.value)||0);sheetSum()};
 $('shQty').onfocus=e=>e.target.select();
 document.querySelectorAll('#shUnit button').forEach(b=>b.onclick=()=>{sh.unit=b.dataset.u;renderSheetDyn()});
 document.querySelectorAll('#shType button').forEach(b=>b.onclick=()=>{sh.type=b.dataset.t;renderSheetDyn()});
 $('shAdd').onclick=sheetAdd;
 sheetSum();
}
function sheetSum(){
 let i=catById[sh.id],p=catPrice(i),pcs=shPieces(),tot=itemTotal(sh.type,pcs,p.tr);
 $('shPcs').textContent=pcs+(pcs===1?' pc':' pcs');
 $('shCalc').textContent=sh.type==='free'?'Free item — no charge':pcs+' × '+cm(p.tr);
 $('shTot').textContent=(tot<0?'− ':'')+cm(Math.abs(tot));
 let a=$('shAdd');a.textContent=sh.qty>0?'Add to order':'Enter quantity';a.disabled=!(sh.qty>0);
}
function sheetAdd(){
 let i=catById[sh.id];if(!(sh.qty>0))return;
 let prod=catProd(i);
 if(!prod){prod={name:i.n,trade:i.tr,mrp:i.m,cat:i.pc};products.push(prod);try{localStorage.setItem('kfk_products',JSON.stringify(products))}catch(_){}}
 let pcs=shPieces(),price=num(prod.trade),ex=cart.find(x=>lc(x.name)===lc(i.n)&&x.type===sh.type);
 let g=stkGuard(prod.name,pcs,sh.type);if(g.stop){alert(g.msg);return}
 if(ex){ex.qty+=pcs;ex.total=itemTotal(ex.type,ex.qty,ex.price)}
 else cart.push({name:prod.name,qty:pcs,price,type:sh.type,total:itemTotal(sh.type,pcs,price)});
 renderCart();closeSheet();renderCatalog();
 if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}
 let b=$('cartbar');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');
 toast(g.msg?('⚠ '+g.msg):('Added '+pcs+' × '+i.t));
}
function closeSheet(){
 let s=$('sheet');if(!s.classList.contains('show'))return;
 s.classList.remove('in');document.body.style.overflow='';
 setTimeout(()=>{if(!s.classList.contains('in'))s.classList.remove('show')},320);
}
function bindSheetDrag(){
 let sp=$('shPanel'),y0=0,dy=0,on=false;
 sp.ontouchstart=e=>{if(sp.scrollTop>0)return;on=true;y0=e.touches[0].clientY;dy=0;sp.classList.add('drag')};
 sp.ontouchmove=e=>{if(!on)return;dy=e.touches[0].clientY-y0;if(dy>0)sp.style.transform='translateY('+dy+'px)';else dy=0};
 sp.ontouchend=()=>{if(!on)return;on=false;sp.classList.remove('drag');sp.style.transform='';if(dy>110)closeSheet()};
}
/* ---------- floating order bar ---------- */
function updateCartBar(){
 let b=$('cartbar');if(!b)return;
 let n=cart.length,sub=cart.reduce((a,x)=>a+x.total,0);
 $('cartbarInfo').innerHTML=`<small>${n} item${n===1?'':'s'} in order</small><b>${money(sub)}</b>`;
 let on=n>0&&currentPage==='catalog';b.classList.toggle('show',on);document.body.classList.toggle('cb',on);
}
/* ---------- bottom navigation ---------- */
const BN_ICON={
 new:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>',
 catalog:'<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
 orders:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
 dues:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1"/>',
 more:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>'
};
const BN=[['home','Home'],['new','Order'],['dash','Dashboard'],['more','More']];
function buildBnav(){
 $('bnav').innerHTML=BN.map(([k,l])=>`<button data-k="${k}" aria-label="${l}"><svg viewBox="0 0 24 24">${ICON[k]}</svg><span class="l">${l}</span></button>`).join('');
 $('bnav').onclick=e=>{let b=e.target.closest('button');if(!b)return;showPage(b.dataset.k)};
}
function syncBnav(){
 let keys=BN.map(x=>x[0]),cur=currentPage==='catalog'?'new':currentPage;
 document.querySelectorAll('#bnav button').forEach(b=>b.classList.toggle('on',b.dataset.k===cur||(b.dataset.k==='more'&&!keys.includes(cur))));
 updateCartBar();
}
/* ================= v28: Sokrio-style UI ================= */
function renderHome(){
 let el=$('home');if(!el||currentPage!=='home')return;
 let t=today(),a=att[t]||{},s=daySummary(t);
 let first=(profile.name||'').trim().split(/\s+/)[0],hr=new Date().getHours(),g=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening';
 let rd=roads[todayRoad()],rn=rd?rd.name:'';
 let mon=t.slice(0,7),mOrd=orders.filter(o=>(o.date||'').slice(0,7)===mon),tMode=profile.targetMode==='delivered'?'delivered':'invoice';
 let ms=(tMode==='delivered'?mOrd.filter(o=>o.status==='Delivered'):mOrd).reduce((x,o)=>x+o.total,0),tg=num(profile.target);
 let tgtHtml='';
 if(tg>0){
  let pct=Math.min(100,Math.round(ms/tg*100)),now=new Date(),dim=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),left=dim-now.getDate()+1,need=Math.max(0,tg-ms);
  tgtHtml=`<div class="sfa-tgt" onclick="openTargetModal()"><div class="sfa-tgt-top"><span>🎯 Monthly Target · ${tMode==='delivered'?'Delivered':'Invoice'} (${Math.round(ms/tg*100)}%)</span><b>${money(ms)} / ${money(tg)}</b></div><div class="prog"><i style="width:${pct}%"></i></div><div class="sfa-tgt-sub">${need>0?`${money(need)} left · ${left} days · ${money(Math.ceil(need/left))}/day needed`:'Monthly target achieved 🎉'}</div></div>`;
 }else{
  tgtHtml=`<div class="sfa-tgt"><div class="sfa-tgt-top"><span>🎯 Monthly Sales Target</span><button type="button" class="mini" onclick="openTargetModal()">Set Target</button></div><div class="sfa-tgt-sub">Track Invoice or Delivered target achievement &amp; daily required rate</div></div>`;
 }
 let shiftHtml=a.in
  ?`<div class="sfa-shift on"><div class="sfa-shift-tx"><b>${a.skip?'🟡 Skip Exception · '+esc(a.reason||'Allowed'):'🟢 On Duty · Started '+tm(a.in.t)}</b><small>${a.out?'Closed at '+tm(a.out.t)+' ('+workHours(a)+')':'Day active · '+s.visited+'/'+visitTarget()+' visits'}</small></div><button type="button" class="secondary" data-sfa="eod">📋 EOD</button></div>`
  :`<div class="sfa-shift"><div class="sfa-shift-tx"><b>🕘 Day not started</b><small>Press Day In to log GPS &amp; selfie attendance</small></div><div style="display:flex;gap:6px">${profile.skipDayAllowed!==false?'<button type="button" class="secondary sfa-sm-btn" data-sfa="skip">Skip</button>':''}<button type="button" class="primary" data-sfa="start">▶ Day In</button></div></div>`;
 let tiles=[['new','New Order'],['catalog','Product List'],['orders','Orders'],['stock','Stock'],['att','Attendance'],['tada','TA / DA'],['dues','Dues'],['report','Reports'],['products','Products &amp; Prices'],['prof','Profile'],['bin','Bin']].filter(x=>!(x[0]==='dues'&&orderOnly()));
 let expSoon=window.stkExpirySummary?stkExpirySummary('all'):[];
 let expAlertHtml=expSoon.length?`<div class="sfa-alert-box ${expSoon.some(x=>x.days<=0)?'':'warn'}" onclick="stkState.f='exp';showPage('stock')"><b>⏰ Stock Expiry Alert (${expSoon.length} batch${expSoon.length===1?'':'es'})</b>${esc(expSoon[0].name)} ${expSoon[0].days<=0?'EXPIRED':'expires in '+expSoon[0].days+'d'} · Tap to view Stock →</div>`:'';
 el.innerHTML=`<div class="hero"><img src="logo.jpg" alt=""><div><h2>${g}${first?', '+esc(first):''}</h2><p>${fmtDate(t)}${rn?' · '+esc(rn):''}</p></div></div>
${shiftHtml}
${expAlertHtml}
<div class="hstats"><div class="hs"><small>Today's orders</small><b>${s.orders}</b></div><div class="hs"><small>Today's sales</small><b>${money(s.sales)}</b></div></div>
<div class="sfa-kpis"><div class="sfa-kpi"><small>Strike Rate</small><b>${s.strike}%</b><em>${s.shops}/${s.sched} ordered</em></div><div class="sfa-kpi"><small>Visits / Tgt</small><b>${s.visited}/${visitTarget()}</b><em>Outlets</em></div><div class="sfa-kpi"><small>Drop / LPC</small><b>${money(s.drop)}</b><em>LPC ${s.lpc.toFixed(1)}</em></div></div>
${tgtHtml}
<div class="sfa-qacts"><button type="button" data-sfa="challan">🚚 Van Load / Challan</button><button type="button" data-sfa="eod">📋 EOD Supervisor Report</button></div>
<div class="big2"><button class="bigt pri" data-go="route"><span class="bi">${ico('route')}</span><b>My Route</b><small>PJP, Check-in &amp; audit</small></button><button class="bigt sec" data-go="shops"><span class="bi">${ico('shops')}</span><b>My Shops</b><small>Outlets, GPS &amp; assets</small></button></div>
<div class="tgrid">${tiles.map(x=>`<button class="tile" data-go="${x[0]}"><i>${ico(x[0])}</i><span>${x[1]}</span></button>`).join('')}</div>`;
}
function showChallanModal(d,r){
 d=d||today();r=(r!==undefined&&r!==null)?String(r):'all';
 const renderBody=()=>{
  let list=orders.filter(o=>o.date===d&&(r==='all'||String(oroad(o))===r));
  let pm={},frozenVal=0,iceVal=0,totSalePcs=0,totFreePcs=0,totRetPcs=0;
  list.forEach(o=>(o.items||[]).forEach(i=>{
   let k=lc(i.name);
   if(!pm[k])pm[k]={name:i.name,sale:0,free:0,ret:0,val:0};
   if(i.type==='free'){pm[k].free+=num(i.qty);totFreePcs+=num(i.qty);}
   else if(i.type==='return'){pm[k].ret+=num(i.qty);pm[k].val+=num(i.total);totRetPcs+=num(i.qty);}
   else{pm[k].sale+=num(i.qty);pm[k].val+=num(i.total);totSalePcs+=num(i.qty);}
   let p=products.find(x=>lc(x.name)===k);
   if(i.type!=='free'){if(p&&p.cat==='ice')iceVal+=num(i.total);else frozenVal+=num(i.total);}
  }));
  let rows=Object.values(pm).sort((a,b)=>a.name.localeCompare(b.name));
  let netVal=list.reduce((a,o)=>a+o.total,0),outlets=new Set(list.map(o=>lc(o.shop))).size;
  let rLabel=r==='all'?'All Roads':roadName(Number(r));
  let fmtCtn=(nm,q)=>{let c=ctnText(nm,q);return c?`${q} (${c})`:`${q}`;};
  let textLines=[`*${profile.company||'Kazi Farms Kitchen'} — Van Load / Challan*`,`Date: ${fmtDate(d)} · ${rLabel}`,`Orders: ${list.length} · Outlets: ${outlets}`,''];
  rows.forEach((x,idx)=>{
   let net=x.sale+x.free-x.ret;
   textLines.push(`${idx+1}. ${x.name}: ${fmtCtn(x.name,net)}${x.free?' (incl. '+x.free+' free)':''}${x.ret?' (ret '+x.ret+')':''}`);
  });
  textLines.push('',`❄️ Frozen: ${money(frozenVal)} | 🍦 Ice Cream: ${money(iceVal)}`,`*Net Total: ${money(netVal)}*`);
  let chTxt=textLines.join('\n');
  let tbl=rows.length?`<div class="sfa-tscroll"><table><tr><th>Product</th><th>Sale</th><th>Free</th><th>Net Qty</th><th>Value</th></tr>${rows.map(x=>{let net=x.sale+x.free-x.ret;return `<tr><td>${esc(x.name)}</td><td>${esc(fmtCtn(x.name,x.sale))}</td><td>${x.free||'-'}</td><td><b>${esc(fmtCtn(x.name,net))}</b></td><td>${money(x.val)}</td></tr>`}).join('')}</table></div>`:'<div class="empty">No orders for this date &amp; road</div>';
  showModal(`<h3>🚚 Van Load / Delivery Challan</h3>
  <div class="grid" style="margin-top:8px"><div><label>Date</label><input type="date" id="chDate" value="${esc(d)}"></div><div><label>Road</label><select id="chRoad">${roadOpts(true,'All Roads',true)}</select></div></div>
  <div class="sfa-kpis"><div class="sfa-kpi"><small>Orders</small><b>${list.length}</b><em>${outlets} outlets</em></div><div class="sfa-kpi"><small>Dispatch Pcs</small><b>${totSalePcs+totFreePcs}</b><em>Free: ${totFreePcs} · Ret: ${totRetPcs}</em></div><div class="sfa-kpi"><small>Net Value</small><b>${money(netVal)}</b><em>❄️${money(frozenVal)}</em></div></div>
  ${tbl}
  <div class="actions"><button class="primary" id="chWa" style="flex:1">WhatsApp</button><button class="secondary" id="chPrint" style="flex:1">🖨️ Print / PDF</button><button class="secondary" id="chCopy">Copy</button><button class="secondary" data-x>Close</button></div>`);
  $('chRoad').value=r;
  $('chDate').onchange=e=>{d=e.target.value||today();renderBody();};
  $('chRoad').onchange=e=>{r=e.target.value;renderBody();};
  $('chWa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(chTxt),'_blank');
  $('chPrint').onclick=()=>{if(window.printChallanPdf)printChallanPdf(d,r);};
  $('chCopy').onclick=()=>{if(navigator.clipboard)navigator.clipboard.writeText(chTxt).then(()=>toast('Challan copied!'),()=>toast('Copy failed'));else toast('Copy unavailable');};
 };
 renderBody();
}
function renderMore(){
 let el=$('more');if(!el||currentPage!=='more')return;
 const T=(go,l)=>`<button class="tile" data-go="${go}"><i>${ico(go)}</i><span>${l}</span></button>`;
 let perf=[['dash','Dashboard'],['att','Attendance'],['tada','TA / DA'],['report','Reports']];
 let more=[['orders','Orders'],['stock','Stock'],['products','Products &amp; Prices'],['dues','Dues'],['bin','Bin'],['prof','Profile'],['share','Share App']].filter(x=>!(x[0]==='dues'&&orderOnly()));
 el.innerHTML=`<div class="tsec">Performance:</div><div class="tgrid">${perf.map(x=>T(x[0],x[1])).join('')}</div><div class="tsec">More:</div><div class="tgrid">${more.map(x=>T(x[0],x[1])).join('')}</div>`;
}
function renderCatBar(){
 let b=$('catBar');if(!b)return;let n=offers.filter(o=>o.on!==false).length;
 b.innerHTML=`<button data-b="offers">${ico('offer')}Offers${n?` <em>${n}</em>`:''}</button><button data-b="view">${ico(catState.view==='grid'?'list':'grid')}${catState.view==='grid'?'List View':'Grid View'}</button><button data-b="filter" class="${catState.filter?'on':''}">${ico('filter')}Filter</button>`;
}
function listRows(list){
 let h='',last='',d=0;
 list.forEach(i=>{
  let key=i.c==='ice'?(bname(i.b||'')+' · '+i.g):i.g;
  if(key!==last){h+=`<div class="cat-gh"><b>${esc(key)}</b></div>`;last=key}
  let pr=catPrice(i).tr,q=catInCart(i);
  h+=`<div class="prow${q?' has':''}" data-pid="${i.id}" style="animation-delay:${Math.min(d++,10)*20}ms"><div class="pimg" data-id="${i.id}">${imgTag(i.im)}</div><div class="pr-main"><div class="pr-name" data-id="${i.id}">${esc(i.n)}</div><div class="pr-meta">${esc(packText(i))} ${stkBadge(i.n)}</div><div class="pr-bottom"><span class="pr-price">${cm(pr)}</span><span class="pr-total">${money(q*pr)}</span></div><div class="pr-ctl"><div class="stp"><button type="button" data-a="dec" aria-label="Less">&minus;</button><input type="number" inputmode="numeric" min="0" value="${q}" aria-label="Quantity"><button type="button" data-a="inc" aria-label="More">+</button></div><div class="qk"><button type="button" data-a="q3">+3</button><button type="button" data-a="q6">+6</button><button type="button" data-a="q12">+12</button>${i.ppc>1?'<button type="button" class="ctn" data-a="ctn">+Ctn</button>':''}</div></div></div></div>`;
 });
 return h;
}
function setSaleQty(i,q){
 q=Math.max(0,Math.round(q||0));let cur=catInCart(i),pr=catPrice(i).tr;
 if(q>cur){let g=stkGuard(i.n,q-cur,'sale');if(g.stop){alert(g.msg);return false}if(g.msg)toast('⚠ '+g.msg)}
 const same=x=>lc(x.name)===lc(i.n)&&x.type==='sale'&&!x.offerId;
 let idx=cart.findIndex(same);
 if(idx<0){if(q>0)cart.push({name:i.n,qty:q,price:pr,type:'sale',total:itemTotal('sale',q,pr)})}
 else{let ln=cart[idx];cart=cart.filter(x=>x===ln||!same(x));
  if(q>0){ln.qty=q;ln.total=itemTotal('sale',q,ln.price)}else cart.splice(cart.indexOf(ln),1)}
 renderCart();return true;
}
function rowSync(row,i){let q=catInCart(i),pr=catPrice(i).tr;row.querySelector('.stp input').value=q;row.querySelector('.pr-total').textContent=money(q*pr);row.classList.toggle('has',q>0);}
function showModal(html){
 let m=$('mdl');
 if(!m){m=document.createElement('div');m.id='mdl';document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-x]'))m.classList.remove('show')})}
 m.innerHTML='<div class="mbox">'+html+'</div>';if(window.applyLang)applyLang();requestAnimationFrame(()=>m.classList.add('show'));
}
function showOffers(){
 let on=offers.filter(o=>o.on!==false);
 showModal('<h3>Product Offers</h3>'+(on.length?on.map(o=>`<div class="mo">🎁 ${esc(offerText(o))}</div>`).join(''):'<p class="muted">No active offers right now.</p>')+'<div class="actions"><button class="secondary" data-x onclick="showPage(\'prof\')">Manage offers</button><button class="primary" data-x>Close</button></div>');
}
function dashRange(){
 let t=today(),m=dashR.mode,from=t,to=t;
 if(m==='wtd'){let s=new Date();s.setDate(s.getDate()-((s.getDay()+1)%7));from=dayStr(s)}
 else if(m==='mtd'){from=t.slice(0,7)+'-01'}
 else if(m==='custom'){from=$('dFrom').value||t;to=$('dTo').value||t;if(from>to){let x=from;from=to;to=x}}
 return{from,to};
}
function renderDashTop(){
 if(!$('dRange'))return;
 let M=[['today','Today'],['wtd','WTD'],['mtd','MTD'],['custom','Custom']];
 $('dRange').innerHTML=M.map(x=>`<button data-m="${x[0]}" class="${dashR.mode===x[0]?'on':''}">${x[1]}</button>`).join('');
 $('dCustom').style.display=dashR.mode==='custom'?'':'none';
 if(dashR.mode==='custom'){if(!$('dFrom').value)$('dFrom').value=today();if(!$('dTo').value)$('dTo').value=today()}
 let tMode=profile.targetMode==='delivered'?'delivered':'invoice';
 document.querySelectorAll('#dTgtMode button').forEach(b=>b.classList.toggle('on',b.dataset.tm===tMode));
 let nm=profile.name||'Kazi Farms Kitchen';$('dName').textContent=nm;$('dRole').textContent=profile.role||'Order Manager';$('dAv').textContent=nm.trim().charAt(0).toUpperCase()||'K';
 let r=dashRange(),ro=orders.filter(o=>(o.date||'')>=r.from&&(o.date||'')<=r.to);
 let total=ro.reduce((a,o)=>a+o.total,0),cnt=ro.length,avg=cnt?total/cnt:0,lines=ro.reduce((a,o)=>a+o.items.filter(i=>i.type!=='free').length,0),lpc=cnt?lines/cnt:0;
 let pri=ro.filter(o=>o.ordType==='primary').length,sec=cnt-pri;
 let vis=new Set(ro.map(o=>lc(o.shop))).size,dow=String(new Date().getDay());
 let sched=shops.filter(s=>{let rd=roads[sroad(s)];return rd&&rd.days.includes(dow)}).length,isT=dashR.mode==='today';
 let denom=isT?sched:shops.length,pct=denom?Math.min(100,Math.round(vis/denom*100)):0,missed=Math.max(0,denom-vis);
 $('dOutlets').innerHTML=`<h4>Total Outlets</h4><div class="bn">${shops.length}</div><div class="kv"><span>${isT?'Scheduled':'Orders'}</span><b>${isT?sched:cnt}</b></div><div class="kv"><span>Visited</span><b>${vis}</b></div><div class="kv"><span>Missed / Pend</span><b>${missed}</b></div><div class="pbar"><i style="width:${pct}%"></i></div><small>${isT?'Scheduled vs Visited':'Visited vs Total'} ${pct}%</small>`;
 $('dMemo').innerHTML=`<h4>Total Memo</h4><div class="bn">${cnt}</div><div class="kv"><span>Total</span><b>${money(total)}</b></div><div class="kv"><span>Avg</span><b>${money(Math.round(avg))}</b></div><div class="kv"><span>LPC</span><b>${lpc.toFixed(2)}</b></div>${pri?`<div class="kv"><span>Sec / Pri</span><b>${sec} / ${pri}</b></div>`:''}`;
 let mon=today().slice(0,7),mOrd=orders.filter(o=>(o.date||'').slice(0,7)===mon);
 let ms=(tMode==='delivered'?mOrd.filter(o=>o.status==='Delivered'):mOrd).reduce((a,o)=>a+o.total,0);
 let tg=num(profile.target),pc=tg>0?Math.min(100,Math.round(ms/tg*100)):0,C=2*Math.PI*34;
 $('dRing').innerHTML=`<div class="ringrow"><svg viewBox="0 0 80 80" width="96" height="96"><circle cx="40" cy="40" r="34" fill="none" stroke="#f3dcdc" stroke-width="9"/><circle cx="40" cy="40" r="34" fill="none" stroke="#c8141f" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C*pc/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" font-size="17" font-weight="800" fill="#c8141f">${pc}%</text></svg><div class="kvs"><div>Target: <b>${tg>0?money(tg):'Not set'}</b></div><div>${tMode==='delivered'?'Delivered':'Invoice'}: <b>${money(ms)}</b></div>${tg>0?'<button type="button" class="mini" style="margin-top:4px" onclick="openTargetModal()">🎯 Edit Target</button>':'<button type="button" class="mini" style="margin-top:4px" onclick="openTargetModal()">🎯 Set Monthly Target</button>'}</div></div>`;
}
function bindV28(){
 $('catBody').addEventListener('click',e=>{
  let b=e.target.closest('[data-a]');if(!b)return;let row=b.closest('.prow');if(!row)return;
  let i=catById[row.dataset.pid];if(!i)return;let cur=catInCart(i),a=b.dataset.a,q;
  if(a==='inc')q=cur+1;else if(a==='dec')q=cur-1;else if(a==='ctn')q=cur+i.ppc;else q=cur+Number(a.slice(1));
  if(setSaleQty(i,q))rowSync(row,i);
 });
 $('catBody').addEventListener('change',e=>{if(!e.target.matches('.stp input'))return;let row=e.target.closest('.prow'),i=catById[row.dataset.pid];setSaleQty(i,parseInt(e.target.value)||0);rowSync(row,i)});
 $('catBody').addEventListener('focusin',e=>{if(e.target.matches('.stp input'))e.target.select()});
 $('catBar').addEventListener('click',e=>{
  let b=e.target.closest('[data-b]');if(!b)return;let k=b.dataset.b;
  if(k==='offers')showOffers();
  else if(k==='view'){catState.view=catState.view==='grid'?'list':'grid';try{localStorage.setItem('kfk_catview',JSON.stringify(catState.view))}catch(_){}renderCatalog()}
  else if(k==='filter'){catState.filter=!catState.filter;renderCatalog()}
 });
 ['home','more'].forEach(id=>$(id).addEventListener('click',e=>{
  let sb=e.target.closest('[data-sfa]');
  if(sb){let act=sb.dataset.sfa;if(act==='start')markAtt('in');else if(act==='skip')skipDayIn();else if(act==='eod')showEodModal(today());else if(act==='challan')showChallanModal(today(),'all');return;}
  let b=e.target.closest('[data-go]');if(!b)return;let g=b.dataset.go;if(g==='share')shareApp();else if(g==='tada')openTaDa();else showPage(g);
 }));
 $('browseProducts').onclick=()=>showPage('catalog');
 $('dRange').addEventListener('click',e=>{let b=e.target.closest('[data-m]');if(!b)return;dashR.mode=b.dataset.m;try{localStorage.setItem('kfk_drange',JSON.stringify(dashR.mode))}catch(_){}renderDashTop()});
 if($('dTgtMode'))$('dTgtMode').addEventListener('click',e=>{let b=e.target.closest('[data-tm]');if(!b)return;profile.targetMode=b.dataset.tm;save();renderDash();renderHome();});
 $('dFrom').onchange=$('dTo').onchange=()=>renderDashTop();
 $('dSync').onclick=()=>{if(typeof cloudOn==='function'&&cloudOn())cloudSync('manual');else if(!gId()){showPage('prof');toast('Use Backup Data below to save your data.')}else toast('Turn on Google Drive Sync in Profile first.')};
}

buildBnav();bindCatalog();bindV28();

/* ================= Stock: Van + Warehouse ================= */
let stkCache=null,stkState={loc:'van',q:'',f:'all'},stkF=null,_cbn=null,_ts=0;
function stkInval(){stkCache=null}
function stkTs(){let t=Date.now();if(t<=_ts)t=_ts+1;_ts=t;return t}
function normStock(s){
 s=(s&&typeof s==='object')?s:{};
 s.ledger=Array.isArray(s.ledger)?s.ledger.filter(e=>e&&(e.loc==='van'||e.loc==='wh')&&e.k):[];
 s.cfg=Object.assign({src:'van',block:false,retAdd:false,low:10},(s.cfg&&typeof s.cfg==='object')?s.cfg:{});
 s.cfg.low=num(s.cfg.low)||10;return s;
}
function saveStock(){try{localStorage.setItem('kfk_stock',JSON.stringify(stock))}catch(e){alert('Could not save stock: storage may be full.')}stkInval();cloudDirty()}
function catItem(n){if(!_cbn){_cbn={};(typeof CAT_ITEMS!=='undefined'?CAT_ITEMS:[]).forEach(i=>{_cbn[lc(i.n)]=i})}return _cbn[lc(n)]}
function ppcOf(n){let i=catItem(n);return i&&i.ppc>1?i.ppc:1}
function ctnText(n,q){let p=ppcOf(n),a=Math.abs(Math.round(q));if(p<=1||a<p)return'';let c=Math.floor(a/p),r=a%p;return(q<0?'−':'')+c+' ctn'+(r?' + '+r+' pc':'')}
function pcsText(q){q=Math.round(q);return q+(Math.abs(q)===1?' pc':' pcs')}
function prodOf(k){return products.find(x=>lc(x.name)===k)}
function stkName(k){let p=prodOf(k);if(p)return p.name;let e=stock.ledger.find(x=>x.k===k);return e?e.n:k}
function stkStatus(v){return v<=0?'out':(v<=stock.cfg.low?'low':'ok')}
const LOCN={van:'Van',wh:'Warehouse'};

/* ---- core calculation (ledger + orders) ---- */
function stkCompute(until){
 until=until==null?Infinity:until;
 const cfg=stock.cfg,src=cfg.src,by={van:{},wh:{}};
 stock.ledger.filter(e=>e.ts<=until).sort((a,b)=>a.ts-b.ts).forEach(e=>{(by[e.loc][e.k]=by[e.loc][e.k]||[]).push(e)});
 const cons={};
 orders.forEach(o=>{if(o.id>until)return;(o.items||[]).forEach(i=>{
  let q=(i.type==='sale'||i.type==='free')?num(i.qty):(i.type==='return'&&cfg.retAdd?-num(i.qty):0);
  if(q){let k=lc(i.name);(cons[k]=cons[k]||[]).push({id:o.id,q})}
 })});
 const keys=new Set([...Object.keys(by.van),...Object.keys(by.wh)]),val={van:{},wh:{}},since={van:{},wh:{}};
 keys.forEach(k=>{['van','wh'].forEach(loc=>{
  let es=by[loc][k];
  if(!es){
   if(loc!==src)return;
   let oth=by[loc==='van'?'wh':'van'][k],sn=oth[0].ts,v=0;
   (cons[k]||[]).forEach(c=>{if(c.id>sn)v-=c.q});val[loc][k]=v;since[loc][k]=sn;return;
  }
  let ci=-1;es.forEach((e,i)=>{if(e.kind==='count')ci=i});
  let v=0,sn=es[0].ts,rest=es;
  if(ci>=0){v=num(es[ci].q);sn=es[ci].ts;rest=es.slice(ci+1)}
  rest.forEach(e=>{v+=num(e.q)});
  if(loc===src)(cons[k]||[]).forEach(c=>{if(c.id>sn)v-=c.q});
  val[loc][k]=v;since[loc][k]=sn;
 })});
 return{van:val.van,wh:val.wh,since,keys,cons};
}
function stkGet(){return stkCache||(stkCache=stkCompute())}
function stkQ(loc,k){let S=stkGet();return loc==='all'?(S.van[k]||0)+(S.wh[k]||0):(S[loc][k]||0)}
function stkTracked(name){return stkGet().keys.has(lc(name))}

/* ---- order integration ---- */
function stkAvail(name){
 let k=lc(name),S=stkGet();if(!S.keys.has(k))return null;
 let loc=stock.cfg.src,v=S[loc][k]||0;
 if(editingId){
  let o=orders.find(x=>x.id===editingId),sn=S.since[loc][k];
  if(o&&sn!=null&&o.id>sn)(o.items||[]).forEach(i=>{if(lc(i.name)===k&&(i.type==='sale'||i.type==='free'))v+=num(i.qty)});
 }
 return v;
}
function stkGuard(name,add,type){
 if(type==='return')return{stop:false,msg:''};
 let a=stkAvail(name);if(a==null)return{stop:false,msg:''};
 let k=lc(name),inCart=cart.filter(x=>lc(x.name)===k&&(x.type==='sale'||x.type==='free')).reduce((s,x)=>s+x.qty,0),left=a-inCart;
 if(left-add>=0)return{stop:false,msg:''};
 let msg='Low stock: '+name+' — '+LOCN[stock.cfg.src]+' has '+Math.max(0,left)+', ordering '+add;
 return{stop:!!stock.cfg.block,msg};
}
function stkSaveCheck(){
 if(!stock.cfg.block)return true;
 let need={};cart.forEach(x=>{if(x.type==='sale'||x.type==='free'){let k=lc(x.name);need[k]=(need[k]||0)+x.qty}});
 let bad=[];Object.keys(need).forEach(k=>{let a=stkAvail(k);if(a!=null&&a<need[k])bad.push(stkName(k)+' (stock '+Math.max(0,a)+', need '+need[k]+')')});
 if(bad.length){alert('Not enough stock:\n'+bad.join('\n'));return false}return true;
}
function stkBadge(name){
 let k=lc(name),S=stkGet();if(!S.keys.has(k))return'';
 let v=S[stock.cfg.src][k]||0,st=stkStatus(v);
 return `<span class="stkb ${st}">${v<=0?'Out':v}</span>`;
}
function stkLine(name){
 let k=lc(name),S=stkGet();if(!S.keys.has(k))return'';
 let v=S[stock.cfg.src][k]||0,c=ctnText(name,v);
 return `<div class="stkline ${stkStatus(v)}">${LOCN[stock.cfg.src]} stock: <b>${v<=0?'Out of stock':pcsText(v)}</b>${c?' · '+c:''}</div>`;
}
function stkTag(name){let k=lc(name),S=stkGet();if(!S.keys.has(k))return'';let v=S[stock.cfg.src][k]||0;return ' · '+(v<=0?'Out of stock':'Stock '+v)}

/* ---- stock page ---- */
function renderStock(){
 if(!$('stock'))return;
 const S=stkGet(),loc=stkState.loc;
 $('stkTabs').innerHTML=[['van','🚚 Van'],['wh','🏭 Warehouse'],['all','Σ Total']].map(([k,l])=>`<button data-l="${k}" class="${loc===k?'on':''}">${l}</button>`).join('');
 let rows=[...S.keys].map(k=>{
  let v=loc==='all'?(S.van[k]||0)+(S.wh[k]||0):S[loc][k];
  return{k,v:v===undefined?null:v,vv:S.van[k]||0,wv:S.wh[k]||0};
 }).filter(r=>r.v!==null);
 let low=rows.filter(r=>r.v>0&&r.v<=stock.cfg.low).length,out=rows.filter(r=>r.v<=0).length,rep=rows.filter(r=>r.vv<=stock.cfg.low&&r.wv>0).length;
 let expList=window.stkExpirySummary?stkExpirySummary(loc):[],expKeys=new Set(expList.map(x=>x.k));
 let val=rows.reduce((a,r)=>a+Math.max(0,r.v)*num((prodOf(r.k)||{}).trade),0),pcs=rows.reduce((a,r)=>a+Math.max(0,r.v),0);
 $('stkSum').innerHTML=`<div class="st"><small>Items</small><b>${rows.length}</b></div><div class="st"><small>Total pcs</small><b>${pcs.toLocaleString('en-US')}</b></div><div class="st"><small>Stock value</small><b>${money(val)}</b></div>`;
 $('stkChips').innerHTML=[['all','All ('+rows.length+')'],['low','Low ('+low+')'],['out','Out ('+out+')'],['rep','Replenish ('+rep+')'],['exp','⏰ Expiring ('+expList.length+')']].map(([k,l])=>`<button data-f="${k}" class="${stkState.f===k?'on':''}">${l}</button>`).join('');
 let words=lc(stkState.q).split(/\s+/).filter(Boolean);
 let list=rows.filter(r=>{
  if(stkState.f==='low'&&!(r.v>0&&r.v<=stock.cfg.low))return false;
  if(stkState.f==='out'&&!(r.v<=0))return false;
  if(stkState.f==='rep'&&!(r.vv<=stock.cfg.low&&r.wv>0))return false;
  if(stkState.f==='exp'&&!expKeys.has(r.k))return false;
  let nm=lc(stkName(r.k));return words.every(w=>nm.includes(w));
 });
 const rank=v=>v<=0?0:(v<=stock.cfg.low?1:2);
 list.sort((a,b)=>rank(a.v)-rank(b.v)||stkName(a.k).localeCompare(stkName(b.k)));
 let h='';
 if(expList.length&&S.keys.size){
  h+=`<div class="sfa-alert-box ${expList.some(x=>x.days<=0)?'':'warn'}"><b>⏰ Expiry Alert: ${expList.length} batch(es)</b>`+expList.slice(0,3).map(x=>`${esc(x.name)}${x.batch?' ('+esc(x.batch)+')':''}: ${x.days<=0?'EXPIRED':'in '+x.days+'d'} (${fmtDate(x.exp)})`).join('<br>')+`</div>`;
 }
 if(!S.keys.size){
  h=`<div class="card stk-empty"><div class="big">📦</div><b>No stock entered yet</b><p>Start with <b>Opening / Count</b> to enter what you have now, or <b>Stock In</b> when goods arrive in the warehouse. After that every order reduces stock automatically.</p><div class="actions" style="justify-content:center"><button class="primary" data-act="count">Opening / Count</button><button class="secondary" data-act="in">Stock In</button></div></div>`;
 }else if(!list.length){
  h+='<div class="empty">No items match</div>';
 }else{
  h+=list.slice(0,400).map(r=>{
   let nm=stkName(r.k),st=stkStatus(r.v),c=ctnText(nm,r.v),sub=[];
   if(c)sub.push(c);
   if(loc==='all')sub.push('Van '+r.vv+' · WH '+r.wv);
   let ex=expList.find(x=>x.k===r.k);
   return `<button class="srow ${st}" data-k="${esc(r.k)}"><div class="sn"><b>${esc(nm)}</b><small>${esc(CATS[(prodOf(r.k)||{}).cat]||'')}${prodOf(r.k)?' · '+money(prodOf(r.k).trade)+' / pc':''}${ex?` · <span style="color:${ex.days<=0?'#b42318':'#9a5b00'};font-weight:700">${ex.days<=0?'EXP!':'Exp '+ex.days+'d'}</span>`:''}</small></div><div class="sq"><b>${r.v}</b><small>${esc(sub.join(' · '))||'pcs'}</small></div></button>`;
  }).join('');
 }
 $('stkList').innerHTML=h;
}
function bindStock(){
 $('stock').addEventListener('click',e=>{
  let t=e.target.closest('[data-l],[data-f],[data-act],[data-k]');if(!t)return;
  if(t.dataset.l){stkState.loc=t.dataset.l;renderStock();return}
  if(t.dataset.f){stkState.f=t.dataset.f;renderStock();return}
  if(t.dataset.act){stkAct(t.dataset.act);return}
  if(t.dataset.k)stkProduct(t.dataset.k);
 });
 $('stkQ').addEventListener('input',e=>{stkState.q=e.target.value;renderStock()});
 $('stkBg').onclick=stkClose;
}
function stkAct(a){
 if(['in','load','unload','count','adj'].includes(a))stkForm(a);
 else if(a==='report')stkReport();else if(a==='hist')stkHistory();else if(a==='set')stkSettings();
}
/* ---- bottom sheet ---- */
function stkOpen(html){
 $('stkBody').innerHTML=html;if(window.applyLang)applyLang();let s=$('stkSheet');s.classList.add('show');document.body.style.overflow='hidden';
 requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add('in')));
 let x=$('ssX');if(x)x.onclick=stkClose;
}
function stkClose(){
 let s=$('stkSheet');if(!s.classList.contains('show'))return;
 s.classList.remove('in');document.body.style.overflow='';
 setTimeout(()=>{if(!s.classList.contains('in'))s.classList.remove('show')},320);
}
function ssHead(t,sub){return `<div class="grab"></div><div class="ss-head"><div><h3>${t}</h3>${sub?'<p>'+sub+'</p>':''}</div><button class="sh-x" id="ssX" aria-label="Close">✕</button></div>`}
/* ---- entry form ---- */
const STK_MODES={
 in:{t:'Stock In',sub:'Warehouse · goods received from the company',cta:'Save stock in'},
 load:{t:'Load Van',sub:'Warehouse → Van',cta:'Load to van'},
 unload:{t:'Return to Warehouse',sub:'Van → Warehouse',cta:'Return to warehouse'},
 count:{t:'Opening / Stock Count',sub:'Enter the actual quantity you have right now. It replaces the old figure.',cta:'Save count'},
 adj:{t:'Adjust Stock',sub:'Damage, expiry, loss or correction',cta:'Save adjustment'}
};
function stkForm(mode,pre){
 const M=STK_MODES[mode];
 stkF={mode,loc:(mode==='in')?'wh':'van',lines:[],sel:null,unit:'pc',sign:-1,reason:'Damage'};
 let hasBatch=(mode==='in'||mode==='load'||mode==='count');
 stkOpen(ssHead(M.t,M.sub)+
 ((mode==='count'||mode==='adj')?`<label>Location</label><div class="ss-seg" id="fLoc"><button data-v="van" class="on">🚚 Van</button><button data-v="wh">🏭 Warehouse</button></div>`:'')+
 (mode==='adj'?`<div class="ss-seg" id="fSign" style="margin-top:10px"><button data-v="-1" class="on">− Remove</button><button data-v="1">＋ Add</button></div><label>Reason</label><select id="fReason"><option>Damage</option><option>Expired</option><option>Lost / Missing</option><option>Sample / Free</option><option>Correction</option></select>`:'')+
 `<label>Product</label><div class="ss-find"><input id="fP" autocomplete="off" placeholder="Type product name…"><div id="fSug" class="ss-sug"></div></div><div id="fInfo" class="ss-info"></div>
 <div class="ss-qrow"><input id="fQ" type="number" inputmode="numeric" min="0" placeholder="Quantity"><div class="ss-seg" id="fUnit" style="display:none"></div><button class="primary" id="fAdd">Add</button></div>`+
 (hasBatch?`<div class="grid" style="margin-top:6px"><div><label>Batch No (optional)</label><input id="fBatch" placeholder="e.g. B-12"></div><div><label>Expiry Date (optional)</label><input id="fExp" type="date"></div></div>`:'')+
 `<div id="fLines"></div><label>Note (optional)</label><input id="fNote" placeholder="Challan no. / remark"><button class="primary ss-save" id="fSave">${M.cta}</button>`);
 const segBind=(id,fn)=>{let el=$(id);if(el)el.querySelectorAll('button').forEach(b=>b.onclick=()=>{el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.v)})};
 segBind('fLoc',v=>{stkF.loc=v;fInfo()});segBind('fSign',v=>{stkF.sign=Number(v)});
 if($('fReason'))$('fReason').onchange=e=>{stkF.reason=e.target.value};
 $('fP').oninput=fSuggest;$('fP').onfocus=fSuggest;
 $('fAdd').onclick=fAddLine;$('fSave').onclick=stkSaveForm;
 $('fQ').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();fAddLine()}};
 fLines();if(pre)fPick(pre);
}
function fSuggest(){
 let v=$('fP').value,box=$('fSug'),words=lc(v).split(/\s+/).filter(Boolean);
 if(!words.length){box.classList.remove('show');return}
 let list=products.filter(p=>words.every(w=>lc(p.name).includes(w))).slice(0,30);
 if(!list.length||(list.length===1&&lc(list[0].name)===lc(v))){box.classList.remove('show');return}
 box.innerHTML=list.map((p,i)=>`<div data-i="${i}"><b>${esc(p.name)}</b><small>${esc(CATS[p.cat]||'')}</small></div>`).join('');
 box.classList.add('show');
 box.onclick=e=>{let d=e.target.closest('div[data-i]');if(d)fPick(list[Number(d.dataset.i)].name)};
}
function fPick(name){
 let p=products.find(x=>lc(x.name)===lc(name));if(!p)return;
 stkF.sel=p.name;$('fP').value=p.name;$('fSug').classList.remove('show');
 stkF.unit=ppcOf(p.name)>1?'ctn':'pc';fUnit();fInfo();$('fQ').focus();
}
function fUnit(){
 let el=$('fUnit'),n=stkF.sel,p=n?ppcOf(n):1;
 if(p<=1){el.style.display='none';stkF.unit='pc';return}
 el.style.display='';el.innerHTML=`<button data-v="ctn" class="${stkF.unit==='ctn'?'on':''}">Carton (${p})</button><button data-v="pc" class="${stkF.unit==='pc'?'on':''}">Piece</button>`;
 el.querySelectorAll('button').forEach(b=>b.onclick=()=>{stkF.unit=b.dataset.v;fUnit()});
}
function fInfo(){
 let n=stkF.sel,el=$('fInfo');if(!n){el.innerHTML='';return}
 let k=lc(n);el.innerHTML=`Now: 🚚 Van <b>${stkQ('van',k)}</b> · 🏭 Warehouse <b>${stkQ('wh',k)}</b> pcs`+(ppcOf(n)>1?` · ${ppcOf(n)} pcs / carton`:'');
}
function fAddLine(){
 let n=stkF.sel;if(!n){toast('Select a product from the list');return}
 let q=Number($('fQ').value);
 if(!(q>=0)||(q===0&&stkF.mode!=='count')||!isFinite(q)){toast('Enter a quantity');return}
 let batch=$('fBatch')?$('fBatch').value.trim():'',exp=$('fExp')?$('fExp').value:'';
 let pcs=Math.round(stkF.unit==='ctn'?q*ppcOf(n):q),ex=stkF.lines.find(l=>lc(l.name)===lc(n)&&(l.batch||'')===batch&&(l.exp||'')===exp);
 if(ex){ex.pcs=stkF.mode==='count'?pcs:ex.pcs+pcs}else stkF.lines.push({name:n,pcs,batch,exp});
 stkF.sel=null;$('fP').value='';$('fQ').value='';if($('fBatch'))$('fBatch').value='';if($('fExp'))$('fExp').value='';$('fInfo').innerHTML='';fUnit();fLines();$('fP').focus();
}
function fLines(){
 let el=$('fLines');if(!el)return;
 el.innerHTML=stkF.lines.length?stkF.lines.map((l,i)=>{let c=ctnText(l.name,l.pcs),bx=(l.batch?' · Batch '+esc(l.batch):'')+(l.exp?' · Exp '+fmtDate(l.exp):'');return `<div class="item ss-line"><div><b>${esc(l.name)}</b><small>${stkF.mode==='count'?'Set to ':(stkF.mode==='adj'?(stkF.sign<0?'− ':'+ '):'')}${pcsText(l.pcs)}${c?' ('+c+')':''}${bx}</small></div><button class="danger" onclick="stkRmLine(${i})">✕</button></div>`}).join(''):'<div class="empty" style="padding:12px">No items added yet</div>';
}
window.stkRmLine=i=>{stkF.lines.splice(i,1);fLines()};
function stkSaveForm(){
 if(!stkF.lines.length){toast('Add at least one item');return}
 let note=($('fNote').value||'').trim(),date=today(),m=stkF.mode,warn=[];
 const add=(loc,l,q,kind,extra)=>{let ts=stkTs();stock.ledger.push(Object.assign({id:ts,ts,date,loc,k:lc(l.name),n:l.name,q,kind,note,batch:l.batch||'',exp:l.exp||''},extra||{}))};
 stkF.lines.forEach(l=>{
  if(m==='in')add('wh',l,l.pcs,'in');
  else if(m==='load'||m==='unload'){
   let from=m==='load'?'wh':'van',to=m==='load'?'van':'wh';
   if(stkTracked(l.name)&&stkQ(from,lc(l.name))<l.pcs)warn.push(l.name);
   let g=stkTs();add(from,l,-l.pcs,'xfer',{grp:g});add(to,l,l.pcs,'xfer',{grp:g});
  }
  else if(m==='count')add(stkF.loc,l,l.pcs,'count');
  else add(stkF.loc,l,stkF.sign*l.pcs,'adj',{reason:stkF.reason});
 });
 saveStock();stkClose();renderAll();
 toast(warn.length?('Saved. Source stock was lower than moved qty: '+warn.slice(0,2).join(', ')):'Stock saved.');
}
/* ---- product sheet ---- */
function stkProduct(k){
 let nm=stkName(k),v=stkQ('van',k),w=stkQ('wh',k),p=prodOf(k);
 let hist=stock.ledger.filter(e=>e.k===k).sort((a,b)=>b.ts-a.ts).slice(0,5);
 let batches=window.stkActiveBatches?stkActiveBatches('all',k):[];
 let batchHtml=batches.length?`<label>Active Batches &amp; Expiry</label>`+batches.map(b=>`<div class="sfa-ta-row"><div><b>${esc(b.batch||'Batch')} · ${esc(LOCN[b.loc]||b.loc)}</b><div class="sfa-meta">${b.exp?('Exp '+fmtDate(b.exp)+(b.days<=0?' (EXPIRED)':(b.days<=30?' ('+b.days+'d left)':''))):'No expiry set'}</div></div><b>${b.qty} pcs</b></div>`).join(''):'';
 stkOpen(ssHead(esc(nm),(p?money(p.trade)+' / pc':'')+(ppcOf(nm)>1?' · '+ppcOf(nm)+' pcs / carton':''))+
 `<div class="sh-stats"><div class="st"><small>🚚 Van</small><b>${v}</b><small>${esc(ctnText(nm,v))}</small></div><div class="st"><small>🏭 Warehouse</small><b>${w}</b><small>${esc(ctnText(nm,w))}</small></div><div class="st"><small>Value</small><b>${money(Math.max(0,v+w)*num(p&&p.trade))}</b></div></div>
 <div class="ss-acts"><button class="secondary" data-pa="in">＋ Stock In</button><button class="secondary" data-pa="load">🚚 Load Van</button><button class="secondary" data-pa="count">✎ Count</button><button class="secondary" data-pa="adj">± Adjust</button></div>
 ${batchHtml}<label>Recent movements</label>${hist.length?hist.map(e=>stkEntryRow(e,false)).join(''):'<div class="empty" style="padding:12px">No movements</div>'}`);
 $('stkBody').querySelectorAll('[data-pa]').forEach(b=>b.onclick=()=>stkForm(b.dataset.pa,nm));
}
/* ---- history ---- */
function stkKind(e){
 if(e.kind==='in')return'Stock In';
 if(e.kind==='count')return'Count → '+e.q;
 if(e.kind==='adj')return(e.q<0?'Removed':'Added')+' · '+(e.reason||'Adjust');
 if(e.loc==='wh')return e.q<0?'Loaded to Van':'Returned from Van';
 return e.q>0?'Loaded from Warehouse':'Returned to Warehouse';
}
function stkEntryRow(e,del){
 let d=new Date(e.ts),tm=d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
 let bx=(e.batch?' · Batch '+e.batch:'')+(e.exp?' · Exp '+fmtDate(e.exp):'');
 return `<div class="hrow"><div class="hl"><b>${esc(e.n)}</b><small>${fmtDate(e.date)} ${tm} · ${esc(LOCN[e.loc])} · ${esc(stkKind(e))}${esc(bx)}${e.note?' · '+esc(e.note):''}</small></div><div class="hq ${e.kind==='count'?'':(e.q<0?'neg':'pos')}">${e.kind==='count'?'=':(e.q>0?'+':'')}${e.q}</div>${del?`<button class="danger" onclick="stkDel(${e.id})">🗑</button>`:''}</div>`;
}
function stkHistory(){
 let l=stock.ledger.slice().sort((a,b)=>b.ts-a.ts).slice(0,150);
 stkOpen(ssHead('Stock History',l.length+' latest movements')+(l.length?l.map(e=>stkEntryRow(e,true)).join(''):'<div class="empty">No movements yet</div>'));
}
window.stkDel=id=>{
 let e=stock.ledger.find(x=>x.id===id);if(!e)return;
 if(!confirm('Delete this entry'+(e.grp?' (and its matching transfer entry)':'')+'?'))return;
 stock.ledger=stock.ledger.filter(x=>e.grp?x.grp!==e.grp:x.id!==id);
 saveStock();renderAll();stkHistory();toast('Entry deleted.');
};
/* ---- day report ---- */
function stkFlow(loc,from,to){
 const A=stkCompute(from-1),B=stkCompute(to-1),src=stock.cfg.src,out=[];
 new Set([...Object.keys(A[loc]),...Object.keys(B[loc])]).forEach(k=>{
  let open=A[loc][k]||0,close=B[loc][k]||0,inn=0,outT=0,sold=0;
  stock.ledger.forEach(e=>{if(e.loc!==loc||e.k!==k||e.ts<from||e.ts>=to)return;
   if(e.kind==='in'||(e.kind==='xfer'&&e.q>0))inn+=e.q;else if(e.kind==='xfer')outT+=-e.q});
  if(loc===src){let sn=B.since[loc][k];(B.cons[k]||[]).forEach(c=>{if(c.id>=from&&c.id<to&&(sn==null||c.id>sn))sold+=c.q})}
  let adj=Math.round((close-open-inn+outT+sold)*100)/100;
  if(open||close||inn||outT||sold||adj)out.push({k,open,inn,outT,sold,adj,close});
 });
 return out.sort((a,b)=>stkName(a.k).localeCompare(stkName(b.k)));
}
let rpState={date:null,loc:'van'};
function stkReport(){
 if(!rpState.date)rpState.date=today();
 stkOpen(ssHead('Day Report','Opening → Closing stock')+`<div class="ss-qrow" style="margin-top:6px"><input type="date" id="rpDate" value="${rpState.date}"><div class="ss-seg" id="rpLoc"><button data-v="van" class="${rpState.loc==='van'?'on':''}">🚚 Van</button><button data-v="wh" class="${rpState.loc==='wh'?'on':''}">🏭 WH</button></div></div><div id="rpBody"></div>`);
 $('rpDate').onchange=e=>{rpState.date=e.target.value||today();rpBody()};
 $('rpLoc').querySelectorAll('button').forEach(b=>b.onclick=()=>{rpState.loc=b.dataset.v;$('rpLoc').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));rpBody()});
 rpBody();
}
function rpRows(){
 let from=new Date(rpState.date+'T00:00:00').getTime();
 return stkFlow(rpState.loc,from,from+86400000);
}
function rpBody(){
 let rows=rpRows(),el=$('rpBody');
 if(!rows.length){el.innerHTML='<div class="empty">No stock activity on this date</div>';return}
 let sold=rows.reduce((a,r)=>a+r.sold,0),sv=rows.reduce((a,r)=>a+r.sold*num((prodOf(r.k)||{}).trade),0);
 el.innerHTML=`<div class="sh-stats"><div class="st"><small>Sold / given</small><b>${sold}</b><small>pcs</small></div><div class="st"><small>Sales value</small><b>${money(sv)}</b></div><div class="st"><small>Items</small><b>${rows.length}</b></div></div>`+
 rows.map(r=>`<div class="item rp"><b>${esc(stkName(r.k))}</b><div class="rpg"><span><small>Open</small>${r.open}</span><span><small>In</small>${r.inn?'+'+r.inn:'0'}</span><span><small>Out</small>${r.outT?'−'+r.outT:'0'}</span><span><small>Sold</small>${r.sold?'−'+r.sold:'0'}</span><span><small>Adj</small>${r.adj?(r.adj>0?'+':'')+r.adj:'0'}</span><span class="cl"><small>Close</small>${r.close}</span></div></div>`).join('')+
 `<div class="actions"><button class="secondary" id="rpShare">Share on WhatsApp</button></div>`;
 $('rpShare').onclick=()=>{
  let t=`*Stock report ${fmtDate(rpState.date)} · ${LOCN[rpState.loc]}*\n`+rows.map(r=>`${stkName(r.k)}: open ${r.open}, in ${r.inn}, sold ${r.sold}${r.adj?', adj '+r.adj:''}, close ${r.close}`).join('\n')+`\nTotal sold: ${sold} pcs (${money(sv)})`;
  if(navigator.share)navigator.share({text:t}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
 };
}
/* ---- settings ---- */
function stkSettings(){
 const c=stock.cfg;
 stkOpen(ssHead('Stock Settings')+`<label>Orders reduce stock from</label><select id="cfSrc"><option value="van">🚚 Van</option><option value="wh">🏭 Warehouse</option></select>
 <label>When stock is not enough</label><select id="cfBlock"><option value="0">Warn only (allow the order)</option><option value="1">Block the order</option></select>
 <label>Returned items go back to stock</label><select id="cfRet"><option value="0">No (returns are usually damaged)</option><option value="1">Yes, add back to stock</option></select>
 <label>Low-stock level (pcs)</label><input id="cfLow" type="number" inputmode="numeric" min="0">
 <button class="primary ss-save" id="cfSave">Save settings</button>
 <button class="danger ss-save" id="cfClear" style="width:100%;margin-top:10px">Clear all stock data</button>`);
 $('cfSrc').value=c.src;$('cfBlock').value=c.block?'1':'0';$('cfRet').value=c.retAdd?'1':'0';$('cfLow').value=c.low;
 $('cfSave').onclick=()=>{
  c.src=$('cfSrc').value;c.block=$('cfBlock').value==='1';c.retAdd=$('cfRet').value==='1';c.low=Math.max(0,num($('cfLow').value));
  saveStock();stkClose();renderAll();toast('Settings saved.');
 };
 $('cfClear').onclick=()=>{
  if(!confirm('Delete ALL stock entries (van and warehouse)? Orders are not affected.'))return;
  stock.ledger=[];saveStock();stkClose();renderAll();toast('Stock data cleared.');
 };
}
bindStock();

/* ================= Bin (recycle bin) ================= */
const BIN_DAYS=30,BIN_ICON={order:'📋',shop:'🏪',product:'🏷️',payment:'💰'},BIN_NAME={order:'Order',shop:'Shop',product:'Product',payment:'Payment'};
function binAdd(type,data,extra,label){
 let b={id:Date.now()*1000+Math.floor(Math.random()*1000),type,data,extra:extra||null,label,at:Date.now()};
 bin.unshift(b);return b.id;
}
function binPurge(){let n=bin.length;bin=bin.filter(b=>Date.now()-b.at<BIN_DAYS*864e5);return n-bin.length}
window.binRestore=id=>{
 let i=bin.findIndex(b=>b.id===id);if(i<0)return;
 let b=bin[i],d=b.data;
 if(b.type==='order'){
  if(orders.some(o=>o.id===d.id)){toast('This order already exists.');return}
  orders.push(normOrder(d));
  let have=new Set(payments.map(p=>p.id));payments=payments.concat(((b.extra&&b.extra.pays)||[]).filter(p=>!have.has(p.id)));
 }else if(b.type==='shop'){
  if(findShop(d.name)){toast('A shop named "'+d.name+'" already exists.');return}
  shops.push(d);
 }else if(b.type==='product'){
  if(products.some(p=>lc(p.name)===lc(d.name))){toast('A product named "'+d.name+'" already exists.');return}
  products.push(d);
 }else if(b.type==='payment'){
  if(payments.some(p=>p.id===d.id)){toast('This payment already exists.');return}
  payments.push(d);
 }
 bin.splice(i,1);save();renderAll();toast('Restored.');
};
window.binForever=id=>{
 let b=bin.find(x=>x.id===id);if(!b)return;
 if(!confirm('Delete "'+b.label+'" forever? This cannot be undone.'))return;
 bin=bin.filter(x=>x.id!==id);save();renderAll();toast('Deleted forever.');
};
function renderBin(){
 if(!$('bin'))return;
 binPurge();
 $('binInfo').textContent=bin.length?`${bin.length} deleted item${bin.length===1?'':'s'}. Restore them or delete forever. Items are removed automatically after ${BIN_DAYS} days.`:'The bin is empty. Deleted orders, shops, products and payments stay here for '+BIN_DAYS+' days so you can restore them.';
 $('binEmpty').style.display=bin.length?'':'none';
 $('binList').innerHTML=bin.length?bin.map(b=>{
  let left=Math.max(0,BIN_DAYS-Math.floor((Date.now()-b.at)/864e5)),d=b.data,more='';
  if(b.type==='order')more=` · ${fmtDate(d.date)} · ${(d.items||[]).length} items`;
  if(b.type==='shop')more=d.address?' · '+d.address:'';
  return `<div class="orderrow binrow"><div class="itemtop"><b>${BIN_ICON[b.type]} ${esc(b.label)}</b><span class="chip">${BIN_NAME[b.type]}</span></div><div class="muted">Deleted ${new Date(b.at).toLocaleDateString('en-GB')}${esc(more)} · ${left} day${left===1?'':'s'} left</div><div class="actions" style="margin-top:8px"><button class="secondary" onclick="binRestore(${b.id})">↩ Restore</button><button class="danger" onclick="binForever(${b.id})">Delete forever</button></div></div>`;
 }).join(''):'<div class="empty">Nothing here</div>';
}
function binEmpty(){
 if(!bin.length)return;
 if(!confirm('Permanently delete all '+bin.length+' items in the bin? This cannot be undone.'))return;
 bin=[];save();renderAll();toast('Bin emptied.');
}

/* ================= Snapshot / restore ================= */
function snapshot(){return{version:7,shops,orders,roads,profile,products,offers,payments,visits,att,ta,stock,bin}}
function applySnapshot(x,fromCloud){
 if(fromCloud)cloudSup++;
 try{
  shops=Array.isArray(x.shops)?x.shops:[];orders=(Array.isArray(x.orders)?x.orders:[]).map(normOrder);
  if(Array.isArray(x.roads)&&x.roads.length)roads=fixRoads(x.roads);
  if(Array.isArray(x.offers))offers=x.offers;
  if(x.profile&&typeof x.profile==='object')profile=x.profile;
  if(Array.isArray(x.products)&&x.products.length)products=x.products;
  att=(x.att&&typeof x.att==='object')?x.att:{};
  ta=Array.isArray(x.ta)?x.ta:[];
  payments=Array.isArray(x.payments)?x.payments:[];visits=(x.visits&&typeof x.visits==='object')?x.visits:{};
  bin=Array.isArray(x.bin)?x.bin:[];binPurge();
  stock=normStock(x.stock);saveStock();save();
 }finally{if(fromCloud)cloudSup--}
}
function mergeSnapshots(a,b){
 const un=(x,y,key)=>{let m=new Map();(y||[]).forEach(i=>m.set(key(i),i));(x||[]).forEach(i=>m.set(key(i),i));return[...m.values()]};
 const sa=a.stock||{},sb=b.stock||{};
 return{shops:un(a.shops,b.shops,s=>lc(s.name)),orders:un(a.orders,b.orders,o=>o.id),payments:un(a.payments,b.payments,p=>p.id),products:un(a.products,b.products,p=>lc(p.name)),
  roads:(a.roads&&a.roads.length)?a.roads:b.roads,offers:(a.offers&&a.offers.length)?a.offers:(b.offers||[]),profile:Object.assign({},b.profile,a.profile),visits:Object.assign({},b.visits,a.visits),att:Object.assign({},b.att,a.att),ta:un(a.ta,b.ta,t=>t.id),
  stock:{ledger:un(sa.ledger,sb.ledger,e=>e.id),cfg:sa.cfg||sb.cfg},bin:un(a.bin,b.bin,x=>x.id)};
}
function hasUserData(){return !!(orders.length||shops.length||payments.length||stock.ledger.length||bin.length||ta.length)}
function resetLocalUserData(){
 cloudSup++;
 try{
  shops=[];orders=[];payments=[];visits={};profile={};lastBackup=null;att={};ta=[];offers=[];bin=[];
  roads=fixRoads([]);
  stock=normStock(null);
  products=DEFAULT_PRODUCTS.map(p=>({name:p.name,trade:p.trade,mrp:p.mrp,cat:guessCat(p.name)}));
  if(window.KFK_CATALOG){let have=new Set(products.map(p=>lc(p.name)));KFK_CATALOG.forEach(i=>{if(!have.has(lc(i.n))){products.push({name:i.n,trade:i.tr,mrp:i.m,cat:i.pc});have.add(lc(i.n))}});}
  auth=null;
  try{localStorage.removeItem('kfk_auth');localStorage.removeItem('kfk_cloudskip');localStorage.removeItem('kfk_catver');localStorage.removeItem('kfk_bio_id');}catch(e){}
  saveStock();save();resetOrderForm();
 }finally{cloudSup--}
}

/* ================= Google Drive sync (appDataFolder) ================= */
const DRV='https://www.googleapis.com/drive/v3',UPL='https://www.googleapis.com/upload/drive/v3',FNAME='kfk-data.json',DSCOPE='https://www.googleapis.com/auth/drive.appdata';
let gTok=null,gTokExp=0,syncBusy=false,syncState='off',syncErr='',syncFirstTap=false;
function saveMeta(){try{localStorage.setItem('kfk_sync',JSON.stringify(syncMeta))}catch(e){}}
function cloudAvail(){return !!(gId()&&gUser())}
function cloudOn(){return cloudAvail()&&syncMeta.on&&syncMeta.email===gUser().email}
function cloudDirty(){
 if(cloudSup>0||!syncMeta.on)return;
 syncMeta.dirty=true;saveMeta();setSync('dirty');
 clearTimeout(syncTimer);syncTimer=setTimeout(()=>cloudSync('auto'),1500);
}
function setSync(s,err){syncState=s;if(err!==undefined)syncErr=err;renderSyncCard();renderBanner()}
function cloudToken(){
 return new Promise((res,rej)=>{
  if(gTok&&Date.now()<gTokExp-60000)return res(gTok);
  loadGsi(ok=>{
   if(!ok||!(window.google&&google.accounts&&google.accounts.oauth2))return rej(new Error('offline'));
   let u=gUser(),done=false;
   const tc=google.accounts.oauth2.initTokenClient({client_id:gId(),scope:DSCOPE,hint:u?u.email:undefined,
    callback:r=>{
     if(done)return;done=true;
     if(!r||r.error||!r.access_token)return rej(new Error((r&&r.error)||'denied'));
     try{if(!google.accounts.oauth2.hasGrantedAllScopes(r,DSCOPE))return rej(new Error('scope'))}catch(e){}
     gTok=r.access_token;gTokExp=Date.now()+(Number(r.expires_in)||3600)*1000;res(gTok);
    },
    error_callback:e=>{if(done)return;done=true;rej(new Error((e&&e.type)||'popup'))}});
   tc.requestAccessToken({prompt:''});
  });
 });
}
async function dFetch(url,opt){
 let t=await cloudToken();opt=opt||{};opt.headers=Object.assign({Authorization:'Bearer '+t},opt.headers||{});
 let r=await fetch(url,opt);
 if(r.status===401){gTok=null;throw new Error('auth')}
 if(!r.ok){let tx=await r.text().catch(()=>'');throw new Error('drive '+r.status+' '+tx.slice(0,200))}
 return r;
}
async function cloudFind(){
 let q=new URLSearchParams({spaces:'appDataFolder',q:"name='"+FNAME+"'",fields:'files(id,modifiedTime,appProperties)',pageSize:'1',orderBy:'modifiedTime desc'});
 let j=await (await dFetch(DRV+'/files?'+q)).json();return(j.files||[])[0]||null;
}
async function cloudGet(id){return (await dFetch(DRV+'/files/'+id+'?alt=media')).json()}
async function cloudPut(id,rev,payload){
 const meta={name:FNAME,appProperties:{rev}};if(!id)meta.parents=['appDataFolder'];
 const b='kfkb'+Date.now(),body=`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${payload}\r\n--${b}--`;
 let url=UPL+'/files'+(id?'/'+id:'')+'?uploadType=multipart&fields=id,modifiedTime';
 return(await dFetch(url,{method:id?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body})).json();
}
async function cloudUpload(id){
 let rev=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
 let payload=JSON.stringify({app:'kfk',v:1,rev,at:Date.now(),email:gUser().email,data:snapshot()});
 await cloudPut(id,rev,payload);
 syncMeta.rev=rev;syncMeta.dirty=false;syncMeta.at=Date.now();syncMeta.skipRev='';saveMeta();
}
async function cloudDownload(f){
 let j=await cloudGet(f.id);if(!j||!j.data)throw new Error('Cloud file is empty or damaged');
 applySnapshot(j.data,true);
 syncMeta.rev=(f.appProperties||{}).rev||j.rev||'';syncMeta.dirty=false;syncMeta.at=Date.now();syncMeta.skipRev='';saveMeta();
 resetOrderForm();renderAll();return j;
}
function cloudHasUnique(c){
 c=c||{};
 let oSet=new Set(orders.map(o=>o.id)),sSet=new Set(shops.map(s=>lc(s.name))),pSet=new Set(payments.map(p=>p.id)),lSet=new Set((stock&&stock.ledger||[]).map(e=>e.id));
 (bin||[]).forEach(b=>{if(b.type==='order'&&b.data)oSet.add(b.data.id);if(b.type==='shop'&&b.data)sSet.add(lc(b.data.name));if(b.type==='payment'&&b.data)pSet.add(b.data.id);});
 if((c.orders||[]).some(o=>!oSet.has(o.id)))return true;
 if((c.shops||[]).some(s=>!sSet.has(lc(s.name))))return true;
 if((c.payments||[]).some(p=>!pSet.has(p.id)))return true;
 if(((c.stock&&c.stock.ledger)||[]).some(e=>!lSet.has(e.id)))return true;
 return false;
}
function syncDlg(html,btns){
 return new Promise(res=>{
  let d=$('syncDlg');$('sdBox').innerHTML=html+`<div class="sd-btns">${btns.map((b,i)=>`<button class="${b.cls||'secondary'}" data-i="${i}">${b.t}</button>`).join('')}</div>`;
  d.classList.add('show');
  $('sdBox').querySelectorAll('.sd-btns button').forEach(b=>b.onclick=()=>{d.classList.remove('show');res(btns[Number(b.dataset.i)].v)});
 });
}
async function resolveConflict(f,preloaded){
 if($('syncDlg').classList.contains('show'))return false;
 let j=preloaded||await cloudGet(f.id),c=j.data||{},when=j.at?new Date(j.at).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'earlier';
 let ch=await syncDlg(`<h3>Data found in Google Drive</h3><p>Your Drive copy (saved ${esc(when)}) has <b>${(c.orders||[]).length} orders</b> and <b>${(c.shops||[]).length} shops</b>.<br>This phone has <b>${orders.length} orders</b> and <b>${shops.length} shops</b>.</p><p>What should the app do?</p>`,
  [{t:'Merge both (recommended)',cls:'primary',v:'merge'},{t:'Use Drive data (replace this phone)',v:'cloud'},{t:'Keep this phone (replace Drive)',v:'local'},{t:'Cancel',cls:'lnk',v:'cancel'}]);
 if(ch==='cancel'){syncMeta.skipRev=(f.appProperties||{}).rev||'';saveMeta();return false;}
 if(ch==='cloud'){await cloudDownload(f);return true}
 if(ch==='merge'){applySnapshot(mergeSnapshots(snapshot(),c),true);resetOrderForm();renderAll()}
 await cloudUpload(f.id);return true;
}
async function cloudSync(mode){
 if(syncBusy)return;
 if(!cloudAvail()){if(mode==='manual')toast('Log in with Gmail to use Google Drive sync.');return}
 if(!syncMeta.on&&mode!=='connect')return;
 syncBusy=true;setSync('syncing','');
 try{
  if(syncMeta.email&&syncMeta.email!==gUser().email){syncMeta={on:true,rev:'',dirty:false,at:0,email:gUser().email}}
  syncMeta.on=true;syncMeta.email=gUser().email;saveMeta();
  let f=await cloudFind();
  if(!f){await cloudUpload(null)}
  else{
   let crev=(f.appProperties||{}).rev||'';
   if(syncMeta.rev===crev){if(syncMeta.dirty)await cloudUpload(f.id)}
   else if(!hasUserData())await cloudDownload(f);
   else if(syncMeta.rev&&!syncMeta.dirty)await cloudDownload(f);
   else{
    let j=await cloudGet(f.id);
    if(!j||!j.data||!cloudHasUnique(j.data)){
     await cloudUpload(f.id);
    }else if(mode==='auto'){
     setSync('need','Drive has another copy. Tap Sync now in Profile if needed.');
     syncBusy=false;return;
    }else if(!(await resolveConflict(f,j))){
     syncMeta.on=mode!=='connect'&&syncMeta.on;saveMeta();setSync(syncMeta.on?'need':'off','');syncBusy=false;return;
    }
   }
  }
  syncBusy=false;setSync('ok','');
  if(mode!=='auto')toast('Synced with Google Drive.');
 }catch(e){
  syncBusy=false;let m=String(e&&e.message||e);
  if(/popup|denied|closed|scope|access_denied|auth/i.test(m)&&!/drive 403/.test(m))setSync('need',/scope|denied/i.test(m)?'Google Drive permission was not granted.':'');
  else if(/drive 403/.test(m)&&/accessNotConfigured|has not been used|disabled/i.test(m))setSync('err','Google Drive API is not enabled in the Google Cloud project.');
  else if(/offline|Failed to fetch|NetworkError/i.test(m))setSync(syncMeta.dirty?'need':'idle','Offline. Will sync when online.');
  else setSync('err',m.slice(0,160));
  if(mode!=='auto'&&syncState!=='idle')toast('Sync problem. See Profile → Google Drive Sync.');
 }
}
function cloudConnect(){cloudSync('connect')}
function cloudRestoreNow(){
 if(!confirm('Replace the data on this phone with your Google Drive copy?'))return;
 (async()=>{
  try{syncBusy=true;setSync('syncing','');let f=await cloudFind();
   if(!f){syncBusy=false;setSync('idle','');toast('No cloud copy found yet.');return}
   await cloudDownload(f);syncBusy=false;setSync('ok','');toast('Restored from Google Drive.');
  }catch(e){syncBusy=false;setSync('err',String(e.message||e).slice(0,160))}
 })();
}
function cloudOff(){
 if(!confirm('Turn off Google Drive sync on this phone? Your Drive copy stays safe.'))return;
 syncMeta={on:false,rev:'',dirty:false,at:0,email:''};saveMeta();gTok=null;setSync('off','');renderBanner();
}
function syncTime(){return syncMeta.at?new Date(syncMeta.at).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'never'}
function renderSyncCard(){
 let el=$('syncCard');if(!el)return;
 if(!gId()){el.style.display='none';return}
 el.style.display='';
 if(!gUser()){el.innerHTML=`<h2>☁ Google Drive Sync</h2><p class="muted">Log in with your Gmail account to keep all your data safe in your own Google Drive. You can then reinstall the app or use another phone and get everything back by logging in.</p><div id="gBtn2" style="margin-top:10px;min-height:44px"></div>`;if(gId())setTimeout(()=>renderGoogleBtn('gBtn2'),0);return}
 if(!cloudOn()){el.innerHTML=`<h2>☁ Google Drive Sync</h2><p class="muted">Signed in as <b>${esc(gUser().email)}</b>. Turn this on and your orders, shops, stock and prices are saved automatically in your own Google Drive. Reinstall the app or use a new phone, log in with Gmail, and everything comes back.</p><div class="actions"><button class="primary" onclick="cloudConnect()">Connect Google Drive</button></div>${syncErr?'<p class="syncerr">'+esc(syncErr)+'</p>':''}`;return}
 const T={syncing:['gray','Syncing…'],ok:['ok','All data is backed up'],dirty:['warn','Saving changes…'],need:['warn','Changes not backed up yet'],err:['due','Sync problem'],idle:['ok','Connected'],off:['gray','Off']};
 let t=T[syncState]||T.idle;
 el.innerHTML=`<h2>☁ Google Drive Sync</h2><div class="row2"><span class="chip ${t[0]}">${t[1]}</span><span class="muted" style="font-size:12px">Last synced: ${syncTime()}</span></div><p class="muted" style="margin:8px 0 0">Account: <b>${esc(gUser().email)}</b>. Changes are saved to your Google Drive automatically. Log in on any phone to get your data back.</p>${syncErr?'<p class="syncerr">'+esc(syncErr)+'</p>':''}<div class="actions"><button class="primary" onclick="cloudSync('manual')">Sync now</button><button class="secondary" onclick="cloudRestoreNow()">Restore from cloud</button><button class="secondary" onclick="cloudOff()">Turn off</button></div>`;
}
/* after Gmail login: offer to connect */
function cloudOffer(){
 if(!cloudAvail()||cloudOn()||localStorage.getItem('kfk_cloudskip')==='1')return;
 setTimeout(async()=>{
  if($('lock').classList.contains('show'))return;
  let ch=await syncDlg(`<h3>☁ Keep your data safe</h3><p>Connect your Google Drive and the app saves everything (orders, shops, stock, prices) automatically. If you delete or reinstall the app, or use a new phone, just log in with Gmail and all your data comes back.</p><p class="muted" style="font-size:12px">Data is stored in a private app folder in your own Google Drive. Nobody else can see it.</p>`,
   [{t:'Connect Google Drive',cls:'primary',v:'go'},{t:'Not now',cls:'lnk',v:'later'}]);
  if(ch==='go')cloudConnect();else try{localStorage.setItem('kfk_cloudskip','1')}catch(e){}
 },900);
}
function cloudBoot(){
 if(!cloudOn())return;
 setSync(syncMeta.dirty?'need':'idle','');
 const first=()=>{
  document.removeEventListener('pointerup',first,true);if(syncFirstTap)return;syncFirstTap=true;
  if(syncMeta.dirty||Date.now()-syncMeta.at>600000)cloudSync('auto');
 };
 document.addEventListener('pointerup',first,true);
}
window.addEventListener('online',()=>{if(cloudOn()&&syncMeta.dirty)cloudSync('auto')});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&cloudOn()&&syncMeta.dirty&&gTok)cloudSync('auto')});

$('binEmpty').onclick=binEmpty;
/* ================= Login / lock screen ================= */
const AUTH_KEY='kfk_auth';
async function sha(t){try{if(window.crypto&&crypto.subtle){let b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;return 'f'+h.toString(16)}
function rnd(n){let a=new Uint8Array(n);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')}
function recCode(){const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let a=new Uint8Array(8);crypto.getRandomValues(a);let s=[...a].map(x=>c[x%c.length]).join('');return s.slice(0,4)+'-'+s.slice(4)}
let auth=LS(AUTH_KEY,null),lockMode='login',lockFails=0,lockUntil=0,pendingCode='';
function isIn(){try{return localStorage.getItem('kfk_in')==='1'||sessionStorage.getItem('kfk_in')==='1'}catch(e){return false}}
function setIn(on,remember){try{localStorage.removeItem('kfk_in');sessionStorage.removeItem('kfk_in');if(on)(remember?localStorage:sessionStorage).setItem('kfk_in','1')}catch(e){}}
function pwField(id,label,ph){return `<label>${label}</label><div class="pw"><input id="${id}" type="password" autocomplete="off" placeholder="${ph||''}"><button type="button" class="eye" data-eye="${id}" aria-label="Show password">👁</button></div>`}
function lockErr(m){let e=$('lkErr');if(!e)return;e.textContent=m;e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')}
function showLock(mode){
 lockMode=mode;let h='';
 const logo='<div class="lg"><img src="logo.jpg" alt="Kazi Farms Kitchen"></div>';
 if(mode==='setup')h=`<div class="lc"><h2>Create your login</h2><p class="sub">Set a username and password to protect this app on this device.</p><label>Username</label><input id="lkU" autocomplete="off" placeholder="e.g. your name">${pwField('lkP','Password','At least 4 characters')}${pwField('lkP2','Confirm password')}<div class="err" id="lkErr"></div><button class="primary go" id="lkGo">Create account</button></div>`;
 else if(mode==='rec')h=`<div class="lc"><h2>Save your recovery code</h2><p class="sub">If you forget your password, this code is the only way to reset it. Write it down or take a screenshot now. It will not be shown again.</p><div class="code">${esc(pendingCode)}</div><button class="primary go" id="lkGo">I saved it, continue</button></div>`;
 else if(mode==='forgot')h=`<div class="lc"><h2>Reset password</h2><p class="sub">Enter the recovery code you saved when creating your login.</p><label>Recovery code</label><input id="lkC" autocomplete="off" placeholder="XXXX-XXXX" style="text-transform:uppercase">${pwField('lkP','New password','At least 4 characters')}<div class="err" id="lkErr"></div><button class="primary go" id="lkGo">Reset password</button><button class="lnk" data-m="login">← Back to login</button></div>`;
 else if(mode==='change')h=`<div class="lc"><h2>Change password</h2>${pwField('lkO','Current password')}${pwField('lkP','New password','At least 4 characters')}${pwField('lkP2','Confirm new password')}<div class="err" id="lkErr"></div><button class="primary go" id="lkGo">Update password</button><button class="lnk" data-m="cancel">Cancel</button></div>`;
 else if(gId()){const pwf=auth?`<div class="or"><span>or log in with password</span></div><label>Username</label><input id="lkU" autocomplete="username" autocapitalize="none" value="${esc(auth.u||'')}">${pwField('lkP','Password')}<label class="rem"><input type="checkbox" id="lkR" checked>Keep me logged in on this device</label><button class="primary go" id="lkGo" style="margin-top:14px">Log in</button><button class="lnk" data-m="forgot">Forgot password?</button>`:`<button class="lnk" data-m="setup" style="margin-top:8px">Use a password instead</button>`;
  h=`<div class="lc"><h2>Welcome</h2><p class="sub">Sign in with your Gmail account to continue to Order Manager.</p><div id="gBtn" style="display:flex;justify-content:center;min-height:44px"></div><div class="err" id="lkErr"></div>${pwf}</div>`}
 else h=`<div class="lc"><h2>Welcome back</h2><p class="sub">Log in to continue to Order Manager.</p><label>Username</label><input id="lkU" autocomplete="username" autocapitalize="none" value="${esc(auth&&auth.u||'')}">${pwField('lkP','Password')}<label class="rem"><input type="checkbox" id="lkR" checked>Keep me logged in on this device</label><div class="err" id="lkErr"></div><button class="primary go" id="lkGo">Log in</button><button class="lnk" data-m="forgot">Forgot password?</button></div>`;
 $('lockBox').innerHTML=logo+h+`<div id="lockFoot">Version ${APP_VER}</div>`;$('lock').classList.add('show');document.body.style.overflow='hidden';
 if(mode==='login'&&gId())renderGoogleBtn();
 if(mode==='login'&&window.renderBioLockBtn)renderBioLockBtn();
 let f=gId()&&mode==='login'?null:$('lkU')&&!$('lkU').value?$('lkU'):($('lkP')||$('lkC')||$('lkO'));if(f&&mode!=='rec')setTimeout(()=>{try{f.focus()}catch(e){}},300);
}
function unlock(){$('lock').classList.remove('show');document.body.style.overflow='';renderAll()}
async function lockSubmit(){
 let g=id=>($(id)?$(id).value:'');
 if(lockMode==='setup'){
  let u=g('lkU').trim(),p=g('lkP'),p2=g('lkP2');
  if(u.length<2)return lockErr('Enter a username (min 2 characters).');
  if(p.length<4)return lockErr('Password must be at least 4 characters.');
  if(p!==p2)return lockErr('Passwords do not match.');
  let salt=rnd(8),code=recCode(),rs=rnd(8);
  auth={u,salt,h:await sha(salt+':'+p),rs,rh:await sha(rs+':'+code)};
  localStorage.setItem(AUTH_KEY,JSON.stringify(auth));pendingCode=code;showLock('rec');return;
 }
 if(lockMode==='rec'){pendingCode='';setIn(true,true);unlock();toast('Welcome, '+auth.u);return}
 if(lockMode==='forgot'){
  let c=g('lkC').trim().toUpperCase(),p=g('lkP');
  if(p.length<4)return lockErr('Password must be at least 4 characters.');
  if(await sha(auth.rs+':'+c)!==auth.rh)return lockErr('Recovery code is not correct.');
  auth.salt=rnd(8);auth.h=await sha(auth.salt+':'+p);localStorage.setItem(AUTH_KEY,JSON.stringify(auth));
  setIn(true,true);unlock();toast('Password reset');return;
 }
 if(lockMode==='change'){
  let o=g('lkO'),p=g('lkP'),p2=g('lkP2');
  if(await sha(auth.salt+':'+o)!==auth.h)return lockErr('Current password is not correct.');
  if(p.length<4)return lockErr('New password must be at least 4 characters.');
  if(p!==p2)return lockErr('Passwords do not match.');
  auth.salt=rnd(8);auth.h=await sha(auth.salt+':'+p);localStorage.setItem(AUTH_KEY,JSON.stringify(auth));
  unlock();toast('Password changed');return;
 }
 /* login */
 if(Date.now()<lockUntil)return lockErr('Too many attempts. Wait '+Math.ceil((lockUntil-Date.now())/1000)+' s.');
 let u=g('lkU').trim().toLowerCase(),p=g('lkP');
 if(u===auth.u.toLowerCase()&&await sha(auth.salt+':'+p)===auth.h){lockFails=0;setIn(true,$('lkR').checked);unlock();return}
 if(++lockFails>=5){lockFails=0;lockUntil=Date.now()+30000;return lockErr('Too many attempts. Try again in 30 s.')}
 lockErr('Wrong username or password.');
}
function bindLock(){
 $('lock').addEventListener('click',e=>{
  let t=e.target.closest('button');if(!t)return;
  if(t.dataset.eye){let i=$(t.dataset.eye);i.type=i.type==='password'?'text':'password';return}
  if(t.dataset.m){if(t.dataset.m==='cancel')unlock();else showLock(t.dataset.m);return}
  if(t.id==='lkGo')lockSubmit();
 });
 $('lock').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();lockSubmit()}});
}
function logout(){gTok=null;setIn(false);try{localStorage.removeItem('kfk_google')}catch(e){}try{window.google&&google.accounts.id.disableAutoSelect()}catch(e){}toggleMenu(false);showLock('login')}
const GCFG=window.KFK_CONFIG||{};
const gId=()=>(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())?'':String(GCFG.googleClientId||'').trim();
function gAllowed(e){let l=(GCFG.allowedEmails||[]).map(x=>String(x).trim().toLowerCase()).filter(Boolean);return !l.length||l.includes(String(e).toLowerCase())}
function jwtPayload(t){try{let b=String(t).split('.')[1].replace(/-/g,'+').replace(/_/g,'/');b+='='.repeat((4-b.length%4)%4);return JSON.parse(decodeURIComponent(escape(atob(b))))}catch(e){return null}}
function gUser(){return LS('kfk_google',null)}
function updateMenuUser(){let m=$('mUser');if(!m)return;let g=gUser();m.textContent=g?(g.name||g.email):(auth&&auth.u)||'Menu'}
async function onGoogleSignedIn(email,prevEmail){
 let switched=prevEmail&&lc(prevEmail)!==lc(email);
 let hasAny=hasUserData()||!!(profile&&(profile.name||profile.target))||offers.length>0;
 if(switched&&hasAny){
  let ch=await syncDlg(`<h3>Different Gmail account</h3><p>This phone still has saved data from <b>${esc(prevEmail)}</b>.<br>You logged in as <b>${esc(email)}</b>.</p><p>Start fresh so each Gmail keeps its own separate data?</p>`,
   [{t:'Start fresh for this Gmail (recommended)',cls:'primary',v:'fresh'},{t:'Keep phone data here',v:'keep'}]);
  if(ch==='fresh'){
   resetLocalUserData();
   syncMeta={on:false,rev:'',dirty:false,at:0,email:''};saveMeta();gTok=null;setSync('off','');
   try{localStorage.setItem('kfk_owner_email',email)}catch(e){}
   renderAll();
   toast('Started fresh for '+email);
   cloudOffer();
   return;
  }
 }
 try{localStorage.setItem('kfk_owner_email',email)}catch(e){}
 cloudBoot();cloudOffer();
}
function handleGoogle(resp){
 let c=jwtPayload(resp&&resp.credential);
 if(!c||c.aud!==gId()||!/accounts\.google\.com$/.test(c.iss||'')||c.exp*1000<Date.now()-60000)return lockErr('Google sign-in failed. Please try again.');
 if(!c.email||c.email_verified===false)return lockErr('Your Google email is not verified.');
 if(!gAllowed(c.email))return lockErr(c.email+' is not allowed to use this app.');
 let prevEmail='';try{prevEmail=localStorage.getItem('kfk_owner_email')||syncMeta.email||''}catch(e){}
 gTok=null;
 try{localStorage.setItem('kfk_google',JSON.stringify({email:c.email,name:c.name||'',pic:c.picture||''}))}catch(e){}
 setIn(true,true);unlock();updateMenuUser();toast('Welcome, '+(c.given_name||c.email));
 onGoogleSignedIn(c.email,prevEmail);
}
function loadGsi(cb){
 if(window.google&&google.accounts&&google.accounts.id)return cb(true);
 let old=document.getElementById('gsi');if(old)old.remove();
 let s=document.createElement('script');s.id='gsi';s.src='https://accounts.google.com/gsi/client';s.async=true;
 s.onload=()=>cb(true);s.onerror=()=>{s.remove();cb(false)};document.head.appendChild(s);
}
function renderGoogleBtn(id){
 id=id||'gBtn';let el=$(id);if(!el)return;
 loadGsi(ok=>{
  el=$(id);if(!el)return;
  if(!ok||!window.google){el.innerHTML='<div class="sub" style="text-align:center;margin:0">Google sign-in needs an internet connection.</div>';return}
  google.accounts.id.initialize({client_id:gId(),callback:handleGoogle,auto_select:false,cancel_on_tap_outside:true});
  google.accounts.id.renderButton(el,{theme:'outline',size:'large',shape:'pill',text:'continue_with',logo_alignment:'left',width:Math.min(300,el.offsetWidth||300)});
 });
}
const APP_VER='v29';
function addMenuAuth(){
 let m=$('menu');m.insertAdjacentHTML('beforeend',`<div class="mfoot"><button data-act="pw"><span>🔑</span>Change Password</button><button data-act="out"><span>🚪</span>Log out</button><div style="padding:10px 18px;font-size:12px;color:var(--muted)">App version ${APP_VER}</div></div>`);
 m.querySelectorAll('button[data-act]').forEach(b=>b.onclick=()=>{b.dataset.act==='out'?logout():(toggleMenu(false),showLock('change'))});
 updateMenuUser();
 if(gUser()&&!auth){let pw=m.querySelector('button[data-act=pw]');if(pw)pw.remove()}
}
bindLock();
if(!isIn())showLock(gId()||auth?'login':'setup');else $('lock').classList.remove('show');

init();
if(gUser()&&!localStorage.getItem('kfk_owner_email'))try{localStorage.setItem('kfk_owner_email',gUser().email)}catch(e){}
cloudBoot();if(isIn())cloudOffer();

window.__kfkReady=true;window.__kfkShowPage=showPage;window.__kfkToggleMenu=toggleMenu;window.__kfkCurrentPage=()=>currentPage;

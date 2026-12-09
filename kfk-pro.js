/* ================= KFK Pro Module: Credit, Thermal POS/PDF Print, Batch/Expiry, Bilingual ================= */
(function(){
'use strict';

/* ---------- 1. Shop Credit Limit & Due Age Engine ---------- */
window.shopDueAgeDays=(name,excludeId)=>{
 let k=lc(name),s=findShop(name);if(!s)return 0;
 let bal=balanceOf(name,excludeId);if(bal<=0.009)return 0;
 let paid=payments.filter(p=>lc(p.shop)===k&&!(excludeId&&p.orderId===excludeId)).reduce((a,p)=>a+num(p.amount),0);
 let rem=paid,open=num(s.opening);
 if(open>0){if(rem>=open)rem-=open;else rem=0;}
 let os=orders.filter(o=>lc(o.shop)===k&&o.id!==excludeId&&o.total>0).sort((a,b)=>(a.date||'').localeCompare(b.date||'')||a.id-b.id);
 let oldestDate='';
 for(let o of os){
  if(rem>=o.total){rem-=o.total;}
  else{oldestDate=o.date||today();break;}
 }
 if(!oldestDate)oldestDate=os.length?(os[0].date||today()):today();
 let ms=new Date(today()+'T12:00:00').getTime()-new Date(oldestDate+'T12:00:00').getTime();
 return Math.max(0,Math.floor(ms/86400000));
};

window.checkCreditStatus=(name,extraTotal,excludeId)=>{
 let s=findShop(name);
 let bal=name?balanceOf(name,excludeId):0;
 let limit=s?num(s.creditLimit):0;
 let maxDays=s?num(s.creditDays):0;
 let ageDays=name?window.shopDueAgeDays(name,excludeId):0;
 let projected=Math.round((bal+num(extraTotal))*100)/100;
 let overLimit=limit>0&&projected>limit+0.009;
 let nearLimit=!overLimit&&limit>0&&projected>=limit*0.8;
 let overAge=maxDays>0&&bal>0.009&&ageDays>maxDays;
 return{bal,projected,limit,maxDays,ageDays,overLimit,nearLimit,overAge,block:!!profile.creditBlock};
};

window.creditBadgeHtml=(name,extraTotal,excludeId)=>{
 let c=window.checkCreditStatus(name,extraTotal||0,excludeId);
 let out='';
 if(c.overLimit)out+=`<span class="chip due">⚠ Over Limit (${money(c.projected)} / ${money(c.limit)})</span>`;
 else if(c.nearLimit)out+=`<span class="chip st-Pending">⚠ Near Limit (${money(c.projected)} / ${money(c.limit)})</span>`;
 else if(c.limit>0)out+=`<span class="chip gray">Limit ${money(c.limit)}</span>`;
 if(c.overAge)out+=`<span class="chip due">⚠ Due ${c.ageDays}d (Max ${c.maxDays}d)</span>`;
 else if(c.maxDays>0&&c.bal>0.009)out+=`<span class="chip gray">Due ${c.ageDays}/${c.maxDays}d</span>`;
 return out;
};

window.creditSaveGuard=(name,netTotal,paidNow,excludeId)=>{
 let c=window.checkCreditStatus(name,num(netTotal)-num(paidNow),excludeId);
 if(!c.overLimit&&!c.overAge)return true;
 let msgs=[];
 if(c.overLimit)msgs.push(`Credit Limit exceeded: Balance will be ${money(c.projected)} (Limit: ${money(c.limit)})`);
 if(c.overAge)msgs.push(`Due Age exceeded: Oldest due is ${c.ageDays} days old (Max allowed: ${c.maxDays} days)`);
 if(c.block){
  alert('Order blocked by Credit Policy:\n\n• '+msgs.join('\n• '));
  return false;
 }
 return confirm('Credit Alert:\n\n• '+msgs.join('\n• ')+'\n\nSave this order anyway?');
};

/* ---------- 2. Bluetooth Thermal POS Printer (58mm/80mm) & PDF Print ---------- */
let btDev=null,btChar=null,btName='';
const POS_SVCS=[
 '000018f0-0000-1000-8000-00805f9b34fb',
 'e7810a71-73ae-499d-8c15-faa9aef0c3f2',
 '49535343-fe7d-4ae5-8fa9-9fafd205e455',
 '0000ffe0-0000-1000-8000-00805f9b34fb',
 '0000ff00-0000-1000-8000-00805f9b34fb'
];

function posClean(s){
 return String(s??'')
  .replace(/৳/g,'Tk ')
  .replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d))
  .replace(/[^\x20-\x7E\n]/g,' ')
  .replace(/ +/g,' ')
  .trim();
}
function posPad(l,r,w){
 l=posClean(l);r=posClean(r);
 let sp=Math.max(1,w-l.length-r.length);
 if(l.length+r.length+1>w)l=l.slice(0,Math.max(4,w-r.length-1));
 return l+' '.repeat(Math.max(1,w-l.length-r.length))+r;
}
function escPosBytes(lines,w){
 const out=[0x1B,0x40]; // ESC @ init
 const pushStr=s=>{
  for(let i=0;i<s.length;i++){
   let c=s.charCodeAt(i);
   out.push(c<128?c:63);
  }
 };
 lines.forEach(ln=>{
  if(ln.align==='c')out.push(0x1B,0x61,1);
  else if(ln.align==='r')out.push(0x1B,0x61,2);
  else out.push(0x1B,0x61,0);
  if(ln.bold)out.push(0x1B,0x45,1);else out.push(0x1B,0x45,0);
  if(ln.big)out.push(0x1D,0x21,0x11);else out.push(0x1D,0x21,0x00);
  pushStr((ln.text||'')+'\n');
 });
 out.push(0x1B,0x61,0,0x1B,0x45,0,0x1D,0x21,0x00);
 out.push(0x0A,0x0A,0x0A,0x1D,0x56,0x42,0x00); // Feed & partial cut
 return new Uint8Array(out);
}

async function ensureBtChar(){
 if(btDev&&btDev.gatt&&btDev.gatt.connected&&btChar)return btChar;
 if(!navigator.bluetooth)throw new Error('Bluetooth printing works in Chrome / Edge over HTTPS on Bluetooth-enabled devices.');
 if(!btDev){
  btDev=await navigator.bluetooth.requestDevice({
   acceptAllDevices:true,
   optionalServices:POS_SVCS
  });
  btName=btDev.name||'Thermal Printer';
 }
 let srv=await btDev.gatt.connect();
 let svcs=await srv.getPrimaryServices();
 for(let sv of svcs){
  let chars=await sv.getCharacteristics();
  for(let ch of chars){
   if(ch.properties&&(ch.properties.writeWithoutResponse||ch.properties.write)){
    btChar=ch;return ch;
   }
  }
 }
 throw new Error('No writable POS printer channel found on this Bluetooth device.');
}

async function sendBtBytes(u8){
 let ch=await ensureBtChar();
 let chunk=100;
 for(let i=0;i<u8.length;i+=chunk){
  let slice=u8.slice(i,i+chunk);
  if(ch.properties.writeWithoutResponse&&ch.writeValueWithoutResponse)await ch.writeValueWithoutResponse(slice);
  else await ch.writeValue(slice);
 }
}

function updateBtStatus(msg){
 let el=$('btPrintInfo');
 if(el)el.textContent=msg||(btName?('Connected: '+btName):'Supports 58mm/80mm BLE thermal printers & PDF invoice printing.');
}

window.pairBtPrinter=async()=>{
 try{
  btDev=null;btChar=null;
  updateBtStatus('Searching Bluetooth printers...');
  await ensureBtChar();
  updateBtStatus('Paired ✔ '+btName);
  toast('Printer connected: '+btName);
 }catch(e){
  updateBtStatus(e&&e.message?e.message:'Bluetooth pairing cancelled');
  toast(e&&e.message?e.message:'Pairing cancelled');
 }
};

window.btTestPrint=async()=>{
 let w=num(profile.printWidth)===80?48:32,dash='-'.repeat(w);
 try{
  let bytes=escPosBytes([
   {align:'c',bold:true,big:true,text:'KAZI FARMS KITCHEN'},
   {align:'c',text:'Thermal Printer Test OK'},
   {text:dash},
   {text:posPad('Paper Width',w===48?'80mm (48 col)':'58mm (32 col)',w)},
   {text:posPad('Date',fmtDate(today()),w)},
   {text:dash},
   {align:'c',text:'Thank you!'}
  ],w);
  await sendBtBytes(bytes);
  updateBtStatus('Test print sent to '+(btName||'Printer'));
  toast('Test receipt printed ✔');
 }catch(e){
  updateBtStatus(e&&e.message?e.message:'Print failed');
  toast(e&&e.message?e.message:'Bluetooth printer not ready');
 }
};

window.printBtOrder=async id=>{
 let o=orders.find(x=>x.id===id);if(!o)return;
 let w=num(profile.printWidth)===80?48:32,dash='-'.repeat(w);
 let t=billTotals(o),co=posClean(profile.company||'KAZI FARMS KITCHEN');
 let L=[
  {align:'c',bold:true,big:false,text:co.toUpperCase()},
  {align:'c',text:'SALES INVOICE'},
  {text:dash},
  {text:posPad('Bill #'+posClean(o.no||'-'),fmtDate(o.date),w)},
  {bold:true,text:'Shop: '+posClean(o.shop)},
 ];
 if(o.address)L.push({text:posClean(o.address).slice(0,w)});
 if(o.phone)L.push({text:'Tel: '+posClean(o.phone)});
 L.push({text:dash});
 let saleRet=(o.items||[]).filter(i=>i.type!=='free');
 saleRet.forEach(i=>{
  let nm=posClean(i.name)+(i.type==='return'?' (RET)':'');
  L.push({text:nm.slice(0,w)});
  L.push({text:posPad('  '+i.qty+' x '+Math.round(i.price),'Tk '+Math.round(i.total),w)});
 });
 L.push({text:dash});
 if(o.discount){
  L.push({text:posPad('Subtotal','Tk '+Math.round(o.subtotal),w)});
  L.push({text:posPad('Discount','-Tk '+Math.round(o.discount),w)});
 }
 L.push({bold:true,text:posPad('NET TOTAL','Tk '+Math.round(o.total),w)});
 if(!orderOnly()){
  if(t.prev)L.push({text:posPad('Prev Due','Tk '+Math.round(t.prev),w)});
  if(t.paid)L.push({text:posPad('Paid Now','Tk '+Math.round(t.paid),w)});
  L.push({bold:true,text:posPad('BALANCE DUE','Tk '+Math.round(t.balance),w)});
 }
 let fr=(o.items||[]).filter(i=>i.type==='free');
 if(fr.length){
  L.push({text:dash},{bold:true,text:'FREE ITEMS:'});
  fr.forEach(i=>L.push({text:posPad(posClean(i.name),'x'+i.qty,w)}));
 }
 L.push({text:dash});
 if(profile.name)L.push({align:'c',text:'SR: '+posClean(profile.name)});
 L.push({align:'c',text:'Thank you for your business!'});
 try{
  await sendBtBytes(escPosBytes(L,w));
  toast('Printed on '+(btName||'Bluetooth POS')+' ✔');
 }catch(e){
  toast(e&&e.message?e.message:'Bluetooth print failed');
 }
};

window.printPdfOrder=id=>{
 let o=orders.find(x=>x.id===id);if(!o)return;
 let pa=$('kfkPrintArea');if(!pa)return;
 let t=billTotals(o),co=profile.company||'Kazi Farms Kitchen';
 let pay=(o.items||[]).filter(i=>i.type!=='free'),fr=(o.items||[]).filter(i=>i.type==='free');
 pa.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #111;padding-bottom:8px;margin-bottom:8px">
  <div><h2>${esc(co)}</h2><div class="pr-meta">${esc(profile.name||'')}${profile.phone?' · '+esc(profile.phone):''}</div></div>
  <div style="text-align:right"><b>INVOICE ${o.no?'#'+esc(o.no):''}</b><div class="pr-meta">Date: ${fmtDate(o.date)} · ${esc(o.ordType==='primary'?'Primary':'Secondary')}</div></div>
 </div>
 <div style="margin-bottom:8px"><b>${esc(o.shop)}</b><div class="pr-meta">${esc(o.address||'')}${o.phone?' · '+esc(o.phone):''} · Road: ${esc(roadName(oroad(o)))}</div></div>
 <table><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Total</th></tr>
 ${pay.map(i=>`<tr><td>${esc(i.name)}${i.type==='return'?' (Return)':''}</td><td>${i.qty}</td><td>${money(i.price)}</td><td>${money(i.total)}</td></tr>`).join('')}
 </table>
 ${fr.length?`<div style="margin:6px 0;font-size:11.5px"><b>Free Items:</b> ${fr.map(i=>esc(i.name)+' × '+i.qty).join(', ')}</div>`:''}
 <div class="pr-tot">
  <div class="pr-row"><span>Subtotal</span><span>${money(o.subtotal)}</span></div>
  ${o.discount?`<div class="pr-row"><span>Discount${o.discPct?' ('+o.discPct+'%)':''}</span><span>-${money(o.discount)}</span></div>`:''}
  <div class="pr-row big"><span>Net Total</span><span>${money(o.total)}</span></div>
  ${!orderOnly()?`<div class="pr-row"><span>Previous Due</span><span>${money(t.prev)}</span></div><div class="pr-row"><span>Paid</span><span>${money(t.paid)}</span></div><div class="pr-row big"><span>Balance Due</span><span>${money(t.balance)}</span></div>`:''}
 </div>
 <div class="pr-foot"><span>Customer Signature</span><span>SR / Authorized Signature</span></div>`;
 setTimeout(()=>window.print(),80);
};

window.printChallanPdf=(d,r)=>{
 d=d||today();r=(r!==undefined&&r!==null)?String(r):'all';
 let pa=$('kfkPrintArea');if(!pa)return;
 let list=orders.filter(o=>o.date===d&&(r==='all'||String(oroad(o))===r));
 let pm={};
 list.forEach(o=>(o.items||[]).forEach(i=>{
  let k=lc(i.name);pm[k]??={name:i.name,sale:0,free:0,ret:0,val:0};
  if(i.type==='free')pm[k].free+=num(i.qty);
  else if(i.type==='return'){pm[k].ret+=num(i.qty);pm[k].val+=num(i.total);}
  else{pm[k].sale+=num(i.qty);pm[k].val+=num(i.total);}
 }));
 let rows=Object.values(pm).sort((a,b)=>a.name.localeCompare(b.name));
 let netVal=list.reduce((a,o)=>a+o.total,0);
 pa.innerHTML=`<div style="border-bottom:2px solid #111;padding-bottom:6px;margin-bottom:8px"><h2>${esc(profile.company||'Kazi Farms Kitchen')} — Delivery Challan</h2><div class="pr-meta">Date: ${fmtDate(d)} · ${esc(r==='all'?'All Roads':roadName(Number(r)))} · Orders: ${list.length} · SR: ${esc(profile.name||'-')}</div></div>
 <table><tr><th>Product</th><th>Sale</th><th>Free</th><th>Ret</th><th>Net</th><th>Value</th></tr>
 ${rows.map(x=>`<tr><td>${esc(x.name)}</td><td>${x.sale}</td><td>${x.free||0}</td><td>${x.ret||0}</td><td><b>${x.sale+x.free-x.ret}</b></td><td>${money(x.val)}</td></tr>`).join('')}
 </table>
 <div class="pr-tot"><div class="pr-row big"><span>Net Dispatch Value</span><span>${money(netVal)}</span></div></div>
 <div class="pr-foot"><span>Store Keeper</span><span>Van Driver / SR</span></div>`;
 setTimeout(()=>window.print(),80);
};

window.openPrintModal=id=>{
 let o=orders.find(x=>x.id===id);if(!o)return;
 showModal(`<h3>🖨️ Print / PDF Bill</h3>
 <p class="muted"><b>${esc(o.shop)}</b> · ${fmtDate(o.date)} · ${money(o.total)}</p>
 <div class="actions" style="flex-direction:column;gap:8px;margin-top:12px">
  <button type="button" class="primary" style="width:100%" onclick="printPdfOrder(${id})">📄 Save PDF / System Print</button>
  <button type="button" class="secondary" style="width:100%" onclick="printBtOrder(${id})">🔵 Bluetooth Thermal Print (${num(profile.printWidth)===80?'80mm':'58mm'})</button>
  <button type="button" class="secondary" style="width:100%" data-x>Close</button>
 </div>`);
};

/* ---------- 3. Stock Batch & Expiry Date Engine ---------- */
window.stkActiveBatches=(loc,k)=>{
 let S=stkGet(),cur=stkQ(loc,k);
 if(cur<=0)return[];
 let es=stock.ledger.filter(e=>e.k===k&&(loc==='all'||e.loc===loc)&&e.q>0&&(e.batch||e.exp)).sort((a,b)=>b.ts-a.ts);
 let rem=cur,out=[],tMs=new Date(today()+'T12:00:00').getTime();
 for(let e of es){
  if(rem<=0)break;
  let take=Math.min(rem,num(e.q));
  rem-=take;
  let days=e.exp?Math.ceil((new Date(e.exp+'T12:00:00').getTime()-tMs)/86400000):null;
  out.push({loc:e.loc,batch:e.batch||'',exp:e.exp||'',qty:take,days,date:e.date});
 }
 return out;
};

window.stkExpirySummary=(loc)=>{
 loc=loc||'all';
 let S=stkGet(),list=[];
 S.keys.forEach(k=>{
  let bs=window.stkActiveBatches(loc,k);
  bs.forEach(b=>{
   if(b.days!=null&&b.days<=30)list.push(Object.assign({k,name:stkName(k)},b));
  });
 });
 list.sort((a,b)=>a.days-b.days);
 return list;
};

/* ---------- 4. 1-Click বাংলা ↔ English Language Switcher ---------- */
const LANG_KEY='kfk_lang';
window.getLang=()=>localStorage.getItem(LANG_KEY)==='bn'?'bn':'en';

const BN_DICT={
 'Home':'হোম',
 'Order':'অর্ডার',
 'New Order':'নতুন অর্ডার',
 'Edit Order':'অর্ডার এডিট',
 'Product Catalog':'প্রোডাক্ট ক্যাটালগ',
 'Product List':'প্রোডাক্ট লিস্ট',
 'Stock':'স্টক',
 'Route Checklist':'রুট চেকলিস্ট',
 'Route Checklist (PJP)':'রুট চেকলিস্ট (PJP)',
 'Attendance':'হাজিরা',
 'Dashboard':'ড্যাশবোর্ড',
 'Orders':'অর্ডার সমূহ',
 'Orders & Delivery':'অর্ডার ও ডেলিভারি',
 'Dues & Collection':'বাকি ও কালেকশন',
 'Dues':'বাকি',
 'Reports':'রিপোর্ট',
 'Shops':'দোকান সমূহ',
 'Products & Prices':'প্রোডাক্ট ও দাম',
 'Bin':'বিন',
 'Profile':'প্রোফাইল',
 'More':'আরো',
 'Create New Order':'নতুন অর্ডার তৈরি',
 'Secondary (Outlet)':'সেকেন্ডারি (দোকান)',
 'Primary (Company)':'প্রাইমারি (কোম্পানি)',
 'Date':'তারিখ',
 'Order No.':'অর্ডার নং',
 'Road':'রুট / রোড',
 'Shop Name':'দোকানের নাম',
 'Shop Address':'দোকানের ঠিকানা',
 'Mobile (optional)':'মোবাইল (ঐচ্ছিক)',
 'Add Products':'পণ্য যোগ করুন',
 'Open product list →':'প্রোডাক্ট লিস্ট খুলুন →',
 'Free item / Return / type manually':'ফ্রি / রিটার্ন / হাতে লিখুন',
 'Sale':'বিক্রয়',
 'Free item':'ফ্রি পণ্য',
 'Return / Damage':'রিটার্ন / নষ্ট',
 'Return Reason':'রিটার্নের কারণ',
 'Search / select product':'পণ্য খুঁজুন / বাছাই করুন',
 'Quantity':'পরিমাণ',
 'Trade Price (৳)':'ট্রেড মূল্য (৳)',
 'Line Total':'মোট মূল্য',
 '+ Add to Order':'+ অর্ডারে যোগ করুন',
 'Subtotal':'সাবটোটাল',
 'Discount / Commission (%)':'ডিসকাউন্ট / কমিশন (%)',
 'Grand Total':'সর্বমোট',
 'Collected now / Advance (৳)':'নগদ জমা / অগ্রিম (৳)',
 'Previous due':'পূর্বের বাকি',
 'Balance due after this order':'অর্ডার শেষে মোট বাকি',
 'Order Status':'অর্ডার স্ট্যাটাস',
 'Note (optional)':'নোট (ঐচ্ছিক)',
 'Save Order':'অর্ডার সেভ করুন',
 'Update Order':'অর্ডার আপডেট করুন',
 'Cancel editing':'এডিট বাতিল',
 'My Route':'আমার রুট',
 'My Shops':'আমার দোকান',
 'PJP, Check-in & audit':'PJP, চেক-ইন ও অডিট',
 'Outlets, GPS & assets':'দোকান, GPS ও ফ্রিজার',
 "Today's orders":'আজকের অর্ডার',
 "Today's sales":'আজকের বিক্রয়',
 'Strike Rate':'স্ট্রাইক রেট',
 'Visits / Tgt':'ভিজিট / টার্গেট',
 'Drop / LPC':'ড্রপ / LPC',
 'Set Target':'টার্গেট দিন',
 '🎯 Monthly Sales Target':'🎯 মাসিক বিক্রয় টার্গেট',
 '🚚 Van Load / Challan':'🚚 ভ্যান লোড / চালান',
 '📋 EOD Supervisor Report':'📋 EOD সুপারভাইজার রিপোর্ট',
 '🕘 Day not started':'🕘 আজকের ডিউটি শুরু হয়নি',
 '▶ Day In':'▶ ডে-ইন (শুরু)',
 'Skip':'স্কিপ',
 '📋 EOD':'📋 EOD',
 '🕘 Daily Duty':'🕘 দৈনিক ডিউটি',
 '💼 TA / DA':'💼 TA / DA খরচ',
 '📊 Report':'📊 রিপোর্ট',
 "Today's Attendance":'আজকের হাজিরা',
 '📷 Capture Selfie (optional)':'📷 সেলফি তুলুন (ঐচ্ছিক)',
 'Skip Day In':'ডে-ইন স্কিপ',
 '🏁 Day Out':'🏁 ডে-আউট (শেষ)',
 "Today's Work Summary":'আজকের কাজের সারাংশ',
 '📋 Full EOD Report':'📋 পূর্ণ EOD রিপোর্ট',
 'Share WhatsApp':'হোয়াটসঅ্যাপ শেয়ার',
 'TA / DA & Field Expense':'TA / DA ও ফিল্ড খরচ',
 'Expense Type':'খরচের ধরন',
 'Amount (৳)':'টাকা (৳)',
 'Distance (KM)':'দূরত্ব (কিমি)',
 'Claim Status':'ক্লেইম স্ট্যাটাস',
 'Route / Purpose Note':'রুট / বিবরণ',
 '+ Save TA/DA Bill':'+ TA/DA বিল সেভ করুন',
 'Share Report':'রিপোর্ট শেয়ার',
 'Monthly Attendance Report':'মাসিক হাজিরা রিপোর্ট',
 'Excel: Attendance & TA/DA':'এক্সেল: হাজিরা ও TA/DA',
 'WhatsApp Report':'হোয়াটসঅ্যাপ রিপোর্ট',
 'Daily Attendance History':'দৈনিক হাজিরার ইতিহাস',
 '🏪 Outlets':'🏪 দোকান',
 '➕ Add / Edit':'➕ যোগ / এডিট',
 '🗺️ Routes':'🗺️ রুট ও PJP',
 '❄️ Assets':'❄️ ফ্রিজার',
 'Create New Outlet':'নতুন দোকান তৈরি',
 'Outlet / Shop Name':'দোকানের নাম',
 'Owner Name':'মালিকের নাম',
 'Mobile Number':'মোবাইল নম্বর',
 'Road / Route':'রুট / এলাকা',
 'Visit Sequence #':'ভিজিট ক্রম #',
 'Outlet Category':'দোকানের ক্যাটাগরি',
 'Outlet Type':'দোকানের ধরন',
 'Freezer Asset':'ফ্রিজার অ্যাসেট',
 'Asset ID / Size':'ফ্রিজার আইডি / সাইজ',
 'Opening due (৳, optional)':'পূর্বের বাকি (৳, ঐচ্ছিক)',
 'Credit Limit (৳, optional)':'ক্রেডিট লিমিট (৳, ঐচ্ছিক)',
 'Max Credit Days':'সর্বোচ্চ বাকি দিন',
 '📍 Pin GPS Location':'📍 GPS লোকেশন পিন',
 'Save Outlet':'দোকান সেভ করুন',
 'Update Outlet':'দোকান আপডেট করুন',
 'Cancel':'বাতিল',
 'Sales Routes & PJP':'সেলস রুট ও PJP',
 '+ Add Route':'+ নতুন রুট',
 'Asset & Freezer Registry':'ফ্রিজার অ্যাসেট রেজিস্ট্রি',
 'Stock In':'স্টক ইন',
 'Load Van':'ভ্যানে লোড',
 'Return to WH':'ওয়্যারহাউজে ফেরত',
 'Opening / Count':'ওপেনিং / গণনা',
 'Adjust':'সমন্বয় (Adjust)',
 'Day Report':'দিনের রিপোর্ট',
 'History':'ইতিহাস',
 'Settings':'সেটিংস',
 'Target vs. Achievements':'টার্গেট বনাম অর্জন',
 'Invoice':'ইনভয়েস',
 'Delivered':'ডেলিভারি',
 'Total Outlets':'মোট দোকান',
 'Total Memo':'মোট মেমো',
 'Performance Leaderboard':'পারফরম্যান্স লিডারবোর্ড',
 'Monthly Target':'মাসিক টার্গেট',
 "Today's Sales":'আজকের বিক্রয়',
 'Last 7 Days':'গত ৭ দিন',
 "This Month's Sales":'চলতি মাসের বিক্রয়',
 "This Month's Orders":'চলতি মাসের অর্ডার',
 'Collected (Month)':'আদায় (এই মাস)',
 'Total Outstanding Due':'মোট বকেয়া',
 'Collect Payment / Advance':'টাকা আদায় / অগ্রিম',
 'Total Outstanding':'মোট বকেয়া',
 'Shops with Due':'বাকি থাকা দোকান',
 'Shops with Due / Advance':'দোকানের বাকি / অগ্রিম',
 'Payment History':'পেমেন্ট ইতিহাস',
 'Save Payment':'পেমেন্ট সেভ করুন',
 'Sales & Return Report':'বিক্রয় ও রিটার্ন রিপোর্ট',
 'Summary by Road':'রুট অনুযায়ী সারসংক্ষেপ',
 'Summary by Product':'পণ্য অনুযায়ী সারসংক্ষেপ',
 'Summary by Shop':'দোকান অনুযায়ী সারসংক্ষেপ',
 'Add Product':'নতুন পণ্য যোগ',
 'Product List & Prices':'পণ্যের তালিকা ও দাম',
 'Save Product':'পণ্য সেভ করুন',
 'Account, Role & Targets':'অ্যাকাউন্ট, পদবী ও টার্গেট',
 'Save Account & Targets':'অ্যাকাউন্ট ও টার্গেট সেভ',
 'Security & Permissions':'নিরাপত্তা ও অনুমতি',
 'Language & Thermal Printer':'ভাষা ও থার্মাল প্রিন্টার',
 'App Language':'অ্যাপের ভাষা',
 'Thermal Paper Width':'প্রিন্টারের কাগজের মাপ',
 '🔵 Pair Bluetooth Printer':'🔵 ব্লুটুথ প্রিন্টার পেয়ার',
 '🖨️ Test Print':'🖨️ টেস্ট প্রিন্ট',
 'Promotions & Trade Offers':'প্রমোশন ও ট্রেড অফার',
 'Add Promotion':'প্রমোশন যোগ করুন',
 'Data & Backup':'ডেটা ও ব্যাকআপ',
 'Backup Data':'ব্যাকআপ নিন',
 'Restore Backup':'ব্যাকআপ রিস্টোর',
 'Data Summary':'ডেটা সারসংক্ষেপ',
 'Performance:':'পারফরম্যান্স:',
 'More:':'আরো অপশন:',
 'Share App':'অ্যাপ শেয়ার',
 '📍 Nearby':'📍 কাছাকাছি',
 '📍 Nearest':'📍 কাছাকাছি',
 '⚡ Auto Seq':'⚡ অটো ক্রম',
 '🗺️ Map':'🗺️ ম্যাপ',
 '🚚 Challan':'🚚 চালান',
 '🚚 Van Challan':'🚚 ভ্যান চালান',
 '📋 EOD Report':'📋 EOD রিপোর্ট',
 'Review order →':'অর্ডার দেখুন →',
 'Change Password':'পাসওয়ার্ড পরিবর্তন',
 'Log out':'লগ আউট',
 'Total Sales':'মোট বিক্রয়',
 'Delivered Sales':'ডেলিভারি বিক্রয়',
 'Shops Covered':'কভার করা দোকান',
 'Discounts Given':'মোট ডিসকাউন্ট',
 'Returns / Damage':'রিটার্ন / নষ্ট',
 '🖨️ Print / PDF Bill':'🖨️ প্রিন্ট / PDF বিল',
 '📄 Save PDF / System Print':'📄 PDF সেভ / প্রিন্ট',
 'Close':'বন্ধ করুন',
 'Batch No (optional)':'ব্যাচ নং (ঐচ্ছিক)',
 'Expiry Date (optional)':'মেয়াদ উত্তীর্ণ তারিখ (ঐচ্ছিক)',
 '⏰ Expiring':'⏰ মেয়াদোত্তীর্ণ',
 'Warehouse':'ওয়্যারহাউজ',
 'Van':'ভ্যান',
 'Return to Warehouse':'ওয়্যারহাউজে ফেরত',
 'Opening / Stock Count':'ওপেনিং / স্টক গণনা',
 'Adjust Stock':'স্টক সমন্বয়',
 'Add to list':'তালিকায় যোগ করুন',
 'Save stock in':'স্টক ইন সেভ',
 'Load to van':'ভ্যানে লোড করুন',
 'Save count':'গণনা সেভ',
 'Save adjustment':'সমন্বয় সেভ',
 '🔄 Check Update':'🔄 আপডেট চেক'
};

const ORIG_TEXT=new WeakMap();
const ORIG_PH=new WeakMap();

function translateTextNode(nd,toBn){
 if(!nd||nd.nodeType!==3)return;
 let raw=nd.nodeValue;if(!raw||!raw.trim())return;
 if(!ORIG_TEXT.has(nd))ORIG_TEXT.set(nd,raw);
 let en=ORIG_TEXT.get(nd);
 if(!toBn){nd.nodeValue=en;return;}
 let m=en.match(/^(\s*)(.*?)(\s*)$/);if(!m)return;
 let tr=BN_DICT[m[2]];
 if(tr)nd.nodeValue=m[1]+tr+m[3];
}

window.applyLang=()=>{
 let toBn=window.getLang()==='bn';
 let lb=$('langBtn');if(lb)lb.textContent=toBn?'EN':'বাংলা';
 let pl=$('pLang');if(pl&&pl.value!==window.getLang())pl.value=window.getLang();
 document.documentElement.lang=toBn?'bn':'en';
 let roots=[$('pageTitle'),$('menu'),$('bnav'),$('cartbar'),$('mdl'),$('stkSheet'),document.querySelector('main')].filter(Boolean);
 roots.forEach(rt=>{
  let w=document.createTreeWalker(rt,NodeFilter.SHOW_TEXT,null);
  let nd;while((nd=w.nextNode())){
   let p=nd.parentElement;if(!p)continue;
   if(['SCRIPT','STYLE','TEXTAREA'].includes(p.tagName))continue;
   if(p.classList&&(p.classList.contains('sfa-link-name')||p.classList.contains('sfa-pre')))continue;
   translateTextNode(nd,toBn);
  }
  rt.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(inp=>{
   if(!ORIG_PH.has(inp))ORIG_PH.set(inp,inp.getAttribute('placeholder')||'');
   let en=ORIG_PH.get(inp);
   inp.setAttribute('placeholder',toBn?(BN_DICT[en]||en):en);
  });
 });
};

window.setLang=l=>{
 localStorage.setItem(LANG_KEY,l==='bn'?'bn':'en');
 window.applyLang();
};
window.toggleLang=()=>{
 window.setLang(window.getLang()==='bn'?'en':'bn');
 toast(window.getLang()==='bn'?'বাংলা ভাষা চালু হয়েছে':'English language enabled');
};

/* ---------- 5. Live App Update Bar & Version Checker ---------- */
const REMOTE_VER_URL='https://robychow4242-boop.github.io/Kazi-Farms-Ltd.-Ind/version.json';
const RELEASE_URL='https://github.com/robychow4242-boop/Kazi-Farms-Ltd.-Ind/releases/latest';
let pendingUpd=null,updDismissed=false,lastUpdCheck=0;

function getBuildMeta(){
 return window.__kfkBuildInfo||{buildId:'',builtAt:'',isNative:false};
}

function updateAppVerInfo(){
 let el=$('appVerInfo');if(!el)return;
 let m=getBuildMeta(),bn=window.getLang()==='bn';
 let dt=m.builtAt?new Date(m.builtAt).toLocaleDateString(bn?'bn-BD':'en-GB',{day:'numeric',month:'short'}):'';
 el.textContent=(bn?'ভার্সন: ':'Version: ')+(m.buildId||'web')+(dt?' · '+dt:'');
}

function renderMenuUpdate(){
 let slot=$('menuUpdSlot');if(!slot)return;
 let bn=window.getLang()==='bn',m=getBuildMeta(),has=!!pendingUpd;
 let title=has?(bn?'নতুন আপডেট রেডি!':'New Update Ready!'):(bn?'অ্যাপ আপডেট':'Update App');
 let sub=has
  ?(m.isNative?(bn?'নতুন APK ডাউনলোড করুন':'Tap to get latest APK'):(bn?'ট্যাপ করে নতুন ভার্সন নিন':'Tap to update now'))
  :(bn?'ভার্সন '+(m.buildId||'web'):'Version '+(m.buildId||'web'));
 let pill=has?(bn?'আপডেট':'NEW'):(bn?'চেক':'Check');
 slot.innerHTML=`<button type="button" id="menuUpdBtn" class="menu-upd-row${has?' has-upd':''}"><i>${has?'✨':'🔄'}</i><span class="mu-tx">${title}<small>${esc(sub)}</small></span><span class="mu-pill">${pill}</span></button>`;
 $('menuUpdBtn').onclick=async()=>{
  if(pendingUpd){
   if(m.isNative){
    let a=document.createElement('a');a.href=RELEASE_URL;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
   }else{
    await window.applyAppUpdate();
   }
  }else{
   let p=slot.querySelector('.mu-pill');if(p)p.textContent=bn?'চেকিং…':'Checking…';
   await window.checkAppUpdate(true);
   renderMenuUpdate();
  }
 };
}
window.renderMenuUpdate=renderMenuUpdate;

function renderUpdateBar(){
 let bar=$('updBanner');
 if(bar){
  if(!pendingUpd||updDismissed){bar.style.display='none';}
  else{
   let bn=window.getLang()==='bn',m=getBuildMeta();
   let title=bn?'✨ নতুন অ্যাপ আপডেট এসেছে!':'✨ New App Update Available!';
   let sub=m.isNative
    ?(bn?'নতুন APK ডাউনলোড করে ইনস্টল করুন।':'Download and install the latest APK update.')
    :(bn?'১ ক্লিকেই নতুন ফিচার ও ঠিক করা আপডেট পাবেন (ডেটা ঠিক থাকবে)।':'Tap to load the latest features (your data stays safe).');
   let actHtml=m.isNative
    ?`<a class="upd-btn" href="${RELEASE_URL}" target="_blank" rel="noopener">${bn?'⬇️ ডাউনলোড':'⬇️ Get Update'}</a>`
    :`<button type="button" class="upd-btn" id="updNowBtn">${bn?'🔄 আপডেট করুন':'🔄 Update Now'}</button>`;
   bar.innerHTML=`<div class="upd-tx"><b>${title}</b><small>${sub}</small></div><div class="upd-acts">${actHtml}<button type="button" class="upd-x" id="updCloseBtn" aria-label="Dismiss">✕</button></div>`;
   bar.style.display='flex';
   if($('updNowBtn'))$('updNowBtn').onclick=window.applyAppUpdate;
   if($('updCloseBtn'))$('updCloseBtn').onclick=()=>{updDismissed=true;bar.style.display='none';};
  }
 }
 renderMenuUpdate();
}

window.__kfkShowUpdateBar=info=>{
 pendingUpd=Object.assign({},pendingUpd||{},info||{swReady:true});
 updDismissed=false;
 renderUpdateBar();
};

window.applyAppUpdate=async()=>{
 let btn=$('updNowBtn'),bn=window.getLang()==='bn';
 if(btn){btn.disabled=true;btn.textContent=bn?'আপডেট হচ্ছে...':'Updating...';}
 let mp=document.querySelector('#menuUpdBtn .mu-pill');
 if(mp)mp.textContent=bn?'আপডেট হচ্ছে…':'Updating…';
 try{
  if(window.__kfkSwReg){
   await window.__kfkSwReg.update().catch(()=>{});
   if(window.__kfkSwReg.waiting)window.__kfkSwReg.waiting.postMessage({type:'SKIP_WAITING'});
  }
  if('caches' in window){
   let ks=await caches.keys();
   await Promise.all(ks.map(k=>caches.delete(k)));
  }
 }catch(e){}
 window.location.reload();
};

window.checkAppUpdate=async manual=>{
 let now=Date.now();
 if(!manual&&now-lastUpdCheck<180000)return;
 lastUpdCheck=now;
 let m=getBuildMeta(),bn=window.getLang()==='bn';
 if(!m.buildId||m.buildId==='dev'){
  if(manual)toast(bn?'আপনি সর্বশেষ ভার্সন ব্যবহার করছেন ✔':'Already on the latest version ✔');
  return;
 }
 try{
  let url=(m.isNative?REMOTE_VER_URL:'./version.json')+'?t='+now;
  let r=await fetch(url,{cache:'no-store'});
  if(!r.ok)throw new Error('HTTP '+r.status);
  let ct=r.headers.get('content-type')||'';
  if(!ct.includes('json'))throw new Error('No version manifest');
  let v=await r.json();
  if(v&&v.buildId&&v.buildId!==m.buildId){
   updDismissed=false;
   pendingUpd=v;
   renderUpdateBar();
   if(manual)toast(bn?'নতুন আপডেট পাওয়া গেছে! ট্যাপ করে আপডেট করুন।':'Update found! Tap to update now.');
  }else if(manual){
   if(window.__kfkSwReg)await window.__kfkSwReg.update().catch(()=>{});
   toast(bn?'আপনি সর্বশেষ ভার্সন ব্যবহার করছেন ✔':'Already on the latest version ✔');
  }
 }catch(e){
  if(manual)toast(bn?'ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন':'Check internet connection to check for updates');
 }
};

/* ---------- 6. Boot Bindings ---------- */
if($('langBtn'))$('langBtn').onclick=()=>{window.toggleLang();updateAppVerInfo();renderUpdateBar();};
if($('pLang'))$('pLang').onchange=e=>{window.setLang(e.target.value);updateAppVerInfo();renderUpdateBar();};
if($('pPrintWidth'))$('pPrintWidth').onchange=e=>{profile.printWidth=num(e.target.value)||58;save();};
if($('creditBlockChk'))$('creditBlockChk').onchange=e=>{profile.creditBlock=e.target.checked;save();toast(e.target.checked?'Credit limit block ON':'Credit alert warn-only');};
if($('btPairBtn'))$('btPairBtn').onclick=window.pairBtPrinter;
if($('btTestBtn'))$('btTestBtn').onclick=window.btTestPrint;
if($('chkUpdBtn'))$('chkUpdBtn').onclick=()=>window.checkAppUpdate(true);

updateBtStatus();
window.applyLang();
renderMenuUpdate();
setTimeout(()=>{updateAppVerInfo();renderMenuUpdate();window.checkAppUpdate(false);},2000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')window.checkAppUpdate(false);});
window.addEventListener('online',()=>window.checkAppUpdate(false));
})();

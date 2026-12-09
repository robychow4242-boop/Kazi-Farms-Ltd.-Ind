/* ================= KFK Sokrio SR Extension Module ================= */
(function(){
'use strict';

/* ---------- 1. Biometric WebAuthn Unlock ---------- */
const BIO_KEY='kfk_bio_id';
function bioSupported(){return !!(window.PublicKeyCredential&&navigator.credentials&&window.isSecureContext);}
function b64uEnc(buf){return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function b64uDec(s){let b=s.replace(/-/g,'+').replace(/_/g,'/');b+='='.repeat((4-b.length%4)%4);let raw=atob(b),a=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i);return a.buffer;}

window.enableBiometric=async()=>{
 if(!bioSupported()){toast('Biometric requires HTTPS / installed app on a fingerprint device');return;}
 try{
  let ch=new Uint8Array(32),uid=new Uint8Array(16);
  crypto.getRandomValues(ch);crypto.getRandomValues(uid);
  let cred=await navigator.credentials.create({publicKey:{
   challenge:ch,
   rp:{name:'Kazi Farms Order Manager'},
   user:{id:uid,name:profile.name||'SR',displayName:profile.name||'Kazi Farms SR'},
   pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
   authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},
   timeout:60000
  }});
  if(cred&&cred.rawId){
   localStorage.setItem(BIO_KEY,b64uEnc(cred.rawId));
   renderBioSettings();renderBioLockBtn();
   toast('Fingerprint / Face lock enabled!');
  }
 }catch(e){toast('Biometric setup cancelled or unavailable on this browser');}
};

window.disableBiometric=()=>{
 localStorage.removeItem(BIO_KEY);
 renderBioSettings();renderBioLockBtn();
 toast('Biometric lock disabled');
};

window.bioUnlock=async()=>{
 let id=localStorage.getItem(BIO_KEY);
 if(!id||!bioSupported())return;
 try{
  let ch=new Uint8Array(32);crypto.getRandomValues(ch);
  let res=await navigator.credentials.get({publicKey:{
   challenge:ch,
   allowCredentials:[{type:'public-key',id:b64uDec(id)}],
   userVerification:'required',
   timeout:60000
  }});
  if(res){setIn(true,true);unlock();toast('Unlocked with Biometric ✔');}
 }catch(e){lockErr('Biometric not verified. Use password or Gmail.');}
};

window.renderBioSettings=()=>{
 let el=$('bioCard');if(!el)return;
 if(!bioSupported()){
  el.innerHTML='<div class="muted">Biometric Fingerprint / Face unlock is available in Chrome / Installed App on HTTPS.</div>';
  return;
 }
 let on=!!localStorage.getItem(BIO_KEY);
 el.innerHTML=`<div class="row2"><div><b>Biometric Login (Fingerprint / Face)</b><div class="muted">${on?'Enabled on this device':'Use phone fingerprint to unlock faster'}</div></div><button type="button" class="${on?'secondary':'primary'} sfa-sm-btn" onclick="${on?'disableBiometric()':'enableBiometric()'}">${on?'Disable':'Enable'}</button></div>`;
};

window.renderBioLockBtn=()=>{
 let box=$('lockBox');if(!box)return;
 let old=$('bioUnlockBtn');if(old)old.remove();
 if(!bioSupported()||!localStorage.getItem(BIO_KEY))return;
 let lc=box.querySelector('.lc');if(!lc)return;
 let btn=document.createElement('button');
 btn.id='bioUnlockBtn';btn.type='button';btn.className='secondary';
 btn.style.cssText='width:100%;margin-top:10px';
 btn.textContent='🔐 Unlock with Fingerprint / Face';
 btn.onclick=window.bioUnlock;
 lc.appendChild(btn);
};

/* ---------- 2. Quick Monthly Target Modal from Home ---------- */
window.openTargetModal=()=>{
 showModal(`<h3>🎯 Monthly Sales &amp; Visit Targets</h3>
 <label>Monthly Sales Target (৳)</label><input id="qtSales" type="number" min="0" step="any" value="${num(profile.target)||''}" placeholder="e.g. 500000">
 <label>Daily Outlet Visit Target</label><input id="qtVisit" type="number" min="1" step="1" value="${num(profile.visitTarget)||20}" placeholder="20">
 <label>Target Calculation Mode</label><select id="qtMode"><option value="invoice">Invoice-based (All Orders)</option><option value="delivered">Delivery-based (Delivered Only)</option></select>
 <div class="actions"><button class="primary" id="qtSave" style="flex:1">Save Targets</button><button class="secondary" data-x>Cancel</button></div>`);
 $('qtMode').value=profile.targetMode==='delivered'?'delivered':'invoice';
 $('qtSave').onclick=()=>{
  profile.target=num($('qtSales').value);
  profile.visitTarget=Math.max(1,num($('qtVisit').value)||20);
  profile.targetMode=$('qtMode').value;
  save();let m=$('mdl');if(m)m.classList.remove('show');
  renderAll();toast('Targets updated!');
 };
};

/* ---------- 3. Outlet 360° Details, History & Directions ---------- */
window.openOutlet360=i=>{
 let s=shops[i];if(!s)return;
 let k=lc(s.name),bal=balanceOf(s.name);
 let os=orders.filter(o=>lc(o.shop)===k).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||b.id-a.id);
 let ps=payments.filter(p=>lc(p.shop)===k).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||b.id-a.id);
 let vs=Object.entries(visits).filter(([vk])=>vk.endsWith('|'+k)).map(([vk,v])=>({d:vk.split('|')[0],v:visitObj(v)})).sort((a,b)=>b.d.localeCompare(a.d));
 let totSales=os.reduce((a,o)=>a+o.total,0);
 let ph=normPhone(s.phone);
 let dirUrl=s.lat!=null?`https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`:'';

 showModal(`<div class="itemtop"><h3>🏪 ${esc(s.name)}</h3><span class="sfa-st ${bal>0?'due':'ok'}">${bal>0?'Due '+money(bal):(bal<0?'Adv '+money(-bal):'Clear')}</span></div>
 <div class="sfa-meta">${esc(roadName(sroad(s)))}${s.seq?' · Seq #'+s.seq:''}${s.cat?' · '+esc(s.cat):''}${s.type?' · '+esc(s.type):''}</div>
 <div class="sfa-meta">${s.owner?'Owner: <b>'+esc(s.owner)+'</b> · ':''}${s.phone?esc(s.phone)+' · ':''}${esc(s.address||'No address')}</div>
 ${window.creditBadgeHtml?`<div class="srow" style="margin:6px 0">${creditBadgeHtml(s.name,0)}</div>`:''}
 ${s.freezer?`<div class="sfa-meta">❄️ Asset: <b>${esc(s.freezer)}</b>${s.assetId?' ('+esc(s.assetId)+')':''}${s.auditDate?' · Audited '+fmtDate(s.auditDate):''}</div>`:''}
 <div class="sfa-kpis" style="margin:10px 0"><div class="sfa-kpi"><small>Orders</small><b>${os.length}</b><em>${money(totSales)}</em></div><div class="sfa-kpi"><small>Visits</small><b>${vs.length}</b><em>Logged</em></div><div class="sfa-kpi"><small>Payments</small><b>${ps.length}</b><em>${money(ps.reduce((a,p)=>a+p.amount,0))}</em></div></div>
 <div class="srow" style="margin-bottom:8px">
  <button type="button" class="mini on-ok" data-x onclick="takeOrder(${i})">+ Order</button>
  ${!orderOnly()?`<button type="button" class="mini" data-x onclick="showPage('dues');collectFrom(${i})">💰 Collect</button>`:''}
  <button type="button" class="mini" data-x onclick="openVisitSheet(${i})">🧊 Audit/Survey</button>
  ${dirUrl?`<a class="mini" href="${dirUrl}" target="_blank" rel="noopener" style="text-decoration:none;border:1px solid var(--line);border-radius:9px;padding:8px 11px;font-weight:650;font-size:13px;color:var(--ink)">🧭 Directions</a>`:''}
  ${ph?`<a class="mini" href="tel:+${ph}" style="text-decoration:none;border:1px solid var(--line);border-radius:9px;padding:8px 11px;font-weight:650;font-size:13px;color:var(--ink)">📞 Call</a>`:''}
  <button type="button" class="mini" data-x onclick="editShop(${i})">✎ Edit</button>
 </div>
 <div class="sfa-sheet-tabs" id="o360Tabs"><button type="button" class="on" data-t="ord">Orders (${os.length})</button><button type="button" data-t="vis">Visits (${vs.length})</button><button type="button" data-t="pay">Payments (${ps.length})</button></div>
 <div id="o360Body" style="max-height:32vh;overflow:auto"></div>
 <div class="actions"><button class="secondary" style="flex:1" data-x>Close</button></div>`);

 const drawTab=t=>{
  let el=$('o360Body');if(!el)return;
  if(t==='ord')el.innerHTML=os.length?os.slice(0,20).map(o=>`<div class="orderrow"><div class="itemtop"><b>${fmtDate(o.date)}${o.no?' · #'+esc(o.no):''}</b><b>${money(o.total)}</b></div><div class="sfa-meta"><span class="sfa-st ${o.status==='Delivered'?'ok':'info'}">${esc(o.status||'Confirmed')}</span> · ${(o.items||[]).length} items</div></div>`).join(''):'<div class="empty">No orders yet</div>';
  else if(t==='vis')el.innerHTML=vs.length?vs.slice(0,20).map(({d,v})=>`<div class="orderrow"><div class="itemtop"><b>${fmtDate(d)}</b><span class="sfa-st">${esc(v.s==='in'?'Checked In':(v.s==='out'?'Completed':v.s))}</span></div><div class="sfa-meta">${v.t?tm(v.t):''}${v.out?' → '+tm(v.out):''}${v.durMin!=null?' ('+v.durMin+'m)':''}${v.r?' · '+esc(v.r):''}${v.note?' · '+esc(v.note):''}</div></div>`).join(''):'<div class="empty">No visits logged</div>';
  else el.innerHTML=ps.length?ps.slice(0,20).map(p=>`<div class="orderrow"><div class="itemtop"><b>${fmtDate(p.date)}</b><b style="color:#2d7a34">${money(p.amount)}</b></div><div class="sfa-meta">${esc(p.method||'Cash')} · ${esc(p.kind==='advance'?'Advance':'Due Collection')}${p.note?' · '+esc(p.note):''}</div></div>`).join(''):'<div class="empty">No payments yet</div>';
 };
 drawTab('ord');
 $('o360Tabs').onclick=e=>{
  let b=e.target.closest('[data-t]');if(!b)return;
  $('o360Tabs').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  drawTab(b.dataset.t);
 };
};

/* ---------- 4. Territory Map Pinning & Coverage View ---------- */
window.openTerritoryMap=roadIdx=>{
 let list=shops.map((s,i)=>({s,i})).filter(x=>(roadIdx==null||roadIdx==='all'||String(sroad(x.s))===String(roadIdx))&&x.s.lat!=null);
 let mon=today().slice(0,7),covSet=new Set(orders.filter(o=>(o.date||'').slice(0,7)===mon).map(o=>lc(o.shop)));
 if(!list.length){
  showModal(`<h3>🗺️ Territory Outlet Map</h3><p class="muted">No GPS-pinned outlets found in this selection yet. Open any outlet's Edit screen or press <b>Check In</b> on Route Checklist to pin its GPS automatically.</p><div class="actions"><button class="primary" data-x>Close</button></div>`);
  return;
 }
 let lats=list.map(x=>x.s.lat),lngs=list.map(x=>x.s.lng);
 if(userPos){lats.push(userPos.lat);lngs.push(userPos.lng);}
 let minLat=Math.min(...lats),maxLat=Math.max(...lats),minLng=Math.min(...lngs),maxLng=Math.max(...lngs);
 let spanLat=Math.max(0.002,maxLat-minLat),spanLng=Math.max(0.002,maxLng-minLng);
 const px=lng=>10+((lng-minLng)/spanLng)*80;
 const py=lat=>88-((lat-minLat)/spanLat)*76;
 let pins=list.slice(0,60).map(({s,i})=>{
  let ok=covSet.has(lc(s.name));
  return `<button type="button" class="sfa-map-pin ${ok?'ok':'pend'}" style="left:${px(s.lng).toFixed(1)}%;top:${py(s.lat).toFixed(1)}%" onclick="openOutlet360(${i})">${esc(s.name.slice(0,14))}</button>`;
 }).join('');
 if(userPos)pins+=`<span class="sfa-map-pin you" style="left:${px(userPos.lng).toFixed(1)}%;top:${py(userPos.lat).toFixed(1)}%">📍 You</span>`;
 showModal(`<h3>🗺️ Territory Outlet Map (${list.length} pinned)</h3>
 <div class="sfa-meta"><span class="sfa-st ok">● Ordered this month</span> · <span class="sfa-st due">● Not ordered</span> · Tap any pin for details</div>
 <div class="sfa-map-box">${pins}</div>
 <div style="max-height:24vh;overflow:auto">${list.map(({s,i})=>{
  let d=userPos?geoDistMeters(userPos.lat,userPos.lng,s.lat,s.lng):null;
  return `<div class="sfa-ta-row"><div><b>${esc(s.name)}</b><div class="sfa-meta">${esc(roadName(sroad(s)))}${d!=null?' · '+fmtDist(d)+' away':''}</div></div><a class="mini" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}" target="_blank" rel="noopener" style="text-decoration:none;border:1px solid var(--line);border-radius:9px;padding:6px 10px;font-weight:700;font-size:12px;color:var(--ink)">🧭 Map</a></div>`;
 }).join('')}</div>
 <div class="actions"><button class="secondary" style="flex:1" data-x>Close</button></div>`);
};

/* ---------- 5. Unified Outlet Inspection, Asset Audit & Consumer Survey ---------- */
window.openVisitSheet=i=>{
 let s=shops[i];if(!s)return;
 let d=$('routeDate')?$('routeDate').value:today(),k=vkey(d,s.name),cur=visitObj(visits[k])||{};
 let aud=cur.audit||{},srv=cur.survey||{};
 showModal(`<h3>🧊 Inspection, Audit &amp; Survey</h3><p class="muted"><b>${esc(s.name)}</b> · ${fmtDate(d)}</p>
 <div class="sfa-sheet-tabs" id="vsTabs"><button type="button" class="on" data-t="asset">Asset &amp; POSM</button><button type="button" data-t="survey">Outlet &amp; Consumer Survey</button></div>
 <div id="vsAssetSec">
  <div class="grid"><div><label>Freezer Asset</label><select id="vsFrz"><option value="">Not Set</option><option value="Company">Company Freezer</option><option value="Own">Own Freezer</option><option value="Service">Needs Service</option><option value="None">No Freezer</option></select></div><div><label>Asset ID / Model</label><input id="vsAid" value="${esc(s.assetId||'')}" placeholder="e.g. KFK-300L"></div></div>
  <div class="grid"><div><label>Freezer Cleanliness</label><select id="vsClean"><option value="Good">Clean / Good</option><option value="Average">Average</option><option value="Poor">Needs Cleaning</option></select></div><div><label>POSM / Branding</label><select id="vsPosm"><option value="Yes">Sticker / Wobbler OK</option><option value="Missing">Missing / Damaged</option><option value="None">No POSM</option></select></div></div>
  <label>Competitor Stock Present</label><select id="vsComp"><option value="None">Kazi Only / None</option><option value="CP / Harvest">CP / Golden Harvest</option><option value="Aftab / Paragon">Aftab / Paragon</option><option value="Multiple">Multiple Competitors</option></select>
 </div>
 <div id="vsSurveySec" style="display:none">
  <div class="grid"><div><label>Outlet Type</label><select id="vsType"><option value="">General / Grocery</option><option value="Super Shop">Super Shop</option><option value="Hotel / Restaurant">Hotel / Restaurant</option><option value="Bakery / Fast Food">Bakery / Fast Food</option><option value="Departmental">Departmental</option><option value="Frozen Mart">Frozen Mart</option></select></div><div><label>Current Stock Level</label><select id="vsStk"><option value="Adequate">Adequate</option><option value="Low">Low (Needs Order)</option><option value="Empty">Out of Stock</option></select></div></div>
  <div class="grid"><div><label>Delivery Rating (1-5)</label><select id="vsRate"><option value="5">★★★★★ (5 - Excellent)</option><option value="4">★★★★☆ (4 - Good)</option><option value="3">★★★☆☆ (3 - Average)</option><option value="2">★★☆☆☆ (2 - Slow)</option><option value="1">★☆☆☆☆ (1 - Issue)</option></select></div><div><label>Consumer Demand</label><select id="vsDem"><option value="High">High Demand</option><option value="Normal">Normal</option><option value="Low">Slow Moving</option></select></div></div>
  <label>Consumer / Shopkeeper Feedback</label><input id="vsNote" value="${esc(srv.note||'')}" placeholder="e.g. Wants more Nuggets 250g &amp; Paratha">
 </div>
 <div class="actions"><button class="primary" id="vsSave" style="flex:1">Save Inspection &amp; Survey</button><button class="secondary" data-x>Cancel</button></div>`);

 $('vsFrz').value=s.freezer||'';$('vsClean').value=aud.clean||'Good';$('vsPosm').value=aud.posm||'Yes';$('vsComp').value=aud.comp||'None';
 $('vsType').value=s.type||'';$('vsStk').value=srv.stk||'Adequate';$('vsRate').value=String(srv.rate||'5');$('vsDem').value=srv.dem||'High';

 $('vsTabs').onclick=e=>{
  let b=e.target.closest('[data-t]');if(!b)return;
  $('vsTabs').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  $('vsAssetSec').style.display=b.dataset.t==='asset'?'':'none';
  $('vsSurveySec').style.display=b.dataset.t==='survey'?'':'none';
 };
 $('vsSave').onclick=()=>{
  s.freezer=$('vsFrz').value;s.assetId=$('vsAid').value.trim();s.type=$('vsType').value;s.auditDate=today();
  let o=Object.assign({s:'in',t:new Date().toISOString()},cur);
  o.audit={clean:$('vsClean').value,posm:$('vsPosm').value,comp:$('vsComp').value,at:today()};
  o.survey={stk:$('vsStk').value,rate:$('vsRate').value,dem:$('vsDem').value,note:$('vsNote').value.trim(),at:today()};
  visits[k]=o;
  save();let m=$('mdl');if(m)m.classList.remove('show');
  renderAll();toast('Inspection, Audit & Survey saved ✔');
 };
};

/* ---------- 6. Product 360° Details & Visibility ---------- */
window.openProduct360=i=>{
 let p=products[i];if(!p)return;
 let mon=today().slice(0,7),k=lc(p.name),qty=0,val=0,outlets=new Set();
 orders.forEach(o=>{
  if((o.date||'').slice(0,7)!==mon)return;
  (o.items||[]).forEach(it=>{
   if(lc(it.name)===k&&it.type==='sale'){qty+=num(it.qty);val+=num(it.total);outlets.add(lc(o.shop));}
  });
 });
 let margin=p.mrp>0?Math.round((p.mrp-p.trade)/p.mrp*100):0;
 let ppc=ppcOf(p.name);
 showModal(`<h3>🏷️ ${esc(p.name)}</h3>
 <div class="sfa-meta">${esc(CATS[p.cat]||'Other')}${ppc>1?' · '+ppc+' pcs / carton':''}</div>
 <div class="sfa-kpis" style="margin:10px 0"><div class="sfa-kpi"><small>Trade Price</small><b>${money(p.trade)}</b><em>MRP ${money(p.mrp)}</em></div><div class="sfa-kpi"><small>Retail Margin</small><b>${margin}%</b><em>${money(p.mrp-p.trade)}</em></div><div class="sfa-kpi"><small>Month Sales</small><b>${qty} pcs</b><em>${money(val)}</em></div></div>
 <div class="row2"><span>Outlet Coverage (This Month)</span><b>${outlets.size} / ${shops.length} outlets</b></div>
 <div class="row2"><span>Catalog Visibility</span><b>${p.hidden?'Hidden':'Visible'}</b></div>
 <div class="row2"><span>Availability</span><b>${p.oos?'Out of Stock':'Available'}</b></div>
 <div class="actions"><button type="button" class="secondary" style="flex:1" onclick="toggleProdVis(${i})">${p.hidden?'Show in Catalog':'Hide from Catalog'}</button><button type="button" class="secondary" style="flex:1" onclick="toggleProdOos(${i})">${p.oos?'Mark Available':'Mark Out of Stock'}</button></div>
 <div class="actions"><button class="primary" style="flex:1" data-x onclick="editProd(${i})">Edit Product</button><button class="secondary" data-x>Close</button></div>`);
};

window.toggleProdVis=i=>{let p=products[i];if(!p)return;p.hidden=!p.hidden;save();renderAll();openProduct360(i);};
window.toggleProdOos=i=>{let p=products[i];if(!p)return;p.oos=!p.oos;save();renderAll();openProduct360(i);};

/* ---------- 7. Asset Registry Renderer (Shops -> Assets Tab) ---------- */
let assetFilter='all';
window.setAssetFilter=f=>{assetFilter=f;renderAssets();};
window.renderAssets=()=>{
 let kl=$('assetList');if(!kl)return;
 let co=shops.filter(s=>s.freezer==='Company').length;
 let srv=shops.filter(s=>s.freezer==='Service').length;
 let own=shops.filter(s=>s.freezer==='Own').length;
 if($('assetKpis'))$('assetKpis').innerHTML=`<div class="sfa-kpi"><small>Company</small><b>${co}</b><em>Freezers</em></div><div class="sfa-kpi"><small>Needs Service</small><b style="color:${srv?'#b42318':'#1f6e34'}">${srv}</b><em>Alert</em></div><div class="sfa-kpi"><small>Own / Other</small><b>${own}</b><em>Outlets</em></div>`;
 if($('assetFilter'))$('assetFilter').innerHTML=[['all','All'],['Company','Company'],['Service','Needs Service'],['Own','Own Freezer'],['none','Unset / None']].map(([k,l])=>`<button type="button" class="${assetFilter===k?'on':''}" onclick="setAssetFilter('${k}')">${l}</button>`).join('');
 let rows=shops.map((s,i)=>({s,i})).filter(({s})=>{
  if(assetFilter==='all')return s.freezer&&s.freezer!=='None';
  if(assetFilter==='none')return !s.freezer||s.freezer==='None';
  return s.freezer===assetFilter;
 });
 kl.innerHTML=rows.length?rows.map(({s,i})=>`<div class="orderrow"><div class="itemtop"><button type="button" class="sfa-link-name" onclick="openOutlet360(${i})">${esc(s.name)}</button><span class="sfa-st ${s.freezer==='Service'?'due':(s.freezer==='Company'?'info':'ok')}">${esc(s.freezer||'Not Set')}</span></div><div class="sfa-meta">${esc(roadName(sroad(s)))}${s.assetId?' · ID: '+esc(s.assetId):''}${s.auditDate?' · Audited '+fmtDate(s.auditDate):''}</div><div class="srow"><button class="mini" onclick="openVisitSheet(${i})">🧊 Inspect / Audit</button></div></div>`).join(''):'<div class="empty">No freezer assets in this filter</div>';
};

/* ---------- 8. Dashboard Performance Leaderboard ---------- */
window.renderLeaderboard=()=>{
 let el=$('dLeader');if(!el)return;
 let mon=today().slice(0,7),mOrd=orders.filter(o=>(o.date||'').slice(0,7)===mon);
 let byRoad=roads.map((r,i)=>{
  let os=mOrd.filter(o=>oroad(o)===i),val=os.reduce((a,o)=>a+o.total,0),cov=new Set(os.map(o=>lc(o.shop))).size;
  return{name:r.name,sr:r.sr||profile.name||'SR',val,cnt:os.length,cov};
 }).sort((a,b)=>b.val-a.val).slice(0,5);
 let daysActive=Object.keys(att).filter(d=>d.slice(0,7)===mon).length;
 let monVisits=Object.keys(visits).filter(k=>k.slice(0,7)===mon).length;
 el.innerHTML=`<div class="sfa-kpis" style="margin-bottom:8px"><div class="sfa-kpi"><small>Duty Days</small><b>${daysActive}</b><em>This Month</em></div><div class="sfa-kpi"><small>Total Visits</small><b>${monVisits}</b><em>Outlets</em></div><div class="sfa-kpi"><small>Active Promos</small><b>${offers.filter(o=>o.on!==false).length}</b><em>Schemes</em></div></div>`+
 (byRoad.length?byRoad.map((r,idx)=>`<div class="sfa-lb-row"><span class="sfa-lb-rk ${idx===0?'top1':''}">${idx+1}</span><div style="flex:1;min-width:0"><b>${esc(r.name)}</b><div class="sfa-meta">${esc(r.sr)} · ${r.cnt} orders · ${r.cov} outlets</div></div><b>${money(r.val)}</b></div>`).join(''):'<div class="empty">No route activity this month</div>');
};

/* ---------- 9. Monthly Employee Attendance Report ---------- */
window.attMonthReportText=()=>{
 let mon=today().slice(0,7),ds=Object.keys(att).filter(k=>k.startsWith(mon)).sort();
 let present=ds.filter(k=>att[k]&&att[k].in&&!att[k].skip).length;
 let skipped=ds.filter(k=>att[k]&&att[k].skip).length;
 let mOrd=orders.filter(o=>(o.date||'').startsWith(mon));
 let mTa=ta.filter(x=>(x.date||'').startsWith(mon)).reduce((a,x)=>a+num(x.amt),0);
 return `*Monthly Attendance & Field Report (${mon})*\nSR: ${profile.name||'Sales Rep'} (${profile.role||'SR'})\nPresent Days: ${present} | Skip Exception: ${skipped}\nOrders: ${mOrd.length} | Sales: ${money(mOrd.reduce((a,o)=>a+o.total,0))}\nTA/DA Claimed: ${money(mTa)}`;
};
window.renderAttMonthReport=()=>{
 let el=$('attMonthReport');if(!el)return;
 let mon=today().slice(0,7),ds=Object.keys(att).filter(k=>k.startsWith(mon));
 let present=ds.filter(k=>att[k]&&att[k].in&&!att[k].skip).length;
 let skipped=ds.filter(k=>att[k]&&att[k].skip).length;
 let mTa=ta.filter(x=>(x.date||'').startsWith(mon)).reduce((a,x)=>a+num(x.amt),0);
 let mKm=ta.filter(x=>(x.date||'').startsWith(mon)).reduce((a,x)=>a+num(x.km),0);
 el.innerHTML=`<div class="sfa-kpis"><div class="sfa-kpi"><small>Present</small><b>${present}d</b><em>${skipped} skipped</em></div><div class="sfa-kpi"><small>TA / DA</small><b>${money(mTa)}</b><em>${mKm} km</em></div><div class="sfa-kpi"><small>Month Orders</small><b>${orders.filter(o=>(o.date||'').startsWith(mon)).length}</b><em>${mon}</em></div></div>`;
};

/* ---------- 10. Boot Extension Hooks ---------- */
if($('attMonthWa'))$('attMonthWa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(window.attMonthReportText()),'_blank');
if($('shopMapBtn'))$('shopMapBtn').onclick=()=>window.openTerritoryMap($('shopRoadFilter')?$('shopRoadFilter').value:'all');
if($('routeMapBtn'))$('routeMapBtn').onclick=()=>window.openTerritoryMap($('routeRoad')?$('routeRoad').value:'all');
renderBioSettings();renderBioLockBtn();renderAssets();renderLeaderboard();renderAttMonthReport();
})();

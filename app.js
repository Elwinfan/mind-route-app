/* 力诚门店通 app.js —— 引擎复用自 licheng2（水印与已交付成品完全一致） */
    function readAsDataURL(blob){ return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=rej; r.readAsDataURL(blob); }); }
    const thumbOf = p => p ? (p.thumb||p.data||'') : '';
    const fullOf  = p => p ? (p.full||p.data||'') : '';

    async function scaleTo(bmp, max, q){
        const sc=Math.min(1, max/Math.max(bmp.width,bmp.height));
        const w=Math.round(bmp.width*sc), h=Math.round(bmp.height*sc);
        const c=document.createElement('canvas'); c.width=w; c.height=h;
        c.getContext('2d').drawImage(bmp,0,0,w,h);
        const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',q));
        if(!blob) return null;
        return await readAsDataURL(blob);
    }

    const LOGO_DATA_URL = 'data:image/png;base64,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';
const logoImg = new Image();
let logoLoaded = false;
logoImg.onload = () => { logoLoaded = true; };
logoImg.src = LOGO_DATA_URL;
    function renderWatermark(canvas, config) {
  const ctx = canvas.getContext('2d');
  const scale = config.scale || 2;
  // 用「短边」算水印系数：横屏竖屏水印占比协调（与业务版一致）
  const photoShortSide = Math.min(canvas.width, canvas.height);
  const watermarkScale = photoShortSide / 792;
  const effectiveScale = scale * watermarkScale;

  ctx.textBaseline = 'alphabetic';
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (config.image) ctx.drawImage(config.image, 0, 0, canvas.width, canvas.height);

  const positionX = canvas.width * 0.035;
  const certTextY = canvas.height * 0.94;  // 与业务版同步下移（0.92→0.94）
  const safeGap = 65 * effectiveScale;
  const positionY = certTextY - safeGap;
  const clockOffsetX = 0;
  const clockOffsetY = -30;

  drawClockCard(ctx, config.time, positionX + clockOffsetX, positionY + clockOffsetY, effectiveScale);
  drawTextList(ctx, config, positionX, positionY, effectiveScale);
  drawCertText(ctx, canvas, effectiveScale);
  drawLogoText(ctx, canvas, effectiveScale);
}

function roundRect(ctx, x, y, width, height, radii) {
  ctx.beginPath();
  ctx.moveTo(x + radii.tl, y);
  if (radii.tr === 0) ctx.lineTo(x + width, y);
  else { ctx.lineTo(x + width - radii.tr, y); ctx.quadraticCurveTo(x + width, y, x + width, y + radii.tr); }
  if (radii.br === 0) ctx.lineTo(x + width, y + height);
  else { ctx.lineTo(x + width, y + height - radii.br); ctx.quadraticCurveTo(x + width, y + height, x + width - radii.br, y + height); }
  if (radii.bl === 0) ctx.lineTo(x, y + height);
  else { ctx.lineTo(x + radii.bl, y + height); ctx.quadraticCurveTo(x, y + height, x, y + height - radii.bl); }
  if (radii.tl === 0) ctx.lineTo(x, y);
  else { ctx.lineTo(x, y + radii.tl); ctx.quadraticCurveTo(x, y, x + radii.tl, y); }
  ctx.closePath();
  ctx.fill();
}

function drawClockCard(ctx, time, x, y, effectiveScale) {
  const cardWidth = 82 * effectiveScale;
  const cardHeight = 65 * effectiveScale;
  const titleBoxHeight = 28 * effectiveScale;
  const titleRadius = 4 * effectiveScale;
  const titleRadii = { tl: titleRadius, tr: titleRadius, br: 0, bl: 0 };
  ctx.fillStyle = '#4BBBF8';
  roundRect(ctx, x, y - cardHeight, cardWidth, titleBoxHeight, titleRadii);

  const titleFontSize = Math.floor(14 * effectiveScale);
  ctx.font = `${titleFontSize}px "WaterMarkNoto", "Microsoft YaHei", "PingFang SC", sans-serif`;
  ctx.fillStyle = 'white';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const letterSpacing = 3 * effectiveScale;
  ctx.letterSpacing = `${letterSpacing}px`;
  ctx.fillText('打卡记录', x + cardWidth/2, y - cardHeight + titleBoxHeight/2);
  ctx.letterSpacing = '0px';

  const timeBoxHeight = 37 * effectiveScale;
  const timeRadius = 4 * effectiveScale;
  const timeRadii = { tl: 0, tr: 0, br: timeRadius, bl: timeRadius };
  ctx.fillStyle = 'white';
  roundRect(ctx, x, y - cardHeight + titleBoxHeight, cardWidth, timeBoxHeight, timeRadii);

  drawTimeText(ctx, time, x + 6 * effectiveScale, y - cardHeight + titleBoxHeight, timeBoxHeight, effectiveScale);
}

function drawTimeText(ctx, time, x, y, timeBoxHeight, effectiveScale) {
  const fontSize = Math.floor(24 * effectiveScale);
  // 严格垂直居中：textBaseline='middle' + 框中心 Y
  // 纯 middle 居中（Noto 字体数字字符框上下留白基本均匀，无需补偿）
  const textY = y + timeBoxHeight / 2;
  ctx.font = `700 ${fontSize}px "WaterMarkNoto", "Microsoft YaHei", "PingFang SC", sans-serif`;
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const [hours, , minutes] = time.split(/([:])/);
  let currentX = x;
  ctx.fillText(hours, currentX, textY);
  currentX += ctx.measureText(hours).width;
  const colonSpacing = fontSize * 0.1;
  currentX += colonSpacing;
  ctx.fillText(':', currentX, textY);
  currentX += ctx.measureText(':').width + colonSpacing;
  ctx.fillText(minutes, currentX, textY);
}

function drawTextList(ctx, config, x, y, effectiveScale) {
  const fontSize = Math.floor(13 * effectiveScale);
  ctx.font = `${fontSize}px "WaterMarkNoto", "Microsoft YaHei", "PingFang SC", sans-serif`;
  ctx.fillStyle = 'white';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const lineHeight = 1.6 * fontSize;
  let currentY = y + 3 * effectiveScale;

  ctx.fillText(config.date, x, currentY);
  currentY += lineHeight;

  const address = config.address;
  if (address.includes('·')) {
    const parts = address.split('·');
    ctx.fillText(parts[0], x, currentY);
    let currentX = x + ctx.measureText(parts[0]).width;
    currentX += fontSize * 0.3;
    ctx.fillText('·' + parts[1], currentX, currentY);
  } else {
    ctx.fillText(address, x, currentY);
  }
  currentY += lineHeight;

  const quoteSize = Math.floor(16 * effectiveScale);
  ctx.font = `bold ${quoteSize}px "WaterMarkNoto", "Microsoft YaHei", "PingFang SC", sans-serif`;
  ctx.fillStyle = '#00A3FF';
  ctx.fillText('"', x, currentY - 2 * effectiveScale);
  const quoteWidth = ctx.measureText('"').width;
  ctx.font = `${fontSize}px "WaterMarkNoto", "Microsoft YaHei", "PingFang SC", sans-serif`;
  ctx.fillStyle = 'white';
  ctx.fillText(config.note, x + quoteWidth + 2 * effectiveScale, currentY);
}

function drawCertText(ctx, canvas, effectiveScale) {
  const fontSize = Math.floor(12 * effectiveScale); // 字号微调加大（11→12）
  ctx.font = `${fontSize}px "WaterMarkNoto", "Microsoft YaHei", "PingFang SC", sans-serif`;
  ctx.fillStyle = 'rgba(255, 255, 255, 1)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  const x = canvas.width * 0.035;
  const y = canvas.height * 0.94;  // 与主水印同步下移（0.92→0.94）
  const circleSize = 12 * effectiveScale; // 两圈等比缩小（14→12）

  // 圆圈独立偏移（微调下移，让圆圈中心与右边文字中心对齐）
  const circleOffsetY = 2.3 * effectiveScale;

  // 绘制外圈圆环（描边变细至 0.3×缩放，半径补偿钉死外缘）
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 0.3 * effectiveScale;
  ctx.beginPath();
  ctx.arc(x + circleSize/2, y + circleSize/2 + circleOffsetY, circleSize/2 * 1.17, 0, Math.PI * 2);
  ctx.stroke();

  // 绘制内圈圆环
  ctx.lineWidth = 0.5 * effectiveScale;
  ctx.beginPath();
  ctx.arc(x + circleSize/2, y + circleSize/2 + circleOffsetY, circleSize/2, 0, Math.PI * 2);
  ctx.stroke();

  // 绘制"证"字（水平+垂直都精确居中在内圈圆心）
  const certFontSize = Math.floor(7.8 * effectiveScale);
  ctx.font = `${certFontSize}px "SongSerif", "SimSun", "宋体", serif`;
  ctx.textBaseline = 'middle'; // 中线对齐，垂直精确居中
  ctx.textAlign = 'center';     // 中心对齐，水平精确居中

  // 内圈圆心位置（证字画在圆心）
  const certCenterX = x + circleSize/2;
  // 汉字字符框上方留白略多，往下补偿字号的 5% 才视觉居中
  const certCenterY = y + circleSize/2 + circleOffsetY + certFontSize * 0.05;

  ctx.fillText('证', certCenterX, certCenterY);

  // 恢复后续文字的对齐方式
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  // 绘制文字（添加阴影效果）— 仅此行用汉仪旗黑50S
  ctx.font = `${fontSize}px "HYQiHei50", "Microsoft YaHei", sans-serif`;

  // 认证文字独立偏移参数
  const textOffsetX = 0;  // 水平偏移
  const textOffsetY = 10;  // 垂直偏移（向下移动10px）

  // 设置阴影（微调加深）
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetX = 1;
  ctx.shadowOffsetY = 1;

  ctx.fillText('水印相机已确保时间不可篡改', x + circleSize + 6 * effectiveScale + textOffsetX, y + textOffsetY);

  // 重置阴影，避免影响后续绘制
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
}

function drawLogoText(ctx, canvas, effectiveScale) {
  if (!logoLoaded) return; // logo 未加载完则跳过
  const logoHeight = Math.floor(20 * effectiveScale); // 高度（15太小24太大，折中20）
  const ratio = logoImg.naturalWidth / logoImg.naturalHeight; // 等比缩放
  const logoWidth = Math.floor(logoHeight * ratio);
  const padding = 10 * effectiveScale;
  const x = canvas.width - padding - logoWidth; // 左上角 x
  const y = canvas.height - padding - logoHeight; // 左上角 y
  ctx.drawImage(logoImg, x, y, logoWidth, logoHeight);
}

// ==================== 压缩导出（原样复刻业务版）====================
    const EXPORT_MAX_LONG = 1920;
    const EXPORT_QUALITY = 0.82;

    /* 通用工具：lcsp 原区的重复定义（mdData/GOALS/SECOND_LABEL/switchMainTab等）已删，统一用外层 licheng 主块；$ 为本 IIFE 局部 */
    const $ = s => document.querySelector(s);
    function wmFmtDate(v){ const [y,m,d]=v.split('-').map(Number); const w='日一二三四五六'[new Date(y,m-1,d).getDay()]; return `${y}.${String(m).padStart(2,'0')}.${String(d).padStart(2,'0')} 星期${w}`; }
    function nowHM(){ const d=new Date(); return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; }
    function addMinutes(hm, m){ const [h,mm]=hm.split(':').map(Number); const t=h*60+mm+m; return `${String(Math.floor(t/60)%24).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`; }

/* ===== m3 门店通：业务逻辑（引擎见上方抽出的 renderWatermark 等） ===== */
(function(){
'use strict';
const $ = s => document.querySelector(s);
const M3_S = 'm3_stores', M3_NOTE = 'm3_note';
const TAB_NAME = { zhuti:'大日期', hezhuang:'盒装陈列', shineng:'多点陈列', xindaan:'新老网点' };
const DOOR_COUNT = 89;
const MAX_PER_STORE = 5;

let stores = [];      // {no, name, addr, door:'doors/NN.jpg'|'', doorData:dataURL|'', del:false}
let wkCat = 'hezhuang';
let wkPhotos = [];    // {id, blob, thumb, store:null|no}
let wkPlan = null;    // {rows:[{no,name,addr,date,time,photos:[]}]}
let excl = [];        // 排除日期
let pickTarget = -1;  // 正在指定门店的照片下标
const doorCache = new Map();

function esc(s){ return (s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function toast(msg,t){ const el=$('#toast'); el.textContent=msg; el.className='toast show'+(t?' '+t:''); clearTimeout(toast._t); toast._t=setTimeout(()=>el.classList.remove('show'), t==='err'?5000:2400); }
function clean(s){ return (s||'').replace(/[\\/:*?"<>|\s]+/g,'').trim(); }
function pad2(n){ return String(n).padStart(2,'0'); }
function todayIso(){ const d=new Date(); return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate()); }
function doorSrc(s){ return s.doorData || s.door || ''; }
function namedStores(){ return stores.filter(s=>s.name.trim() && !s.del); }

/* ---------- 存储 ---------- */
function saveStores(){ try{ localStorage.setItem(M3_S, JSON.stringify(stores)); }catch(e){ toast('本机存储失败（可能满了），先导出同步包','err'); } }
function loadStores(){
    try{ const v=JSON.parse(localStorage.getItem(M3_S)); if(Array.isArray(v)&&v.length){ stores=v; return; } }catch(e){}
    stores=[];
    for(let i=1;i<=DOOR_COUNT;i++) stores.push({no:i, name:'', addr:'', door:'doors/'+pad2(i)+'.jpg', doorData:'', del:false});
    saveStores();
}

/* ---------- 门店页 ---------- */
function renderHeader(){
    const total=stores.filter(s=>!s.del).length, named=stores.filter(s=>s.name.trim()&&!s.del).length;
    $('#hdSub').textContent='已命名 '+named+'/'+total+' 家'+(stores.some(s=>s.del)?'（有删除待同步）':'');
}
function renderStores(){
    const q=($('#stSearch').value||'').trim().toLowerCase();
    const list=stores.filter(s=>!s.del && (!q || s.name.toLowerCase().includes(q) || s.addr.toLowerCase().includes(q) || String(s.no)===q || ('#'+pad2(s.no)).includes(q)));
    $('#stList').innerHTML = list.length ? list.map(s=>`
        <div class="st-card" data-no="${s.no}">
            <img class="st-img" src="${doorSrc(s)}" alt="" loading="lazy">
            <div class="st-body">
                <div class="st-no">#${pad2(s.no)}</div>
                <input class="st-name" data-f="name" placeholder="店名（必填）" maxlength="40" value="${esc(s.name)}">
                <input class="st-addr" data-f="addr" placeholder="地址（默认 泉州市·店名）" maxlength="60" value="${esc(s.addr)}">
            </div>
            <button class="st-del" type="button" title="删除">✕</button>
        </div>`).join('') : '<div class="hint" style="text-align:center;padding:24px 0">没有匹配的门店</div>';
    renderHeader();
}
let saveT=null;
$('#stList').addEventListener('input', e=>{
    const card=e.target.closest('.st-card'); if(!card) return;
    const s=stores.find(x=>x.no===+card.dataset.no); if(!s) return;
    s[e.target.dataset.f]=e.target.value;
    clearTimeout(saveT); saveT=setTimeout(saveStores, 400);
    renderHeader();
});
$('#stList').addEventListener('click', e=>{
    const b=e.target.closest('.st-del'); if(!b) return;
    const card=b.closest('.st-card'); const s=stores.find(x=>x.no===+card.dataset.no);
    if(!confirm('删除「'+(s.name||('#'+pad2(s.no)))+'」？线上同步后此店移除')) return;
    s.del=true; saveStores(); renderStores(); toast('已删（同步后正式移除，现在反悔去改回来不可能了，想清楚）','ok');
});
$('#stSearch').addEventListener('input', renderStores);
$('#stAddBtn').addEventListener('click', ()=>$('#stFileInput').click());
$('#stFileInput').addEventListener('change', async e=>{
    const f=e.target.files[0]; e.target.value=''; if(!f) return;
    try{
        const rec=await makeWork(f);
        const no=stores.reduce((m,s)=>Math.max(m,s.no),0)+1;
        stores.push({no, name:'', addr:'', door:'', doorData:await readAsDataURL(rec.blob), del:false});
        saveStores(); renderStores(); window.scrollTo({top:document.body.scrollHeight});
        toast('✅ 新门店已加（编号#'+pad2(no)+'），填店名地址后同步','ok');
    }catch(err){ toast('照片读取失败：'+(err.message||err),'err'); }
});
$('#syncBtn').addEventListener('click', ()=>{
    const data={v:1, app:'lizhang-mdapp', at:new Date().toISOString(), stores:stores.map(s=>({no:s.no,name:s.name,addr:s.addr,door:s.door||null,doorData:s.doorData||null,del:!!s.del}))};
    const b=new Blob([JSON.stringify(data)], {type:'application/json'});
    const u=URL.createObjectURL(b); const a=document.createElement('a');
    const d=new Date();
    a.href=u; a.download='门店同步_'+d.getFullYear()+pad2(d.getMonth()+1)+pad2(d.getDate())+'_'+pad2(d.getHours())+pad2(d.getMinutes())+'.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),4000);
    toast('✅ 资料包已下载 → 转发到飞书给撑撑，我更新上线','ok');
});

/* ---------- 照片工作流 ---------- */
$('#wkCats').addEventListener('click', e=>{
    const b=e.target.closest('.cat'); if(!b) return;
    $('#wkCats').querySelectorAll('.cat').forEach(x=>x.classList.remove('on'));
    b.classList.add('on'); wkCat=b.dataset.v;
});
$('#wkAddBtn').addEventListener('click', ()=>$('#wkFileInput').click());
$('#wkFileInput').addEventListener('change', async e=>{
    const fs=Array.from(e.target.files).filter(f=>f.type&&f.type.startsWith('image/'));
    e.target.value='';
    if(!fs.length){ toast('没选中图片','err'); return; }
    for(let i=0;i<fs.length;i++){
        toast('读取 '+(i+1)+'/'+fs.length+' …');
        try{ const rec=await makeWork(fs[i]); wkPhotos.push({id:'p'+Date.now()+'_'+Math.random().toString(36).slice(2,6), blob:rec.blob, thumb:rec.thumb, store:null}); }catch(err){}
    }
    renderWk(); toast('✅ 共 '+wkPhotos.length+' 张，点照片可指定门店','ok');
});
function renderWk(){
    $('#wkGrid').innerHTML = wkPhotos.map((p,i)=>{
        const s=p.store!=null?stores.find(x=>x.no===p.store):null;
        const bd = s ? '#'+pad2(s.no)+' '+(s.name||'') : '🎲 随机';
        return `<div class="wk-it${p.store==null?' rnd':''}" data-i="${i}"><img src="${p.thumb}" alt=""><div class="bd">${esc(bd)}</div></div>`;
    }).join('');
    const nAssigned=wkPhotos.filter(p=>p.store!=null).length;
    $('#wkHint').textContent = wkPhotos.length ? ('共 '+wkPhotos.length+' 张：'+nAssigned+' 张已指定，'+(wkPhotos.length-nAssigned)+' 张随机派；已命名门店 '+namedStores().length+' 家') : '';
}
$('#wkGrid').addEventListener('click', e=>{
    const it=e.target.closest('.wk-it'); if(!it) return;
    pickTarget=+it.dataset.i; renderPick(''); $('#pickModal').classList.add('open');
});
$('#pkSearch').addEventListener('input', e=>renderPick(e.target.value));
function renderPick(q){
    q=(q||'').trim().toLowerCase();
    const list=namedStores().filter(s=>!q || s.name.toLowerCase().includes(q) || ('#'+pad2(s.no)).includes(q) || String(s.no)===q);
    $('#pkList').innerHTML = list.length ? list.map(s=>`
        <div class="pk-it" data-no="${s.no}">
            <img src="${doorSrc(s)}" alt="" loading="lazy">
            <div><div class="pn">#${pad2(s.no)} ${esc(s.name)}</div><div class="pa">${esc(s.addr||'地址未填（默认 泉州市·店名）')}</div></div>
        </div>`).join('') : '<div class="hint" style="padding:12px 4px">没搜到已命名的门店——先去「门店」页填店名</div>';
}
$('#pkList').addEventListener('click', e=>{
    const it=e.target.closest('.pk-it'); if(!it||pickTarget<0) return;
    wkPhotos[pickTarget].store=+it.dataset.no;
    $('#pickModal').classList.remove('open'); pickTarget=-1; renderWk();
});
$('#pkClose').addEventListener('click', ()=>{ $('#pickModal').classList.remove('open'); pickTarget=-1; });

/* ---------- 排期规则 ---------- */
$('#rlExAdd').addEventListener('click', ()=>{
    const d=$('#rlEx').value;
    if(!/^\d{4}-\d{2}-\d{2}$/.test(d)){ toast('先选要排除的日期','err'); return; }
    if(!excl.includes(d)) excl.push(d);
    $('#rlEx').value=''; renderExcl();
});
function renderExcl(){
    $('#rlExChips').innerHTML = excl.map(d=>`<span class="chip">${d}<button type="button" data-x="${d}">×</button></span>`).join('');
}
$('#rlExChips').addEventListener('click', e=>{ const b=e.target.closest('button[data-x]'); if(!b) return; excl=excl.filter(d=>d!==b.dataset.x); renderExcl(); });

/* ---------- 生成器（日期时间真实感） ---------- */
function rInt(a,b){ return a+Math.floor(Math.random()*(b-a+1)); }
function shuffle(a){ const x=[...a]; for(let i=x.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [x[i],x[j]]=[x[j],x[i]]; } return x; }
function hm2m(hm){ const p=String(hm).split(':'); return (+p[0])*60+(+(p[1]||0)); }
function m2hm(m){ m=((m%1440)+1440)%1440; return pad2(Math.floor(m/60))+':'+pad2(m%60); }
function dayTimes(n, amS,amE,pmS,pmE){
    const amCap=Math.max(0, 1+Math.floor((amE-amS-45)/8));
    const pmCap=Math.max(0, 1+Math.floor((pmE-pmS-25)/8));
    if(n>amCap+pmCap) return null;
    let nAm=Math.min(n, amCap, Math.max(1, Math.round(n*0.55)+rInt(-1,1)));
    if(n-nAm>pmCap) nAm=n-pmCap;
    if(nAm<0) nAm=0;
    const wave=(start,end,headMax,cnt)=>{
        if(cnt<=0) return [];
        const t0=start+rInt(0,headMax);
        let gaps=Array.from({length:cnt-1},()=>rInt(8,35));
        const span=gaps.reduce((x,y)=>x+y,0), room=end-t0;
        if(span>room){
            const extraSum=gaps.reduce((x,g)=>x+(g-8),0);
            const k=extraSum>0?Math.min(1, Math.max(0, room-8*(cnt-1))/extraSum):0;
            gaps=gaps.map(g=>8+Math.round((g-8)*k));
        }
        const ts=[t0]; gaps.forEach(g=>ts.push(ts[ts.length-1]+g)); return ts;
    };
    return [...wave(amS,amE,45,nAm), ...wave(pmS,pmE,25,n-nAm)];
}
function genSchedule(count, end, exclArr, skipWk, perDay){
    const start=todayIso();
    if(!/^\d{4}-\d{2}-\d{2}$/.test(end)) return {err:'先选截止日期'};
    if(end<start) return {err:'截止日期不能早于今天'};
    const ex=new Set(exclArr||[]);
    const amS=hm2m('08:30'),amE=hm2m('11:40'),pmS=hm2m('14:00'),pmE=hm2m('17:40');
    const days=[];
    for(let d=new Date(start+'T00:00:00'), e=new Date(end+'T00:00:00'); d<=e; d.setDate(d.getDate()+1)){
        const iso=d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
        if(ex.has(iso)) continue;
        if(skipWk && (d.getDay()===0||d.getDay()===6)) continue;
        days.push(iso);
    }
    if(!days.length) return {err:'范围内没有可用日期（都被排除了？）'};
    const capDay=(1+Math.floor((amE-amS-45)/8))+(1+Math.floor((pmE-pmS-25)/8));
    const per=Math.min(Math.max(1,perDay|0), capDay);
    if(days.length*per<count) return {err:'日期不够分：'+days.length+'天×每天'+per+'家 < '+count+'家，放宽截止/减少排除'};
    const nDays=Math.min(days.length, Math.max(Math.ceil(count/per), Math.ceil(count/10)));
    const useDays=shuffle(days).slice(0,nDays).sort();
    const counts=new Array(nDays).fill(Math.floor(count/nDays));
    let left=count-Math.floor(count/nDays)*nDays;
    while(left>0){ const i=rInt(0,nDays-1); if(counts[i]<per){ counts[i]++; left--; } }
    const out=[]; let k=0;
    for(let di=0; di<nDays; di++){
        const ts=dayTimes(counts[di],amS,amE,pmS,pmE)||[];
        for(const t of ts) out.push({date:useDays[di], time:m2hm(t), ki:k++});
    }
    return {slots:out.slice(0,count)};
}

/* ---------- 分组 + 排期 ---------- */
$('#wkPlanBtn').addEventListener('click', ()=>{
    if(!wkPhotos.length){ toast('先传陈列照','err'); return; }
    // 1) 分组：指定的直接归，没指定的随机派给已命名门店（每家≤5张）
    const groups=new Map();
    const un=[];
    wkPhotos.forEach(p=>{
        if(p.store!=null){ if(!groups.has(p.store)) groups.set(p.store,[]); groups.get(p.store).push(p); }
        else un.push(p);
    });
    if(un.length){
        const pool=shuffle(namedStores());
        if(!pool.length){ toast('没有已命名的门店——先去「门店」页填店名','err'); return; }
        for(const p of un){
            const t=pool.find(s=>((groups.get(s.no)||[]).length)<MAX_PER_STORE);
            if(!t){ toast('照片太多：已命名门店每家最多'+MAX_PER_STORE+'张。多命名几家或删照片','err'); return; }
            if(!groups.has(t.no)) groups.set(t.no,[]);
            groups.get(t.no).push(p);
        }
    }
    const rows=[...groups.entries()].map(([no,ps])=>{
        const s=stores.find(x=>x.no===no)||{};
        return {no, name:s.name||'', addr:s.addr||('泉州市·'+(s.name||'')), photos:ps};
    }).sort((a,b)=>a.no-b.no);
    // 2) 日期时间
    const g=genSchedule(rows.length, $('#rlEnd').value, excl, $('#rlSkipWk').checked, +$('#rlPerDay').value||12);
    if(g.err){ toast('❌ '+g.err,'err'); return; }
    rows.forEach((r,i)=>{ r.date=g.slots[i].date; r.time=g.slots[i].time; });
    wkPlan={rows};
    renderPlan(); renderWk();
    toast('✅ 排期已生成：'+rows.length+'家 '+wkPhotos.length+'张。日期时间不合理就直接点单元格改','ok');
    $('#wkGoBtn').scrollIntoView({behavior:'smooth', block:'center'});
});
function renderPlan(){
    if(!wkPlan){ $('#wkPlanList').innerHTML=''; $('#wkGoBtn').style.display='none'; return; }
    $('#wkPlanList').innerHTML = wkPlan.rows.map((r,i)=>`
        <div class="pl-row" data-i="${i}">
            <div class="pl-idx">${i+1}</div>
            <div class="pl-main">
                <div class="pl-name">#${pad2(r.no)} ${esc(r.name)}</div>
                <div class="pl-addr">${esc(r.addr)}</div>
            </div>
            <input type="date" data-f="date" value="${r.date}">
            <input type="time" data-f="time" value="${r.time}">
            <div class="pl-cnt" style="grid-column:1/-1;text-align:right">${r.photos.length}张</div>
        </div>`).join('');
    $('#wkGoBtn').style.display='';
}
$('#wkPlanList').addEventListener('input', e=>{
    const row=e.target.closest('.pl-row'); if(!row||!wkPlan) return;
    const r=wkPlan.rows[+row.dataset.i]; r[e.target.dataset.f]=e.target.value;
});

/* ---------- 加工 ---------- */
async function makeWork(file){
    let bmp=null;
    try{ bmp=await createImageBitmap(file,{resizeWidth:1920,resizeQuality:'medium'}); }catch(e){}
    if(!bmp) bmp=await createImageBitmap(file);
    let w=bmp.width, h=bmp.height;
    const L=Math.max(w,h);
    if(L>EXPORT_MAX_LONG){ const sc=EXPORT_MAX_LONG/L; w=Math.round(w*sc); h=Math.round(h*sc); }
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    const cx=c.getContext('2d');
    cx.imageSmoothingEnabled=true; cx.imageSmoothingQuality='high';
    cx.drawImage(bmp,0,0,w,h);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',EXPORT_QUALITY));
    const thumb=await scaleTo(c,400,0.7);
    if(bmp.close) bmp.close();
    return {blob:blob||file, thumb:thumb||''};
}
async function blobToCanvas(blob){
    const bmp=await createImageBitmap(blob);
    let w=bmp.width, h=bmp.height;
    const L=Math.max(w,h);
    if(L>EXPORT_MAX_LONG){ const sc=EXPORT_MAX_LONG/L; w=Math.round(w*sc); h=Math.round(h*sc); }
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    const cx=c.getContext('2d');
    cx.imageSmoothingEnabled=true; cx.imageSmoothingQuality='high';
    cx.drawImage(bmp,0,0,w,h);
    return {canvas:c, bmp};
}
async function doorBlobOf(s){
    if(s.doorData){ const b=dataUrlToBlob(s.doorData); if(b) return b; }
    if(!s.door) return null;
    if(doorCache.has(s.door)) return doorCache.get(s.door);
    const r=await fetch(s.door);
    if(!r.ok) throw new Error('HTTP '+r.status);
    const b=await r.blob();
    doorCache.set(s.door,b);
    return b;
}
function dataUrlToBlob(u){
    try{
        const [head,b64]=u.split(','); const mime=(head.match(/data:(.*?);/)||[,'image/jpeg'])[1];
        const bin=atob(b64); const arr=new Uint8Array(bin.length);
        for(let i=0;i<bin.length;i++) arr[i]=bin.charCodeAt(i);
        return new Blob([arr],{type:mime});
    }catch(e){ return null; }
}
async function wmBlob(blob, time, date, addr, note){
    const {canvas, bmp}=await blobToCanvas(blob);
    renderWatermark(canvas, {image:bmp, time, date:wmFmtDate(date), address:addr, note, scale:2});
    if(bmp.close) bmp.close();
    return await new Promise(r=>canvas.toBlob(r,'image/jpeg',EXPORT_QUALITY));
}
$('#wkGoBtn').addEventListener('click', async ()=>{
    if(!wkPlan||!wkPlan.rows.length){ toast('先生成排期','err'); return; }
    const note=$('#wkNote').value.trim();
    if(!note){ toast('先填水印备注行','err'); return; }
    if(typeof JSZip==='undefined'){ toast('压缩库没加载出来，刷新重试','err'); return; }
    const btn=$('#wkGoBtn'); const old=btn.textContent;
    btn.disabled=true;
    const zip=new JSZip();
    const folder=zip.folder(TAB_NAME[wkCat]);
    let done=0, fail=[];
    try{
        for(let i=0;i<wkPlan.rows.length;i++){
            const r=wkPlan.rows[i];
            const s=stores.find(x=>x.no===r.no)||{};
            btn.textContent='⏳ 加工 '+(i+1)+'/'+wkPlan.rows.length+'：'+r.name;
            let doorBlob=null;
            try{ doorBlob=await doorBlobOf(s); }catch(e){}
            if(!doorBlob){ fail.push(r.name+'（没门头照）'); continue; }
            const pre=pad2(i+1)+clean(r.name);
            const dBlob=await wmBlob(doorBlob, r.time, r.date, r.addr, note);
            if(dBlob) folder.file(pre+'门头.jpg', dBlob);
            let t=r.time;
            for(let k=0;k<r.photos.length;k++){
                t=addMinutes(t, 1+Math.floor(Math.random()*10));
                const pBlob=await wmBlob(r.photos[k].blob, t, r.date, r.addr, note);
                if(pBlob) folder.file(pre+'陈列'+(k+1)+'.jpg', pBlob);
            }
            done++;
        }
        if(!done){ toast('❌ 一家都没加工成功'+(fail.length?'：'+fail.join('、'):''),'err'); return; }
        btn.textContent='⏳ 打包中…';
        const out=await zip.generateAsync({type:'blob'});
        const d=new Date();
        saveAs(out, TAB_NAME[wkCat]+'_'+d.getFullYear()+pad2(d.getMonth()+1)+pad2(d.getDate())+'.zip');
        toast('✅ 完成：'+done+'家'+wkPhotos.length+'张已打包下载'+(fail.length?'；跳过：'+fail.join('、'):''), 'ok');
        wkPhotos=[]; wkPlan=null; renderWk(); renderPlan();
    }catch(err){
        toast('加工失败：'+(err.message||err),'err');
    }finally{
        btn.disabled=false; btn.textContent=old;
    }
});

/* ---------- tab / init ---------- */
$('#tab-stores').addEventListener('click', ()=>sw(0));
$('#tab-work').addEventListener('click', ()=>sw(1));
function sw(i){
    $('#tab-stores').classList.toggle('on', i===0);
    $('#tab-work').classList.toggle('on', i===1);
    $('#view-stores').classList.toggle('on', i===0);
    $('#view-work').classList.toggle('on', i===1);
    window.scrollTo({top:0});
}
$('#wkNote').value=localStorage.getItem(M3_NOTE)||'力诚食品-泉州办-何非凡';
$('#wkNote').addEventListener('input', e=>{ try{ localStorage.setItem(M3_NOTE, e.target.value); }catch(_){} });
(function(){
    const d=new Date(); d.setDate(d.getDate()+7);
    $('#rlEnd').value=d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
})();
loadStores(); renderStores(); renderWk();
})();

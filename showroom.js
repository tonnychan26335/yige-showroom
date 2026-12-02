'use strict';
const index = new Map([...workGroups, ...videoGroups].flatMap(group=>group.items).map(entry=>[entry.id,entry]));
const preview = document.querySelector('#preview');
const previewMedia = document.querySelector('#preview-media');
const styleText = document.querySelector('#style-text');
const goalText = document.querySelector('#goal-text');
const copyStatus = document.querySelector('#copy-status');
const copyText = document.querySelector('#copy-text');

function button(label,field,id,css='') {
  return '<button type="button" class="button '+css+'" data-'+field+'="'+id+'">'+label+'</button>';
}
function link(label,url,opts='') {
  return '<a href="'+url+'" class="button" target="_blank" rel="noopener" '+opts+'>'+label+'</a>';
}
function card(entry) {
  let visual;
  if (entry.type === 'web' && !entry.image) {
    visual = '<div class="screen iframe"><iframe loading="lazy" src="'+entry.url+'" title="'+entry.title+'页面缩图" tabindex="-1" inert></iframe></div>';
  } else {
    const cover = '<img src="'+entry.image+'" alt="" loading="lazy" decoding="async">'+(entry.cover?'<span class="course-title"><small>一格实操课</small><strong>'+entry.cover+'</strong></span>':'')+(entry.type==='video'?'<span class="play-hint" aria-hidden="true"></span>':'');
    if (entry.type === 'web' || entry.type === 'ppt') {
      visual = '<a class="screen '+(entry.type==='web'?'photo':'')+'" href="'+(entry.preview||entry.url)+'" target="_blank" rel="noopener" aria-label="打开'+entry.title+'">'+cover+'</a>';
    } else {
      visual = '<button type="button" class="screen '+(entry.cls||'')+'" data-view="'+entry.id+'" aria-label="查看'+entry.title+'">'+cover+'</button>';
    }
  }
  let primary;
  if (entry.type === 'web') primary=link(entry.action||'打开演示',entry.url);
  if (entry.type === 'ppt') primary=link('查看 PDF',entry.preview)+link('下载 PPTX',entry.url,'download');
  if (entry.type === 'art') primary=button(entry.action||(entry.cover?'查看封面':'查看原图'),'view',entry.id);
  if (entry.type === 'video') primary=button('播放片段','view',entry.id);
  return '<article class="product" data-entry="'+entry.id+'" data-type="'+entry.type+'">'+visual+'<div class="product-text"><h4>'+entry.title+'</h4><p>'+entry.note+'</p><div class="actions">'+primary+
    (entry.extra?link(entry.extra[1],entry.extra[0]):'')+button('选参考','choose',entry.id,'choose')+'</div></div></article>';
}
const videoCredit = '选题、口播、剪辑、成片与发布均由本人完成。';
function render(groups, jumps, sections, credit = '') {
  document.getElementById(jumps).innerHTML=groups.map(g=>'<a href="#'+g.id+'">'+g.title+'</a>').join('');
  document.getElementById(sections).innerHTML=groups.map(g=>'<section class="group" id="'+g.id+'"><h3>'+g.title+'</h3>'+
    (g.note?'<p class="group-note">'+g.note+'</p>':'')+(credit?'<p class="creation-credit">'+credit+'</p>':'')+'<div class="cards">'+g.items.map(card).join('')+'</div></section>').join('');
}
function renderScreenshotGallery(entry) {
  const gallery = document.createElement('div');
  gallery.className = 'screenshot-gallery';
  const controls = document.createElement('div');
  controls.className = 'screenshot-controls';
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','切换实机截图');
  const fullImage = document.createElement('a');
  fullImage.target = '_blank';
  fullImage.rel = 'noopener';
  const image = document.createElement('img');
  fullImage.append(image);
  const choices = entry.gallery.map((screen, position) => {
    const choice = document.createElement('button');
    choice.type = 'button';
    choice.className = 'button';
    choice.textContent = screen.label;
    choice.addEventListener('click', () => showScreen(position));
    return choice;
  });
  function showScreen(position) {
    const screen = entry.gallery[position];
    image.src = screen.image;
    image.alt = entry.title+' · '+screen.label;
    fullImage.href = screen.image;
    fullImage.setAttribute('aria-label','新窗口打开'+screen.label+'原图');
    choices.forEach((choice, index) => choice.setAttribute('aria-pressed', String(index === position)));
  }
  controls.append(...choices);
  gallery.append(controls,fullImage);
  showScreen(0);
  previewMedia.replaceChildren(gallery);
}

function openPreview(entry) {
  document.querySelector('#preview-title').textContent=entry.title;
  document.querySelector('#preview-note').textContent=entry.note+(entry.type==='video'?' '+videoCredit:'');
  if (entry.gallery) {
    renderScreenshotGallery(entry);
  } else if (entry.type === 'video') {
    previewMedia.innerHTML='<video controls playsinline preload="metadata" poster="'+entry.image+'" src="'+entry.url+'"></video>';
  } else {
    previewMedia.innerHTML=entry.cover?'<div class="expanded-course"><img src="'+entry.image+'" alt=""><span class="course-title"><small>一格实操课</small><strong>'+entry.cover+'</strong></span></div>':'<a href="'+entry.image+'" target="_blank" rel="noopener" aria-label="新窗口打开高清图"><img src="'+entry.image+'" alt="'+entry.title+'"></a>';
  }
  preview.showModal();
}


function renderFeatured() {
  const featured = [
    ['web-night-beacon','art/night-beacon.webp','夜航信标','交互网站 · 可切换晨昏'],
    ['poster-guangzhou',null,'广州吃货暴走地图','城市主题海报 · 查看原图'],
    ['project-stock-demo',null,'股票工作台','真实项目 · 查看实机截图']
  ];
  document.querySelector('#feature-grid').innerHTML = featured.map(([id,cover,title,detail]) => {
    const entry = index.get(id);
    const inner = '<img src="'+(cover||entry.image)+'" alt="" loading="lazy" decoding="async"><span class="feature-caption"><strong>'+title+'</strong><small>'+detail+'</small></span>';
    if (entry.type === 'web') {
      return '<a class="feature-card" href="'+entry.url+'" target="_blank" rel="noopener">'+inner+'</a>';
    }
    return '<button type="button" class="feature-card" data-view="'+id+'">'+inner+'</button>';
  }).join('');
}

const savedKey = 'yige-showroom-references-v1';
const references = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(savedKey)||'[]');
  if (Array.isArray(saved)) saved.filter(id=>index.has(id)).forEach(id=>references.add(id));
} catch {
  // The list still works for the current visit if storage is unavailable.
}
const referenceList = document.querySelector('#reference-list');
const referenceEmpty = document.querySelector('#reference-empty');
const navCount = document.querySelector('#nav-count');
const selectionStatus = document.querySelector('#selection-status');

function renderReferences() {
  navCount.hidden = references.size === 0;
  navCount.textContent = references.size;
  referenceEmpty.hidden = references.size > 0;
  referenceList.hidden = references.size === 0;
  const rows = [...references].map(id => {
    const item = document.createElement('li');
    const title = document.createElement('span');
    title.textContent = index.get(id).title;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.dataset.removeReference = id;
    remove.textContent = '×';
    remove.setAttribute('aria-label','移除'+title.textContent);
    item.append(title,remove);
    return item;
  });
  referenceList.replaceChildren(...rows);
  document.querySelectorAll('[data-choose]').forEach(control => {
    const active = references.has(control.dataset.choose);
    control.setAttribute('aria-pressed',String(active));
    control.textContent = active ? '已选参考' : '选参考';
  });
}

function toggleReference(id) {
  const alreadySelected = references.has(id);
  if (alreadySelected) references.delete(id);
  else references.add(id);
  try {
    localStorage.setItem(savedKey,JSON.stringify([...references]));
  } catch {
    // Keep the working selection in memory.
  }
  selectionStatus.textContent = (alreadySelected?'已移除':'已加入参考清单')+'：'+index.get(id).title;
  renderReferences();
}

const query = document.querySelector('#work-search');
const clearSearch = document.querySelector('#clear-search');
const searchStatus = document.querySelector('#search-status');
const groupTitles = new Map([...workGroups,...videoGroups].map(group=>[group.id,group.title]));

function applySearch() {
  const words = query.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  let matches = 0;
  document.querySelectorAll('#work-sections .group,#video-sections .group').forEach(group => {
    let groupMatches = 0;
    group.querySelectorAll('.product[data-entry]').forEach(card => {
      const entry = index.get(card.dataset.entry);
      const searchable = [entry.title,entry.note,entry.cover,groupTitles.get(group.id)].filter(Boolean).join(' ').toLocaleLowerCase();
      const found = words.every(word=>searchable.includes(word));
      card.hidden = !found;
      if (found) groupMatches++;
    });
    group.hidden = groupMatches === 0;
    matches += groupMatches;
    for (const link of document.querySelectorAll('.jumps a[href="#'+group.id+'"]')) link.hidden = group.hidden;
  });
  clearSearch.hidden = words.length === 0;
  searchStatus.textContent = words.length ? (matches ? '找到 '+matches+' 件作品' : '没找到匹配作品，试试名称或类别。') : '';
}
query.addEventListener('input',applySearch);
clearSearch.addEventListener('click',()=>{
  query.value = '';
  applySearch();
  query.focus();
});

document.addEventListener('click',event=>{
  const remove = event.target.closest('[data-remove-reference]');
  if (remove) {
    toggleReference(remove.dataset.removeReference);
    (referenceList.querySelector('button')||styleText).focus();
    return;
  }
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor && query.value) {
    const group = document.getElementById(anchor.hash.slice(1));
    if (group?.hidden) {
      query.value = '';
      applySearch();
    }
  }
  const target = event.target.closest('[data-view],[data-choose]');
  if (!target) return;
  const entry = index.get(target.dataset.view||target.dataset.choose);
  if (!entry) return;
  if (target.dataset.view) openPreview(entry);
  if (target.dataset.choose) toggleReference(entry.id);
});

document.querySelector('#close-preview').addEventListener('click',()=>preview.close());
preview.addEventListener('close',()=>previewMedia.replaceChildren());
document.querySelector('#copy-request').addEventListener('click',async()=>{
  const titles = [...references].map(id=>index.get(id).title);
  const choice = styleText.value.trim();
  const goal = goalText.value.trim();
  if (!titles.length&&!choice&&!goal) {
    copyStatus.textContent='选一件参考作品，或填写你想做的内容。';
    return;
  }
  const request = [
    '一格造物所 定制需求',
    titles.length?'参考作品\n'+titles.map(title=>'· '+title).join('\n'):'',
    choice?'补充参考 '+choice:'',
    goal?'希望制作 '+goal:''
  ].filter(Boolean).join('\n');
  try {
    await navigator.clipboard.writeText(request);
    copyText.hidden=true;
    copyStatus.textContent='已复制定制需求。';
  } catch {
    copyText.value=request;
    copyText.hidden=false;
    copyText.select();
    copyStatus.textContent='需求已选中，可以手动复制。';
  }
});

renderFeatured();
render(workGroups,'work-jumps','work-sections');
render(videoGroups,'video-jumps','video-sections',videoCredit);
renderReferences();
const observer = new ResizeObserver(records=>{
  for(const record of records) {
    const frame=record.target.querySelector('iframe');
    if(frame) frame.style.transform='scale('+record.contentRect.width/940+')';
  }
});
document.querySelectorAll('.screen.iframe').forEach(card=>observer.observe(card));

function startDive() {
  const journey = document.querySelector('#dive');
  const frame = document.querySelector('#dive-frame');
  const image = document.querySelector('#ocean-image');
  const label = document.querySelector('#depth-label');
  const catalogue = document.querySelector('#works');
  const masthead = document.querySelector('.masthead');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value=>Math.min(1,Math.max(0,value));
  let geometry;
  let scheduled = false;
  const waterline = .375;

  function frameOcean() {
    if (image.naturalWidth) {
      const width = frame.clientWidth;
      const height = frame.clientHeight;
      const scale = Math.max(width/image.naturalWidth,height/(image.naturalHeight*.56));
      const plateWidth = image.naturalWidth*scale;
      const plateHeight = image.naturalHeight*scale;
      const start = Math.max(0,waterline*plateHeight-height*.56);
      geometry = {start,end:Math.max(start,plateHeight-height)};
      image.style.setProperty('--ocean-width',plateWidth+'px');
      image.style.setProperty('--ocean-height',plateHeight+'px');
      image.style.setProperty('--ocean-x',(width-plateWidth)*.73+'px');
      image.dataset.framed = 'true';
    }
    drawDive();
  }

  function drawDive() {
    const range = Math.max(1,journey.offsetHeight-frame.offsetHeight);
    const depth = reduced.matches ? 0 : clamp(-journey.getBoundingClientRect().top/range);
    const ease = depth*depth*(3-2*depth);
    if (geometry) {
      image.style.setProperty('--ocean-y',-(geometry.start+(geometry.end-geometry.start)*ease)+'px');
    }
    journey.style.setProperty('--depth',depth.toFixed(3));
    journey.dataset.ink = depth > .32 ? 'light' : 'dark';
    label.textContent = depth < .21 ? '海面' : depth < .64 ? '下潜' : '水下';
    const belowHero = journey.getBoundingClientRect().bottom < masthead.offsetHeight+10;
    document.documentElement.dataset.showroomTone = catalogue.getBoundingClientRect().top < masthead.offsetHeight+25
      ? 'paper' : (belowHero||depth>.28?'deep':'surface');
  }

  function requestDraw() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(()=>{
      scheduled = false;
      drawDive();
    });
  }

  image.addEventListener('load',frameOcean);
  addEventListener('scroll',requestDraw,{passive:true});
  reduced.addEventListener('change',frameOcean);
  new ResizeObserver(frameOcean).observe(frame);
  frameOcean();
}
startDive();

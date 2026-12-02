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
function card(entry,groupId) {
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
  return '<article class="product" data-entry="'+entry.id+'" data-type="'+entry.type+'" data-group="'+groupId+'"><div class="display-frame">'+visual+'</div>'+'<div class="product-text"><h4>'+entry.title+'</h4><p>'+entry.note+'</p><div class="actions">'+primary+
    (entry.extra?link(entry.extra[1],entry.extra[0]):'')+button('选参考','choose',entry.id,'choose')+'</div></div></article>';
}
const videoCredit = '选题、口播、剪辑、成片与发布均由本人完成。';
function render(groups, jumps, sections, credit = '') {
  const type = sections === 'work-sections' ? 'work' : 'video';
  const total = groups.reduce((count, group) => count + group.items.length, 0);
  const root = type === 'work' ? 'works' : 'video';
  const all = type === 'work' ? '全部作品' : '全部系列';
  const nav = document.getElementById(jumps);
  nav.innerHTML = collectionLink(root,'all',type,all,total) + groups.map(group=>collectionLink(group.id,group.id,type,group.title,group.items.length)).join('');
  document.getElementById(sections).innerHTML = groups.map(group => (
    '<section class="group" id="'+group.id+'"><header class="group-head"><div><h3>'+group.title+'</h3>'+
    (group.note?'<p class="group-note">'+group.note+'</p>':'')+
    (credit?'<p class="creation-credit">'+credit+'</p>':'')+
    '</div><span class="group-count">'+group.items.length+' 件作品</span></header>'+
    '<div class="cards">'+group.items.map(entry=>card(entry,group.id)).join('')+'</div></section>'
  )).join('');
}

function collectionLink(anchor,group,type,title,count) {
  return '<a href="#'+anchor+'" data-collection="'+type+'" data-group-target="'+group+'"><span>'+title+'</span><span class="category-count" aria-hidden="true">'+count+'</span></a>';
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
  const actions = document.querySelector('#preview-actions');
  actions.innerHTML = button('选参考','choose',entry.id) + (entry.type === 'art' && !entry.gallery && !entry.cover ? link('打开原图',entry.image) : '');
  renderReferences();
  preview.showModal();
}


function renderFeatured() {
  const items = [
    ['web-night-beacon','art/night-beacon.webp','夜航信标','切换晨雾、蓝调与夜航，沿海岸查看进湾路线。','打开交互网站','交互网站'],
    ['poster-guangzhou',null,'广州吃货暴走地图','骑楼、珠江和粤式美食画在一张手绘地图里。','看海报原图','城市海报'],
    ['project-stock-demo',null,'股票工作台','查看今日复盘、板块异动、盘中策略和桌面提醒。','看四张实机截图','落地项目']
  ];
  const switcher = document.querySelector('#feature-switch');
  const stage = document.querySelector('#feature-grid');
  const covers = items.map(([id,cover])=>cover||index.get(id).image);
  switcher.innerHTML = items.map(([, ,title, , ,category], position) =>
    '<button type="button" data-stage="'+position+'" aria-pressed="false"><img src="'+covers[position]+'" alt="" loading="lazy"><span><strong>'+title+'</strong><small>'+category+'</small></span></button>'
  ).join('');
  function show(position) {
    const [id,,title,detail,action] = items[position];
    const entry = index.get(id);
    const cta = entry.type === 'web' ? link(action,entry.url) : button(action,'view',id);
    stage.innerHTML = '<article class="feature-stage stage-in" data-example="'+id+'"><img src="'+covers[position]+'" alt="" loading="lazy"><div class="feature-stage-copy"><h3>'+title+'</h3><p>'+detail+'</p>'+cta+'</div></article>';
    switcher.querySelectorAll('[data-stage]').forEach(control=>control.setAttribute('aria-pressed',String(Number(control.dataset.stage)===position)));
  }
  switcher.addEventListener('click',event=>{
    const item = event.target.closest('[data-stage]');
    if (item && item.getAttribute('aria-pressed') === 'false') show(Number(item.dataset.stage));
  });
  show(0);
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
const collections = [
  {type:'work',groups:workGroups,stage:'#work-sections',nav:'#work-jumps',root:'works'},
  {type:'video',groups:videoGroups,stage:'#video-sections',nav:'#video-jumps',root:'video'}
];
const active = {work:'applied',video:videoGroups[0].id};

function applySearch() {
  const words = query.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const collection of collections) {
    const {type, stage, nav} = collection;
    const counts = new Map();
    document.querySelectorAll(stage+' .group').forEach(group=>{
      let groupMatches = 0;
      group.querySelectorAll('.product[data-entry]').forEach(product=>{
        const entry = index.get(product.dataset.entry);
        const searchable = [entry.title,entry.note,entry.cover,groupTitles.get(group.id)].filter(Boolean).join(' ').toLocaleLowerCase();
        const found = words.every(word=>searchable.includes(word));
        product.hidden = !found;
        if (found) groupMatches++;
      });
      counts.set(group.id,groupMatches);
      group.hidden = words.length ? !groupMatches : active[type] !== 'all' && active[type] !== group.id;
      group.querySelector('.group-count').textContent = groupMatches+' 件作品';
    });
    const subtotal = [...counts.values()].reduce((a,b)=>a+b,0);
    matches += subtotal;
    document.querySelectorAll(nav+' [data-group-target]').forEach(control=>{
      const id = control.dataset.groupTarget;
      const count = id === 'all' ? subtotal : counts.get(id);
      control.querySelector('.category-count').textContent = count;
      control.setAttribute('aria-current',String(!words.length&&active[type]===id));
      control.hidden = !!words.length && count === 0;
    });
  }
  clearSearch.hidden = words.length === 0;
  searchStatus.textContent = words.length ? (matches?'找到 '+matches+' 件作品':'没找到匹配作品，试试名称或类别。') : '';
}

function selectLocation(hash,resetSearch=false) {
  const group = hash.slice(1);
  const collection = collections.find(item=>item.groups.some(entry=>entry.id===group));
  if (!collection) return false;
  active[collection.type] = group;
  if (resetSearch) query.value = '';
  applySearch();
  return true;
}

window.addEventListener('hashchange',()=>selectLocation(location.hash,true));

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
  if (anchor?.dataset.collection) {
    active[anchor.dataset.collection] = anchor.dataset.groupTarget;
    query.value = '';
    applySearch();
  } else if (anchor) {
    selectLocation(anchor.hash,true);
    if (query.value && (anchor.hash === '#works' || anchor.hash === '#video')) {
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
preview.addEventListener('close',()=>{
  previewMedia.replaceChildren();
  document.querySelector('#preview-actions').replaceChildren();
});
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
if (selectLocation(location.hash)) {
  requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'start',behavior:'instant'}));
} else applySearch();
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
  const video = document.querySelector('#ocean-video');
  const ocean = video.parentElement;
  const toggle = document.querySelector('#dive-toggle');
  const label = document.querySelector('#depth-label');
  const catalogue = document.querySelector('#works');
  const film = document.querySelector('#video');
  const masthead = document.querySelector('.masthead');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value=>Math.min(1,Math.max(0,value));
  let geometry;
  let scheduled = false;
  let inView = true;
  let pausedByUser = false;

  function syncMotion() {
    toggle.hidden = reduced.matches;
    if (reduced.matches) {
      video.pause();
      ocean.dataset.motion = 'still';
      return;
    }
    if (!video.getAttribute('src')) video.src = video.dataset.src;
    if (!inView || pausedByUser) {
      video.pause();
      return;
    }
    video.play().catch(()=>{toggle.textContent='播放海面视频';});
  }

  video.addEventListener('playing',()=>{
    ocean.dataset.motion = 'playing';
    toggle.textContent = '暂停海面视频';
  });
  video.addEventListener('pause',()=>{
    ocean.dataset.motion = reduced.matches || video.readyState<2 ? 'still' : 'paused';
    toggle.textContent = '播放海面视频';
  });
  toggle.addEventListener('click',()=>{
    pausedByUser = !video.paused;
    syncMotion();
  });
  new IntersectionObserver(([entry])=>{
    inView = entry.intersectionRatio >= .16;
    syncMotion();
  },{threshold:.16}).observe(frame);

  function frameOcean() {
    if (image.naturalWidth) {
      const width = frame.clientWidth;
      const height = frame.clientHeight;
      const scale = Math.max(width/image.naturalWidth,height/(image.naturalHeight*.56));
      const plateWidth = image.naturalWidth*scale;
      const plateHeight = image.naturalHeight*scale;
      const start = Math.max(0,.375*plateHeight-height*.56);
      geometry = {start,end:Math.max(start,plateHeight-height)};
      ocean.style.setProperty('--ocean-width',plateWidth+'px');
      ocean.style.setProperty('--ocean-height',plateHeight+'px');
      ocean.style.setProperty('--ocean-x',(width-plateWidth)*.73+'px');
      image.dataset.framed = 'true';
      video.dataset.framed = 'true';
    }
    drawDive();
  }

  function drawDive() {
    const range = Math.max(1,journey.offsetHeight-frame.offsetHeight);
    const rect = journey.getBoundingClientRect();
    const depth = reduced.matches ? 0 : clamp(-rect.top/range);
    const ease = depth*depth*(3-2*depth);
    if (geometry) {
      ocean.style.setProperty('--ocean-y',-(geometry.start+(geometry.end-geometry.start)*ease)+'px');
    }
    journey.style.setProperty('--depth',depth.toFixed(3));
    journey.dataset.ink = depth > .32 ? 'light' : 'dark';
    label.textContent = depth < .21 ? '海面' : depth < .64 ? '下潜' : '水下';
    const cutoff = masthead.offsetHeight+22;
    const filmRect = film.getBoundingClientRect();
    const overFilm = filmRect.top < cutoff && filmRect.bottom > cutoff;
    document.documentElement.dataset.showroomTone = overFilm ? 'deep' : catalogue.getBoundingClientRect().top < cutoff
      ? 'paper' : (rect.bottom<cutoff||depth>.28?'deep':'surface');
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
  reduced.addEventListener('change',()=>{frameOcean();syncMotion();});
  new ResizeObserver(frameOcean).observe(frame);
  frameOcean();
  syncMotion();
}
startDive();

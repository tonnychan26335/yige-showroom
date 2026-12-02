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
    const cover = '<img src="'+entry.image+'" alt="" loading="lazy" decoding="async">'+(entry.cover?'<span class="course-title"><small>一格实操课</small><strong>'+entry.cover+'</strong></span>':'');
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
  return '<article class="product">'+visual+'<div class="product-text"><h4>'+entry.title+'</h4><p>'+entry.note+'</p><div class="actions">'+primary+
    (entry.extra?link(entry.extra[1],entry.extra[0]):'')+button('选此样式','choose',entry.id,'choose')+'</div></div></article>';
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

document.addEventListener('click',event=>{
  const target=event.target.closest('[data-view],[data-choose]');
  if (!target) return;
  const entry=index.get(target.dataset.view||target.dataset.choose);
  if (!entry) return;
  if (target.dataset.view) openPreview(entry);
  if (target.dataset.choose) {
    styleText.value=entry.title;
    location.hash='custom';
    goalText.focus({preventScroll:true});
  }
});

document.querySelector('#close-preview').addEventListener('click',()=>preview.close());
preview.addEventListener('close',()=>previewMedia.replaceChildren());
document.querySelector('#copy-request').addEventListener('click',async()=>{
  const choice=styleText.value.trim();
  const goal=goalText.value.trim();
  if (!choice&&!goal) {
    copyStatus.textContent='加一个参考作品或填写你想做的内容。';
    return;
  }
  const request=['一格造物所 定制需求',choice?'参考作品 '+choice:'',goal?'希望制作 '+goal:''].filter(Boolean).join('\n');
  try {
    await navigator.clipboard.writeText(request);
    copyText.hidden=true;
    copyStatus.textContent='已复制，可以粘贴到与你沟通的平台。';
  } catch {
    copyText.value=request;
    copyText.hidden=false;
    copyText.select();
    copyStatus.textContent='文字已选中，可以手动复制。';
  }
});

render(workGroups,'work-jumps','work-sections');
render(videoGroups,'video-jumps','video-sections',videoCredit);
const observer = new ResizeObserver(records=>{
  for(const record of records) {
    const frame=record.target.querySelector('iframe');
    if(frame) frame.style.transform='scale('+record.contentRect.width/940+')';
  }
});
document.querySelectorAll('.screen.iframe').forEach(card=>observer.observe(card));

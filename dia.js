const params = new URLSearchParams(location.search);
const day = Number(document.querySelector('.day-shell')?.dataset.day);
const previewMode = new URLSearchParams(location.search).get('preview') === '1';
const now = new Date();
const unlockedDay = previewMode ? 24 : (now.getMonth() === 11 ? Math.min(now.getDate(), 24) : 0);
const card = document.getElementById('dayCard');
const openedKey = `advent-opened-${now.getFullYear()}`;
function safeUrl(value) {
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : ''; }
  catch (e) { return ''; }
}
function addSnow() {
  const snow = document.getElementById('snow');
  for (let i = 0; i < 32; i++) {
    const f = document.createElement('span'); f.className = 'flake'; f.textContent = '❄';
    f.style.left = Math.random() * 100 + '%'; f.style.fontSize = (8 + Math.random() * 10) + 'px';
    f.style.animationDuration = (9 + Math.random() * 14) + 's'; f.style.animationDelay = (-Math.random() * 20) + 's'; snow.appendChild(f);
  }
}
function showLocked() {
  card.innerHTML = `<div class="day-kicker">Todavía falta un poquito</div><div class="locked-symbol">🔒</div><h1 class="day-title">Esta sorpresa aún está cerrada</h1><p class="locked-message">Vuelve el día ${day} de diciembre para descubrir lo que he preparado para ti. Las sorpresas tienen su momento. ❤️</p>`;
}
function showSurprise() {
  const item = surprises[day - 1] || { title: `Día ${day}`, text: 'Una sorpresa para ti ❤️' };
  document.getElementById('dayNumber').textContent = String(day).padStart(2, '0');
  document.getElementById('dayTitle').textContent = item.title || `Día ${day}`;
  const content = document.getElementById('dayContent');
  content.replaceChildren();

  const imageUrl = item.image && safeUrl(new URL(item.image, location.href).href);
  const hasPhoto = Boolean(imageUrl);
  const isLetter = day === 1 || item.signature;
  const layout = document.createElement('div');
  layout.className = `surprise-layout${hasPhoto ? ' has-photo' : ''}${item.imagePosition === 'left' ? ' photo-left' : ''}${isLetter ? ' letter-layout' : ''}`;

  const paper = document.createElement('div');
  paper.className = 'letter-paper';
  const text = document.createElement('div');
  text.className = 'letter-text';
  (item.text || '').split(/\n\s*\n/).forEach(paragraph => {
    if (!paragraph.trim()) return;
    const p = document.createElement('p');
    p.textContent = paragraph.trim();
    text.appendChild(p);
  });
  paper.appendChild(text);
  if (item.signature) {
    const signature = document.createElement('div');
    signature.className = 'letter-signature';
    signature.textContent = item.signature;
    paper.appendChild(signature);
  }
  if (hasPhoto) {
    const frame = document.createElement('figure');
    frame.className = 'letter-photo-frame';
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = 'Un recuerdo especial';
    img.loading = 'lazy';
    frame.appendChild(img);
    const caption = document.createElement('figcaption');
    caption.textContent = item.imageCaption || 'Un recuerdo nuestro ♥';
    frame.appendChild(caption);
    layout.appendChild(frame);
  }
if (Array.isArray(item.gallery)) {
    item.gallery.forEach(pic => {
      const picUrl = pic.src && safeUrl(new URL(pic.src, location.href).href);
      if (!picUrl) return;
      const fig = document.createElement('figure');
      fig.className = 'letter-photo-frame';
      fig.style.marginTop = '24px';
      const img = document.createElement('img');
      img.src = picUrl;
      img.alt = pic.caption || 'Recuerdo';
      img.loading = 'lazy';
       if (pic.position) {
        img.style.objectPosition = pic.position;
      }
      fig.appendChild(img);
      if (pic.caption) {
        const cap = document.createElement('figcaption');
        cap.textContent = pic.caption;
        fig.appendChild(cap);
      }
      paper.appendChild(fig);

      if (pic.description) {
        const desc = document.createElement('p');
        desc.textContent = pic.description;
        desc.style.marginTop = '10px';
        desc.style.marginBottom = '24px';
        paper.appendChild(desc);
      }
    });
  }
  layout.appendChild(paper);
  content.appendChild(layout);
  const audioUrl = item.audio && safeUrl(new URL(item.audio, location.href).href);
  if (audioUrl) {
    const audioPlayer = document.createElement('audio');
    audioPlayer.controls = true;
    audioPlayer.src = audioUrl;
    audioPlayer.style.width = '100%';
    audioPlayer.style.marginTop = '16px';
    content.appendChild(audioPlayer);
  }
  const linkUrl = item.link && safeUrl(item.link);
  if (linkUrl) {
    const a = document.createElement('a');
    a.className = 'day-link'; a.href = linkUrl; a.target = '_blank';
    a.rel = 'noopener noreferrer'; a.textContent = item.linkText || 'Abrir mi sorpresa ↗';
    content.appendChild(a);
  }
  let opened = [];
  try { opened = JSON.parse(localStorage.getItem(openedKey) || '[]'); } catch (e) { opened = []; }
  if (!opened.includes(day)) { opened.push(day); localStorage.setItem(openedKey, JSON.stringify(opened)); }
}
addSnow();
if (!Number.isInteger(day) || day < 1 || day > 24) { showLocked(); }
else if (day > unlockedDay) { showLocked(); }
else { showSurprise(); }

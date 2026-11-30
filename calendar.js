const calendar = document.getElementById('calendar');
const openedKey = `advent-opened-${new Date().getFullYear()}`;
let opened = [];
try { opened = JSON.parse(localStorage.getItem(openedKey) || '[]'); } catch (e) { opened = []; }
const now = new Date();
const month = now.getMonth(); // diciembre = 11
const today = now.getDate();
const previewMode = new URLSearchParams(location.search).get('preview') === '1';
const unlockedDay = previewMode ? 24 : (month === 11 ? Math.min(today, 24) : 0);
function renderCalendar() {
  calendar.replaceChildren();
  for (let day = 1; day <= 24; day++) {
    const locked = day > unlockedDay;
    const wasOpened = opened.includes(day);
    const a = document.createElement('a');
    a.className = `door${locked ? ' locked' : ''}${wasOpened ? ' opened' : ''}`;
    a.href = locked ? '#': `dias/dia-${String(day).padStart(2,'0')}.html${previewMode ? '?preview=1' : ''}`;
    a.setAttribute('aria-label', locked ? `Día ${day}, bloqueado` : `Abrir día ${day}`);
    if (locked) { a.setAttribute('aria-disabled', 'true'); a.addEventListener('click', e => e.preventDefault()); }
    const lock = document.createElement('span'); lock.className = 'lock'; lock.textContent = '🔒';
    const icon = document.createElement('span'); icon.className = 'door-icon'; icon.textContent = locked ? '✧' : (wasOpened ? '♥' : '✦');
    const number = document.createElement('span'); number.className = 'number'; number.textContent = String(day).padStart(2, '0');
    const caption = document.createElement('span'); caption.className = 'door-caption'; caption.textContent = locked ? 'Muy pronto' : (wasOpened ? 'Descubierto' : 'Abrir');
    a.append(lock, icon, number, caption); calendar.appendChild(a);
  }
  const count = opened.length;
  document.getElementById('progressLabel').textContent = count ? `${count} de 24 sorpresas descubiertas` : (unlockedDay ? '¡Ya puedes empezar a descubrir tus sorpresas!' : 'Tu aventura está a punto de comenzar');
  document.getElementById('progressFill').style.width = `${Math.min(100, count / 24 * 100)}%`;
}
function addSnow() {
  const snow = document.getElementById('snow');
  for (let i = 0; i < 32; i++) {
    const f = document.createElement('span'); f.className = 'flake'; f.textContent = '❄';
    f.style.left = Math.random() * 100 + '%'; f.style.fontSize = (8 + Math.random() * 10) + 'px';
    f.style.animationDuration = (9 + Math.random() * 14) + 's'; f.style.animationDelay = (-Math.random() * 20) + 's'; snow.appendChild(f);
  }
}
renderCalendar(); addSnow();

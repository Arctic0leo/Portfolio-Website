// live clock
function tick(){
  const d = new Date();
  document.getElementById('clock').textContent = d.toLocaleTimeString('en-GB');
}
tick(); setInterval(tick, 1000);
document.getElementById('year').textContent = new Date().getFullYear();

// live session uptime for the status console
const sessionStart = Date.now();
function tickUptime(){
  const el = document.getElementById('consoleUptime');
  if(!el) return;
  const secs = Math.floor((Date.now() - sessionStart) / 1000);
  const h = String(Math.floor(secs / 3600)).padStart(2, '0');
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  el.textContent = `${h}:${m}:${s}`;
}
tickUptime(); setInterval(tickUptime, 1000);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// typewriter eyebrow — types a role, pauses, erases, moves to the next
const roles = ["CS&E STUDENT", "BUILDER", "RESEARCHER"];
const twEl = document.getElementById('typewriter');
if(twEl){
  if(reduceMotion){
    twEl.textContent = roles.join(" · ");
  } else {
    let ri = 0, ci = 0, deleting = false;
    const TYPE_SPEED = 65;
    const DELETE_SPEED = 35;
    const HOLD_TIME = 1300;
    function typeLoop(){
      const current = roles[ri];
      if(!deleting){
        ci++;
        twEl.textContent = current.slice(0, ci);
        if(ci === current.length){
          deleting = true;
          setTimeout(typeLoop, HOLD_TIME);
          return;
        }
      } else {
        ci--;
        twEl.textContent = current.slice(0, ci);
        if(ci === 0){
          deleting = false;
          ri = (ri + 1) % roles.length;
        }
      }
      setTimeout(typeLoop, deleting ? DELETE_SPEED : TYPE_SPEED);
    }
    typeLoop();
  }
}

// ticker content (skills, duplicated for seamless loop)
const skills = ["PYTHON","JAVA","JAVASCRIPT","FLUTTER","RESEARCH","MACHINE LEARNING","WEB DEV"];
const tickerEl = document.getElementById('ticker');
let tickerHtml = "";
for(let r=0;r<2;r++){
  skills.forEach(s => { tickerHtml += `<span>${s}</span><span class="sep">✦</span>`; });
}
tickerEl.innerHTML = tickerHtml;

// stack cards
const stack = [
  {tag:"CORE", name:"Python", desc:"Scripting, tooling", level:92},
  {tag:"OOP", name:"Java", desc:"DSA, backend logic", level:80},
  {tag:"WEB", name:"JavaScript", desc:"Interactive front-ends, small apps", level:78},
  {tag:"MOBILE", name:"Flutter", desc:"Cross-platform app builds", level:65},
  {tag:"PROCESS", name:"Research", desc:"Reading, writing up findings", level:85},
];
const grid = document.getElementById('stackGrid');
grid.innerHTML = stack.map(s => `
  <div class="stack-card">
    <span class="tag">${s.tag}</span>
    <h3>${s.name}</h3>
    <p>${s.desc}</p>
    <div class="meter"><i style="width:${s.level}%"></i></div>
  </div>
`).join("");

// projects — real projects & links from arctic0leo.vercel.app
const projects = [
  {id:"01", name:"Proposal", desc:"A playful little script guaranteed to run without a single error — built to make someone smile.", url:"https://nvm-arctic.vercel.app", live:true},
  {id:"02", name:"AI Resume Analyzer", desc:"Upload a resume, get an honest read on fit and gaps against a target role.", url:"https://ai-resume-analyzer-git-main-arctic0leos-projects.vercel.app", live:true},
  {id:"03", name:"To-Do List", desc:"A clean task manager for planning out what's next.", url:"https://to-do-list-gilt-ten-83.vercel.app", live:true},
  {id:"04", name:"Alarm Clock", desc:"A fully working alarm clock, right in the browser.", url:"https://alarm-clock-lilac-pi.vercel.app", live:true},
];
const list = document.getElementById('projList');
list.innerHTML = projects.map(p => `
  <div class="proj">
    <div class="proj-id">proc_<span class="${p.live ? 'live':''}">${p.id}</span></div>
    <div class="proj-main">
      <h3>${p.name} ${p.live ? '<span class="status-chip">LIVE</span>' : '<span class="status-chip">SOON</span>'}</h3>
      <p>${p.desc}</p>
    </div>
    ${p.live
      ? `<a class="proj-link" href="${p.url}" target="_blank" rel="noopener">View →</a>`
      : `<span class="proj-link" style="opacity:.5">In progress</span>`}
  </div>
`).join("");

// contact links — real handles from arctic0leo.vercel.app
const contacts = [
  {label:"GitHub", url:"https://github.com/Arctic0leo"},
  {label:"LinkedIn", url:"https://www.linkedin.com/in/moksh-sabherwal-1a0651315/"},
  {label:"Instagram", url:"https://www.instagram.com/moksh.isyours/"},
];
document.getElementById('contactLinks').innerHTML = contacts.map(c =>
  `<a class="btn ghost" href="${c.url}" target="_blank" rel="noopener">${c.label} →</a>`
).join("");

// click / tap ripple effect
function createRipple(el, x, y){
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.4;
  const span = document.createElement('span');
  span.className = 'ripple';
  span.style.width = span.style.height = size + 'px';
  span.style.left = (x - rect.left - size / 2) + 'px';
  span.style.top = (y - rect.top - size / 2) + 'px';
  el.appendChild(span);
  span.addEventListener('animationend', () => span.remove());
}
if(!reduceMotion){
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.btn, .proj-link, .stack-card, .proj');
    if(!el) return;
    createRipple(el, e.clientX, e.clientY);
  });
}

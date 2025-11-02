/* HEXAVERSE — script.js */
/* Tip: yorumları (//) oku, ne yaptığını anlarsın. */

const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const termLines = document.getElementById('termLines');
const progressFill = document.getElementById('progressFill');
const fakeOutput = document.getElementById('fakeOutput');
const typingEl = document.querySelector('.typing');

/* Simple typed header text */
function typeHeader(el, text, speed = 30){
  let i = 0;
  el.textContent = '';
  const t = setInterval(()=>{
    el.textContent += text[i] === ' ' ? ' ' : text[i];
    i++;
    if(i >= text.length) clearInterval(t);
  }, speed);
}
typeHeader(typingEl, typingEl.dataset.text || 'HexaVerse Terminal — Başlatılıyor...', 28);

/* Terminal lines to print (harmless, aesthetic) */
const demoLines = [
  '[boot] initializing HexaVerse kernel v0.9.3',
  'loading modules: core | ui | phantom | hexabot',
  'network: offline — sandbox mode',
  'scanning virtual environment...',
  '→ signature: harmless.visual.theme',
  '→ assets: 12 files (ok)',
  'injecting UI shaders...',
  'virtual processes: 07 active',
  'startup complete. welcome, operator.'
];

/* Fake console log printer */
function printLines(target, lines, delay = 420){
  target.textContent = '';
  let i = 0;
  const id = setInterval(()=>{
    if(i >= lines.length){
      clearInterval(id);
      return;
    }
    target.textContent += lines[i] + '\n';
    target.scrollTop = target.scrollHeight;
    i++;
  }, delay);
}

/* progress simulator */
function runProgress(duration = 5000){
  progressFill.style.width = '0%';
  const start = performance.now();
  return new Promise(resolve=>{
    function frame(now){
      const t = Math.min(1, (now - start) / duration);
      progressFill.style.width = `${Math.floor(t * 100)}%`;
      if(t < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });
}

/* Start sequence */
async function startSequence(){
  startBtn.disabled = true;
  startBtn.textContent = 'BOOTING...';
  termLines.textContent = '';
  fakeOutput.textContent = '';

  // Step 1: print terminal lines one by one
  for(let i=0; i<demoLines.length; i++){
    await new Promise(res => setTimeout(res, 420));
    termLines.textContent += demoLines[i] + '\n';
    termLines.parentElement.scrollTop = termLines.parentElement.scrollHeight;
  }

  // Step 2: run progress bar visual
  await runProgress(3800);

  // Step 3: print playful "payload" (harmless)
  const payload = [
    '[payload] launch visual-mode: "phantom-ui"',
    '[payload] status: aesthetic-only',
    '[payload] note: this is NOT a real virus — demo mode',
    '>>> hexaverse@studio:~$ echo "welcome to the sandbox"\nwelcome to the sandbox'
  ];
  printLines(fakeOutput, payload, 380);

  startBtn.textContent = 'BOOTED ✓';
  startBtn.disabled = false;
}

/* Reset UI */
function resetAll(){
  progressFill.style.width = '0%';
  termLines.textContent = '';
  fakeOutput.textContent = '';
  startBtn.textContent = 'BOOT';
  typingEl.textContent = typingEl.dataset.text;
}

/* Attach */
startBtn.addEventListener('click', startSequence);
resetBtn.addEventListener('click', resetAll);

/* small fun: clicking terminal types a random hex phrase */
const hexPhrases = [
  'af 3b 9c 11',
  'de ad be ef',
  '7e c0 ff 10',
  '01 23 45 67'
];
document.getElementById('termScreen').addEventListener('click', ()=>{
  const pick = hexPhrases[Math.floor(Math.random()*hexPhrases.length)];
  termLines.textContent += `[mem] 0x${Math.floor(Math.random()*1e6).toString(16)} -> ${pick}\n`;
  termLines.parentElement.scrollTop = termLines.parentElement.scrollHeight;
});
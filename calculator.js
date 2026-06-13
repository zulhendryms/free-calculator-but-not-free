/* ══════════════════════════════════════════════════════════
   STATE
══════════════════════════════════════════════════════════ */
let current    = '0';
let stored     = null;
let op         = null;
let resetNext  = false;
let exprParts  = [];

let calcCount  = 0;          // total calculations done
let historyOpen = false;

let qrTimerInterval = null;
let qrSeconds  = 900;        // 15 min

const TRIGGER  = 5;          // show pricing every N calculations

/* ══════════════════════════════════════════════════════════
   DOM REFS
══════════════════════════════════════════════════════════ */
const displayVal     = document.getElementById('displayVal');
const displayExpr    = document.getElementById('displayExpr');
const historyList    = document.getElementById('historyList');
const historyPanel   = document.getElementById('historyPanel');
const calcContainer  = document.getElementById('calcContainer');
const calcCounter    = document.getElementById('calcCounter');
const calcCountNum   = document.getElementById('calcCountNum');
const pricingOverlay = document.getElementById('pricingOverlay');
const qrOverlay      = document.getElementById('qrOverlay');

/* ══════════════════════════════════════════════════════════
   DISPLAY
══════════════════════════════════════════════════════════ */
function formatNum(n) {
  const s = String(n);
  if (s.length > 12) return parseFloat(n).toExponential(4);
  return s;
}
function updateDisplay() {
  displayVal.textContent  = formatNum(current);
  displayExpr.textContent = exprParts.join(' ');
}
function updateCounter() {
  const used = calcCount % TRIGGER || (calcCount > 0 && calcCount % TRIGGER === 0 ? TRIGGER : calcCount % TRIGGER);
  const show = calcCount % TRIGGER;
  calcCountNum.textContent = show;
  calcCounter.classList.toggle('warning', show >= 3);
}

/* ══════════════════════════════════════════════════════════
   CALCULATOR LOGIC
══════════════════════════════════════════════════════════ */
function handleNum(n) {
  if (resetNext) { current = n; resetNext = false; }
  else { current = current === '0' ? n : current + n; }
  updateDisplay();
}

function handleDot() {
  if (resetNext) { current = '0.'; resetNext = false; updateDisplay(); return; }
  if (!current.includes('.')) { current += '.'; updateDisplay(); }
}

function handleAC() {
  current = '0'; stored = null; op = null; resetNext = false; exprParts = [];
  updateDisplay();
}

function handleBS() {
  if (resetNext) return;
  current = current.length > 1 ? current.slice(0, -1) : '0';
  updateDisplay();
}

function handleOp(newOp) {
  if (newOp === '%') {
    current = String(parseFloat(current) / 100);
    exprParts = []; updateDisplay(); return;
  }
  if (op && !resetNext) compute(false);
  stored = parseFloat(current);
  op = newOp; resetNext = true;
  exprParts = [formatNum(stored), op];
  updateDisplay();
}

function compute(doTrigger) {
  if (stored === null || op === null) return;
  const a = stored, b = parseFloat(current);
  let result;
  switch (op) {
    case '+': result = a + b; break;
    case '−': result = a - b; break;
    case '×': result = a * b; break;
    case '÷': result = b !== 0 ? a / b : 'Error'; break;
    default:  result = b;
  }
  if (typeof result === 'number') result = Math.round(result * 1e10) / 1e10;

  const expr = `${formatNum(a)} ${op} ${formatNum(b)}`;
  addHistory(expr, String(result));

  exprParts = [expr, '='];
  current   = String(result);
  op = null; stored = null; resetNext = true;
  updateDisplay();

  if (doTrigger) {
    calcCount++;
    updateCounter();
    if (calcCount % TRIGGER === 0) {
      setTimeout(() => openPricing(), 350);
    }
  }
}

function handleEqual() { compute(true); }

/* ══════════════════════════════════════════════════════════
   HISTORY
══════════════════════════════════════════════════════════ */
function addHistory(expr, result) {
  const empty = historyList.querySelector('.history-empty');
  if (empty) empty.remove();

  const item = document.createElement('div');
  item.className = 'history-item';
  item.innerHTML = `
    <div class="history-expr">${expr}</div>
    <div class="history-result">${result}</div>
  `;
  item.addEventListener('click', () => {
    current = result; resetNext = false; exprParts = []; updateDisplay();
  });
  historyList.prepend(item);
}

function clearHistory() {
  historyList.innerHTML = '<p class="history-empty">Belum ada kalkulasi.</p>';
}

function toggleHistory() {
  historyOpen = !historyOpen;
  historyPanel.classList.toggle('open', historyOpen);
  calcContainer.classList.toggle('full-radius', !historyOpen);
}

/* ══════════════════════════════════════════════════════════
   PRICING MODAL
══════════════════════════════════════════════════════════ */
function openPricing() {
  pricingOverlay.classList.add('active');
}
function closePricing() {
  pricingOverlay.classList.remove('active');
}
function closePricingOnBg(e) {
  if (e.target === pricingOverlay) closePricing();
}

function selectPlan(name, price, tier) {
  closePricing();
  if (tier === 'FREE') return;  // just close, continue free

  // Build order ID
  const orderId = `#CALC-${tier}-${Date.now()}`;
  document.getElementById('qrAmount').textContent   = price;
  document.getElementById('qrOrderId').textContent  = `Order ID ${orderId}`;
  document.getElementById('qrPlanLabel').textContent = `Plan: ${name} — ${price}/bulan`;

  startQRTimer();
  setTimeout(() => openQR(), 100);
}

/* ══════════════════════════════════════════════════════════
   QR MODAL
══════════════════════════════════════════════════════════ */
function openQR() {
  qrOverlay.classList.add('active');
}
function closeQR() {
  qrOverlay.classList.remove('active');
  stopQRTimer();
}
function closeQROnBg(e) {
  if (e.target === qrOverlay) closeQR();
}

/* ══════════════════════════════════════════════════════════
   COUNTDOWN TIMER
══════════════════════════════════════════════════════════ */
function startQRTimer() {
  stopQRTimer();
  qrSeconds = 900;
  renderTimer();
  qrTimerInterval = setInterval(() => {
    qrSeconds--;
    if (qrSeconds <= 0) { qrSeconds = 0; stopQRTimer(); }
    renderTimer();
  }, 1000);
}
function stopQRTimer() {
  if (qrTimerInterval) { clearInterval(qrTimerInterval); qrTimerInterval = null; }
}
function renderTimer() {
  const m  = String(Math.floor(qrSeconds / 60)).padStart(2, '0');
  const s  = String(qrSeconds % 60).padStart(2, '0');
  const el = document.getElementById('qrTimer');
  el.textContent = `${m}:${s}`;
  el.classList.toggle('urgent', qrSeconds <= 60);
}

/* ══════════════════════════════════════════════════════════
   KEYBOARD
══════════════════════════════════════════════════════════ */
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9')         handleNum(e.key);
  else if (e.key === '.')                     handleDot();
  else if (e.key === '+')                     handleOp('+');
  else if (e.key === '-')                     handleOp('−');
  else if (e.key === '*')                     handleOp('×');
  else if (e.key === '/') { e.preventDefault(); handleOp('÷'); }
  else if (e.key === '%')                     handleOp('%');
  else if (e.key === 'Enter' || e.key === '=') handleEqual();
  else if (e.key === 'Backspace')             handleBS();
  else if (e.key === 'Escape')               { closePricing(); closeQR(); handleAC(); }
  else if (e.key === 'h' || e.key === 'H')   toggleHistory();
});

/* ══════════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════════ */
calcContainer.classList.add('full-radius');
updateDisplay();
updateCounter();

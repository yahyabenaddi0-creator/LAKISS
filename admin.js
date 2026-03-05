/* =============================================
   ADMIN DASHBOARD — Logic
   Revenues, Expenses, Sales History
   ============================================= */

let history = [];
let expenses = [];
let shifts = [];
let stats = {};
let currentPeriod = 'day'; // day, week, month, year

// ===== INIT =====
function init() {
  history = JSON.parse(localStorage.getItem('ziz_history') || '[]');
  expenses = JSON.parse(localStorage.getItem('ziz_expenses') || '[]');
  shifts = JSON.parse(localStorage.getItem('ziz_shifts') || '[]');
  stats = JSON.parse(localStorage.getItem('ziz_stats') || '{"orders":0,"revenue":0,"items":0}');

  updateDashboard();
  renderHistory();
  renderExpenses();
  startClock();

  // Live Update: Listen for changes from POS tab
  window.addEventListener('storage', (e) => {
    if (e.key === 'ziz_history' || e.key === 'ziz_expenses' || e.key === 'ziz_stats' || e.key === 'ziz_shifts') {
      history = JSON.parse(localStorage.getItem('ziz_history') || '[]');
      expenses = JSON.parse(localStorage.getItem('ziz_expenses') || '[]');
      shifts = JSON.parse(localStorage.getItem('ziz_shifts') || '[]');
      stats = JSON.parse(localStorage.getItem('ziz_stats') || '{"orders":0,"revenue":0,"items":0}');
      
      updateDashboard();
      renderHistory();
      renderExpenses();
    }
  });
}

// ===== CLOCK (Simple) =====
function startClock() {
  function tick() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('clock').textContent = `${h}:${m}`;
  }
  tick();
  setInterval(tick, 60000);
}

// ===== PERIOD SELECTION =====
function setPeriod(period) {
  currentPeriod = period;
  
  // Update UI buttons
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  if (period === 'day') document.getElementById('btnDay').classList.add('active');
  if (period === 'week') document.getElementById('btnWeek').classList.add('active');
  if (period === 'month') document.getElementById('btnMonth').classList.add('active');
  if (period === 'year') document.getElementById('btnYear').classList.add('active');

  updateDashboard();
  renderHistory();
}

function getPeriodDates() {
  const now = new Date();
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  if (currentPeriod === 'week') {
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1); // Start of week (Monday)
    start.setDate(diff);
  } else if (currentPeriod === 'month') {
    start.setDate(1);
  } else if (currentPeriod === 'year') {
    start.setMonth(0, 1);
  }
  
  return start;
}

// ===== DASHBOARD CALCULATIONS =====
function updateDashboard() {
  const startDate = getPeriodDates();

  // Filter history by date
  const filteredHistory = history.filter(item => {
    const itemDate = new Date(item.timestamp);
    return itemDate >= startDate;
  });

  // Filter expenses by date
  const filteredExpenses = expenses.filter(item => {
    const itemDate = new Date(item.date);
    return itemDate >= startDate;
  });

  const totalRevenue = filteredHistory.reduce((sum, item) => sum + item.total, 0);
  const totalExpenses = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  document.getElementById('totalRevenue').textContent = totalRevenue.toFixed(2) + ' DH';
  document.getElementById('totalExpenses').textContent = totalExpenses.toFixed(2) + ' DH';
  document.getElementById('netProfit').textContent = netProfit.toFixed(2) + ' DH';
  document.getElementById('salesCount').textContent = filteredHistory.length;

  // Change profit color if negative
  const profitH2 = document.getElementById('netProfit');
  if (netProfit < 0) {
    profitH2.style.color = 'var(--red)';
  } else {
    profitH2.style.color = 'var(--accent)';
  }

  renderStaffStats();
  renderAttendance();
  renderTopProducts();
  updateCharts();
}

let salesChart = null;

function updateCharts() {
  const ctx = document.getElementById('salesChart');
  if (!ctx) return;

  const startDate = getPeriodDates();
  const filteredHistory = history.filter(item => new Date(item.timestamp) >= startDate);
  
  // Data Aggregation
  let labels = [];
  let dataPoints = [];

  if (currentPeriod === 'day') {
    // Group by hour
    const hours = {};
    for (let i = 0; i < 24; i++) hours[i] = 0;
    filteredHistory.forEach(h => {
      const hh = new Date(h.timestamp).getHours();
      hours[hh] += h.total;
    });
    labels = Object.keys(hours).map(h => h + 'h');
    dataPoints = Object.values(hours);
  } else {
    // Group by Day
    const days = {};
    filteredHistory.forEach(h => {
      const d = new Date(h.timestamp).toLocaleDateString();
      days[d] = (days[d] || 0) + h.total;
    });
    labels = Object.keys(days);
    dataPoints = Object.values(days);
  }

  if (salesChart) {
    salesChart.destroy();
  }

  salesChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Ventes (DH)',
        data: dataPoints,
        borderColor: '#b8860b',
        backgroundColor: 'rgba(184, 134, 11, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 4,
        pointBackgroundColor: '#b8860b'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: { font: { family: 'Outfit', weight: 'bold' } }
        },
        x: {
          grid: { display: false },
          ticks: { font: { family: 'Outfit', weight: 'bold' } }
        }
      }
    }
  });
}

function renderTopProducts() {
  const container = document.getElementById('topProductsList');
  if(!container) return;

  const startDate = getPeriodDates();
  const filteredHistory = history.filter(item => new Date(item.timestamp) >= startDate);

  const counts = {};
  filteredHistory.forEach(order => {
    order.items.forEach(item => {
      counts[item.name] = (counts[item.name] || 0) + item.qty;
    });
  });

  const sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]).slice(0, 5);

  if (sorted.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:20px;font-size:12px">Aucune donnée</p>`;
    return;
  }

  container.innerHTML = sorted.map(([name, qty]) => `
    <div class="attend-item">
      <div class="attend-staff" style="font-size:14px;">${name}</div>
      <div class="attend-duration" style="background:var(--accent-glow); color:var(--accent);">${qty} sold</div>
    </div>
  `).join('');
}

function renderAttendance() {
  const container = document.getElementById('attendanceList');
  if(!container) return;

  if (shifts.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:20px;font-size:12px">Walou shift (Aucun pointage)</p>`;
    return;
  }

  // Filter shifts by current period (optional, usually day is enough)
  const startDate = getPeriodDates();
  const filteredShifts = shifts.filter(s => new Date(s.start) >= startDate);

  if (filteredShifts.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:20px;font-size:12px">Aucun pointage pour cette période</p>`;
    return;
  }

  container.innerHTML = [...filteredShifts].reverse().map(s => {
    const start = new Date(s.start);
    const end = s.end ? new Date(s.end) : null;
    
    const startStr = `${start.getHours().toString().padStart(2,'0')}:${start.getMinutes().toString().padStart(2,'0')}`;
    const endStr = end ? `${end.getHours().toString().padStart(2,'0')}:${end.getMinutes().toString().padStart(2,'0')}` : 'En cours...';
    
    let duration = '---';
    if (end) {
      const diffMs = end - start;
      const hours = Math.floor(diffMs / 3600000);
      const minutes = Math.floor((diffMs % 3600000) / 60000);
      duration = `${hours}h ${minutes}m`;
    }

    const dateLabel = `${start.getDate()}/${start.getMonth()+1}`;

    return `
      <div class="attend-item">
        <div class="attend-times">
          <span style="color:var(--accent); font-weight:800; margin-bottom:2px;">${dateLabel}</span>
          <span>Bda: ${startStr}</span>
          <span>End: ${endStr}</span>
        </div>
        <div class="attend-staff">${s.staff}</div>
        <div class="attend-duration">${duration}</div>
      </div>
    `;
  }).join('');
}

function renderStaffStats() {
  const startDate = getPeriodDates();
  const filteredHistory = history.filter(item => new Date(item.timestamp) >= startDate);
  
  // Aggregate sales by staff
  const staffStats = {};
  filteredHistory.forEach(order => {
    const sName = order.staff || 'Inconnu';
    if (!staffStats[sName]) staffStats[sName] = { total: 0, count: 0 };
    staffStats[sName].total += order.total;
    staffStats[sName].count += 1;
  });

  const list = document.getElementById('staffStatsList');
  if(!list) return;
  list.innerHTML = '';

  const entries = Object.entries(staffStats).sort((a,b) => b[1].total - a[1].total);
  
  if (entries.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted); grid-column:1/-1;">Aucune vente pour cette période.</p>';
    return;
  }

  entries.forEach(([name, data]) => {
    const div = document.createElement('div');
    div.className = 'staff-stat-item';
    div.innerHTML = `
      <div class="staff-stat-name">${name}</div>
      <div class="staff-stat-val">${data.total.toFixed(2)} DH</div>
      <div class="staff-stat-count">${data.count} commandes</div>
    `;
    list.appendChild(div);
  });
}

// ===== EXPENSES =====
function deleteExpense(id) {
  expenses = expenses.filter(e => e.id !== id);
  localStorage.setItem('ziz_expenses', JSON.stringify(expenses));
  renderExpenses();
  updateDashboard();
  showToast('🗑 Dépense supprimée', 'success');
}

function renderExpenses() {
  const container = document.getElementById('expensesList');
  if (expenses.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:20px;font-size:13px">Walou s-khra (Aucune dépense)</p>`;
    return;
  }

  container.innerHTML = expenses.map(e => {
    const d = new Date(e.date);
    const dateStr = `${d.getDate()}/${d.getMonth()+1} ${d.getHours()}:${d.getMinutes()}`;
    return `
      <div class="expense-item">
        <div class="exp-info">
          <span class="exp-label">${e.label}</span>
          <span class="exp-meta">${e.cat} • ${dateStr}</span>
        </div>
        <div class="exp-amount">-${e.amount.toFixed(2)} DH</div>
        <button onclick="deleteExpense(${e.id})" style="background:none;border:none;color:var(--red);cursor:pointer;margin-left:8px;display:flex;align-items:center;"><i data-lucide="trash-2" style="width:16px;height:16px;"></i></button>
      </div>
    `;
  }).join('');
  if (window.lucide) window.lucide.createIcons();
}

// ===== HISTORY =====
function renderHistory() {
  const container = document.getElementById('historyList');
  if (history.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:40px;font-size:14px">Walou bi3 (Aucune vente recordée)</p>`;
    return;
  }

  const startDate = getPeriodDates();
  const filteredHistory = history.filter(item => new Date(item.timestamp) >= startDate);

  if (filteredHistory.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:40px;font-size:14px">Aucune vente pour cette période</p>`;
    return;
  }

  // Show last 50 sales of the filtered period
  const recentHistory = [...filteredHistory].reverse().slice(0, 50);

  container.innerHTML = recentHistory.map((h, index) => {
    const d = new Date(h.timestamp);
    const timeStr = `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
    const itemsSummary = h.items.map(i => `${i.qty}x ${i.name}`).join(', ');
    
    // Add "just-now" animation if it's the very first item (latest)
    const isNew = index === 0 ? 'new-sale-entry' : '';

    return `
      <div class="history-card ${isNew}">
        <div class="hist-id">#${String(h.orderNum || h.id).padStart(3, '0')}</div>
        <div class="hist-details">
          <div class="hist-time">Aujourd'hui, ${timeStr}</div>
          <div class="hist-items">${itemsSummary}</div>
        </div>
        <div class="hist-total">+${h.total.toFixed(2)} DH</div>
      </div>
    `;
  }).join('');
}

// ===== DATA MANAGEMENT =====
function clearSalesHistory() {
  if (confirm("Wach tiye9 bghiti t-mseh Historique dyal l-bi3 (Ventes) kaml? Hadchi mayrj3ch!")) {
    localStorage.removeItem('ziz_history');
    localStorage.removeItem('ziz_stats');
    localStorage.removeItem('ziz_orderCount');
    showToast('🗑 Historique des ventes effacé', 'success');
    setTimeout(() => location.reload(), 1000);
  }
}

function clearAllExpenses() {
  if (confirm("Wach bghiti t-mseh s-khra (Dépenses) kamla?")) {
    localStorage.removeItem('ziz_expenses');
    showToast('🗑 Dépenses effacées', 'success');
    setTimeout(() => location.reload(), 1000);
  }
}

function confirmResetAll() {
  if (confirm("Attention! Had l-bouton ghadi y-mseh KOLCHI: Produits, L-bi3, S-khra... Wach mtiye9?")) {
    localStorage.clear();
    location.reload();
  }
}

// ===== PRINT REPORT =====
function printReport() {
  try {
    const startDate = getPeriodDates();
    const periodLabel = (currentPeriod === 'day' ? 'Journée' :
                      currentPeriod === 'week' ? 'Semaine' :
                      currentPeriod === 'month' ? 'Mois' : 'Année').toUpperCase();

    const filteredHistory = history.filter(item => new Date(item.timestamp) >= startDate);
    const filteredExpenses = expenses.filter(item => new Date(item.date) >= startDate);

    const totalDakhl = filteredHistory.reduce((sum, item) => sum + item.total, 0);
    const totalKhrouj = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);
    const baki = totalDakhl - totalKhrouj;

    const now = new Date();
    const dateStr = `${now.getDate().toString().padStart(2,'0')}/${(now.getMonth()+1).toString().padStart(2,'0')}/${now.getFullYear()}`;
    const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
    
    const logoUrl = 'logo-ziz.png';
    const salesCount = filteredHistory.length;
    const itemsCount = filteredHistory.reduce((sum, h) => sum + h.items.reduce((s, i) => s + i.qty, 0), 0);

    const reportHtml = `
      <div class="report-html">
        <img src="${logoUrl}" alt="Logo" style="width: 60px; height: 60px; border-radius: 10px;">
        <div class="title">Rapport de Gestion</div>
        <p><strong>CAFE ZIZ</strong></p>
        <p>${periodLabel}</p>
        <p>${dateStr} - ${timeStr}</p>
        <hr>

        <div class="row">
          <span>(+) DAKHL (Ventes)</span>
          <span>${totalDakhl.toFixed(2)} DH</span>
        </div>
        <div class="row">
          <span>(-) KHROUJ (Dépenses)</span>
          <span>${totalKhrouj.toFixed(2)} DH</span>
        </div>

        <div class="total-box">
          <div class="row">
            <span>BAKI (NET)</span>
            <span>${baki.toFixed(2)} DH</span>
          </div>
        </div>

        <div class="row" style="font-size: 11px; color: #555;">
          <span>Nombre de ventes:</span>
          <span>${salesCount}</span>
        </div>
        <div class="row" style="font-size: 11px; color: #555;">
          <span>Articles vendus:</span>
          <span>${itemsCount}</span>
        </div>

        <hr>
        <p style="font-size: 10px; margin-top: 10px;">FIN DU RAPPORT</p>
      </div>
    `;

    const printDiv = document.getElementById('printAreaAdmin');
    printDiv.innerHTML = reportHtml;

    setTimeout(() => {
      window.print();
    }, 500);
  } catch (err) {
    console.error(err);
    showToast('❌ Erreur d\'impression: ' + err.message, 'error');
  }
}

// ===== TOAST =====
function showToast(message, type = '') {
  const toast = document.getElementById('globalToast');
  toast.className = `toast ${type} show`;
  
  const cleanMessage = message.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '').trim();
  let icon = 'info';
  if (type === 'success') icon = 'check-circle';
  if (type === 'error') icon = 'alert-triangle';

  toast.innerHTML = `<i data-lucide="${icon}" style="width:18px;height:18px;vertical-align:middle;margin-right:8px;"></i> ${cleanMessage}`;
  if (window.lucide) window.lucide.createIcons();
  
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== USER MANAGEMENT =====
function renderUsers() {
  const list = document.getElementById('usersList');
  if (!list) return;
  
  const users = JSON.parse(localStorage.getItem('ziz_users') || '[]');
  list.innerHTML = '';
  
  users.forEach(u => {
    const div = document.createElement('div');
    div.style = "display:flex; justify-content:space-between; align-items:center; padding:10px; background:white; border:1px solid var(--border); border-radius:8px;";
    div.innerHTML = `
      <div>
        <div style="font-weight:bold;">${u.username} <small style="color:var(--accent); text-transform:uppercase;">(${u.role})</small></div>
        <div style="font-size:12px; color:var(--text-muted);">PIN: ****</div>
      </div>
      <div style="display:flex; gap:10px;">
        <button onclick="updateUserPin('${u.id}')" style="background:none; border:none; color:var(--accent); cursor:pointer;" title="Beddel PIN"><i data-lucide="key-round" style="width:18px;height:18px;"></i></button>
        ${u.id !== 'admin_root' ? `<button onclick="deleteUser('${u.id}')" style="background:none; border:none; color:var(--red); cursor:pointer;" title="Mseh"><i data-lucide="trash-2" style="width:18px;height:18px;"></i></button>` : ''}
      </div>
    `;
    list.appendChild(div);
  });
  if (window.lucide) lucide.createIcons();
}

function updateUserPin(id) {
  const newPin = prompt('Dkheel PIN jdid (4 d l-ar9am):');
  if (!newPin || newPin.length < 4) {
    showToast('❌ PIN khassu i-koun fih 4 d l-ar9am minimum!', 'error');
    return;
  }
  
  const users = JSON.parse(localStorage.getItem('ziz_users') || '[]');
  const user = users.find(u => u.id === id);
  if (user) {
    user.pin = newPin;
    localStorage.setItem('ziz_users', JSON.stringify(users));
    showToast(`✅ PIN dyal "${user.username}" t-beddel!`, 'success');
  }
}

function addUser() {
  const name = document.getElementById('newUserName').value.trim();
  const pin = document.getElementById('newUserPin').value.trim();
  const role = document.getElementById('userRole').value;
  
  if (!name || pin.length < 4) {
    showToast('❌ Smia khawia awla PIN fih less mn 4 d l-ar9am!', 'error');
    return;
  }
  
  const users = JSON.parse(localStorage.getItem('ziz_users') || '[]');
  if (users.find(u => u.username === name)) {
    showToast('❌ Hadda smia kayna deja!', 'error');
    return;
  }
  
  users.push({
    id: 'u_' + Date.now(),
    username: name,
    pin: pin,
    role: role
  });
  
  localStorage.setItem('ziz_users', JSON.stringify(users));
  document.getElementById('newUserName').value = '';
  document.getElementById('newUserPin').value = '';
  
  renderUsers();
  showToast('✅ Khaddam t-zad b n-nja7!', 'success');
}

function deleteUser(id) {
  if (confirm('Wach bghiti t-mseh had l-compte?')) {
    let users = JSON.parse(localStorage.getItem('ziz_users') || '[]');
    users = users.filter(u => u.id !== id);
    localStorage.setItem('ziz_users', JSON.stringify(users));
    renderUsers();
    showToast('🗑️ Compte t-mseh', 'success');
  }
}

// Update init to include user rendering
const oldInit = init;
init = function() {
  oldInit();
  renderUsers();
};

// ===== BACKUP & DATA =====
function downloadBackup() {
  const data = {
    products: JSON.parse(localStorage.getItem('ziz_products')),
    history: JSON.parse(localStorage.getItem('ziz_history')),
    expenses: JSON.parse(localStorage.getItem('ziz_expenses')),
    stats: JSON.parse(localStorage.getItem('ziz_stats')),
    users: JSON.parse(localStorage.getItem('ziz_users')),
    shifts: JSON.parse(localStorage.getItem('ziz_shifts')),
    orderCount: localStorage.getItem('ziz_orderCount')
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ziz_backup_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  showToast('✅ Backup t-telechargat!', 'success');
  return true;
}

function sendWhatsAppBackup() {
  // 1. Download the file
  downloadBackup();
  
  // 2. Open WhatsApp
  const phone = '0710282367';
  const message = encodeURIComponent("S-salamu 3laykum! Hani ssift lik l-backup d l-Cafe Ziz. Mt-mxa l-fichier JSON li f d-Downloads.");
  window.open(`https://wa.me/212${phone.substring(1)}?text=${message}`, '_blank');
}

function uploadBackup(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (confirm('⚠️ Wach t-i9en? Had l-backup ghadi i-m7i kolchi u i-7et blass-tu had d-data lli f l-file.')) {
        if (data.products) localStorage.setItem('ziz_products', JSON.stringify(data.products));
        if (data.history) localStorage.setItem('ziz_history', JSON.stringify(data.history));
        if (data.expenses) localStorage.setItem('ziz_expenses', JSON.stringify(data.expenses));
        if (data.stats) localStorage.setItem('ziz_stats', JSON.stringify(data.stats));
        if (data.users) localStorage.setItem('ziz_users', JSON.stringify(data.users));
        if (data.shifts) localStorage.setItem('ziz_shifts', JSON.stringify(data.shifts));
        if (data.orderCount) localStorage.setItem('ziz_orderCount', data.orderCount);
        
        showToast('✅ Data t-7ettat mzyan! Re-loading...', 'success');
        setTimeout(() => location.reload(), 1500);
      }
    } catch (err) {
      showToast('❌ Khata f l-backup file!', 'error');
    }
  };
  reader.readAsText(file);
}

function sendWhatsAppReport() {
  const dakhl = document.getElementById('totalRevenue').textContent;
  const khrouj = document.getElementById('totalExpenses').textContent;
  const baki = document.getElementById('netProfit').textContent;
  const sales = document.getElementById('salesCount').textContent;
  
  const period = currentPeriod === 'day' ? 'l-youm' : 
                 (currentPeriod === 'week' ? 'had s-simana' : 
                 (currentPeriod === 'month' ? 'had s-char' : 'had l-3am'));

  const message = `*📊 Rapport Café Ziz (${period})*\n\n` +
                  `💰 *Total Dakhl:* ${dakhl}\n` +
                  `📉 *Total Khrouj:* ${khrouj}\n` +
                  `✅ *Baki (Net):* ${baki}\n` +
                  `🧾 *Nombre de Ventes:* ${sales}\n\n` +
                  `S-salamu 3laykum! Hada hwa l-hssab li t-7et f s-system.`;

  const phone = '0710282367';
  window.open(`https://wa.me/212${phone.substring(1)}?text=${encodeURIComponent(message)}`, '_blank');
}

init();

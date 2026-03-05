/* =============================================
   CAFE ZIZ POS — JavaScript Logic
   Products, Orders, Printing, Persistence
   ============================================= */

// ===== DEFAULT PRODUCTS =====
const MENU_VERSION = 'v6';
const DEFAULT_PRODUCTS = [
  // LE PETIT-DÉJEUNER
  { id: 1, cat: 'Petit-Déjeuner', name: 'Ftor Chamali', price: 35, image: 'https://loremflickr.com/400/400/breakfast,food/all?lock=3', stock: 100 },
  { id: 2, cat: 'Petit-Déjeuner', name: 'Ftor Fransi', price: 25, image: 'https://loremflickr.com/400/400/breakfast,food/all?lock=8', stock: 100 },
  
  // Omelettes
  { id: 3, cat: 'Omelettes', name: 'Omelette Fromage', price: 20, image: 'https://loremflickr.com/400/400/omelette,food/all?lock=4', stock: 100 },
  { id: 4, cat: 'Omelettes', name: 'Omelette Thon', price: 25, image: 'https://loremflickr.com/400/400/omelette,food/all?lock=46', stock: 100 },
  { id: 5, cat: 'Omelettes', name: 'Omelette Mix', price: 30, image: 'https://loremflickr.com/400/400/omelette,food/all?lock=41', stock: 100 },
  { id: 6, cat: 'Omelettes', name: 'Omelette Ziz', price: 35, image: 'https://loremflickr.com/400/400/omelette,food/all?lock=43', stock: 100 },
  { id: 7, cat: 'Omelettes', name: 'Omelette Spéciale', price: 35, image: 'https://loremflickr.com/400/400/omelette,food/all?lock=41', stock: 100 },

  // LES JUS
  { id: 8, cat: 'Jus', name: "Jus d'Ananas", price: 23, image: 'https://loremflickr.com/400/400/juice,food/all?lock=8', stock: 100 },
  { id: 9, cat: 'Jus', name: 'Jus Fraise', price: 23, image: 'https://loremflickr.com/400/400/juice,food/all?lock=32', stock: 100 },
  { id: 10, cat: 'Jus', name: 'Jus Mangue', price: 23, image: 'https://loremflickr.com/400/400/juice,food/all?lock=1', stock: 100 },
  { id: 11, cat: 'Jus', name: 'Jus Citron', price: 20, image: 'https://loremflickr.com/400/400/juice,food/all?lock=46', stock: 100 },
  { id: 12, cat: 'Jus', name: 'Jus Pêche', price: 23, image: 'https://loremflickr.com/400/400/juice,food/all?lock=18', stock: 100 },
  { id: 13, cat: 'Jus', name: 'Jus Kiwi', price: 23, image: 'https://loremflickr.com/400/400/juice,food/all?lock=3', stock: 100 },
  { id: 14, cat: 'Jus', name: "Jus d'Orange", price: 15, image: 'https://loremflickr.com/400/400/juice,food/all?lock=32', stock: 100 },
  { id: 15, cat: 'Jus', name: 'Jus Pomme', price: 13, image: 'https://loremflickr.com/400/400/juice,food/all?lock=50', stock: 100 },
  { id: 16, cat: 'Jus', name: 'Jus Banane', price: 13, image: 'https://loremflickr.com/400/400/juice,food/all?lock=50', stock: 100 },
  { id: 17, cat: 'Jus', name: "Jus d'Avocat", price: 18, image: 'https://loremflickr.com/400/400/juice,food/all?lock=15', stock: 100 },
  { id: 18, cat: 'Jus', name: 'Panaché', price: 23, image: 'https://loremflickr.com/400/400/juice,food/all?lock=21', stock: 100 },
  { id: 19, cat: 'Jus', name: 'Jus Mojito', price: 20, image: 'https://loremflickr.com/400/400/juice,food/all?lock=4', stock: 100 },
  { id: 20, cat: 'Jus', name: 'Jus Carotte', price: 13, image: 'https://loremflickr.com/400/400/juice,food/all?lock=10', stock: 100 },

  // BOISSONS CHAUDES
  { id: 21, cat: 'Boissons Chaudes', name: 'Espresso', price: 10, image: 'https://loremflickr.com/400/400/coffee,food/all?lock=32', stock: 100 },
  { id: 22, cat: 'Boissons Chaudes', name: 'Cappuccino', price: 10, image: 'https://loremflickr.com/400/400/coffee,food/all?lock=19', stock: 100 },
  { id: 23, cat: 'Boissons Chaudes', name: 'Café Nes Nes', price: 10, image: 'https://loremflickr.com/400/400/coffee,food/all?lock=13', stock: 100 },
  { id: 24, cat: 'Boissons Chaudes', name: 'Espresso au lait', price: 10, image: 'https://loremflickr.com/400/400/coffee,food/all?lock=29', stock: 100 },
  { id: 25, cat: 'Boissons Chaudes', name: 'Café Noir', price: 10, image: 'https://loremflickr.com/400/400/coffee,food/all?lock=29', stock: 100 },
  { id: 26, cat: 'Boissons Chaudes', name: 'Café Crème', price: 10, image: 'https://loremflickr.com/400/400/coffee,food/all?lock=3', stock: 100 },
  { id: 27, cat: 'Boissons Chaudes', name: 'Chocolat Chaud', price: 10, image: 'https://loremflickr.com/400/400/coffee,food/all?lock=13', stock: 100 },

  // BOISSONS FROID
  { id: 28, cat: 'Boissons Froides', name: 'Red bull', price: 22, image: 'https://loremflickr.com/400/400/soda,food/all?lock=19', stock: 100 },
  { id: 29, cat: 'Boissons Froides', name: 'Eau minérale 33cl', price: 3, image: 'https://loremflickr.com/400/400/soda,food/all?lock=13', stock: 100 },
  { id: 30, cat: 'Boissons Froides', name: 'Soda', price: 12, image: 'https://loremflickr.com/400/400/soda,food/all?lock=37', stock: 100 },
  { id: 31, cat: 'Boissons Froides', name: 'Eau minérale 0.5L', price: 7, image: 'https://loremflickr.com/400/400/soda,food/all?lock=19', stock: 100 },
  { id: 32, cat: 'Boissons Froides', name: 'Eau minérale 1.5L', price: 10, image: 'https://loremflickr.com/400/400/soda,food/all?lock=15', stock: 100 },

  // PLAT
  { id: 33, cat: 'Plats', name: 'Plat Brochette Dinde', price: 45, image: 'https://loremflickr.com/400/400/dinner,meal,food/all?lock=40', stock: 100 },
  { id: 34, cat: 'Plats', name: 'Plat Viande Hachée', price: 50, image: 'https://loremflickr.com/400/400/dinner,meal,food/all?lock=32', stock: 100 },
  { id: 35, cat: 'Plats', name: 'Plat Mix', price: 60, image: 'https://loremflickr.com/400/400/dinner,meal,food/all?lock=15', stock: 100 },
  { id: 36, cat: 'Plats', name: 'Plat ZIZ', price: 60, image: 'https://loremflickr.com/400/400/dinner,meal,food/all?lock=31', stock: 100 },
  { id: 37, cat: 'Plats', name: 'Plat Emincé Poulet', price: 40, image: 'https://loremflickr.com/400/400/dinner,meal,food/all?lock=6', stock: 100 },
  { id: 38, cat: 'Plats', name: 'Plat Escalope', price: 70, image: 'https://loremflickr.com/400/400/dinner,meal,food/all?lock=5', stock: 100 },

  // COUSCOUS
  { id: 39, cat: 'Couscous', name: 'Couscous Poulet', price: 30, image: 'https://loremflickr.com/400/400/couscous,food/all?lock=17', stock: 100 },
  { id: 40, cat: 'Couscous', name: 'Couscous Viande', price: 30, image: 'https://loremflickr.com/400/400/couscous,food/all?lock=1', stock: 100 },
  { id: 41, cat: 'Couscous', name: 'Couscous Tfaya', price: 30, image: 'https://loremflickr.com/400/400/couscous,food/all?lock=37', stock: 100 },
  { id: 42, cat: 'Couscous', name: 'Couscous Mix', price: 30, image: 'https://loremflickr.com/400/400/couscous,food/all?lock=19', stock: 100 },
  { id: 43, cat: 'Couscous', name: 'Lben', price: 10, image: 'https://loremflickr.com/400/400/couscous,food/all?lock=11', stock: 100 },

  // SALADE
  { id: 44, cat: 'Salades', name: 'Salade Marocaine', price: 20, image: 'https://loremflickr.com/400/400/salad,food/all?lock=9', stock: 100 },
  { id: 45, cat: 'Salades', name: 'Salade Américain', price: 35, image: 'https://loremflickr.com/400/400/salad,food/all?lock=12', stock: 100 },
  { id: 46, cat: 'Salades', name: 'Salade ZIZ', price: 40, image: 'https://loremflickr.com/400/400/salad,food/all?lock=40', stock: 100 },
  { id: 47, cat: 'Salades', name: 'Salade Mexicaine', price: 40, image: 'https://loremflickr.com/400/400/salad,food/all?lock=13', stock: 100 },
  { id: 48, cat: 'Salades', name: 'Salade César', price: 50, image: 'https://loremflickr.com/400/400/salad,food/all?lock=32', stock: 100 },

  // PANINI
  { id: 49, cat: 'Panini', name: 'Panini Dinde', price: 18, image: 'https://loremflickr.com/400/400/panini,food/all?lock=38', stock: 100 },
  { id: 50, cat: 'Panini', name: 'Panini V. Hachée', price: 20, image: 'https://loremflickr.com/400/400/panini,food/all?lock=32', stock: 100 },
  { id: 51, cat: 'Panini', name: 'Panini Mix', price: 22, image: 'https://loremflickr.com/400/400/panini,food/all?lock=45', stock: 100 },
  { id: 52, cat: 'Panini', name: 'Panini Royal', price: 24, image: 'https://loremflickr.com/400/400/panini,food/all?lock=2', stock: 100 },
  { id: 53, cat: 'Panini', name: 'Panini ZIZ', price: 24, image: 'https://loremflickr.com/400/400/panini,food/all?lock=45', stock: 100 },
  { id: 54, cat: 'Panini', name: 'Panini Fruits de mer', price: 25, image: 'https://loremflickr.com/400/400/panini,food/all?lock=6', stock: 100 },

  // SANDWICH
  { id: 55, cat: 'Sandwich', name: 'Sandwich Dinde', price: 18, image: 'https://loremflickr.com/400/400/sandwich,food/all?lock=8', stock: 100 },
  { id: 56, cat: 'Sandwich', name: 'Sandwich V. Hachée', price: 20, image: 'https://loremflickr.com/400/400/sandwich,food/all?lock=38', stock: 100 },
  { id: 57, cat: 'Sandwich', name: 'Sandwich Mix', price: 22, image: 'https://loremflickr.com/400/400/sandwich,food/all?lock=29', stock: 100 },
  { id: 58, cat: 'Sandwich', name: 'Sandwich ZIZ', price: 24, image: 'https://loremflickr.com/400/400/sandwich,food/all?lock=17', stock: 100 },
  { id: 59, cat: 'Sandwich', name: 'Sandwich Fruits de mer', price: 25, image: 'https://loremflickr.com/400/400/sandwich,food/all?lock=37', stock: 100 },
  { id: 60, cat: 'Sandwich', name: 'Sandwich Royal', price: 25, image: 'https://loremflickr.com/400/400/sandwich,food/all?lock=4', stock: 100 },

  // TACOS
  { id: 61, cat: 'Tacos', name: 'Tacos V. Hachée', price: 35, image: 'https://loremflickr.com/400/400/tacos,food/all?lock=41', stock: 100 },
  { id: 62, cat: 'Tacos', name: 'Tacos Dinde', price: 32, image: 'https://loremflickr.com/400/400/tacos,food/all?lock=11', stock: 100 },
  { id: 63, cat: 'Tacos', name: 'Tacos Mix', price: 40, image: 'https://loremflickr.com/400/400/tacos,food/all?lock=45', stock: 100 },
  { id: 64, cat: 'Tacos', name: 'Tacos Royal', price: 42, image: 'https://loremflickr.com/400/400/tacos,food/all?lock=45', stock: 100 },
  { id: 65, cat: 'Tacos', name: 'Tacos ZIZ', price: 40, image: 'https://loremflickr.com/400/400/tacos,food/all?lock=18', stock: 100 },
  { id: 66, cat: 'Tacos', name: 'Tacos Fruits de mer', price: 40, image: 'https://loremflickr.com/400/400/tacos,food/all?lock=9', stock: 100 },
  { id: 67, cat: 'Tacos', name: 'Tacos Kabda', price: 35, image: 'https://loremflickr.com/400/400/tacos,food/all?lock=38', stock: 100 },
  { id: 68, cat: 'Tacos', name: 'Tacos Cordon bleu', price: 35, image: 'https://loremflickr.com/400/400/tacos,food/all?lock=13', stock: 100 },

  // BURGER
  { id: 69, cat: 'Burgers', name: 'Burger Chicken', price: 30, image: 'https://loremflickr.com/400/400/burger,food/all?lock=17', stock: 100 },
  { id: 70, cat: 'Burgers', name: 'Burger Américain', price: 34, image: 'https://loremflickr.com/400/400/burger,food/all?lock=20', stock: 100 },
  { id: 71, cat: 'Burgers', name: 'Cheeseburger', price: 35, image: 'https://loremflickr.com/400/400/burger,food/all?lock=35', stock: 100 },
  { id: 72, cat: 'Burgers', name: 'Burger ZIZ', price: 35, image: 'https://loremflickr.com/400/400/burger,food/all?lock=49', stock: 100 },
  { id: 73, cat: 'Burgers', name: 'Burger Mix', price: 40, image: 'https://loremflickr.com/400/400/burger,food/all?lock=32', stock: 100 },
  { id: 74, cat: 'Burgers', name: 'Burger Royal', price: 40, image: 'https://loremflickr.com/400/400/burger,food/all?lock=50', stock: 100 },

  // PIZZA
  { id: 75, cat: 'Pizzas', name: 'Pizza Margarita', price: 35, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=48', stock: 100 },
  { id: 76, cat: 'Pizzas', name: 'Pizza 4 Fromages', price: 35, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=40', stock: 100 },
  { id: 77, cat: 'Pizzas', name: 'Pizza Dinde fumé', price: 35, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=15', stock: 100 },
  { id: 78, cat: 'Pizzas', name: 'Pizza V. Hachée', price: 40, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=23', stock: 100 },
  { id: 79, cat: 'Pizzas', name: 'Pizza Dinde', price: 35, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=12', stock: 100 },
  { id: 80, cat: 'Pizzas', name: 'Pizza Mix', price: 40, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=5', stock: 100 },
  { id: 81, cat: 'Pizzas', name: 'Pizza Thon', price: 35, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=40', stock: 100 },
  { id: 82, cat: 'Pizzas', name: 'Pizza 4 Saisons', price: 40, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=21', stock: 100 },
  { id: 83, cat: 'Pizzas', name: 'Pizza ZIZ', price: 40, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=25', stock: 100 },
  { id: 84, cat: 'Pizzas', name: 'Pizza Calzone', price: 35, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=19', stock: 100 },
  { id: 85, cat: 'Pizzas', name: 'Pizza Fruits de mer', price: 40, image: 'https://loremflickr.com/400/400/pizza,food/all?lock=6', stock: 100 },

  // FOUR & SNACK
  { id: 86, cat: 'Four & Snack', name: 'Pastichio ZIZ', price: 45, image: 'https://loremflickr.com/400/400/gratin,food/all?lock=44', stock: 100 },
  { id: 87, cat: 'Four & Snack', name: 'Gratin Royal / Ziz', price: 40, image: 'https://loremflickr.com/400/400/gratin,food/all?lock=22', stock: 100 },

  // LES GLACES
  { id: 88, cat: 'Glaces', name: 'Glace Fraise', price: 20, image: 'https://loremflickr.com/400/400/icecream,food/all?lock=23', stock: 100 },
  { id: 89, cat: 'Glaces', name: 'Glace Nougat', price: 20, image: 'https://loremflickr.com/400/400/icecream,food/all?lock=50', stock: 100 },
  { id: 90, cat: 'Glaces', name: 'Glace Chocolat', price: 20, image: 'https://loremflickr.com/400/400/icecream,food/all?lock=15', stock: 100 },
  { id: 91, cat: 'Glaces', name: 'Glace Pistache', price: 20, image: 'https://loremflickr.com/400/400/icecream,food/all?lock=21', stock: 100 },
  { id: 92, cat: 'Glaces', name: 'Glace Vanille', price: 20, image: 'https://loremflickr.com/400/400/icecream,food/all?lock=10', stock: 100 },
  { id: 93, cat: 'Glaces', name: 'Glace Mix', price: 25, image: 'https://loremflickr.com/400/400/icecream,food/all?lock=45', stock: 100 }
];

// ===== STATE =====
let products = [];
let order = [];
let tablesData = {}; // Format: { "Table 1": [...items], "Table 2": [...items] }
let currentTable = 'Emporter';
let history = [];
let expenses = [];
let settings = {};
let stats = { orders: 0, revenue: 0, items: 0 };
let currentCategory = 'Tous';
let orderCount = 1;
let nextProductId = 100;
let staffList = JSON.parse(localStorage.getItem('ziz_staff') || '["Smaail", "Zakaria"]');
const currentUser = getCurrentUser();
let currentStaff = currentUser ? currentUser.username : '';
let shifts = JSON.parse(localStorage.getItem('ziz_shifts') || '[]');

function changeTable() {
  // Save current order to current table
  tablesData[currentTable] = [...order];
  
  // Switch table
  const select = document.getElementById('tableSelect');
  if (select) currentTable = select.value;
  
  // Load new table's order
  order = tablesData[currentTable] || [];
  
  renderOrderItems();
  updateTotals();
  renderProducts(); // Update badges
}

// ===== INIT =====
function init() {
  const currentMenuVersion = localStorage.getItem('ziz_menu_version');
  if (currentMenuVersion !== MENU_VERSION) {
    localStorage.removeItem('ziz_products'); // force reload
    localStorage.setItem('ziz_menu_version', MENU_VERSION);
  }

  let savedProducts = JSON.parse(localStorage.getItem('ziz_products') || 'null');
  
  if (savedProducts) {
    let needsSave = false;
    products = savedProducts.map(p => {
      const dp = DEFAULT_PRODUCTS.find(d => d.id === p.id);
      
      // Force update the image from DEFAULT_PRODUCTS to fix old broken images
      if (dp) {
        if (p.image !== dp.image) {
          p.image = dp.image;
          needsSave = true;
        }
      } else if (!p.image || p.image === '' || !p.image.startsWith('http')) {
        // Fallback for custom products without an image
        if (p.cat === 'Boissons Chaudes') p.image = 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=400&q=80';
        else if (p.cat === 'Jus & Froids') p.image = 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=400&q=80';
        else if (p.cat === 'Snacks') p.image = 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=400&q=80';
        else if (p.cat === 'Ramadan') p.image = 'https://images.unsplash.com/photo-1588673756889-bd0620ed7721?auto=format&fit=crop&w=400&q=80';
        else p.image = 'logo-ziz.png';
        needsSave = true;
      }
      return p;
    });
    if (needsSave) {
      localStorage.setItem('ziz_products', JSON.stringify(products));
    }
  } else {
    products = DEFAULT_PRODUCTS;
    localStorage.setItem('ziz_products', JSON.stringify(products));
  }
  history = JSON.parse(localStorage.getItem('ziz_history') || '[]');
  expenses = JSON.parse(localStorage.getItem('ziz_expenses') || '[]');
  settings = JSON.parse(localStorage.getItem('ziz_settings') || '{}');
  stats = JSON.parse(localStorage.getItem('ziz_stats') || '{"orders":0,"revenue":0,"items":0}');
  orderCount = parseInt(localStorage.getItem('ziz_orderCount') || '1');
  nextProductId = parseInt(localStorage.getItem('ziz_nextId') || '100');

  // Apply settings to inputs
  document.getElementById('cafeName').value = settings.name || 'Cafe Ziz Lakis';
  document.getElementById('cafeAddress').value = settings.address || 'Azilal';
  document.getElementById('cafeMessage').value = settings.message || 'Merci pour votre visite 🙏';
  document.getElementById('cafeWifi').value = settings.wifi || '';

  updateOrderNumber();
  renderCategories();
  renderProducts();
  
  // Hide staff selector if already logged in
  if (currentUser) {
    const staffPanel = document.querySelector('.staff-selector-wrap');
    if (staffPanel) staffPanel.style.display = 'none';
    
    const userInfo = document.getElementById('userInfo');
    const userNameSpan = document.getElementById('loggedUserName');
    if (userInfo && userNameSpan) {
      userInfo.style.display = 'flex';
      userNameSpan.textContent = currentUser.username;
    }

    // Show WhatsApp Backup button for Admin
    if (currentUser.role === 'admin') {
      const waBtn = document.getElementById('btnWhatsappBackup');
      if (waBtn) waBtn.style.display = 'flex';
    }
  } else {
    renderStaff();
  }
  
  updateStats();
  startClock();
}

// ===== CLOCK =====
function startClock() {
  function tick() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('clock').textContent = `${h}:${m}:${s}`;

    const days = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
    const months = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];
    document.getElementById('date').textContent =
      `${days[now.getDay()]} ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  }
  tick();
  setInterval(tick, 1000);
}

// ===== CATEGORIES =====
function getCategories() {
  const cats = ['Tous', ...new Set(products.map(p => p.cat))];
  return cats;
}

function renderCategories() {
  const container = document.getElementById('categoryTabs');
  const cats = getCategories();
  container.innerHTML = cats.map(cat => `
    <button class="cat-tab ${cat === currentCategory ? 'active' : ''}"
      onclick="setCategory('${cat}')">
      ${cat}
    </button>
  `).join('');
}

function setCategory(cat) {
  playSound('click');
  currentCategory = cat;
  renderCategories();
  renderProducts();
}

// ===== PRODUCTS =====
function searchProducts() {
  const input = document.getElementById('searchInput');
  if(input) {
    if(input.value.trim().length > 0) {
      currentCategory = 'Tous'; // Switch categories visually if you want, but ensure all searched
    }
  }
  renderCategories(); // update the visual active tab if we forced 'Tous'
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  let filtered = currentCategory === 'Tous'
    ? products
    : products.filter(p => p.cat === currentCategory);

  const searchInput = document.getElementById('searchInput');
  if (searchInput && searchInput.value.trim().length > 0) {
     const term = searchInput.value.toLowerCase().trim();
     // If they type a search term, search *all* products regardless of active category tab
     let toSearch = currentCategory === 'Tous' ? filtered : products; 
     filtered = toSearch.filter(p => p.name.toLowerCase().includes(term) || p.cat.toLowerCase().includes(term));
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px 20px;color:var(--text-muted)">
      <div style="margin-bottom:10px"><i data-lucide="package-open" style="width:40px;height:40px;"></i></div>
      <p>Aucun produit dans cette catégorie</p>
    </div>`;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const inOrder = order.find(o => o.id === p.id);
    const qty = inOrder ? inOrder.qty : 0;
    const isOutOfStock = p.stock <= 0;
    
    // Fallback: forcefully grab the image from DEFAULT_PRODUCTS if available
    let prodImage = p.image;
    if (!prodImage || prodImage === '') {
      const defaultProd = DEFAULT_PRODUCTS.find(dp => dp.id === p.id);
      if (defaultProd && defaultProd.image) {
        prodImage = defaultProd.image;
        p.image = defaultProd.image; // repair it in memory
      } else {
        prodImage = 'logo-ziz.png';
      }
    }
    
    return `
      <div class="product-card ${qty > 0 ? 'in-order' : ''} ${isOutOfStock ? 'out-of-stock' : ''}" 
           onclick="${isOutOfStock ? '' : `addToOrder(${p.id})`}" id="prod-${p.id}">
        <button class="product-delete" onclick="deleteProduct(event, ${p.id})" title="Supprimer"><i data-lucide="trash-2" style="width:16px;height:16px;"></i></button>
        <div class="product-image" style="background-image: url('${prodImage}')"></div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">${p.price} DH</div>
        <div class="product-badge">${qty > 0 ? qty : ''}</div>
      </div>
    `;
  }).join('');
}

function addToOrder(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  if (product.stock <= 0) {
    playSound('error');
    showToast('⚠️ S-sl3a t-salat (Rupture de stock)!', 'error');
    return;
  }

  const existing = order.find(o => o.id === productId);
  if (existing) {
    if (existing.qty >= product.stock) {
      playSound('error');
      showToast('⚠️ Ma-b9ach ktr men hadchi f l-stock!', 'error');
      return;
    }
    existing.qty++;
  } else {
    order.push({ ...product, qty: 1 });
  }
  
  playSound('click');

  // ==== Fly Animation ====
  const card = document.getElementById(`prod-${productId}`);
  if (card) {
    const imgEl = card.querySelector('.product-image');
    if (imgEl) {
      const rect = imgEl.getBoundingClientRect();
      const flyingImg = document.createElement('div');
      flyingImg.classList.add('flying-image');
      flyingImg.style.backgroundImage = imgEl.style.backgroundImage;
      flyingImg.style.left = rect.left + 'px';
      flyingImg.style.top = rect.top + 'px';
      document.body.appendChild(flyingImg);

      // Target cart area (like order total or order panel center)
      const target = document.querySelector('.order-items') || document.querySelector('.order-panel');
      const targetRect = target.getBoundingClientRect();

      // Trigger reflow to ensure transition starts
      flyingImg.offsetHeight;

      flyingImg.style.left = (targetRect.left + targetRect.width / 2 - 25) + 'px';
      flyingImg.style.top = (targetRect.top + targetRect.height / 2 - 25) + 'px';
      flyingImg.style.transform = 'scale(0.2)';
      flyingImg.style.opacity = '0';

      setTimeout(() => {
        flyingImg.remove();
      }, 600);
    }
    
    // Pulse card
    card.classList.add('pulse');
    card.classList.add('in-order');
    const badge = card.querySelector('.product-badge');
    if (badge) badge.textContent = order.find(o => o.id === productId).qty;
    setTimeout(() => card.classList.remove('pulse'), 300);
  }

  renderOrderItems();
  updateTotals();
}

function removeFromOrder(productId) {
  const idx = order.findIndex(o => o.id === productId);
  if (idx === -1) return;
  if (order[idx].qty > 1) {
    order[idx].qty--;
  } else {
    order.splice(idx, 1);
  }
  renderProducts();
  renderOrderItems();
  updateTotals();
}

function removeItemCompletely(productId) {
  order = order.filter(o => o.id !== productId);
  renderProducts();
  renderOrderItems();
  updateTotals();
}

// ===== ORDER ITEMS =====
function renderOrderItems() {
  const container = document.getElementById('orderItems');

  if (order.length === 0) {
    container.innerHTML = `
      <div class="order-empty">
        <i data-lucide="shopping-cart" style="width:48px;height:48px;opacity:0.3;margin-bottom:15px;"></i>
        <p>Aucun article sélectionné</p>
        <small>Cliquez sur un produit pour l'ajouter</small>
      </div>`;
    return;
  }

  container.innerHTML = order.map(item => `
    <div class="order-item" id="item-${item.id}">
      <div class="order-item-image" style="background-image: url('${item.image || 'logo-ziz.png'}')"></div>
      <div class="order-item-name">
        ${item.name}
        <div class="order-item-unit">${item.price} DH / unité</div>
      </div>
      <div class="qty-control">
        <button class="qty-btn" onclick="removeFromOrder(${item.id})">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="addToOrder(${item.id})">+</button>
      </div>
      <div class="order-item-total">${(item.price * item.qty).toFixed(2)} DH</div>
      <button class="btn-remove-item" onclick="removeItemCompletely(${item.id})"><i data-lucide="trash-2" style="width:16px;height:16px;"></i></button>
    </div>
  `).join('');

  // Update product badges
  renderProducts();
  if (window.lucide) window.lucide.createIcons();
}

// ===== TOTALS =====
function updateTotals() {
  const subtotal = order.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = parseFloat(document.getElementById('discountInput').value) || 0;
  const discountAmount = subtotal * (discount / 100);
  const grandTotal = subtotal - discountAmount;

  document.getElementById('subtotal').textContent = subtotal.toFixed(2) + ' DH';
  document.getElementById('grandTotal').textContent = grandTotal.toFixed(2) + ' DH';

  const btnPrint = document.getElementById('btnPrint');
  btnPrint.disabled = order.length === 0;
  btnPrint.style.opacity = order.length === 0 ? '0.5' : '1';
}

function clearOrder() {
  if (order.length === 0) return;
  order = [];
  tablesData[currentTable] = [];
  document.getElementById('discountInput').value = '0';
  renderOrderItems();
  updateTotals();
  renderProducts();
  showToast('Commande effacée', 'success');
}

function newOrder() {
  if (order.length > 0 && !currentStaff) {
    showToast('⚠️ Khtar s-miya dyal l-khaddam!', 'error');
    toggleSettings();
    document.getElementById('staffSelect').focus();
    return;
  }
  if (order.length > 0) {
    // Count this as done
    const subtotal = order.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = parseFloat(document.getElementById('discountInput').value) || 0;
    const total = subtotal * (1 - discount / 100);

    // Save to history
    const orderData = {
      id: Date.now(),
      orderNum: orderCount,
      timestamp: new Date().toISOString(),
      items: order.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })),
      subtotal,
      discount,
      total,
      staff: currentStaff,
      table: currentTable
    };
    history.push(orderData);
    localStorage.setItem('ziz_history', JSON.stringify(history));

    // Decrement Stock
    order.forEach(item => {
      const p = products.find(prod => prod.id === item.id);
      if (p) {
        p.stock = Math.max(0, p.stock - item.qty);
      }
    });
    localStorage.setItem('ziz_products', JSON.stringify(products));

    stats.orders++;
    stats.revenue += total;
    stats.items += order.reduce((sum, i) => sum + i.qty, 0);
    localStorage.setItem('ziz_stats', JSON.stringify(stats));
    updateStats();
  }

  order = [];
  tablesData[currentTable] = [];
  
  // Switch back to "Emporter" automatically
  currentTable = 'Emporter';
  const tableSelect = document.getElementById('tableSelect');
  if(tableSelect) tableSelect.value = 'Emporter';
  
  orderCount++;
  localStorage.setItem('ziz_orderCount', orderCount);
  document.getElementById('discountInput').value = '0';
  renderOrderItems();
  updateTotals();
  renderProducts();
  updateOrderNumber();
  playSound('click');
  showToast('✅ Nouvelle commande!', 'success');
}

function updateOrderNumber() {
  document.getElementById('orderNumber').textContent = '#' + String(orderCount).padStart(3, '0');
}

// ===== STATS =====
function updateStats() {
  document.getElementById('statOrders').textContent = stats.orders;
  document.getElementById('statRevenue').textContent = stats.revenue.toFixed(0) + ' DH';
  document.getElementById('statItems').textContent = stats.items;
}

// ===== TICKET GENERATION =====
// ===== TICKET GENERATION (HTML) =====
function generateTicket() {
  const s = settings;
  const cafeName = (s.name || 'Cafe Ziz').toUpperCase();
  const address = (s.address || 'Azilal').toUpperCase();
  const message = s.message || 'Merci pour votre visite 🙏';
  const wifi = s.wifi || '';
  const logoUrl = 'logo-ziz.png';

  const now = new Date();
  const dateStr = `${now.getDate().toString().padStart(2,'0')}/${(now.getMonth()+1).toString().padStart(2,'0')}/${now.getFullYear()}`;
  const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;

  const subtotal = order.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = parseFloat(document.getElementById('discountInput').value) || 0;
  const discountAmount = subtotal * (discount / 100);
  const grandTotal = subtotal - discountAmount;
  const orderNum = '#' + String(orderCount).padStart(3, '0');

  let itemsHtml = order.map(item => `
    <div class="item-row">
      <span>${item.qty}x ${item.name}</span>
      <span>${(item.price * item.qty).toFixed(2)} DH</span>
    </div>
  `).join('');

  let discountHtml = '';
  if (discount > 0) {
    discountHtml = `
      <div class="total-item">
        <span>Remise (${discount}%)</span>
        <span>-${discountAmount.toFixed(2)} DH</span>
      </div>
    `;
  }

  const ticketHtml = `
    <div class="ticket-html">
      <div class="header-sec">
        <img src="${logoUrl}" class="logo-img" alt="Logo">
        <h2>${cafeName}</h2>
        <p>${address}</p>
        <hr>
        <p><strong>TICKET ${orderNum}</strong></p>
        <p>${dateStr} ${timeStr}</p>
        <hr>
      </div>

      <div class="items-sec">
        ${itemsHtml}
      </div>

      <div class="totals-sec">
        ${discountHtml}
        <div class="total-item grand-total-row">
          <span>TOTAL</span>
          <span>${grandTotal.toFixed(2)} DH</span>
        </div>
      </div>

      <div class="footer-sec">
        <hr>
        <p>${message}</p>
        ${wifi ? `<p>WiFi: ${wifi}</p>` : ''}
        <hr>
      </div>
    </div>
  `;

  return ticketHtml;
}

// ===== PRINT =====
function printTicket() {
  if (order.length === 0) {
    playSound('error');
    showToast('❌ Commande vide!', 'error');
    return;
  }

  try {
    const ticket = generateTicket();
    const printDiv = document.getElementById('printArea');
    printDiv.innerHTML = ticket; // Now passing HTML directly
    
    // Give browser a moment to render images/content before opening print dialog
    setTimeout(() => {
      playSound('print');
      window.print();
      showToast('🖨️ Impression envoyée!', 'success');
    }, 500);
  } catch (err) {
    console.error(err);
    playSound('error');
    showToast('❌ Erreur d\'impression: ' + err.message, 'error');
  }
}

// ===== PREVIEW =====
function openPreview() {
  if (order.length === 0) {
    showToast('❌ Commande vide!', 'error');
    return;
  }
  const ticket = generateTicket();
  document.getElementById('ticketPreview').textContent = ticket;
  document.getElementById('previewModal').classList.add('active');
}

function closePreview() {
  document.getElementById('previewModal').classList.remove('active');
}

// ===== ADD PRODUCT =====
function openAddProduct() {
  document.getElementById('newProdName').value = '';
  document.getElementById('newProdPrice').value = '';
  document.getElementById('newProdImage').value = '';
  document.getElementById('addProductModal').classList.add('active');
}

function closeAddProduct() {
  document.getElementById('addProductModal').classList.remove('active');
}

// ===== EXPENSES =====
function openExpenseModal() {
  document.getElementById('posExpLabel').value = '';
  document.getElementById('posExpAmount').value = '';
  document.getElementById('expenseModal').classList.add('active');
}

function closeExpenseModal() {
  document.getElementById('expenseModal').classList.remove('active');
}

function saveExpense() {
  const label = document.getElementById('posExpLabel').value.trim();
  const amount = parseFloat(document.getElementById('posExpAmount').value);
  const cat = document.getElementById('posExpCat').value;

  if (!label || isNaN(amount) || amount <= 0) {
    showToast('❌ Entrez des données valides!', 'error');
    return;
  }

  const newExp = {
    id: Date.now(),
    label,
    amount,
    cat,
    date: new Date().toISOString()
  };

  expenses.unshift(newExp);
  localStorage.setItem('ziz_expenses', JSON.stringify(expenses));
  
  closeExpenseModal();
  showToast('✅ Dépense enregistrée (Khrouj)', 'success');
}

function saveNewProduct() {
  const name = document.getElementById('newProdName').value.trim();
  const price = parseFloat(document.getElementById('newProdPrice').value);
  const imageUrl = document.getElementById('newProdImage').value.trim();
  const cat = document.getElementById('newProdCat').value;

  if (!name) { showToast('❌ Entrez un nom!', 'error'); return; }
  if (!price || price <= 0) { showToast('❌ Prix invalide!', 'error'); return; }

  let image = imageUrl || 'logo-ziz.png';
  if (!imageUrl) {
    if (cat === 'Boissons Chaudes') image = 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=400&q=80';
    else if (cat === 'Jus & Froids') image = 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=400&q=80';
    else if (cat === 'Snacks') image = 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=400&q=80';
    else if (cat === 'Ramadan') image = 'https://images.unsplash.com/photo-1588673756889-bd0620ed7721?auto=format&fit=crop&w=400&q=80';
  }

  const newProd = { id: nextProductId++, cat, name, price, image, stock: 100 };
  products.push(newProd);
  localStorage.setItem('ziz_products', JSON.stringify(products));
  localStorage.setItem('ziz_nextId', nextProductId);

  closeAddProduct();
  setCategory(cat);
  renderCategories();
  showToast(`✅ "${name}" ajouté!`, 'success');
}

function deleteProduct(event, productId) {
  event.stopPropagation();
  products = products.filter(p => p.id !== productId);
  order = order.filter(o => o.id !== productId);
  localStorage.setItem('ziz_products', JSON.stringify(products));
  renderCategories();
  renderProducts();
  renderOrderItems();
  updateTotals();
  showToast('🗑️ Produit supprimé', 'success');
}

// ===== SETTINGS =====
function toggleSettings() {
  const panel = document.getElementById('settingsPanel');
  const overlay = document.getElementById('settingsOverlay');
  panel.classList.toggle('active');
  overlay.classList.toggle('active');
}

function saveSettings() {
  settings = {
    name: document.getElementById('cafeName').value.trim() || 'Cafe Ziz Lakis',
    address: document.getElementById('cafeAddress').value.trim() || 'Azilal',
    message: document.getElementById('cafeMessage').value.trim() || 'Merci pour votre visite 🙏',
    wifi: document.getElementById('cafeWifi').value.trim()
  };
  localStorage.setItem('ziz_settings', JSON.stringify(settings));
  toggleSettings();
  showToast('✅ Paramètres sauvegardés!', 'success');
}

// ===== STAFF MANAGEMENT =====
function renderStaff() {
  const select = document.getElementById('staffSelect');
  const list = document.getElementById('staffList');
  if(!select || !list) return;

  // Update Selector
  select.innerHTML = '<option value="">Serveur...</option>';
  staffList.forEach(s => {
    const opt = document.createElement('option');
    opt.value = opt.textContent = s;
    if (s === currentStaff) opt.selected = true;
    select.appendChild(opt);
  });
  updateShiftUI();

  // Update List in Settings
  list.innerHTML = '';
  staffList.forEach((s, idx) => {
    const div = document.createElement('div');
    div.style = "display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:rgba(255,255,255,0.02); border:1px solid var(--border); border-radius:4px;";
    div.innerHTML = `<span>${s}</span> <button onclick="removeStaff(${idx})" style="background:none; border:none; color:var(--red); cursor:pointer; display:flex; align-items:center; justify-content:center;"><i data-lucide="trash-2" style="width:16px;height:16px;"></i></button>`;
    list.appendChild(div);
  });
  if (window.lucide) window.lucide.createIcons();
}

function addStaff() {
  const name = document.getElementById('newStaffName').value.trim();
  if (!name) return;
  if (staffList.includes(name)) {
    showToast('❌ Ce nom existe déjà!', 'error');
    return;
  }
  staffList.push(name);
  localStorage.setItem('ziz_staff', JSON.stringify(staffList));
  document.getElementById('newStaffName').value = '';
  renderStaff();
}

function removeStaff(index) {
  if (confirm('Supprimer ce serveur ?')) {
    staffList.splice(index, 1);
    localStorage.setItem('ziz_staff', JSON.stringify(staffList));
    renderStaff();
  }
}

function changeStaff() {
  currentStaff = document.getElementById('staffSelect').value;
  localStorage.setItem('ziz_active_staff', currentStaff);
  updateShiftUI();
}

// ===== SHIFT TRACKING =====
function updateShiftUI() {
  const btn = document.getElementById('btnShift');
  if(!btn) return;

  if (!currentStaff) {
    btn.textContent = 'Bda/Sala';
    btn.style.background = 'rgba(255,255,255,0.1)';
    return;
  }

  // Check if this staff has an active shift
  const activeShift = shifts.find(s => s.staff === currentStaff && !s.end);
  if (activeShift) {
    btn.innerHTML = '<i data-lucide="square" style="width:16px;height:16px;display:inline-block;vertical-align:text-bottom;margin-right:6px;"></i>Sala L-khdma';
    btn.style.background = 'rgba(239,68,68,0.2)';
    btn.style.color = 'var(--red)';
  } else {
    btn.innerHTML = '<i data-lucide="play" style="width:16px;height:16px;display:inline-block;vertical-align:text-bottom;margin-right:6px;"></i>Bda L-khdma';
    btn.style.background = 'rgba(34,197,94,0.2)';
    btn.style.color = 'var(--green)';
  }
  if (window.lucide) window.lucide.createIcons();
}

function toggleShift() {
  if (!currentStaff) {
    showToast('⚠️ Khtar s-miya dial l-khaddam!', 'error');
    return;
  }

  const activeShift = shifts.find(s => s.staff === currentStaff && !s.end);
  const now = new Date().toISOString();

  if (activeShift) {
    // End shift
    activeShift.end = now;
    showToast(`✅ ${currentStaff} sala l-khdma!`, 'success');
  } else {
    // Start shift
    shifts.push({
      id: Date.now(),
      staff: currentStaff,
      start: now,
      end: null
    });
    showToast(`🚀 ${currentStaff} bda l-khdma!`, 'success');
  }
  localStorage.setItem('ziz_shifts', JSON.stringify(shifts));
  updateShiftUI();
}

// ===== SOUND EFFECTS =====
// Using short synthesized base64 audio to guarantee playback instantly without internet or CORS blocks
const b64Click = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const b64Print = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const b64Error = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

// To avoid massive file size, we will generate beeps dynamically using the Web Audio API instead!
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playBeep(frequency, type, duration, vol) {
  try {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime); // value in hertz
    
    gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
  } catch (err) {
    console.log("Audio API error:", err);
  }
}

function playSound(type) {
  if (type === 'click') {
    // a short bright pop
    playBeep(800, 'sine', 0.1, 0.1);
  } else if (type === 'print') {
    // a higher pleasant ping
    playBeep(1200, 'triangle', 0.3, 0.2);
    setTimeout(() => playBeep(1600, 'triangle', 0.4, 0.2), 100);
  } else if (type === 'error') {
    // a low buzz
    playBeep(150, 'sawtooth', 0.3, 0.2);
  }
}

// ===== TOAST =====
let toastTimeout;
function showToast(message, type = '') {
  clearTimeout(toastTimeout);
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.className = `toast ${type}`;
  
  // Clean emoji from message if any
  const cleanMessage = message.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '').trim();

  let icon = 'info';
  if (type === 'success') icon = 'check-circle';
  if (type === 'error') icon = 'alert-triangle';

  toast.innerHTML = `<i data-lucide="${icon}" style="width:18px;height:18px;vertical-align:middle;margin-right:8px;"></i> ${cleanMessage}`;
  if (window.lucide) window.lucide.createIcons();

  // Force reflow
  void toast.offsetWidth;
  toast.classList.add('show');
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('addProductModal').classList.remove('active');
    document.getElementById('previewModal').classList.remove('active');
    document.getElementById('expenseModal').classList.remove('active');
    const panel = document.getElementById('settingsPanel');
    if (panel.classList.contains('active')) toggleSettings();
  }
  if (e.ctrlKey && e.key === 'p') {
    e.preventDefault();
    printTicket();
  }
  if (e.ctrlKey && e.key === 'Delete') {
    clearOrder();
  }
  if (e.ctrlKey && e.key === 'n') {
    e.preventDefault();
    newOrder();
  }
});

// ===== START =====
init();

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
  if (typeof showToast === 'function') showToast('✅ Backup t-telechargat!', 'success');
  return true;
}

function sendWhatsAppBackup() {
  if (currentUser && currentUser.role === 'admin') {
    // 1. Download the file
    downloadBackup();
    
    // 2. Open WhatsApp
    const phone = '0710282367';
    const message = encodeURIComponent("S-salamu 3laykum! Hani ssift lik l-backup d l-Cafe Ziz. Mt-mxa l-fichier JSON li f d-Downloads.");
    window.open(`https://wa.me/212${phone.substring(1)}?text=${message}`, '_blank');
  } else {
    showToast('⚠️ Gha l-Amin li 3ndu l-7aq!', 'error');
  }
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
        if (data.staff) localStorage.setItem('ziz_staff', JSON.stringify(data.staff));
        if (data.shifts) localStorage.setItem('ziz_shifts', JSON.stringify(data.shifts));
        if (data.orderCount) localStorage.setItem('ziz_order_count', data.orderCount);
        
        if (typeof showToast === 'function') showToast('✅ Data t-7ettat mzyan! Re-loading...', 'success');
        setTimeout(() => location.reload(), 1500);
      }
    } catch (err) {
      if (typeof showToast === 'function') showToast('❌ Khata f l-backup file!', 'error');
    }
  };
  reader.readAsText(file);
}

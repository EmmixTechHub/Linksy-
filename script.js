const providers = [
  // ── REAL PROVIDERS ──
  {
    name: "Khayr Store ✨",
    service: "Girly and aesthetic products",
    location: "Obafemi Awolowo Hall",
    phone: "08151762954",
    category: "other",
    emoji: "🛍️",
    availability: "8am – 10pm"
  },
  // ADD NEW REAL PROVIDERS BELOW THIS LINE ↓
  {
    name: "Shayease Solutions",
    service: "Printing, O'level results, JAMB & Maths/Physics tutoring",
    location: "Comes to your hostel",
    phone: "09135312639",
    category: "tutor",
    emoji: "📚",
    availability: "Anytime"
  },

  // ── FAKE PROFILES ──
  {
    name: "Dami Adeleke",
    service: "Barbing & Haircut",
    location: "Mellanby Hall",
    phone: "09012345678",
    category: "barber",
    emoji: "✂️",
    price: "1,500",
    availability: "Available now"
  },
  {
    name: "Thrift by Zara 🛍️",
    service: "Thrift clothing & accessories",
    location: "Idia Hall",
    phone: "08123456789",
    category: "other",
    emoji: "👗",
    price: "2,000",
    availability: "Available now"
  },
  {
    name: "TechFix UI",
    service: "Phone & laptop repairs",
    location: "Alumni Hall",
    phone: "08034567890",
    category: "tech",
    emoji: "💻",
    price: "2,500",
    availability: "Available now"
  },
  {
    name: "Glam by Fatima 💄",
    service: "Makeup & beauty services",
    location: "Queen Idia Hall",
    phone: "09087654321",
    category: "other",
    emoji: "💄",
    price: "3,500",
    availability: "Available now"
  },
];

/* ── Helpers ── */
const cts  = ['ct1','ct2','ct3','ct4'];
const avs  = ['av1','av2','av3','av4'];
const emojis = { barber:'✂️', cleaner:'🧹', laundry:'👕', tutor:'📚', electrician:'⚡', plumber:'🔧', tech:'💻', other:'🛍️' };

function getCategory(service) {
  if (!service) return 'other';
  const s = service.toLowerCase();
  if (s.includes('barber') || s.includes('hair') || s.includes('cut') || s.includes('fade')) return 'barber';
  if (s.includes('clean') || s.includes('sweep')) return 'cleaner';
  if (s.includes('laundry') || s.includes('iron') || s.includes('wash')) return 'laundry';
  if (s.includes('tutor') || s.includes('teach') || s.includes('lesson')) return 'tutor';
  if (s.includes('electric') || s.includes('light') || s.includes('power')) return 'electrician';
  if (s.includes('plumb') || s.includes('pipe') || s.includes('water')) return 'plumber';
  if (s.includes('tech') || s.includes('phone') || s.includes('laptop') || s.includes('repair')) return 'tech';
  return 'other';
}

function buildCard(p, i) {
  const cat     = p.category || getCategory(p.service);
  const phone   = (p.phone || '').replace(/\D/g,'').replace(/^0/,'');
  const waLink  = phone
    ? `https://wa.me/234${phone}?text=Hi%20${encodeURIComponent(p.name)}%2C%20I%20found%20you%20on%20Linksy!%20Are%20you%20available%3F`
    : '#';
  const availText = p.availability ? `● ${p.availability}` : '● Available';
  const icon = p.emoji || emojis[cat] || '🏪';

  return `
  <div class="provider-card" data-category="${cat}" data-name="${p.name.toLowerCase()} ${p.service.toLowerCase()}">
    <div class="card-top ${cts[i%4]}"><div class="avail-tag open">${availText}</div></div>
    <div class="provider-av ${avs[i%4]}">${icon}</div>
    <div class="card-body">
      <div class="provider-name">${p.name}</div>
      <div class="provider-role">${p.service}</div>
      <div class="provider-meta"><div class="distance">📍 ${p.location}</div></div>
      <div class="card-footer">
        <div class="price">${p.price ? '₦'+p.price : p.service}</div>
        <a href="${waLink}" target="_blank" class="wa-btn"><span class="wa-icon">💬</span> Chat</a>
      </div>
    </div>
  </div>`;
}

/* ── Filter state ── */
let activeFilter = 'all';

function renderAll() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();

  const filtered = providers.filter(p => {
    const cat = p.category || getCategory(p.service);
    const matchFilter = activeFilter === 'all' || cat === activeFilter;
    const matchQuery  = query === '' ||
      p.name.toLowerCase().includes(query) ||
      p.service.toLowerCase().includes(query) ||
      cat.includes(query);
    return matchFilter && matchQuery;
  });

  document.getElementById('resultCount').textContent = filtered.length;
  const grid = document.getElementById('providersGrid');

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results" style="display:block">
      <div class="no-results-icon">🔍</div>
      <h3>No providers found</h3>
      <p>Try a different search or filter. More providers joining every day!</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => buildCard(p, i)).join('');
}

/* ── Controls ── */
function setFilter(category, element) {
  activeFilter = category;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  element.classList.add('active');
  renderAll();
}

function filterProviders() { renderAll(); }

/* ── Run on load ── */
renderAll();

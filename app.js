// ===== STATE =====
const APP = {
  currentUser: null,
  currentRole: null, // 'user' | 'provider'
  authToken: localStorage.getItem('fixit_token') || '',
};
const API_BASE = './api';
const COMPARE_SHORTLIST = new Set();
let LAST_MATCHED_PROVIDERS = [];

// ===== MOCK DATA =====
let PROVIDERS = [
  {
    id: 'p1', name: 'Rafiq Ahmed', initials: 'RA', color: '#f5a623',
    categories: ['Plumbing', 'Pipe Fitting'],
    rating: 4.9, reviews: 127, jobs: 234, verified: true,
    available: true, location: 'Dhanmondi, Dhaka',
    bio: 'Senior plumber with 12+ years experience. Specializing in leaks, pipe replacements, and emergency repairs. Available 7 days a week.',
    phone: '+880 1711-123456',
    services: [
      { id: 's1', title: 'Pipe Leak Repair', desc: 'Fixing all kinds of pipe leaks, indoor and outdoor.' },
      { id: 's2', title: 'Tap & Faucet Replacement', desc: 'Replacing old or broken taps and faucets.' },
      { id: 's3', title: 'Drain Cleaning', desc: 'Clearing blocked drains and sewage lines.' },
    ]
  },
  {
    id: 'p2', name: 'Karim Electricals', initials: 'KE', color: '#2dd4bf',
    categories: ['Electrical', 'Wiring'],
    rating: 4.8, reviews: 89, jobs: 180, verified: true,
    available: true, location: 'Mirpur, Dhaka',
    bio: 'Certified electrician. All wiring jobs, circuit breakers, fan and light installations. Safety-first approach on every job.',
    phone: '+880 1811-654321',
    services: [
      { id: 's4', title: 'Wiring & Rewiring', desc: 'Full house wiring or partial rewiring for specific rooms.' },
      { id: 's5', title: 'Fan & Light Installation', desc: 'Installing ceiling fans, chandeliers, and all light fixtures.' },
      { id: 's6', title: 'Circuit Breaker Service', desc: 'Fixing tripped breakers and upgrading electrical panels.' },
    ]
  },
  {
    id: 'p3', name: 'CleanPro Team', initials: 'CP', color: '#a78bfa',
    categories: ['Cleaning', 'Deep Clean'],
    rating: 4.7, reviews: 214, jobs: 512, verified: true,
    available: true, location: 'Gulshan, Dhaka',
    bio: 'Professional cleaning team of 5. Deep cleaning, post-construction cleanup, sofa/carpet cleaning. Eco-friendly products used.',
    phone: '+880 1911-789012',
    services: [
      { id: 's7', title: 'Home Deep Clean', desc: 'Thorough cleaning of every room including kitchen and bathrooms.' },
      { id: 's8', title: 'Sofa & Carpet Cleaning', desc: 'Professional stain removal and fabric cleaning.' },
      { id: 's9', title: 'Post-Construction Cleanup', desc: 'Cleaning after renovation or construction work.' },
    ]
  },
  {
    id: 'p4', name: 'Hasan Carpenter', initials: 'HC', color: '#fb923c',
    categories: ['Carpentry', 'Furniture Repair'],
    rating: 4.6, reviews: 63, jobs: 98, verified: true,
    available: true, location: 'Uttara, Dhaka',
    bio: 'Skilled carpenter for furniture making, door/window fitting, and custom woodwork. Quality craftsmanship guaranteed.',
    phone: '+880 1611-345678',
    services: [
      { id: 's10', title: 'Furniture Repair', desc: 'Fixing broken chairs, tables, wardrobes.' },
      { id: 's11', title: 'Door & Window Fitting', desc: 'Installing and adjusting doors, windows, and frames.' },
    ]
  },
  {
    id: 'p5', name: 'CoolAir Services', initials: 'CA', color: '#60a5fa',
    categories: ['AC & HVAC', 'Appliance'],
    rating: 4.9, reviews: 156, jobs: 310, verified: true,
    available: true, location: 'Banani, Dhaka',
    bio: 'AC installation, servicing, gas refill, and emergency repairs for all brands. 10-year experience. Certified technicians.',
    phone: '+880 1511-901234',
    services: [
      { id: 's12', title: 'AC Installation', desc: 'Installing all types of split and window ACs.' },
      { id: 's13', title: 'AC Servicing & Gas Refill', desc: 'Regular maintenance and refrigerant refilling.' },
      { id: 's14', title: 'AC Repair', desc: 'Diagnosing and fixing all AC problems.' },
    ]
  },
  {
    id: 'p6', name: 'BrightWall Painters', initials: 'BW', color: '#f472b6',
    categories: ['Painting', 'Interior'],
    rating: 4.5, reviews: 78, jobs: 145, verified: false,
    available: true, location: 'Mohammadpur, Dhaka',
    bio: 'Interior and exterior painting specialists. Clean work, quality materials. Residential and commercial projects accepted.',
    phone: '+880 1411-567890',
    services: [
      { id: 's15', title: 'Interior Painting', desc: 'Full room or partial wall painting with premium paints.' },
      { id: 's16', title: 'Exterior Painting', desc: 'Exterior wall and fence painting with weather-resistant paint.' },
    ]
  },
  {
    id: 'p7', name: 'SafeHome Pest', initials: 'SP', color: '#34d399',
    categories: ['Pest Control', 'Fumigation'],
    rating: 4.8, reviews: 99, jobs: 201, verified: true,
    available: false, location: 'Bashundhara, Dhaka',
    bio: 'Licensed pest control operator. Cockroach, rat, mosquito, and termite treatment. Child and pet-safe chemicals used.',
    phone: '+880 1311-234567',
    services: [
      { id: 's17', title: 'Cockroach Treatment', desc: 'Gel bait and spray treatment for cockroach infestation.' },
      { id: 's18', title: 'Rat & Rodent Control', desc: 'Trapping and sealing entry points for rodents.' },
      { id: 's19', title: 'Termite Treatment', desc: 'Chemical barriers and wood treatment for termites.' },
    ]
  },
  {
    id: 'p8', name: 'FixAll Appliance', initials: 'FA', color: '#fbbf24',
    categories: ['Appliance Repair', 'Electronics'],
    rating: 4.7, reviews: 112, jobs: 267, verified: true,
    available: true, location: 'Wari, Dhaka',
    bio: 'Repair specialist for washing machines, refrigerators, microwaves, and all home appliances. Quick diagnosis, honest pricing.',
    phone: '+880 1211-890123',
    services: [
      { id: 's20', title: 'Washing Machine Repair', desc: 'Fixing all types and brands of washing machines.' },
      { id: 's21', title: 'Refrigerator Repair', desc: 'Gas refill, compressor repair, and thermostat fixing.' },
      { id: 's22', title: 'Microwave & Oven Repair', desc: 'Circuit and heating element repairs for kitchen appliances.' },
    ]
  },
];

// Keyword → provider mapping
let KEYWORD_MAP = {
  plumb: ['p1'], pipe: ['p1'], leak: ['p1'], tap: ['p1'], water: ['p1','p5'],
  faucet: ['p1'], drain: ['p1'], toilet: ['p1'],
  electric: ['p2'], wire: ['p2'], power: ['p2'], switch: ['p2'],
  light: ['p2'], fan: ['p2'], socket: ['p2'], breaker: ['p2'],
  clean: ['p3'], dust: ['p3'], dirty: ['p3'], stain: ['p3'], carpet: ['p3'],
  sofa: ['p3'], mop: ['p3'],
  carpenter: ['p4'], wood: ['p4'], furniture: ['p4'], door: ['p4'],
  window: ['p4'], shelf: ['p4'], wardrobe: ['p4'],
  ac: ['p5'], air: ['p5'], cool: ['p5'], hvac: ['p5'], conditioner: ['p5'],
  heat: ['p5'], cold: ['p5'],
  paint: ['p6'], wall: ['p6'], color: ['p6'], brush: ['p6'],
  pest: ['p7'], cockroach: ['p7'], rat: ['p7'], mosquito: ['p7'], termite: ['p7'], insect: ['p7'],
  washing: ['p8'], machine: ['p8'], fridge: ['p8'], refrigerator: ['p8'],
  microwave: ['p8'], oven: ['p8'], appliance: ['p8'],
};

// Category mapping for AI analysis
let CATEGORY_MAP = {
  'Plumbing': ['plumb', 'pipe', 'leak', 'tap', 'water', 'faucet', 'drain', 'toilet'],
  'Electrical': ['electric', 'wire', 'power', 'switch', 'light', 'fan', 'socket', 'breaker'],
  'Cleaning': ['clean', 'dust', 'dirty', 'stain', 'carpet', 'sofa', 'mop'],
  'Carpentry': ['carpenter', 'wood', 'furniture', 'door', 'window', 'shelf', 'wardrobe'],
  'AC & HVAC': ['ac', 'air', 'cool', 'hvac', 'conditioner', 'heat', 'cold'],
  'Painting': ['paint', 'wall', 'color', 'brush'],
  'Pest Control': ['pest', 'cockroach', 'rat', 'mosquito', 'termite', 'insect'],
  'Appliance Repair': ['washing', 'machine', 'fridge', 'refrigerator', 'microwave', 'oven', 'appliance']
};

// ===== AI ANALYSIS FUNCTION =====
function analyzeProblem(problem) {
  const words = problem.toLowerCase().split(/\s+/);
  let category = '';
  let keywords = [];
  let urgency = 'medium';
  let summary = '';
  let tips = '';
  let costRange = '';

  // Find category
  for (const [cat, kws] of Object.entries(CATEGORY_MAP)) {
    if (kws.some(kw => words.some(w => w.includes(kw)))) {
      category = cat;
      break;
    }
  }

  // Extract keywords
  keywords = words.filter(w => {
    for (const kws of Object.values(CATEGORY_MAP)) {
      if (kws.some(kw => w.includes(kw))) return true;
    }
    return false;
  }).slice(0, 5);

  // Determine urgency
  const urgentWords = ['emergency', 'urgent', 'broken', 'not working', 'flood', 'fire', 'danger'];
  const lowWords = ['minor', 'small', 'slow', 'gradual'];
  if (words.some(w => urgentWords.some(u => w.includes(u)))) urgency = 'high';
  else if (words.some(w => lowWords.some(l => w.includes(l)))) urgency = 'low';

  // Generate summary
  summary = category ? `This appears to be a ${category.toLowerCase()} issue that needs professional attention.` : 'We\'ve analyzed your problem and found relevant service providers.';

  // Tips
  const tipMap = {
    'Plumbing': 'Turn off the main water valve if there\'s a leak to prevent further damage.',
    'Electrical': 'Avoid touching exposed wires and turn off the power at the breaker.',
    'Cleaning': 'Clear the area of valuables before the cleaning team arrives.',
    'Carpentry': 'Take photos of the damaged area for reference.',
    'AC & HVAC': 'Check if the AC filter needs cleaning before professional service.',
    'Painting': 'Remove furniture from the area to be painted.',
    'Pest Control': 'Seal food containers and clean up crumbs to reduce pest attraction.',
    'Appliance Repair': 'Unplug the appliance and check for visible damage.'
  };
  tips = tipMap[category] || 'Prepare the area and gather any relevant documentation.';

  // Cost estimation
  const costMap = {
    'Plumbing': '৳500 - ৳2,500',
    'Electrical': '৳300 - ৳1,800',
    'Cleaning': '৳800 - ৳3,500',
    'Carpentry': '৳600 - ৳4,000',
    'AC & HVAC': '৳1,000 - ৳5,000',
    'Painting': '৳1,500 - ৳8,000',
    'Pest Control': '৳400 - ৳2,000',
    'Appliance Repair': '৳300 - ৳3,000'
  };
  costRange = costMap[category] || '৳200 - ৳1,000';

  return { summary, category, urgency, keywords, tips, costRange };
}

async function loadServiceCatalog() {
  try {
    const response = await fetch(`${API_BASE}/data/service-catalog.json`, { cache: 'no-store' });
    if (!response.ok) return;
    const catalog = await response.json();
    if (Array.isArray(catalog.providers) && catalog.providers.length) {
      PROVIDERS = catalog.providers;
    }
    if (catalog.keywordMap && typeof catalog.keywordMap === 'object') {
      KEYWORD_MAP = catalog.keywordMap;
    }
    if (catalog.categoryMap && typeof catalog.categoryMap === 'object') {
      CATEGORY_MAP = catalog.categoryMap;
    }
  } catch (e) {
    // Keep built-in dataset if catalog file is unavailable.
  }
}

// Mock users
const MOCK_USERS = [
  { id: 'u1', name: 'Demo User', email: 'user@demo.com', password: 'demo', role: 'user', phone: '+880 1700-000001' },
  { id: 'u2', name: 'Demo Provider', email: 'provider@demo.com', password: 'demo', role: 'provider', providerId: 'p1' },
  { id: 'u3', name: 'Karim Electricals', email: 'karim@demo.com', password: 'demo', role: 'provider', providerId: 'p2' },
];

// Bookings store
let BOOKINGS = [];
let MESSAGES = {}; // { conversationId: [ { sender, text, time } ] }
let CONVERSATIONS = []; // { id, userId, providerId, userName, providerName }

async function apiRequest(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (APP.authToken) {
    headers.Authorization = `Bearer ${APP.authToken}`;
  }
  const response = await fetch(`${API_BASE}/${endpoint}`, {
    headers,
    ...options
  });
  const data = await response.json();
  if (!response.ok || data.success === false) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

async function syncBookingsFromDB() {
  if (!APP.currentUser || !APP.authToken) return;
  const params = new URLSearchParams({ role: APP.currentRole, userId: APP.currentUser.id });
  if (APP.currentRole === 'provider') {
    params.set('providerId', APP.currentUser.providerId || '');
  }
  const data = await apiRequest(`bookings.php?${params.toString()}`);
  BOOKINGS = data.bookings || [];
}

// ===== PAGE NAVIGATION =====
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  window.scrollTo(0, 0);
}

// ===== HERO SEARCH =====
function handleHeroSearch() {
  const val = document.getElementById('hero-search-input').value.trim();
  if (!val) { showToast('Please describe your problem first', 'error'); return; }
  showPage('page-ai-match');
  setTimeout(() => {
    document.getElementById('problem-textarea').value = val;
  }, 100);
}

// ===== EMERGENCY MODE =====
function toggleEmergencyMode() {
  const isEmergency = document.getElementById('emergency-mode').checked;
  const btn = document.querySelector('.search-btn');
  const label = document.querySelector('.emergency-text');

  if (isEmergency) {
    btn.innerHTML = '🚨 Find Emergency Help →';
    btn.style.background = 'var(--danger)';
    label.style.color = 'var(--danger)';
    showToast('Emergency mode activated - Priority matching enabled!', 'success');
  } else {
    btn.innerHTML = 'Find Help →';
    btn.style.background = 'var(--accent)';
    showToast('Emergency mode deactivated');
  }
}

// ===== PHOTO UPLOAD =====
function handlePhotoUpload(event) {
  const files = event.target.files;
  const preview = document.getElementById('photo-preview');

  // Clear previous previews
  preview.innerHTML = '';

  // Show selected photos
  for (let file of files) {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = document.createElement('img');
        img.src = e.target.result;
        img.className = 'photo-thumb';
        preview.appendChild(img);
      };
      reader.readAsDataURL(file);
    }
  }

  if (files.length > 0) {
    showToast(`${files.length} photo(s) added to your problem description`, 'success');
  }
}

// ===== QUICK EMERGENCY =====
function quickEmergency() {
  showPage('page-ai-match');
  setTimeout(() => {
    document.getElementById('emergency-mode').checked = true;
    toggleEmergencyMode();
    document.getElementById('problem-textarea').value = 'EMERGENCY: I have an urgent problem that needs immediate attention! ';
    document.getElementById('problem-textarea').focus();
    showToast('Emergency mode activated! Describe your urgent problem.', 'error');
  }, 100);
}

// ===== CATEGORY BROWSE =====
function browseCategory(cat) {
  showPage('page-browse');
  setTimeout(() => {
    document.getElementById('filter-category').value = cat;
    filterProviders();
  }, 50);
}

// ===== PACKAGE SELECTION =====
function selectPackage(packageName) {
  showPage('page-ai-match');
  setTimeout(() => {
    const descriptions = {
      'Home Deep Clean': 'I need a complete deep cleaning service for my home. Please include cleaning of kitchen, bathrooms, living areas, and floors. I want professional cleaning with eco-friendly products.',
      'Electrical Safety Check': 'I need a comprehensive electrical safety inspection of my home. Please check all wiring, outlets, switches, and provide a safety report with any recommendations.',
      'Plumbing Maintenance': 'I need preventive plumbing maintenance. Please check for leaks, clean drains, inspect all fixtures, and ensure everything is working properly.'
    };
    document.getElementById('problem-textarea').value = descriptions[packageName] || packageName;
    showToast(`Package "${packageName}" selected!`, 'success');
  }, 100);
}

// ===== BROWSE PAGE =====
function filterProviders() {
  const cat = document.getElementById('filter-category').value;
  const rating = parseFloat(document.getElementById('filter-rating').value) || 0;
  const avail = document.getElementById('filter-avail').value;

  let filtered = PROVIDERS.filter(p => {
    if (cat && !p.categories.some(c => c.toLowerCase().includes(cat.toLowerCase()))) return false;
    if (rating && p.rating < rating) return false;
    if (avail === 'today' && !p.available) return false;
    return true;
  });

  const title = cat ? cat + ' Providers' : 'All Service Providers';
  document.getElementById('browse-title').textContent = title;
  document.getElementById('browse-count').textContent = `${filtered.length} found`;
  renderProviderCards('browse-providers-grid', filtered, false);
}

function initBrowsePage() {
  document.getElementById('filter-category').value = '';
  document.getElementById('filter-rating').value = '';
  document.getElementById('filter-avail').value = '';
  document.getElementById('browse-count').textContent = `${PROVIDERS.length} found`;
  renderProviderCards('browse-providers-grid', PROVIDERS, false);
}

// ===== RENDER PROVIDER CARDS =====
function renderProviderCards(containerId, providers, showScore) {
  const el = document.getElementById(containerId);
  if (!providers.length) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">🔍</div><p>No providers found</p><span>Try a different search or category</span></div>`;
    return;
  }
  el.innerHTML = providers.map(p => providerCardHTML(p, showScore)).join('');
  refreshCompareButtons();
}

function toggleCompareProvider(pid) {
  if (COMPARE_SHORTLIST.has(pid)) {
    COMPARE_SHORTLIST.delete(pid);
    showToast('Removed from compare shortlist');
  } else {
    if (COMPARE_SHORTLIST.size >= 3) {
      showToast('You can compare up to 3 providers', 'error');
      return;
    }
    COMPARE_SHORTLIST.add(pid);
    showToast('Added to compare shortlist', 'success');
  }
  refreshCompareButtons();
}

function refreshCompareButtons() {
  document.querySelectorAll('.compare-btn').forEach(btn => {
    const pid = btn.dataset.pid;
    const selected = COMPARE_SHORTLIST.has(pid);
    btn.classList.toggle('active-compare', selected);
    btn.textContent = selected ? '✓ Shortlisted' : '⚖ Compare';
  });
  updateCompareLauncher();
}

function updateCompareLauncher() {
  let launcher = document.getElementById('compare-launcher');
  if (!launcher) {
    launcher = document.createElement('button');
    launcher.id = 'compare-launcher';
    launcher.className = 'btn-primary';
    launcher.style.position = 'fixed';
    launcher.style.right = '24px';
    launcher.style.bottom = '92px';
    launcher.style.zIndex = '1000';
    launcher.style.display = 'none';
    launcher.style.boxShadow = '0 8px 24px rgba(0,0,0,0.25)';
    launcher.onclick = openCompareModal;
    document.body.appendChild(launcher);
  }

  if (COMPARE_SHORTLIST.size >= 2) {
    launcher.textContent = `⚖ Open Compare Lab (${COMPARE_SHORTLIST.size})`;
    launcher.style.display = 'inline-flex';
  } else {
    launcher.style.display = 'none';
  }
}

function openCompareModal() {
  const selected = PROVIDERS.filter(p => COMPARE_SHORTLIST.has(p.id));
  if (selected.length < 2) {
    showToast('Select at least 2 providers to compare', 'error');
    return;
  }

  const scoreOf = (p) => Math.round((p.rating * 20) + (p.verified ? 5 : 0) + (p.available ? 5 : 0));
  const winner = [...selected].sort((a, b) => scoreOf(b) - scoreOf(a))[0];
  const content = document.getElementById('compare-modal-content');
  content.innerHTML = `
    <div class="modal-title">Provider Compare Lab</div>
    <div class="modal-sub">Side-by-side quality comparison with a recommended pick.</div>
    <div class="compare-grid">
      ${selected.map(p => `
        <div class="compare-card ${p.id === winner.id ? 'winner' : ''}">
          <h4>${p.name} ${p.id === winner.id ? '🏆' : ''}</h4>
          <div class="compare-row"><span>Rating</span><strong>${p.rating}★</strong></div>
          <div class="compare-row"><span>Reviews</span><strong>${p.reviews}</strong></div>
          <div class="compare-row"><span>Jobs Done</span><strong>${p.jobs}</strong></div>
          <div class="compare-row"><span>Verified</span><strong>${p.verified ? 'Yes' : 'No'}</strong></div>
          <div class="compare-row"><span>Availability</span><strong>${p.available ? 'Now' : 'Busy'}</strong></div>
          <div class="compare-row"><span>Trust Score</span><strong>${scoreOf(p)}/110</strong></div>
          <button class="btn-primary" style="margin-top:12px" onclick="openBooking('${p.id}')">Book ${p.initials}</button>
        </div>
      `).join('')}
    </div>
  `;
  document.getElementById('compare-modal').classList.add('active');
}

function providerCardHTML(p, showScore) {
  const isLoggedIn = !!APP.currentUser;
  const score = p._score ? `<div class="match-score">✦ ${p._score}% match</div>` : '';
  const availBadge = p.available
    ? `<div class="pcard-badge">✓ Available</div>`
    : `<div class="pcard-badge" style="background:rgba(239,68,68,0.1);color:var(--danger);border-color:rgba(239,68,68,0.2)">Busy</div>`;

  return `
  <div class="provider-card">
    <div class="pcard-top">
      <div class="pcard-avatar" style="background:${p.color}22;color:${p.color};border-color:${p.color}44">${p.initials}</div>
      <div class="pcard-info">
        <div class="pcard-name">${p.name} ${p.verified ? '✓' : ''}</div>
        <div class="pcard-cats">${p.categories.join(' · ')} · ${p.location}</div>
        <div class="pcard-rating">
          <span class="stars">${'★'.repeat(Math.round(p.rating))}</span>
          <strong>${p.rating}</strong>
          <span class="reviews">(${p.reviews} reviews)</span>
        </div>
      </div>
      ${availBadge}
      ${score}
    </div>
    <div class="pcard-desc">${p.bio}</div>
    <div class="pcard-tags">${p.services.slice(0,3).map(s=>`<div class="pcard-tag">${s.title}</div>`).join('')}</div>
    <div class="pcard-actions">
      <button class="btn-primary" onclick="viewProviderProfile('${p.id}', '${isLoggedIn ? 'dash' : 'browse'}')">View Profile</button>
      ${isLoggedIn && APP.currentRole === 'user' ? `
        <button class="btn-outline" onclick="openChatWith('${p.id}')">💬 Message</button>
        <button class="btn-outline compare-btn ${COMPARE_SHORTLIST.has(p.id) ? 'active-compare' : ''}" data-pid="${p.id}" onclick="toggleCompareProvider('${p.id}')">${COMPARE_SHORTLIST.has(p.id) ? '✓ Shortlisted' : '⚖ Compare'}</button>
        <button class="btn-teal" onclick="openBooking('${p.id}')">📅 Book</button>
      ` : `
        <button class="btn-ghost" onclick="showAuthModal('login')">Login to Contact</button>
      `}
    </div>
  </div>`;
}

// ===== AI MATCHING =====
async function runAIMatch() {
  const problem = document.getElementById('problem-textarea').value.trim();
  if (!problem) { showToast('Please describe your problem', 'error'); return; }

  const btn = document.getElementById('ai-match-btn');
  const btnText = document.getElementById('ai-btn-text');
  btn.disabled = true;
  btnText.innerHTML = '<span class="spinner"></span>Analyzing<span class="loading-dots"></span>';

  // Show analysis panel
  document.getElementById('ai-analysis-box').style.display = 'none';
  document.getElementById('provider-results').innerHTML = '';

  try {
    const response = await fetch(`${API_BASE}/analyze-problem.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ problem })
    });
    const aiResult = await response.json();
    showAIResults(problem, aiResult);
  } catch(err) {
    // Fallback: keyword-based matching
    showAIResults(problem, null);
  }

  btn.disabled = false;
  btnText.innerHTML = '✨ Analyze & Find Providers';
}

function buildActionPlan(aiResult, problem) {
  const category = aiResult?.category || 'General';
  const plans = {
    'Plumbing': ['Shut off the local/main valve', 'Capture leak area photos', 'Keep floor dry and clear'],
    'Electrical': ['Switch off main breaker', 'Avoid touching wet/electrical points', 'Keep children away from area'],
    'AC & HVAC': ['Turn off AC unit', 'Check basic filter condition', 'Note unusual smell or sound'],
    'CCTV & Security': ['Reboot router and camera power', 'Check camera app/network signal', 'List devices failing together'],
    'Locksmith': ['Keep ID proof ready', 'Avoid forcing lock repeatedly', 'Share lock type in chat before visit'],
  };
  const fallback = ['Make area safe first', 'Capture clear photos for provider', 'Keep access to problem area open'];
  const steps = plans[category] || fallback;
  return { category, steps, problem };
}

function renderActionPlan(plan) {
  const panel = document.getElementById('ai-action-plan');
  if (!panel) return;
  panel.innerHTML = `
    <div class="ai-label">🧭 Smart Action Plan (${plan.category})</div>
    <div class="action-plan-list">
      ${plan.steps.map((s, i) => `
        <label class="action-step">
          <input type="checkbox" onchange="this.parentElement.classList.toggle('done', this.checked)" />
          <span><strong>Step ${i + 1}:</strong> ${s}</span>
        </label>
      `).join('')}
    </div>
    <div class="action-plan-footer">Complete these quick steps while the provider is on the way.</div>
  `;
  panel.style.display = 'block';
}

function showAIResults(problem, aiResult) {
  const analysisBox = document.getElementById('ai-analysis-box');
  const tagsEl = document.getElementById('ai-tags');
  const textEl = document.getElementById('ai-analysis-text');

  // Determine providers via keyword matching + AI provider hints
  const words = problem.toLowerCase().split(/\s+/);
  const providerScores = {};

  words.forEach(word => {
    for (const [kw, ids] of Object.entries(KEYWORD_MAP)) {
      if (word.includes(kw)) {
        ids.forEach(id => { providerScores[id] = (providerScores[id] || 0) + 1; });
      }
    }
  });

  if (aiResult?.keywords) {
    aiResult.keywords.forEach(kw => {
      const kwl = kw.toLowerCase();
      for (const [k, ids] of Object.entries(KEYWORD_MAP)) {
        if (kwl.includes(k) || k.includes(kwl)) {
          ids.forEach(id => { providerScores[id] = (providerScores[id] || 0) + 2; });
        }
      }
    });
  }

  if (Array.isArray(aiResult?.providerIds)) {
    aiResult.providerIds.forEach(id => {
      providerScores[id] = (providerScores[id] || 0) + 5;
    });
  }

  if (aiResult?.category) {
    const cat = aiResult.category.toLowerCase();
    PROVIDERS.forEach(p => {
      if (p.categories.some(c => c.toLowerCase().includes(cat))) {
        providerScores[p.id] = (providerScores[p.id] || 0) + 3;
      }
    });
  }

  let matched = PROVIDERS.filter(p => providerScores[p.id] > 0)
    .sort((a, b) => (providerScores[b.id] || 0) - (providerScores[a.id] || 0))
    .slice(0, 5);

  if (!matched.length) {
    matched = PROVIDERS.slice(0, 3);
  }

  const confidenceMap = {};
  if (Array.isArray(aiResult?.providerConfidence)) {
    aiResult.providerConfidence.forEach(item => {
      if (item?.id) confidenceMap[item.id] = Number(item.confidence) || 0;
    });
  }
  matched = matched.map(p => ({
    ...p,
    _score: confidenceMap[p.id] || Math.min(99, 70 + (providerScores[p.id] || 1) * 7)
  }));

  // Show analysis
  const urgencyColors = { low: '#22c55e', medium: '#f5a623', high: '#ef4444' };
  const urgency = aiResult?.urgency || 'medium';
  const summary = aiResult?.summary || "We've analyzed your problem and matched the most relevant service providers for you.";
  const tips = aiResult?.tips || '';
  const costRange = aiResult?.costRange || '';
  const sourceTag = aiResult?.source === 'openai' ? '🤖 OpenAI matched' : null;

  textEl.innerHTML = `<p>${summary}</p>${tips ? `<p style="margin-top:8px;color:var(--teal)">💡 Tip: ${tips}</p>` : ''}`;

  const tags = [
    aiResult?.category ? `📂 ${aiResult.category}` : null,
    `⚡ Urgency: <span style="color:${urgencyColors[urgency]}">${urgency.charAt(0).toUpperCase() + urgency.slice(1)}</span>`,
    `✦ ${matched.length} providers matched`,
    sourceTag
  ].filter(Boolean);

  tagsEl.innerHTML = tags.map(t => `<div class="ai-tag">${t}</div>`).join('');
  renderActionPlan(buildActionPlan(aiResult, problem));

  // Add cost estimation
  document.querySelectorAll('.cost-estimation').forEach(el => el.remove());
  if (costRange) {
    const costHtml = `
      <div class="cost-estimation">
        <div class="cost-label">💰 Estimated Cost Range</div>
        <div class="cost-range">${costRange}</div>
        <div class="cost-note">*Actual cost may vary based on specific requirements</div>
      </div>
    `;
    analysisBox.insertAdjacentHTML('afterend', costHtml);
  }

  analysisBox.style.display = 'block';

  // Show providers
  const resultsEl = document.getElementById('provider-results');
  const highConfidence = matched.filter(p => p._score >= 75);
  const lowConfidence = matched.filter(p => p._score < 75);
  const visible = highConfidence.length ? highConfidence : matched.slice(0, 3);

  window._lastLowConfidenceProviders = lowConfidence;
  resultsEl.innerHTML = `<div class="providers-section-title">Suggested Providers</div>`;
  const grid = document.createElement('div');
  visible.forEach(p => { grid.innerHTML += providerCardHTML(p, true); });
  resultsEl.appendChild(grid);

  if (lowConfidence.length) {
    const moreWrap = document.createElement('div');
    moreWrap.style.marginTop = '12px';
    moreWrap.innerHTML = `<button class="btn-outline" onclick="showMoreMatchedProviders()">Show ${lowConfidence.length} more lower-confidence matches</button>`;
    resultsEl.appendChild(moreWrap);
  }

  if (COMPARE_SHORTLIST.size >= 2) {
    const compareWrap = document.createElement('div');
    compareWrap.style.marginTop = '12px';
    compareWrap.innerHTML = `<button class="btn-primary" onclick="openCompareModal()">Open Compare Lab (${COMPARE_SHORTLIST.size})</button>`;
    resultsEl.appendChild(compareWrap);
  }
  LAST_MATCHED_PROVIDERS = matched;
  refreshCompareButtons();
}

function showMoreMatchedProviders() {
  const resultsEl = document.getElementById('provider-results');
  const lowConfidence = window._lastLowConfidenceProviders || [];
  if (!lowConfidence.length) return;
  const grid = document.createElement('div');
  grid.style.marginTop = '12px';
  lowConfidence.forEach(p => { grid.innerHTML += providerCardHTML(p, true); });
  resultsEl.appendChild(grid);
  window._lastLowConfidenceProviders = [];
}

// Same function for dashboard
async function runDashAIMatch() {
  const problem = document.getElementById('dash-problem-input').value.trim();
  if (!problem) { showToast('Please describe your problem', 'error'); return; }

  document.getElementById('dash-ai-output').innerHTML = `<div style="text-align:center;padding:30px;color:var(--text2)">✨ Analyzing your problem<span class="loading-dots"></span></div>`;

  try {
    const response = await fetch(`${API_BASE}/analyze-problem.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ problem })
    });
    const aiResult = await response.json();
    renderDashResults(problem, aiResult);
  } catch(e) {
    renderDashResults(problem, null);
  }
}

function renderDashResults(problem, aiResult) {
  const words = problem.toLowerCase().split(/\s+/);
  const scores = {};
  words.forEach(w => {
    for (const [k,ids] of Object.entries(KEYWORD_MAP)) {
      if (w.includes(k)) ids.forEach(id => { scores[id] = (scores[id]||0)+1; });
    }
  });
  if (aiResult?.keywords) {
    aiResult.keywords.forEach(kw => {
      const kwl = kw.toLowerCase();
      for (const [k,ids] of Object.entries(KEYWORD_MAP)) {
        if (kwl.includes(k)||k.includes(kwl)) ids.forEach(id => { scores[id]=(scores[id]||0)+2; });
      }
    });
  }
  if (Array.isArray(aiResult?.providerIds)) {
    aiResult.providerIds.forEach(id => { scores[id] = (scores[id] || 0) + 5; });
  }
  if (aiResult?.category) {
    const cat = aiResult.category.toLowerCase();
    PROVIDERS.forEach(p => {
      if (p.categories.some(c => c.toLowerCase().includes(cat))) {
        scores[p.id] = (scores[p.id] || 0) + 3;
      }
    });
  }
  let matched = PROVIDERS.filter(p=>scores[p.id]>0)
    .sort((a,b)=>(scores[b.id]||0)-(scores[a.id]||0)).slice(0,4);
  if (!matched.length) matched = PROVIDERS.slice(0,3);
  const confidenceMap = {};
  if (Array.isArray(aiResult?.providerConfidence)) {
    aiResult.providerConfidence.forEach(item => {
      if (item?.id) confidenceMap[item.id] = Number(item.confidence) || 0;
    });
  }
  matched = matched.map(p=>({...p, _score: confidenceMap[p.id] || Math.min(99,70+(scores[p.id]||1)*7)}));

  const out = document.getElementById('dash-ai-output');
  const summary = aiResult?.summary || "Matched providers based on your description.";
  const tips = aiResult?.tips || '';
  const plan = buildActionPlan(aiResult, problem);
  out.innerHTML = `
    <div class="ai-analysis-box" style="margin-bottom:20px">
      <div class="ai-label">🤖 AI Analysis</div>
      <p style="font-size:14px;color:var(--text2)">${summary}</p>
      ${tips ? `<p style="font-size:13px;color:var(--teal);margin-top:6px">💡 ${tips}</p>` : ''}
    </div>
    <div class="ai-analysis-box" style="margin-bottom:20px">
      <div class="ai-label">🧭 Smart Action Plan</div>
      ${plan.steps.map((s, i) => `<p style="font-size:13px;color:var(--text2);margin:6px 0">${i + 1}. ${s}</p>`).join('')}
    </div>
    <div class="providers-section-title">Suggested Providers</div>
    ${COMPARE_SHORTLIST.size >= 2 ? `<button class="btn-outline" style="margin-bottom:12px" onclick="openCompareModal()">Open Compare Lab (${COMPARE_SHORTLIST.size})</button>` : ''}
    ${matched.map(p => providerCardHTML(p, true)).join('')}
  `;
  refreshCompareButtons();
}

// ===== PROVIDER PROFILE PAGE =====
function viewProviderProfile(pid, from) {
  const p = PROVIDERS.find(x => x.id === pid);
  if (!p) return;

  const isLoggedIn = !!APP.currentUser;
  const isUser = APP.currentRole === 'user';

  document.getElementById('provider-profile-content').innerHTML = `
    <div class="pp-hero">
      <div class="pp-avatar" style="background:${p.color}22;color:${p.color};border:2px solid ${p.color}44">${p.initials}</div>
      <div style="flex:1">
        <div class="pp-name">${p.name}</div>
        <div class="pp-meta">
          ${p.categories.map(c=>`<div class="pp-cat-badge">${c}</div>`).join('')}
          ${p.verified ? `<div class="pp-cat-badge" style="color:var(--teal);border-color:rgba(45,212,191,0.3)">✓ Verified</div>` : ''}
          ${p.available ? `<div class="pp-cat-badge" style="color:var(--success);border-color:rgba(34,197,94,0.3)">● Available Now</div>` : `<div class="pp-cat-badge" style="color:var(--danger)">● Busy</div>`}
        </div>
        <p class="pp-desc">${p.bio}</p>
        <div style="font-size:13px;color:var(--text2);margin-bottom:16px">📍 ${p.location} &nbsp;|&nbsp; 📞 ${p.phone}</div>
        ${isLoggedIn && isUser ? `
        <div class="pp-contact">
          <button class="btn-primary" onclick="openBooking('${p.id}')">📅 Book Service</button>
          <button class="btn-outline" onclick="openChatWith('${p.id}')">💬 Send Message</button>
          <a href="tel:${p.phone}" class="call-btn">📞 Call Now</a>
        </div>` : `
        <button class="btn-primary" onclick="showAuthModal('login')">Login to Contact</button>
        `}
      </div>
    </div>
    <div class="pp-stats-row">
      <div class="pp-stat-box"><div class="pp-stat-num">${p.rating}★</div><div class="pp-stat-label">Rating</div></div>
      <div class="pp-stat-box"><div class="pp-stat-num">${p.reviews}</div><div class="pp-stat-label">Reviews</div></div>
      <div class="pp-stat-box"><div class="pp-stat-num">${p.jobs}</div><div class="pp-stat-label">Jobs Done</div></div>
    </div>
    <div class="pp-services-section">
      <h3>Services Offered</h3>
      ${p.services.map(s => `
        <div class="pp-service-card">
          <div class="pp-service-title">${s.title}</div>
          <div class="pp-service-desc">${s.desc}</div>
        </div>
      `).join('')}
    </div>
  `;

  document.getElementById('prov-profile-back').onclick = () => {
    if (from === 'dash') showPage('page-user-dashboard');
    else showPage('page-browse');
  };

  showPage('page-provider-profile');
}

// ===== AUTH MODAL =====
function showAuthModal(type) {
  const modal = document.getElementById('auth-modal');
  const content = document.getElementById('auth-modal-content');

  if (type === 'login') {
    content.innerHTML = `
      <div class="modal-title">Welcome Back</div>
      <div class="modal-sub">Sign in to your FixIt account</div>
      <div style="background:rgba(245,166,35,0.07);border:1px solid rgba(245,166,35,0.2);border-radius:8px;padding:12px;margin-bottom:18px;font-size:12px;color:var(--text2)">
        🧪 <strong>Demo:</strong> user@demo.com / demo &nbsp;|&nbsp; provider@demo.com / demo
      </div>
      <div class="form-group"><label>Email</label><input type="email" id="login-email" placeholder="your@email.com" /></div>
      <div class="form-group"><label>Password</label><input type="password" id="login-pass" placeholder="••••••••" /></div>
      <button class="btn-primary form-submit large" onclick="doLogin()">Sign In →</button>
      <div class="form-switch">Don't have an account? <a onclick="showAuthModal('register')">Join FixIt</a></div>
    `;
  } else if (type === 'register' || type === 'register-provider') {
    const defType = type === 'register-provider' ? 'provider' : 'user';
    content.innerHTML = `
      <div class="modal-title">Join FixIt</div>
      <div class="modal-sub">Create your free account</div>
      <div class="type-selector">
        <div class="type-opt ${defType==='user'?'selected':''}" id="type-user" onclick="selectRegType('user')">
          <div class="type-icon">🏠</div>
          <div class="type-name">Homeowner</div>
          <div class="type-desc">I need home services</div>
        </div>
        <div class="type-opt ${defType==='provider'?'selected':''}" id="type-provider" onclick="selectRegType('provider')">
          <div class="type-icon">🔧</div>
          <div class="type-name">Service Pro</div>
          <div class="type-desc">I provide services</div>
        </div>
      </div>
      <div class="reg-fee-note">
        <strong>Registration Fee:</strong> Homeowners pay <strong>৳200</strong> once. Service pros pay <strong>৳500</strong> once. No commission on jobs.
      </div>
      <div class="form-row">
        <div class="form-group"><label>Full Name</label><input id="reg-name" placeholder="Your full name" /></div>
        <div class="form-group"><label>Phone</label><input id="reg-phone" placeholder="+880..." /></div>
      </div>
      <div class="form-group"><label>Email</label><input type="email" id="reg-email" placeholder="your@email.com" /></div>
      <div class="form-group"><label>Password</label><input type="password" id="reg-pass" placeholder="Min 6 characters" /></div>
      <div id="provider-extra-fields"></div>
      <button class="btn-primary form-submit large" onclick="doRegister()">Create Account & Pay →</button>
      <div class="form-switch">Already have an account? <a onclick="showAuthModal('login')">Sign In</a></div>
    `;
    selectRegType(defType);
  }

  modal.classList.add('active');
}

function selectRegType(type) {
  document.getElementById('type-user').classList.toggle('selected', type==='user');
  document.getElementById('type-provider').classList.toggle('selected', type==='provider');
  window._regType = type;

  const extra = document.getElementById('provider-extra-fields');
  if (type === 'provider') {
    extra.innerHTML = `
      <div class="form-row">
        <div class="form-group"><label>Service Category</label>
          <select id="reg-cat">
            <option>Plumbing</option><option>Electrical</option><option>Cleaning</option>
            <option>Carpentry</option><option>AC & HVAC</option><option>Painting</option>
            <option>Pest Control</option><option>Appliance Repair</option>
          </select>
        </div>
        <div class="form-group"><label>Years Experience</label><input id="reg-exp" type="number" placeholder="5" /></div>
      </div>
      <div class="form-group"><label>Brief Bio</label><textarea id="reg-bio" placeholder="Tell clients about yourself and your expertise..."></textarea></div>
    `;
  } else {
    extra.innerHTML = '';
  }
}

async function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  if (!email || !pass) { showToast('Email and password are required', 'error'); return; }

  try {
    const data = await apiRequest('login.php', {
      method: 'POST',
      body: JSON.stringify({ email, password: pass })
    });
    APP.currentUser = data.user;
    APP.currentRole = data.user.role;
    APP.authToken = data.token || '';
    localStorage.setItem('fixit_token', APP.authToken);
    closeAuthModal();
    showToast(`Welcome back, ${data.user.name}! 👋`, 'success');

    if (data.user.role === 'provider') {
      loadProviderDashboard();
      showPage('page-provider-dashboard');
    } else {
      loadUserDashboard();
      showPage('page-user-dashboard');
    }
  } catch (err) {
    // Fallback to demo in-memory users if API is unavailable.
    const user = MOCK_USERS.find(u => u.email === email && u.password === pass);
    if (!user) { showToast(err.message || 'Invalid email or password', 'error'); return; }
    APP.currentUser = user;
    APP.currentRole = user.role;
    APP.authToken = '';
    localStorage.removeItem('fixit_token');
    closeAuthModal();
    showToast(`Welcome back, ${user.name}! 👋`, 'success');
    if (user.role === 'provider') {
      loadProviderDashboard();
      showPage('page-provider-dashboard');
    } else {
      loadUserDashboard();
      showPage('page-user-dashboard');
    }
  }
}

function doRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass = document.getElementById('reg-pass').value;
  const phone = document.getElementById('reg-phone').value.trim();
  const type = window._regType || 'user';

  if (!name || !email || !pass) { showToast('Please fill all required fields', 'error'); return; }
  if (pass.length < 6) { showToast('Password must be at least 6 characters', 'error'); return; }

  const fee = type === 'provider' ? 500 : 200;
  const category = document.getElementById('reg-cat')?.value || '';
  const bio = document.getElementById('reg-bio')?.value || '';

  window._pendingRegistration = { name, email, password: pass, phone, role: type, fee, category, bio };
  openPaymentModal();
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.remove('active');
}

function openPaymentModal() {
  const reg = window._pendingRegistration;
  if (!reg) return;

  const amountLabel = reg.role === 'provider'
    ? 'Service professional registration fee'
    : 'Homeowner registration fee';

  document.getElementById('payment-modal-content').innerHTML = `
    <div class="modal-title">Complete Registration Payment</div>
    <div class="modal-sub">Please confirm your payment details to finish account creation.</div>
    <div class="form-group"><label>Account Name</label><input value="${reg.name}" readonly /></div>
    <div class="form-group"><label>Email</label><input value="${reg.email}" readonly /></div>
    <div class="form-group"><label>${amountLabel}</label><input value="৳${reg.fee}" readonly /></div>
    ${reg.role === 'provider' ? `<div class="form-group"><label>Service Category</label><input value="${reg.category || 'General'}" readonly /></div>` : ''}
    <div class="form-group"><label>Payment Method</label>
      <select id="pay-method">
        <option>Credit / Debit Card</option>
        <option>Mobile Wallet</option>
        <option>Bank Transfer</option>
      </select>
    </div>
    <div class="form-group"><label>Reference to system</label><input value="REG-${Date.now()}" readonly /></div>
    <button class="btn-primary form-submit large" onclick="confirmRegistrationPayment()">Confirm Payment & Create Account</button>
    <div class="form-switch" style="margin-top:12px">By continuing, you agree to FixIt payment processing and account terms.</div>
  `;

  document.getElementById('payment-modal').classList.add('active');
  closeAuthModal();
}

async function confirmRegistrationPayment() {
  const reg = window._pendingRegistration;
  if (!reg) return;

  const modal = document.getElementById('payment-modal');
  const content = document.getElementById('payment-modal-content');
  content.innerHTML = `<div style="text-align:center;padding:36px 0"><div class="spinner"></div><p style="margin-top:16px;color:var(--text2)">Processing payment, please wait...</p></div>`;

  setTimeout(async () => {
    try {
      const providerId = reg.role === 'provider' ? ('p_new_' + Date.now()) : '';
      const data = await apiRequest('register.php', {
        method: 'POST',
        body: JSON.stringify({
          name: reg.name,
          email: reg.email,
          password: reg.password,
          phone: reg.phone,
          role: reg.role,
          providerId
        })
      });

      if (reg.role === 'provider') {
        const newProv = {
          id: providerId, name: reg.name,
          initials: reg.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase(),
          color: '#a78bfa', categories: [reg.category || 'General'], rating: 0, reviews: 0, jobs: 0,
          verified: false, available: true, location: 'Dhaka',
          bio: reg.bio || `New service provider offering ${reg.category || 'General'} services.`, phone: reg.phone,
          services: []
        };
        PROVIDERS.push(newProv);
      }

      APP.currentUser = data.user;
      APP.currentRole = data.user.role;
      APP.authToken = data.token || '';
      localStorage.setItem('fixit_token', APP.authToken);
      window._pendingRegistration = null;
      modal.classList.remove('active');
      showToast(`Payment complete. Welcome to FixIt, ${data.user.name}!`, 'success');

      if (data.user.role === 'provider') {
        loadProviderDashboard();
        showPage('page-provider-dashboard');
      } else {
        loadUserDashboard();
        showPage('page-user-dashboard');
      }
    } catch (err) {
      showToast(err.message || 'Registration failed', 'error');
      document.getElementById('payment-modal').classList.remove('active');
      showAuthModal('register');
    }
  }, 1400);
}

function closePaymentModal() {
  document.getElementById('payment-modal').classList.remove('active');
}

function closeModal(e) {
  if (e.target.classList.contains('modal-overlay')) {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
  }
}

// ===== LIVE TRACKING =====
function getTrackingMap() {
  try {
    return JSON.parse(localStorage.getItem('fixit_tracking') || '{}');
  } catch {
    return {};
  }
}

function setTrackingState(bookingId, state) {
  const map = getTrackingMap();
  if (!state) delete map[bookingId];
  else map[bookingId] = state;
  localStorage.setItem('fixit_tracking', JSON.stringify(map));
}

function getTrackingState(bookingId) {
  return getTrackingMap()[bookingId] || '';
}

function timelineStageIndex(booking) {
  const tracking = getTrackingState(booking.id);
  if (booking.status === 'completed') return 4;
  if (tracking === 'arrived') return 3;
  if (tracking === 'on_the_way') return 2;
  if (booking.status === 'confirmed') return 1;
  if (booking.status === 'cancelled') return -1;
  return 0;
}

function bookingTimelineHTML(booking) {
  if (booking.status === 'cancelled') {
    return `<div class="track-cancelled">Tracking ended: booking cancelled.</div>`;
  }
  const labels = ['Requested', 'Accepted', 'On The Way', 'Arrived', 'Completed'];
  const activeIdx = timelineStageIndex(booking);
  return `
    <div class="track-line">
      ${labels.map((label, idx) => `
        <div class="track-step ${idx <= activeIdx ? 'done' : ''}">
          <div class="track-dot"></div>
          <div class="track-label">${label}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ===== USER DASHBOARD =====
function loadUserDashboard() {
  const u = APP.currentUser;
  document.getElementById('nav-user-initial').textContent = u.name[0].toUpperCase();
  document.getElementById('nav-user-name').textContent = u.name.split(' ')[0];
  document.getElementById('sidebar-avatar-user').textContent = u.name[0].toUpperCase();
  document.getElementById('sidebar-name-user').textContent = u.name;

  syncBookingsFromDB().catch(() => showToast('Could not load latest bookings', 'error')).finally(() => {
    loadUserBookings();
  });
  loadUserMessages();
  loadUserProfile();
}

function showDashTab(tabId) {
  document.querySelectorAll('#page-user-dashboard .dash-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('#page-user-dashboard .sidebar-link').forEach(l => l.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  event.currentTarget.classList.add('active');
}

function loadUserBookings() {
  const list = document.getElementById('user-bookings-list');
  const myBookings = BOOKINGS.filter(b => b.userId === APP.currentUser?.id);
  if (!myBookings.length) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">📅</div><p>No bookings yet</p><span>Find a provider and book your first service</span></div>`;
    return;
  }
  list.innerHTML = myBookings.map(b => {
    const p = PROVIDERS.find(x=>x.id===b.providerId);
    return `
    <div class="booking-card">
      <div class="booking-info">
        <h4>${p?.name || 'Provider'}</h4>
        <div class="booking-date">📅 ${b.date} &nbsp;·&nbsp; ⏰ ${b.time}</div>
        <div class="booking-problem">${b.problem.slice(0,120)}${b.problem.length>120?'...':''}</div>
        ${bookingTimelineHTML(b)}
      </div>
      <div class="booking-status">
        <div class="status-badge status-${b.status}">${b.status}</div>
        ${b.status === 'confirmed' ? `<button class="btn-outline" onclick="openChatWith('${b.providerId}')">💬 Chat</button>` : ''}
        ${b.status === 'completed' ? `<button class="btn-ghost" style="font-size:12px" onclick="rateBooking('${b.id}')">⭐ Rate</button>` : ''}
        ${(b.status === 'completed' || b.status === 'cancelled') ? `<button class="btn-outline" style="font-size:12px" onclick="rebookFromHistory('${b.id}')">🔁 Rebook</button>` : ''}
      </div>
    </div>`;
  }).join('');
}

function rebookFromHistory(bid) {
  const booking = BOOKINGS.find(b => b.id === bid);
  if (!booking) {
    showToast('Previous booking not found', 'error');
    return;
  }
  openBooking(booking.providerId, booking);
}

function loadUserMessages() {
  const myConvos = CONVERSATIONS.filter(c => c.userId === APP.currentUser?.id);
  const list = document.getElementById('user-msg-list');
  if (!myConvos.length) {
    list.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text3);font-size:13px">No conversations yet</div>`;
    return;
  }
  list.innerHTML = myConvos.map(c => `
    <div class="msg-list-item" onclick="openConversation('${c.id}', 'user')">
      <div class="msg-name">${c.providerName}</div>
      <div class="msg-preview">${(MESSAGES[c.id]?.slice(-1)[0]?.text || 'Start a conversation').slice(0,40)}</div>
    </div>
  `).join('');
}

function loadUserProfile() {
  const u = APP.currentUser;
  document.getElementById('user-profile-form').innerHTML = `
    <div class="form-group"><label>Full Name</label><input value="${u.name}" id="prof-name" /></div>
    <div class="form-group"><label>Email</label><input value="${u.email}" id="prof-email" /></div>
    <div class="form-group"><label>Phone</label><input value="${u.phone||''}" id="prof-phone" placeholder="+880..." /></div>
    <div class="form-group"><label>Address</label><input id="prof-address" placeholder="Your home address" /></div>
    <button class="btn-primary" onclick="saveUserProfile()">Save Changes</button>
  `;
}

function saveUserProfile() {
  APP.currentUser.name = document.getElementById('prof-name').value;
  showToast('Profile updated!', 'success');
}

// ===== PROVIDER DASHBOARD =====
function loadProviderDashboard() {
  const u = APP.currentUser;
  const p = PROVIDERS.find(x => x.id === u.providerId);
  const name = p?.name || u.name;

  document.getElementById('nav-prov-initial').textContent = name[0].toUpperCase();
  document.getElementById('nav-prov-name').textContent = name.split(' ')[0];
  document.getElementById('sidebar-avatar-prov').textContent = name[0].toUpperCase();
  document.getElementById('sidebar-name-prov').textContent = name;

  syncBookingsFromDB().catch(() => showToast('Could not load latest bookings', 'error')).finally(() => {
    refreshProviderStats();
    loadProviderRequests();
    loadProviderBookings();
  });
  loadProviderMessages();
  loadProviderServices();
  loadProviderProfile();
}

function showProvTab(tabId) {
  document.querySelectorAll('#page-provider-dashboard .dash-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('#page-provider-dashboard .sidebar-link').forEach(l => l.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  event.currentTarget.classList.add('active');
}

function refreshProviderStats() {
  const pid = APP.currentUser?.providerId;
  const myBookings = BOOKINGS.filter(b => b.providerId === pid);
  document.getElementById('ov-pending').textContent = myBookings.filter(b=>b.status==='pending').length;
  document.getElementById('ov-active').textContent = myBookings.filter(b=>b.status==='confirmed').length;
  document.getElementById('ov-done').textContent = myBookings.filter(b=>b.status==='completed').length;
  const p = PROVIDERS.find(x=>x.id===pid);
  document.getElementById('ov-rating').textContent = p?.rating ? p.rating + '★' : '—';

  const actList = document.getElementById('prov-activity-list');
  if (!myBookings.length) {
    actList.innerHTML = `<div style="color:var(--text3);font-size:13px;padding:12px 0">No recent activity</div>`;
    return;
  }
  actList.innerHTML = myBookings.slice(-5).reverse().map(b => `
    <div class="activity-item">
      <div class="activity-dot"></div>
      Booking from <strong style="margin:0 4px">${b.userName}</strong> — 
      <span class="status-badge status-${b.status}" style="margin-left:6px">${b.status}</span>
    </div>
  `).join('');
}

function loadProviderRequests() {
  const pid = APP.currentUser?.providerId;
  const pending = BOOKINGS.filter(b => b.providerId === pid && b.status === 'pending');
  const list = document.getElementById('prov-requests-list');
  if (!pending.length) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">📥</div><p>No pending requests</p></div>`;
    return;
  }
  list.innerHTML = pending.map(b => `
    <div class="booking-card">
      <div class="booking-info">
        <h4>${b.userName}</h4>
        <div class="booking-date">Requested: ${b.date} at ${b.time}</div>
        <div class="booking-problem">${b.problem}</div>
      </div>
      <div class="booking-status">
        <div class="status-badge status-pending">Pending</div>
        <button class="btn-teal" onclick="acceptBooking('${b.id}')">✓ Accept</button>
        <button class="btn-danger" onclick="declineBooking('${b.id}')">✗ Decline</button>
      </div>
    </div>
  `).join('');
}

async function acceptBooking(bid) {
  try {
    setTrackingState(bid, '');
    await apiRequest('booking-status.php', {
      method: 'PATCH',
      body: JSON.stringify({ id: bid, status: 'confirmed' })
    });
    await syncBookingsFromDB();
    showToast('Booking accepted! 🎉', 'success');
    loadProviderRequests(); loadProviderBookings(); refreshProviderStats();
  } catch (e) {
    showToast(e.message || 'Could not accept booking', 'error');
  }
}

async function declineBooking(bid) {
  try {
    setTrackingState(bid, '');
    await apiRequest('booking-status.php', {
      method: 'PATCH',
      body: JSON.stringify({ id: bid, status: 'cancelled' })
    });
    await syncBookingsFromDB();
    showToast('Booking declined', 'error');
    loadProviderRequests(); loadProviderBookings(); refreshProviderStats();
  } catch (e) {
    showToast(e.message || 'Could not decline booking', 'error');
  }
}

function loadProviderBookings() {
  const pid = APP.currentUser?.providerId;
  const active = BOOKINGS.filter(b => b.providerId === pid && b.status !== 'pending');
  const list = document.getElementById('prov-bookings-list');
  if (!active.length) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">📅</div><p>No bookings yet</p></div>`;
    return;
  }
  list.innerHTML = active.map(b => `
    <div class="booking-card">
      <div class="booking-info">
        <h4>${b.userName}</h4>
        <div class="booking-date">📅 ${b.date} · ⏰ ${b.time}</div>
        <div class="booking-problem">${b.problem.slice(0,100)}...</div>
        ${bookingTimelineHTML(b)}
      </div>
      <div class="booking-status">
        <div class="status-badge status-${b.status}">${b.status}</div>
        ${b.status==='confirmed' ? `
          <button class="btn-outline" onclick="openConversation('${b.convId||''}', 'provider')">💬 Chat</button>
          <button class="btn-outline" onclick="markOnTheWay('${b.id}')">🚚 On The Way</button>
          <button class="btn-outline" onclick="markArrived('${b.id}')">📍 Arrived</button>
          <button class="btn-teal" onclick="markComplete('${b.id}')">✓ Mark Done</button>
        ` : ''}
      </div>
    </div>
  `).join('');
}

function markOnTheWay(bid) {
  setTrackingState(bid, 'on_the_way');
  showToast('Live update sent: on the way', 'success');
  loadProviderBookings();
  if (APP.currentRole === 'user') loadUserBookings();
}

function markArrived(bid) {
  setTrackingState(bid, 'arrived');
  showToast('Live update sent: arrived at location', 'success');
  loadProviderBookings();
  if (APP.currentRole === 'user') loadUserBookings();
}

async function markComplete(bid) {
  try {
    setTrackingState(bid, 'completed');
    await apiRequest('booking-status.php', {
      method: 'PATCH',
      body: JSON.stringify({ id: bid, status: 'completed' })
    });
    await syncBookingsFromDB();
    showToast('Job marked as completed!', 'success');
    loadProviderBookings(); refreshProviderStats();
  } catch (e) {
    showToast(e.message || 'Could not update booking', 'error');
  }
}

function loadProviderMessages() {
  const pid = APP.currentUser?.providerId;
  const myConvos = CONVERSATIONS.filter(c=>c.providerId===pid);
  const list = document.getElementById('prov-msg-list');
  if (!myConvos.length) {
    list.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text3);font-size:13px">No messages yet</div>`;
    return;
  }
  list.innerHTML = myConvos.map(c=>`
    <div class="msg-list-item" onclick="openConversation('${c.id}', 'provider')">
      <div class="msg-name">${c.userName}</div>
      <div class="msg-preview">${(MESSAGES[c.id]?.slice(-1)[0]?.text||'No messages yet').slice(0,40)}</div>
    </div>
  `).join('');
}

function loadProviderServices() {
  const pid = APP.currentUser?.providerId;
  const p = PROVIDERS.find(x=>x.id===pid);
  const list = document.getElementById('prov-services-list');
  if (!p?.services?.length) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">🛠</div><p>No services added yet</p></div>`;
    return;
  }
  list.innerHTML = p.services.map(s=>`
    <div class="service-item">
      <div>
        <div class="service-title">${s.title}</div>
        <div class="service-desc">${s.desc}</div>
      </div>
      <div class="service-actions">
        <button class="btn-danger" onclick="deleteService('${pid}','${s.id}')">Delete</button>
      </div>
    </div>
  `).join('');
}

function deleteService(pid, sid) {
  const p = PROVIDERS.find(x=>x.id===pid);
  if (p) p.services = p.services.filter(s=>s.id!==sid);
  loadProviderServices();
  showToast('Service removed', 'success');
}

function openAddServiceModal() {
  const modal = document.getElementById('service-modal');
  document.getElementById('service-modal-content').innerHTML = `
    <div class="modal-title">Add New Service</div>
    <div class="modal-sub">Describe a service you offer</div>
    <div class="form-group"><label>Service Title</label><input id="svc-title" placeholder="e.g. Emergency Pipe Repair" /></div>
    <div class="form-group"><label>Description</label><textarea id="svc-desc" placeholder="What's included in this service?"></textarea></div>
    <button class="btn-primary form-submit large" onclick="saveNewService()">Add Service</button>
  `;
  modal.classList.add('active');
}

function saveNewService() {
  const title = document.getElementById('svc-title').value.trim();
  const desc = document.getElementById('svc-desc').value.trim();
  if (!title || !desc) { showToast('Please fill all fields', 'error'); return; }

  const pid = APP.currentUser?.providerId;
  const p = PROVIDERS.find(x=>x.id===pid);
  if (p) {
    p.services.push({ id: 's_'+Date.now(), title, desc });
    loadProviderServices();
    document.getElementById('service-modal').classList.remove('active');
    showToast('Service added!', 'success');
  }
}

function loadProviderProfile() {
  const pid = APP.currentUser?.providerId;
  const p = PROVIDERS.find(x=>x.id===pid);
  const u = APP.currentUser;
  document.getElementById('prov-profile-form').innerHTML = `
    <div class="profile-form">
      <div class="form-group"><label>Business / Display Name</label><input value="${p?.name||u.name}" id="pprof-name" /></div>
      <div class="form-group"><label>Phone</label><input value="${p?.phone||u.phone||''}" id="pprof-phone" /></div>
      <div class="form-group"><label>Location / Area</label><input value="${p?.location||''}" id="pprof-loc" placeholder="e.g. Dhanmondi, Dhaka" /></div>
      <div class="form-group"><label>Bio</label><textarea id="pprof-bio">${p?.bio||''}</textarea></div>
      <div class="form-group">
        <label>Availability</label>
        <select id="pprof-avail">
          <option value="1" ${p?.available?'selected':''}>Available</option>
          <option value="0" ${!p?.available?'selected':''}>Busy / Unavailable</option>
        </select>
      </div>
      <button class="btn-primary" onclick="saveProviderProfile()">Save Changes</button>
    </div>
  `;
}

function saveProviderProfile() {
  const pid = APP.currentUser?.providerId;
  const p = PROVIDERS.find(x=>x.id===pid);
  if (p) {
    p.name = document.getElementById('pprof-name').value;
    p.phone = document.getElementById('pprof-phone').value;
    p.location = document.getElementById('pprof-loc').value;
    p.bio = document.getElementById('pprof-bio').value;
    p.available = document.getElementById('pprof-avail').value === '1';
  }
  showToast('Profile updated!', 'success');
}

// ===== BOOKING FLOW =====
function openBooking(pid, preset = null) {
  if (!APP.currentUser) { showAuthModal('login'); return; }
  const p = PROVIDERS.find(x=>x.id===pid);
  if (!p) return;

  const modal = document.getElementById('booking-modal');
  document.getElementById('booking-modal-content').innerHTML = `
    <div class="modal-title">Book Service</div>
    <div class="book-provider-info">
      <div class="pcard-avatar" style="background:${p.color}22;color:${p.color};border:2px solid ${p.color}44;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px">${p.initials}</div>
      <div>
        <div style="font-weight:700">${p.name}</div>
        <div style="font-size:13px;color:var(--text2)">${p.categories.join(' · ')}</div>
      </div>
    </div>
    <div class="form-group">
      <label>Describe Your Problem</label>
      <textarea id="book-problem" placeholder="Explain what needs to be done..." rows="4"></textarea>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Preferred Date</label><input type="date" id="book-date" /></div>
      <div class="form-group"><label>Preferred Time</label>
        <select id="book-time">
          <option>Morning (8–11 AM)</option>
          <option>Midday (11–2 PM)</option>
          <option>Afternoon (2–5 PM)</option>
          <option>Evening (5–8 PM)</option>
        </select>
      </div>
    </div>
    <div class="form-group">
      <label>Your Address</label>
      <input id="book-address" placeholder="Full address for the service visit" />
    </div>
    <button class="btn-primary form-submit large" onclick="confirmBooking('${pid}')">Confirm Booking →</button>
  `;

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  modal.querySelector('#book-date').min = today;
  modal.querySelector('#book-date').value = preset?.date || today;
  if (preset?.time) {
    modal.querySelector('#book-time').value = preset.time;
  }
  if (preset?.problem) {
    modal.querySelector('#book-problem').value = preset.problem;
  }
  if (preset?.address) {
    modal.querySelector('#book-address').value = preset.address;
  }

  modal.classList.add('active');
}

async function confirmBooking(pid) {
  const problem = document.getElementById('book-problem').value.trim();
  const date = document.getElementById('book-date').value;
  const time = document.getElementById('book-time').value;
  const address = document.getElementById('book-address').value.trim();

  if (!problem || !address) { showToast('Please fill all required fields', 'error'); return; }

  const p = PROVIDERS.find(x=>x.id===pid);
  const u = APP.currentUser;

  // Create conversation
  const convId = 'conv_'+Date.now();
  CONVERSATIONS.push({ id: convId, userId: u.id, providerId: pid, userName: u.name, providerName: p.name });
  MESSAGES[convId] = [
    { sender: 'user', text: `Hi, I've booked a service for: ${problem}`, time: now() }
  ];

  try {
    await apiRequest('bookings.php', {
      method: 'POST',
      body: JSON.stringify({
        userId: u.id,
        providerId: pid,
        userName: u.name,
        providerName: p.name,
        problem,
        date,
        time,
        address,
        status: 'pending',
        convId
      })
    });
    await syncBookingsFromDB();
    document.getElementById('booking-modal').classList.remove('active');
    showToast(`Booking sent to ${p.name}! Awaiting confirmation.`, 'success');

    // Refresh dashboard
    if (APP.currentRole === 'user') { loadUserBookings(); loadUserMessages(); }
  } catch (e) {
    showToast(e.message || 'Could not create booking', 'error');
  }
}

// ===== CHAT / MESSAGING =====
function openChatWith(pid) {
  if (!APP.currentUser) { showAuthModal('login'); return; }
  const u = APP.currentUser;
  const p = PROVIDERS.find(x=>x.id===pid);

  // Find or create conversation
  let convo = CONVERSATIONS.find(c=>c.userId===u.id && c.providerId===pid);
  if (!convo) {
    convo = { id: 'conv_'+Date.now(), userId: u.id, providerId: pid, userName: u.name, providerName: p.name };
    CONVERSATIONS.push(convo);
    MESSAGES[convo.id] = [];
  }

  if (APP.currentRole === 'user') {
    showDashTabDirect('tab-messages');
    showPage('page-user-dashboard');
    loadUserMessages();
    setTimeout(() => openConversation(convo.id, 'user'), 100);
  }
}

function showDashTabDirect(tabId) {
  document.querySelectorAll('#page-user-dashboard .dash-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('#page-user-dashboard .sidebar-link').forEach(l=>l.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
}

function openConversation(convId, role) {
  const convo = CONVERSATIONS.find(c=>c.id===convId);
  if (!convo) return;

  const msgs = MESSAGES[convId] || [];
  const otherName = role==='user' ? convo.providerName : convo.userName;

  const chatEl = document.getElementById(role==='user'?'user-msg-chat':'prov-msg-chat');
  const isProvider = role === 'provider';
  const pid = convo.providerId;
  const p = PROVIDERS.find(x=>x.id===pid);

  chatEl.innerHTML = `
    <div class="chat-header">
      <span>${otherName}</span>
      ${!isProvider ? `<a href="tel:${p?.phone||''}" class="call-btn">📞 Call ${p?.phone||''}</a>` : ''}
    </div>
    <div class="chat-messages" id="chat-msgs-${convId}">
      ${msgs.map(m => chatMsgHTML(m, role)).join('')}
      ${!msgs.length ? `<div style="text-align:center;color:var(--text3);font-size:13px;margin:auto">No messages yet. Say hello!</div>` : ''}
    </div>
    <div class="chat-input-row">
      <input id="chat-input-${convId}" placeholder="Type a message..." onkeydown="if(event.key==='Enter') sendMsg('${convId}','${role}')" />
      <button onclick="sendMsg('${convId}','${role}')">Send</button>
    </div>
  `;
  scrollChat(convId);

  // Highlight active in list
  document.querySelectorAll('.msg-list-item').forEach(el=>{
    el.classList.toggle('active', el.getAttribute('onclick')?.includes(convId));
  });
}

function chatMsgHTML(msg, currentRole) {
  const isMine = (currentRole==='user' && msg.sender==='user') || (currentRole==='provider' && msg.sender==='provider');
  return `<div class="chat-msg ${isMine?'mine':'theirs'}">
    <div class="chat-bubble">${msg.text}</div>
    <div class="chat-time">${msg.time}</div>
  </div>`;
}

function sendMsg(convId, role) {
  const input = document.getElementById(`chat-input-${convId}`);
  const text = input.value.trim();
  if (!text) return;

  if (!MESSAGES[convId]) MESSAGES[convId] = [];
  MESSAGES[convId].push({ sender: role==='user'?'user':'provider', text, time: now() });
  input.value = '';

  const msgsEl = document.getElementById(`chat-msgs-${convId}`);
  if (msgsEl) {
    msgsEl.innerHTML += chatMsgHTML(MESSAGES[convId].slice(-1)[0], role);
    scrollChat(convId);
  }

  // Auto-reply
  setTimeout(() => {
    const replies = role==='user'
      ? ["Got your message, I'll be there on time!", "Sure, that works for me.", "Can you share your address?", "I'll bring all the necessary tools.", "What time works best for you?"]
      : ["Thank you! I'll confirm shortly.", "Could you describe the problem in more detail?", "Perfect, see you then!", "I've noted your address."];
    const reply = replies[Math.floor(Math.random()*replies.length)];
    MESSAGES[convId].push({ sender: role==='user'?'provider':'user', text: reply, time: now() });
    const el = document.getElementById(`chat-msgs-${convId}`);
    if (el) { el.innerHTML += chatMsgHTML(MESSAGES[convId].slice(-1)[0], role); scrollChat(convId); }
    loadUserMessages(); loadProviderMessages?.();
  }, 800 + Math.random()*1000);
}

function scrollChat(convId) {
  const el = document.getElementById(`chat-msgs-${convId}`);
  if (el) el.scrollTop = el.scrollHeight;
}

function rateBooking(bid) {
  showToast('Rating submitted! Thank you ⭐', 'success');
}

// ===== LOGOUT =====
function logout() {
  APP.currentUser = null;
  APP.currentRole = null;
  APP.authToken = '';
  COMPARE_SHORTLIST.clear();
  refreshCompareButtons();
  localStorage.removeItem('fixit_token');
  showToast('Logged out. Goodbye! 👋');
  showPage('page-landing');
}

// ===== TOAST =====
function showToast(msg, type='') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(()=>toast.classList.remove('show'), 3200);
}

// ===== UTILS =====
function now() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function toggleMobileMenu() { /* minimal mobile handling */ }
function toggleUserMenu() { /* can expand to dropdown */ }

// ===== INIT =====
document.addEventListener('DOMContentLoaded', async () => {
  await loadServiceCatalog();
  initBrowsePage();

  // If hero search pressed Enter
  document.getElementById('hero-search-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleHeroSearch();
  });
});

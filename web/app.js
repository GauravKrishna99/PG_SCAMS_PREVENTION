const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const icon = (name, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const money = (value) => `Rs ${Number(value).toLocaleString('en-IN')}`;
const escapeHtml = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));

const properties = [
  {
    id: 'rs-101', name: 'The Nest - Rohini', location: 'Sector 24, Rohini', city: 'Delhi NCR', nearby: '8 min from DTU',
    rent: 9500, localityMedian: 10200, deposit: 9500, gender: 'Girls', type: 'PG', image: 'assets/room-1.jpg', rating: 4.8, reviews: 42,
    amenities: ['Wi-Fi', 'Meals', 'AC', 'Study desk'], risk: 12, available: 'Available now',
    pHashCheck: '64-bit pHash unique (delta-H = 14)', municipalStatus: 'Sample: MCD registered', municipalRegistered: true,
    description: 'A calm, fully managed residence built around student life. Dedicated study corners, homestyle meals, and a sample owner profile.'
  },
  {
    id: 'rs-102', name: 'Campus Cove - Greater Noida', location: 'Knowledge Park II', city: 'Delhi NCR', nearby: '6 min from Galgotias University',
    rent: 11200, localityMedian: 11500, deposit: 11200, gender: 'Any', type: 'Co-living', image: 'assets/room-2.jpg', rating: 4.9, reviews: 68,
    amenities: ['Wi-Fi', 'Meals', 'AC', 'Laundry'], risk: 8, available: '2 beds left',
    pHashCheck: '64-bit pHash unique (delta-H = 18)', municipalStatus: 'Sample: MCD registered', municipalRegistered: true,
    description: 'Modern private and twin-sharing rooms with a strong digital security layer. Every listing image is hash-matched and every visit is confirmed through an in-person QR check.'
  },
  {
    id: 'rs-103', name: 'Urban Nest - Shakarpur', location: 'Shakarpur, East Delhi', city: 'Delhi NCR', nearby: '10 min from Nehru Place',
    rent: 8800, localityMedian: 9000, deposit: 8800, gender: 'Boys', type: 'PG', image: 'assets/room-3.jpg', rating: 4.6, reviews: 35,
    amenities: ['Wi-Fi', 'Meals', 'Study desk', 'Power backup'], risk: 16, available: 'Available now',
    pHashCheck: '64-bit pHash unique (delta-H = 11)', municipalStatus: 'Sample: Informal PG (disclosed)', municipalRegistered: false,
    description: 'A practical, well-connected stay for students and young professionals. Clear rental terms, verified amenities, and no payment requested before the visit.'
  },
  {
    id: 'rs-104', name: 'Aster House - Gurugram', location: 'Sector 55, Gurugram', city: 'Delhi NCR', nearby: '7 min from Sector 55 metro',
    rent: 14500, localityMedian: 14800, deposit: 14500, gender: 'Girls', type: 'Residence', image: 'assets/room-4.jpg', rating: 4.9, reviews: 51,
    amenities: ['Wi-Fi', 'Meals', 'AC', 'Housekeeping'], risk: 7, available: '1 room left',
    pHashCheck: '64-bit pHash unique (delta-H = 21)', municipalStatus: 'Sample: MCD registered', municipalRegistered: true,
    description: 'A premium student residence with attentive support and transparent move-in checkpoints. The proposed escrow flow keeps the deposit protected until arrival is verified.'
  },
  {
    id: 'rs-105', name: "Scholar's Den - Noida", location: 'Sector 62, Noida', city: 'Delhi NCR', nearby: '5 min from Noida Sector 62 metro',
    rent: 10500, localityMedian: 10800, deposit: 10500, gender: 'Any', type: 'Co-living', image: 'assets/room-5.jpg', rating: 4.7, reviews: 47,
    amenities: ['Wi-Fi', 'Meals', 'AC', 'Community'], risk: 11, available: '3 beds left',
    pHashCheck: '64-bit pHash unique (delta-H = 15)', municipalStatus: 'Sample: MCD registered', municipalRegistered: true,
    description: 'A community-first co-living space with bright rooms and flexible plans. RentShield verification covers ownership records, listing consistency, and the visit-to-move-in trail.'
  },
  {
    id: 'rs-106', name: 'Maple Rooms - Pitampura', location: 'Vaishali, Pitampura', city: 'Delhi NCR', nearby: '9 min from Pitampura metro',
    rent: 7900, localityMedian: 8500, deposit: 7900, gender: 'Boys', type: 'PG', image: 'assets/room-2.jpg', rating: 4.5, reviews: 29,
    amenities: ['Wi-Fi', 'Meals', 'Power backup', 'Study desk'], risk: 18, available: 'Available now',
    pHashCheck: '64-bit pHash unique (delta-H = 9)', municipalStatus: 'Sample: Informal PG (disclosed)', municipalRegistered: false,
    description: 'An affordable, no-surprise stay with essential amenities and a documented dispute process. Ideal for students who want clarity without paying a blind advance.'
  }
];

const protectionLayers = [
  { icon: 'search', title: 'Listing Shield', short: 'Screen the listing before you commit.', text: '64-bit pHash photo checks, rent-vs-median outlier scoring, and transparent municipal status badges surface risk without delisting affordable stays.' },
  { icon: 'wallet', title: 'Fair Visit Token', short: 'Commitment, with fair no-show split.', text: 'A Rs 500 visit token creates real commitment. If the student shows up, it is adjusted/refunded. If the student does not show up, 50% goes to the landlord and 50% is returned to the student.' },
  { icon: 'qr', title: 'Door QR Verification', short: 'Prove the room is the room.', text: 'A property-specific QR and 15-metre proximity check confirm the visit at the actual address, eliminating phantom visits and last-minute swaps.' },
  { icon: 'key', title: 'Move-in Deposit Escrow', short: 'Release funds only at checkpoints.', text: 'The proposed partner-led escrow holds the deposit and move-in amount until the visit, room, and agreed terms are verified.' },
  { icon: 'clock', title: 'Golden-Hour Recovery Kit', short: 'Capture evidence while it is fresh.', text: 'Extracts 12-digit UTRs and UPI details from bank SMS alerts into a structured MHA 1930 / CFCFRMS evidence packet within minutes.' },
  { icon: 'message', title: 'Dispute Ledger', short: 'One record. Every event.', text: 'Bookings, payment activity, visit checks, no-shows, and landlord communications stay in one timestamped record for faster resolution.' }
];

const journey = [
  { icon: 'search', title: 'Discover', detail: 'Browse student-friendly stays near your campus. Every card shows its risk score, pHash status, and transparent municipal badge.' },
  { icon: 'shield', title: 'Screen', detail: 'RentShield checks 64-bit image hashes (Delta H > 5), compares rent against the locality median, and surfaces risk flags before you pay anything.' },
  { icon: 'calendar', title: 'Reserve', detail: 'Choose a visit slot with a simulated Rs 500 visit token. Show up and it is adjusted/refunded. No-show: 50% goes to the landlord, 50% returns to the student.' },
  { icon: 'qr', title: 'Verify visit', detail: 'At the property, scan the door QR within 15 metres of the entrance. The demo logs proximity and timestamp against your booking.' },
  { icon: 'key', title: 'Move in', detail: 'After the visit is verified, the proposed deposit escrow becomes available. Room details and agreed terms are reconfirmed.' },
  { icon: 'lock', title: 'Protect', detail: 'Your UTR details, visit evidence, and Golden-Hour 1930 packet stay ready in the dashboard if you ever need to raise a dispute.' }
];

const SAMPLE_SCAM_SMS = 'Dear Customer, Rs.3500.00 debited from A/c XX4821 on 06-12-26 to VPA army.gatepass88@okaxis (UPI Ref No 634019827451). If not you, report immediately.';
const todayISO = () => { const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); };
const daysFromNowISO = (n) => { const d=new Date(); d.setDate(d.getDate()+n); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); };
const STORAGE_KEY = 'rentshield-demo-v1';
const stateKey = () => { const u = getUser(); return STORAGE_KEY + ':' + (u && u.phone ? u.phone : 'guest'); };
const USER_KEY = 'rentshield-user';
const DB_KEY = 'rentshield-users-db';
const GUEST_KEY = 'rentshield-guest';
const FORM_ENDPOINT = '';
const SUPABASE_URL = 'https://ebuctspeojwdipyzeyfi.supabase.co';
const SUPABASE_KEY = 'sb_publishable_fnr_K7Qsi2PP2YYf-Wa-ng_njSWVHgp';
const supabaseInsert = (table, row) => {
  if (SUPABASE_URL === 'PASTE_PROJECT_URL') return;
  fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}`, 'Prefer': 'return=minimal' },
    body: JSON.stringify(row)
  }).catch(() => {});
};
const getUser = () => { try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch { return null; } };
const isGuest = () => localStorage.getItem(GUEST_KEY) === '1';
const setGuest = () => localStorage.setItem(GUEST_KEY, '1');
const clearGuest = () => localStorage.removeItem(GUEST_KEY);
const getUsersDb = () => { try { return JSON.parse(localStorage.getItem(DB_KEY) || '[]'); } catch { return []; } };
const saveUser = (user) => {
  const record = { ...user, at: new Date().toISOString() };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  const db = getUsersDb(); db.push(record); localStorage.setItem(DB_KEY, JSON.stringify(db));
  if (FORM_ENDPOINT) { try { fetch(FORM_ENDPOINT, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(record) }); } catch {} }
  supabaseInsert('sign_ins', { name: user.name, phone: user.phone, college: user.college || null });
};
const clearUser = () => { localStorage.removeItem(USER_KEY); };
const initials = (name='') => name.trim().split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase() || 'U';
const esc = (v='') => String(v).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = (value) => JSON.parse(JSON.stringify(value));

const defaultState = {
  saved: [],
  bookings: [],
  activeRental: { propertyId: 'rs-102', visitVerified: false, escrowReleased: false },
  disputes: [],
  reports: [],
  reviews: [],
  landlordProfiles: [],
  homeFilter: 'all',
  listings: { query: '', budget: 'any', gender: 'any', sort: 'recommended', chip: 'all' },
  journeyStep: 0,
  dashTab: 'overview',
  recoverySms: SAMPLE_SCAM_SMS
};

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(stateKey()) || 'null');
    if (!stored) return clone(defaultState);
    return {
      ...defaultState,
      ...stored,
      activeRental: { ...defaultState.activeRental, ...(stored.activeRental || {}) },
      listings: { ...defaultState.listings, ...(stored.listings || {}) },
      bookings: Array.isArray(stored.bookings) && stored.bookings.length ? stored.bookings : clone(defaultState.bookings),
      disputes: Array.isArray(stored.disputes) ? stored.disputes.filter(d => d && d.id !== 'DSP-1092') : [],
      reviews: Array.isArray(stored.reviews) ? stored.reviews : [],
      landlordProfiles: Array.isArray(stored.landlordProfiles) ? stored.landlordProfiles : []
    };
  } catch {
    return clone(defaultState);
  }
}

let state = loadState();
const persist = () => { try { localStorage.setItem(stateKey(), JSON.stringify(state)); } catch {} };
const getProperty = (id) => properties.find((property) => property.id === id) || properties[0];
const hasVerifiedStay = (propertyId) => state.bookings.some(b => b.propertyId === propertyId && b.movedIn === true);
const userReviewed = (propertyId) => { const u = getUser(); return !!u && state.reviews.some(r => r.propertyId === propertyId && r.phone === u.phone); };
const propertyReviews = (propertyId) => state.reviews.filter(r => r.propertyId === propertyId);

const ratingLabel = (id) => {
  const list = propertyReviews(id);
  if (!list.length) return '<span>No reviews yet</span>';
  const avg = list.reduce((sum, r) => sum + r.rating, 0) / list.length;
  return `<strong>${avg.toFixed(1)}</strong> <span>(${list.length} ${list.length === 1 ? 'review' : 'reviews'})</span>`;
};
const currentRoute = () => (location.hash.replace(/^#/, '').split('?')[0] || 'home');

function formatDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return `${day} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][month - 1]} ${year}`;
}

function rentDeltaLabel(property) {
  const diff = Math.round(((property.rent - property.localityMedian) / property.localityMedian) * 100);
  if (diff <= -3) return `${Math.abs(diff)}% below median`;
  if (diff >= 5) return `${diff}% above median`;
  return 'Near locality median';
}

function verifiedBadge() {
  return `<span class="verified-badge">${icon('check-circle')} Demo: verified badge</span>`;
}

function propertyCard(property) {
  const saved = state.saved.includes(property.id);
  return `
    <article class="property-card">
      <div class="property-image">
        <img src="${property.image}" alt="${escapeHtml(property.name)} room" loading="lazy" />
        ${verifiedBadge()}
        <button class="save-btn ${saved ? 'saved' : ''}" data-action="save" data-id="${property.id}" aria-label="${saved ? 'Remove from saved' : 'Save property'}">${icon('heart')}</button>
        <span class="property-type">${(() => { const g = property.gender === 'Any' ? 'Co-living' : property.gender; return g === property.type ? g : g + ' - ' + property.type; })()}</span>
      </div>
      <div class="property-body">
        <div class="property-location">${icon('pin')} ${property.location} - ${property.nearby}</div>
        <h3>${property.name}</h3>
        <div class="property-rating">${icon('star')} ${ratingLabel(property.id)}<span>-</span><span>Risk ${property.risk}/100</span></div>
        <div class="signal-row">
          <span class="signal-tag ${property.municipalRegistered ? 'mcd' : 'informal'}">${property.municipalStatus}</span>
          <span class="signal-tag">${rentDeltaLabel(property)}</span>
        </div>
        <div class="amenities">${property.amenities.slice(0, 3).map((item) => `<span>${item}</span>`).join('')}</div>
        <div class="property-bottom">
          <div class="property-price"><strong>${money(property.rent)}</strong><small> / month</small></div>
          <button class="btn btn-light btn-sm" data-action="view-property" data-id="${property.id}">View stay ${icon('arrow')}</button>
        </div>
      </div>
    </article>`;
}

function renderHome() {
  return `
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-copy">
          <div class="hero-badge"><span></span> Student housing, minus the blind trust</div>
          <h1>Find a place to stay. <em>Not a story to stress about.</em></h1>
          <p>RentShield puts image-hash screening, fair visit-token rules, 15m door QR checks, and Golden-Hour UTR recovery between students and rental fraud.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#listings">Explore verified stays ${icon('arrow')}</a>
            <a class="btn btn-ghost" href="#how">${icon('shield')} See how protection works</a>
          </div>
          <div class="hero-proof">
            <div class="avatar-stack"><span>AS</span><span>PK</span><span>RM</span></div>
            <p><strong>Built for students & parents</strong><br />One platform. Proof at every step.</p>
          </div>
        </div>
        <div class="hero-visual" aria-label="Preview of a verified RentShield property">
          <div class="hero-property">
            <img src="assets/room-2.jpg" alt="Modern verified student room" />
            <div class="hero-property-body">
              <div class="hero-property-top"><div><h3>Campus Cove</h3><p>${icon('pin')} Greater Noida - 6 min from campus</p></div>${verifiedBadge()}</div>
              <div class="hero-property-meta"><div><strong>Rs 11,200 <small>/ month</small></strong></div></div>
            </div>
          </div>
          <div class="floating-card float-risk"><span class="float-icon">${icon('shield')}</span><div><strong>Sample: Low-risk listing - 8/100</strong><small>pHash unique - Sample: MCD registered</small></div></div>
          <div class="floating-card float-escrow"><span class="float-icon">${icon('wallet')}</span><div><strong>Rs 0 paid pre-visit</strong><small>Deposit protected in demo escrow</small></div></div>
        </div>
      </div>
      <div class="hero-search-wrap">
        <form class="search-panel" data-form="home-search">
          <div class="search-field"><label for="homeLocation">Where do you want to stay?</label><div>${icon('pin')}<input id="homeLocation" name="query" placeholder="Campus, area or locality" value="Delhi NCR" /></div></div>
          <div class="search-field"><label for="homeBudget">Monthly budget</label><div>${icon('wallet')}<select id="homeBudget" name="budget"><option value="any">Any budget</option><option value="10000">Under Rs 10,000</option><option value="12000">Under Rs 12,000</option><option value="15000">Under Rs 15,000</option></select></div></div>
          <div class="search-field"><label for="homeGender">Preferred stay</label><div>${icon('users')}<select id="homeGender" name="gender"><option value="any">Any stay</option><option value="Girls">Girls only</option><option value="Boys">Boys only</option><option value="Any">Co-living</option></select></div></div>
          <button class="btn btn-primary" type="submit">${icon('search')} Search stays</button>
        </form>
      </div>
    </section>

    <section class="trust-strip">
      <div class="trust-inner">
        <div class="trust-item"><span class="trust-icon">${icon('shield')}</span><div><strong>6 protection layers</strong><span>From listing to move-in</span></div></div>
        <div class="trust-item"><span class="trust-icon">${icon('wallet')}</span><div><strong>Rs 0 blind advance</strong><span>No owner transfer pre-visit</span></div></div>
        <div class="trust-item"><span class="trust-icon">${icon('qr')}</span><div><strong>15m QR check</strong><span>The room must match the listing</span></div></div>
        <div class="trust-item"><span class="trust-icon">${icon('clock')}</span><div><strong>Golden-Hour UTR kit</strong><span>1930-ready evidence in minutes</span></div></div>
      </div>
    </section>

    <section class="section soft-section" id="featured">
      <div class="section-inner">
        <div class="section-heading">
          <div><span class="eyebrow">Handpicked & checked</span><h2>Stays you can shortlist with confidence.</h2></div>
          <a class="text-link" href="#listings">View all stays ${icon('arrow')}</a>
        </div>
        <div class="filter-row" id="homeFilters">
          ${[['all','All stays'],['under12','Under Rs 12k'],['girls','Girls only'],['lowrisk','Lowest risk']].map(([key, label]) => `<button class="filter-chip ${state.homeFilter === key ? 'active' : ''}" data-action="home-filter" data-filter="${key}">${label}</button>`).join('')}
        </div>
        <div class="property-grid" id="homeGrid">${filteredHomeProperties().map(propertyCard).join('')}</div>
      </div>
    </section>

    <section class="section protection-section" id="protection">
      <div class="section-inner">
        <div class="section-heading">
          <div><span class="eyebrow">The RentShield layer</span><h2>Protection that travels<br />with your rental journey.</h2></div>
          <p>Not just better listings. A connected set of checkpoints designed to reduce fraud, preserve evidence, and keep money under control.</p>
        </div>
        <div class="protection-grid">
          ${protectionLayers.map((layer, index) => `<article class="protection-card"><div class="protection-card-top"><span class="step-icon">${icon(layer.icon)}</span><span class="step-no">0${index + 1}</span></div><h3>${layer.title}</h3><p>${layer.text}</p></article>`).join('')}
        </div>
        <div class="protection-cta"><a class="btn btn-ghost" href="#how">Walk through the journey ${icon('arrow')}</a></div>
      </div>
    </section>

    <section class="section">
      <div class="section-inner">
        <div class="section-heading"><div><span class="eyebrow">Better for every side</span><h2>Safer students. Smarter landlords.</h2></div><p>Trust should not be a bottleneck. RentShield makes good tenants and genuine property owners easier to find.</p></div>
        <div class="roles-grid">
          <article class="role-card student">
            <span class="eyebrow">For students & families</span><h3>Stay excited about college.<br />Not worried about the rent.</h3>
            <p>Give every housing decision a verification trail, a controlled payment path, and a place to turn when something feels wrong.</p>
            <div class="role-list"><div>${icon('check-circle')} Compare verified stays near your campus</div><div>${icon('check-circle')} Avoid upfront advances to unknown owners</div><div>${icon('check-circle')} Keep visit and UTR evidence together</div></div>
            <a class="btn btn-primary" href="#listings">Find a safer stay ${icon('arrow')}</a>
            <div class="role-art">${icon('shield')}</div>
          </article>
          <article class="role-card landlord">
            <span class="eyebrow">For genuine landlords</span><h3>Stand out by being<br />verifiably trustworthy.</h3>
            <p>Attract serious tenants with a verified profile, structured visit bookings, and a professional payment workflow.</p>
            <div class="role-list"><div>${icon('check-circle')} Cut no-shows with a fair token policy</div><div>${icon('check-circle')} Inform without delisting informal rooms</div><div>${icon('check-circle')} Documented tenant relationship</div></div>
            <a class="btn btn-ghost" href="#landlords">List your property ${icon('arrow')}</a>
            <div class="role-art">${icon('building')}</div>
          </article>
        </div>
      </div>
    </section>

    <section class="section faq-section">
      <div class="section-inner faq-layout">
        <div class="faq-intro"><span class="eyebrow">Good questions</span><h2>Clarity before<br />you commit.</h2><p>RentShield is a prototype for a safer rental journey. Here is what the current experience is designed to show.</p><a class="text-link" href="#safety">Read our safety standards ${icon('arrow')}</a></div>
        <div class="faq-list">
          <details class="faq-item" open><summary>Does RentShield take my rent directly?</summary><p>In this prototype, all payments are simulated. The proposed model uses a licensed payment partner and an escrow-style checkpoint flow, with funds released only after agreed verification steps.</p></details>
          <details class="faq-item"><summary>What does the Rs 500 visit token mean?</summary><p>It is a commitment deposit for a scheduled visit (not an advance to the owner). If the student shows up and verifies the visit, the token is adjusted/refunded as per policy. If the student does not show up, 50% goes to the landlord and 50% is returned to the student.</p></details>
          <details class="faq-item"><summary>Why show informal PGs instead of hiding them?</summary><p>Over 88% of Delhi NCR PGs lack formal municipal licenses. RentShield discloses municipal registration transparently so students have safe options without shrinking affordable supply.</p></details>
          <details class="faq-item"><summary>What happens if a payment goes wrong?</summary><p>The dashboard includes a Golden-Hour Recovery Kit to extract 12-digit UTR details from transaction alerts and keep visit evidence in a structured dispute ledger for MHA 1930 filing.</p></details>
        </div>
      </div>
    </section>`;
}

function filteredHomeProperties() {
  if (state.homeFilter === 'under12') return properties.filter((property) => property.rent < 12000);
  if (state.homeFilter === 'girls') return properties.filter((property) => property.gender === 'Girls');
  if (state.homeFilter === 'lowrisk') return [...properties].sort((a, b) => a.risk - b.risk).slice(0, 3);
  return properties.slice(0, 6);
}

function filteredListings() {
  const { query, budget, gender, sort, chip } = state.listings;
  let result = properties.filter((property) => {
    const haystack = `${property.name} ${property.location} ${property.city} ${property.nearby} ${property.type} ${property.municipalStatus}`.toLowerCase();
    const queryMatch = !query || query.toLowerCase() === 'delhi ncr' || haystack.includes(query.toLowerCase());
    const budgetMatch = budget === 'any' || property.rent < Number(budget);
    const genderMatch = gender === 'any' || property.gender === gender || property.gender === 'Any';
    const chipMatch = chip === 'all' || (chip === 'mcd' && property.municipalRegistered) || (chip === 'under10' && property.rent < 10000);
    return queryMatch && budgetMatch && genderMatch && chipMatch;
  });
  if (sort === 'price-low') result.sort((a, b) => a.rent - b.rent);
  if (sort === 'price-high') result.sort((a, b) => b.rent - a.rent);
  if (sort === 'risk') result.sort((a, b) => a.risk - b.risk);
  if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  return result;
}

function renderListings() {
  const results = filteredListings();
  const chips = [
    ['all', 'All stays'],
    ['mcd', 'Sample: MCD registered'],
    ['under10', 'Under Rs 10,000']
  ];
  return `
    <section class="page-hero"><div class="page-hero-inner"><span class="eyebrow">Verified student stays</span><h1>Your next address,<br />with fewer unknowns.</h1><p>Search managed PGs, residences, and co-living spaces across Delhi NCR. Every listing surfaces its risk score, pHash status, and municipal badge.</p><p style="margin-top:10px;font-size:12px;color:var(--muted)"><strong>Demo listings.</strong> Verification results are simulated.</p></div></section>
    <section class="section" style="padding-top:34px">
      <div class="section-inner">
        <div class="listings-toolbar">
          <label class="toolbar-search">${icon('search')}<input data-listings-query type="search" placeholder="Search campus, locality or property" value="${escapeHtml(state.listings.query)}" aria-label="Search listings" /></label>
          <select class="toolbar-select" data-listings-budget aria-label="Budget"><option value="any">Any budget</option><option value="10000" ${state.listings.budget === '10000' ? 'selected' : ''}>Under Rs 10,000</option><option value="12000" ${state.listings.budget === '12000' ? 'selected' : ''}>Under Rs 12,000</option><option value="15000" ${state.listings.budget === '15000' ? 'selected' : ''}>Under Rs 15,000</option></select>
          <select class="toolbar-select" data-listings-gender aria-label="Stay type"><option value="any">Any stay</option><option value="Girls" ${state.listings.gender === 'Girls' ? 'selected' : ''}>Girls only</option><option value="Boys" ${state.listings.gender === 'Boys' ? 'selected' : ''}>Boys only</option><option value="Any" ${state.listings.gender === 'Any' ? 'selected' : ''}>Co-living</option></select>
          <select class="toolbar-select" data-listings-sort aria-label="Sort listings"><option value="recommended" ${state.listings.sort === 'recommended' ? 'selected' : ''}>Recommended</option><option value="price-low" ${state.listings.sort === 'price-low' ? 'selected' : ''}>Price: low to high</option><option value="price-high" ${state.listings.sort === 'price-high' ? 'selected' : ''}>Price: high to low</option><option value="risk" ${state.listings.sort === 'risk' ? 'selected' : ''}>Lowest risk</option><option value="rating" ${state.listings.sort === 'rating' ? 'selected' : ''}>Top rated</option></select>
        </div>
        <div class="filter-row" id="listingsChips">
          ${chips.map(([key, label]) => `<button class="filter-chip ${state.listings.chip === key ? 'active' : ''}" data-action="listings-chip" data-chip="${key}">${label}</button>`).join('')}
        </div>
        <div class="results-count" id="resultsCount"><strong>${results.length}</strong> verified ${results.length === 1 ? 'stay' : 'stays'} found</div>
        <div class="property-grid" id="listingsGrid">${listingsGridMarkup(results)}</div>
      </div>
    </section>`;
}

function listingsGridMarkup(results) {
  return results.length
    ? results.map(propertyCard).join('')
    : `<div class="empty-state">${icon('search')}<h3>No stays match those filters</h3><p>Try widening your budget, clearing the search text, or showing informal PGs.</p><button class="btn btn-light btn-sm" data-action="clear-listings">Reset filters</button></div>`;
}

function updateListingsResults() {
  const results = filteredListings();
  const grid = $('#listingsGrid');
  if (!grid) return;
  grid.innerHTML = listingsGridMarkup(results);
  $('#resultsCount').innerHTML = `<strong>${results.length}</strong> verified ${results.length === 1 ? 'stay' : 'stays'} found`;
  $$('#listingsChips .filter-chip').forEach((chip) => chip.classList.toggle('active', chip.dataset.chip === state.listings.chip));
}

function renderHow() {
  return `
    <section class="how-hero"><span class="eyebrow">From listing to move-in</span><h1>One rental journey.<br /><span>Six layers of protection.</span></h1><p>Explore the flow RentShield is designed to protect. Click any checkpoint to see what happens and why it matters.</p></section>
    <section class="section" style="padding-top:0">
      <div class="section-inner">
        <div class="journey-demo" id="journeyDemo">${journeyMarkup()}</div>
      </div>
    </section>
    <section class="section soft-section">
      <div class="section-inner">
        <div class="section-heading"><div><span class="eyebrow">What sits underneath</span><h2>Protection you can inspect.</h2></div><p>Each layer solves a specific failure point in the student rental journey - and creates evidence for the next step.</p></div>
        <div class="detail-grid">${protectionLayers.map((layer, index) => `<article class="detail-card"><span class="num">0${index + 1}</span><h3>${layer.title}</h3><p>${layer.text}</p></article>`).join('')}</div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner" style="display:flex;justify-content:center;text-align:center;flex-direction:column;align-items:center;gap:18px"><span class="eyebrow">See it in action</span><h2 style="font-size:clamp(28px,4vw,44px);letter-spacing:-1.5px;margin:0">Your protected journey belongs in one dashboard.</h2><p style="color:var(--muted);max-width:560px;line-height:1.7;margin:0">Book a demo visit, complete the 15m QR verification, test the Golden-Hour UTR extractor, and watch the protection status update.</p><a class="btn btn-primary" href="#dashboard">Open the demo dashboard ${icon('arrow')}</a></div>
    </section>`;
}

function journeyMarkup() {
  const current = journey[state.journeyStep];
  return `
    <div class="journey-top"><strong>Interactive journey preview</strong><span>Step ${state.journeyStep + 1} of ${journey.length} - click to explore</span></div>
    <div class="journey-steps">${journey.map((step, index) => `<button class="journey-step ${index === state.journeyStep ? 'active' : index < state.journeyStep ? 'done' : ''}" data-action="journey-step" data-step="${index}">${icon(index < state.journeyStep ? 'check' : step.icon)}<strong>${step.title}</strong></button>`).join('')}</div>
    <div class="journey-detail"><div><h3>${current.title}</h3><p>${current.detail}</p></div><button class="btn btn-light btn-sm" data-action="journey-next">${state.journeyStep === journey.length - 1 ? 'Restart journey' : 'Next checkpoint'} ${icon('arrow')}</button></div>`;
}

function updateJourney() {
  const demo = $('#journeyDemo');
  if (demo) demo.innerHTML = journeyMarkup();
}

function renderLandlords() {
  return `
    <section class="landlord-hero"><div class="landlord-hero-inner">
      <div><span class="eyebrow">For genuine property owners</span><h1>Good properties deserve <span>verified demand.</span></h1><p>Join a trust-first student housing network. Show your paperwork once, cut no-shows with a fair token policy (no-show split: 50% landlord / 50% student), and build a professional rental record with every tenant.</p><div class="role-list"><div>${icon('check-circle')} Verification badge that means something</div><div>${icon('check-circle')} Fewer no-shows (fair 50/50 token split)</div><div>${icon('check-circle')} Documented terms and payment checkpoints</div></div>
        <div style="margin-top:22px;background:rgba(255,255,255,.72);border:1px solid var(--line);border-radius:16px;padding:18px 18px 14px;max-width:520px">
          <p style="margin:0 0 10px;font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:var(--accent)">How we plan to verify landlords</p>
          <div class="checklist" style="gap:10px">
            <div>${icon('file')}<div><strong>Ownership / electricity bill</strong><span>Property document or recent utility bill must match the listed address.</span></div></div>
            <div>${icon('eye')}<div><strong>Live video walkthrough</strong><span>Quick live check confirms the room/property exists as shown.</span></div></div>
            <div>${icon('wallet')}<div><strong>Bank account match</strong><span>Payout account name must match the owner/manager on record.</span></div></div>
          </div>
        </div></div>
      <div class="landlord-form-card"><h3>Start your property profile</h3><p>Submit your details to create a landlord profile for review.</p><form data-form="landlord"><div class="form-grid"><div class="form-field full"><label for="ownerName">Your name</label><input id="ownerName" name="name" placeholder="e.g. Rohit Malhotra" required /></div><div class="form-field full"><label for="propertyName">Property name</label><input id="propertyName" name="property" placeholder="e.g. Maple Residency" required /></div><div class="form-field"><label for="ownerPhone">Mobile number</label><input id="ownerPhone" name="phone" type="tel" placeholder="98765 43210" required /></div><div class="form-field"><label for="propertyCity">City</label><select id="propertyCity" name="city"><option>Delhi NCR</option><option>Bengaluru</option><option>Pune</option><option>Mumbai</option></select></div><div class="form-field full"><label for="propertyAddress">Property address</label><input id="propertyAddress" name="address" placeholder="Building, street and locality" required /></div><div class="form-field"><label for="propertyType">Property type</label><select id="propertyType" name="type"><option>PG</option><option>Co-living</option><option>Residence</option><option>Independent floor</option></select></div><div class="form-field"><label for="propertyRent">Monthly rent (Rs )</label><input id="propertyRent" name="rent" type="number" min="3000" placeholder="9500" required /></div></div><button class="btn btn-primary btn-block" style="margin-top:16px" type="submit">Create demo property profile ${icon('arrow')}</button></form></div>
    </div></section>
    ${state.landlordProfiles.length ? `<section class="section soft-section"><div class="section-inner"><div class="section-heading"><div><span class="eyebrow">Your profiles</span><h2>Submitted property profiles</h2></div></div><div class="detail-grid">${state.landlordProfiles.map(p => `<article class="detail-card"><span class="num">${icon('building')}</span><h3>${esc(p.property)}</h3><p><strong>${esc(p.owner)}</strong> ? ${esc(p.city)} ? ${esc(p.type)}<br/>Rs.${esc(p.rent)}/month ? ${esc(p.address)}</p><p style="margin-top:8px"><span class="status-pill amber">${esc(p.status)}</span> <span style="color:var(--muted);font-size:12px">${esc(p.created)}</span></p></article>`).join('')}</div></div></section>` : ''}
    <section class="section"><div class="section-inner"><div class="section-heading"><div><span class="eyebrow">Why list with RentShield</span><h2>Professional trust, without the friction.</h2></div></div><div class="landlord-benefits"><article class="benefit-card">${icon('shield')}<h3>Verification that builds confidence</h3><p>Ownership documents, photo pHash consistency, and property details are reviewed before a verified badge is shown.</p></article><article class="benefit-card">${icon('calendar')}<h3>Intent-led visit bookings</h3><p>Structured slots and a Rs 500 pre-auth visit token help reduce no-shows and filter out casual enquiries.</p></article><article class="benefit-card">${icon('wallet')}<h3>Cleaner payment checkpoints</h3><p>The proposed escrow flow makes expectations clear for both owner and tenant before move-in.</p></article></div></div></section>`;
}

function renderSafety() {
  return `
    <section class="page-hero"><div class="page-hero-inner"><span class="eyebrow">Trust & safety</span><h1>Safety is a process.<br />Not a badge.</h1><p>RentShield is designed around evidence, controlled checkpoints, and clear escalation. Here is what the prototype stands for.</p></div></section>
    <section class="section" id="safety-standards"><div class="section-inner safety-grid">
      <article class="safety-card dark"><span class="eyebrow">Our standard</span><h2>Never trade proof for convenience.</h2><p>A verified badge should represent checks that can be explained. The platform concept separates what is verified, what is simulated, and what still requires human review.</p><div class="checklist"><div>${icon('check-circle')}<div><strong>Visible verification status</strong><span>See pHash checks, rent outliers, and municipal status behind every card.</span></div></div><div>${icon('check-circle')}<div><strong>No blind pre-visit advance</strong><span>The proposed token flow avoids paying an unknown owner directly.</span></div></div><div>${icon('check-circle')}<div><strong>Evidence at the point of visit</strong><span>QR, 15m proximity, and timestamps create a visit trail.</span></div></div><div>${icon('check-circle')}<div><strong>Golden-Hour 1930 readiness</strong><span>Extract 12-digit UTRs fast while police freeze windows are still open.</span></div></div></div></article>
      <article class="safety-card" id="safety-tips"><span class="eyebrow">Before you pay</span><h2>Your 60-second safety check.</h2><p>Even on a verified platform, keep these habits. They protect you beyond any single listing.</p><div class="checklist"><div>${icon('eye')}<div><strong>Visit the exact room</strong><span>Do not settle for photos or a different unit.</span></div></div><div>${icon('qr')}<div><strong>Scan the property QR</strong><span>Check that the address and visit are logged.</span></div></div><div>${icon('wallet')}<div><strong>Keep every transaction reference</strong><span>Save 12-digit UTRs, receipts, and the payee account name.</span></div></div><div>${icon('message')}<div><strong>Get terms in writing</strong><span>Deposit, notice period, refunds, and included amenities.</span></div></div></div><div class="report-box"><div><h3>Something look suspicious?</h3><p>Report a listing and keep the evidence trail moving.</p></div><button class="btn btn-light btn-sm" data-action="report-listing">Report a listing</button></div></article>
    </div></section>
    <section class="section"><div class="section-inner"><div class="section-heading"><div><span class="eyebrow">Check a message</span><h2>Paste a WhatsApp / broker message.</h2><p>Get a quick rule-based risk check before you pay or visit.</p></div></div>
      <div class="detail-grid scam-check-grid">
        <article class="detail-card" style="padding:20px">
          <label for="scamMessage" style="display:block;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-bottom:8px">Message text</label>
          <textarea id="scamMessage" rows="7" placeholder="Paste message here... e.g. Pay Rs 2000 token now, 5 other students waiting, no visit needed" style="width:100%;border:1px solid var(--line);border-radius:12px;padding:14px;font:inherit;font-size:13px;line-height:1.6;resize:vertical;background:#fff"></textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center">
            <button class="btn btn-primary btn-sm" data-action="check-scam-message" style="white-space:nowrap">Check risk ${icon('arrow')}</button>
            <button class="btn btn-light btn-sm" data-action="fill-scam-sample" style="white-space:nowrap">Use sample</button>
          </div>
        </article>
        <article class="detail-card" id="scamResult" style="padding:20px;min-height:220px">
          <span class="eyebrow">Result</span>
          <h3 style="margin-top:8px">No message checked yet.</h3>
          <p style="margin-top:8px">Paste a message to see risk score and red flags.</p>
        </article>
      </div>
    </div></section>
    <section class="section soft-section" id="safety-payments"><div class="section-inner"><div class="section-heading"><div><span class="eyebrow">Prototype transparency</span><h2>What is real in this demo?</h2></div></div><div class="detail-grid"><article class="detail-card"><span class="num">${icon('check')}</span><h3>Working interactions</h3><p>Search, filters, saved homes, visit booking, dashboard state, QR preview, dispute forms, and the UTR SMS parser work in this demo. Form submissions are saved to a demo database.</p></article><article class="detail-card"><span class="num">${icon('lock')}</span><h3>Simulated money flows</h3><p>No real payment is collected. Token holds, escrow, and releases are visual demonstrations of the proposed PA flow.</p></article><article class="detail-card"><span class="num">${icon('users')}</span><h3>Conceptual verification</h3><p>Listings and risk scores are sample data. A production launch would require licensed partners, KYC, legal review, and live verification operations.</p></article></div></div></section>`;
}

function dashProgress() {
  if (!state.bookings.length) return 0;
  return 50 + (state.activeRental.visitVerified ? 25 : 0) + (state.activeRental.escrowReleased ? 25 : 0);
}

function activeProperty() { return getProperty(state.activeRental.propertyId); }
function activeBooking() { return state.bookings.find((booking) => booking.propertyId === state.activeRental.propertyId) || state.bookings[0] || null; }

function analyzeScamMessage(text = '') {
  const t = (text || '').toLowerCase();
  const flags = [];
  const add = (pts, label) => flags.push({ pts, label });
  const neg = (re) => {
    const m = re.exec(t);
    if (!m) return false;
    const before = t.slice(Math.max(0, m.index - 30), m.index);
    return !/\b(no|not|never|don't|dont|do not|without|avoid|skip)\s+([\w']+\s+){0,2}$/.test(before);
  };
  const has = (re) => re.test(t);
  if (neg(/\b(token|advance|booking amount|deposit first|pay first|lock (the )?room|pay now|send money|send\s*rs\.?\s*\d+|send\s*\d+|book now|security deposit|deposit)\b/i)) add(25, 'Advance token/payment demand');
  if (has(/\b(urgent|hurry|today only|last (bed|room)|others waiting|will be gone|few left|limited|jaldi|turant|abhi|fast)\b/i)) add(20, 'Artificial urgency / pressure');
  if (has(/\b(no visit|without visit|visit after|after payment|do not visit|don't visit|no need to visit|out of station|direct booking|courier (the )?keys|keys will be|i will courier|(i am|i'm|im) (in|from|with) (the )?(army|military)|posted outside)\b/i)) add(25, 'Asks to pay/book without a physical visit');
  if (has(/\b(gpay|google pay|phonepe|paytm|upi|qr code|send screenshot|bhejo|paise bhejo|paisa)\b/i)) add(15, 'Off-platform / direct UPI/payment request');
  if (has(/\b(all inclusive|free food|ac \+ wifi|50% off|half price|no brokerage|zero deposit|too cheap|very cheap|below market)\b/i)) add(15, 'Too-good-to-be-true pricing/perks claim');
  if (neg(/\b(otp|aadhaar photo|aadhar photo|card number|cvv|pin)\b/i)) add(15, 'Sensitive info/OTP requested');
  if (has(/\b(cash only|no receipt|refundable.*no receipt)\b/i)) add(10, 'No receipt / weak payment trail');
  const score = Math.min(100, flags.reduce((n,f)=>n+f.pts,0));
  const level = score >= 60 ? 'High Risk' : score >= 25 ? 'Medium Risk' : 'Low Risk';
  const color = score >= 60 ? '#d45a4a' : score >= 25 ? '#c27a12' : '#3e8b5a';
  return { score, level, color, flags };
}

function renderScamResult(text) {
  const box = document.getElementById('scamResult');
  if (!box) return;
  const r = analyzeScamMessage(text);
  const flags = r.flags.length ? `<ul style="margin:12px 0 0;padding-left:18px;color:var(--muted);font-size:13px;line-height:1.7">${r.flags.map(f=>`<li><strong style="color:var(--ink)">${esc(f.label)}</strong> <span style="color:var(--muted)">(+${f.pts})</span></li>`).join('')}</ul>` : `<p style="margin-top:10px;color:var(--muted);font-size:13px;line-height:1.7">No obvious scam phrases detected. Still verify in person and keep payment trail.</p>`;
  box.innerHTML = `
    <span class="eyebrow">Result</span>
    <div style="display:flex;align-items:center;gap:12px;margin-top:10px">
      <div style="width:54px;height:54px;border-radius:14px;background:${r.color}1a;color:${r.color};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px">${r.score}</div>
      <div><h3 style="margin:0 0 4px">${r.level} <span style="color:var(--muted);font-weight:700;font-size:13px">(${r.score}/100)</span></h3><p style="margin:0;color:var(--muted);font-size:12px">Rule-based check (demo). Not legal/financial advice.</p></div>
    </div>
    ${flags}
    ${r.score >= 25 ? `<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-light btn-sm" data-action="go-recovery">Already paid? Open 1930 Recovery Kit</button></div>` : ''}`;
}

function parseRecoverySms(text = '') {
  const utrMatch = text.match(/(?:utr|ref(?:\s*no)?|upi\s*ref(?:\s*no)?|txn(?:\s*id)?|rrn)[^0-9]{0,12}(\d{12})/i) || text.match(/\b(\d{12})\b/);
  const amountMatch = text.match(/(?:\u20b9|rs\.?|inr)\s*([\d,]+(?:\.\d{1,2})?)/i);
  const vpaMatch = text.match(/\b([a-z0-9._-]+@[a-z0-9]+)\b/i);
  const dateMatch = text.match(/\b(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})\b/i);
  return {
    utr: utrMatch ? utrMatch[1] : 'Not detected',
    amount: amountMatch ? `Rs ${amountMatch[1]}` : 'Not detected',
    vpa: vpaMatch ? vpaMatch[1] : 'Not detected',
    date: dateMatch ? dateMatch[1] : 'Today',
    hasUtr: Boolean(utrMatch)
  };
}

function build1930Packet(smsText) {
  const parsed = parseRecoverySms(smsText);
  const property = activeProperty();
  return [
    'MHA 1930 / CFCFRMS GOLDEN-HOUR EVIDENCE PACKET (DEMO)',
    '----------------------------------------------------',
    `Complainant: ${esc((getUser()||{}).name||'Student')} (${esc((getUser()||{}).phone||'N/A')}${(getUser()||{}).college ? ', ' + esc((getUser()||{}).college) : ''})`,
    `Listing Referenced: ${property.name} (${property.id})`,
    `12-Digit UTR / Ref: ${parsed.utr}`,
    `Transaction Amount: ${parsed.amount}`,
    `Payee VPA / Handle: ${parsed.vpa}`,
    `Transaction Date: ${parsed.date}`,
    `Booking Reference: ${activeBooking()?.id || 'N/A'}`,
    `Visit Verified: ${state.activeRental.visitVerified ? 'Yes (15m QR check logged)' : 'No (pre-visit hold)'}`,
    '',
    'Raw Alert / Message:',
    smsText.trim() || '(none provided)'
  ].join('\n');
}

function renderDashboard() {
  const tabs = [
    ['overview', 'grid', 'Overview'],
    ['rentals', 'home', 'My rentals'],
    ['visits', 'qr', 'Visits'],
    ['payments', 'wallet', 'Payments'],
    ['disputes', 'alert', 'Disputes'],
    ['recovery', 'clock', 'Recovery kit']
  ];
  return `
    <section class="dashboard-shell">
      <aside class="dash-sidebar">
        <div class="dash-user"><button class="avatar" data-action="open-profile">${esc(initials((getUser()||{}).name||'U'))}</button><div><strong>${esc((getUser()||{}).name||'Guest')}</strong><span>${esc((getUser()||{}).college||'Student')}</span></div></div>
        <nav class="dash-nav">${tabs.map(([key, iconName, label]) => `<button class="${state.dashTab === key ? 'active' : ''}" data-action="dash-tab" data-tab="${key}">${icon(iconName)} ${label}${key === 'disputes' && state.disputes.length ? `<span class="badge-count">${state.disputes.length}</span>` : ''}</button>`).join('')}</nav>
        <div class="demo-note"><strong>Demo workspace</strong><br />Actions are saved in this browser and to a demo database for this prototype. No real payments or 1930 submissions are made.</div>
      </aside>
      <div class="dash-main">
        <div class="dash-heading"><div><h1>${dashboardTitle()}</h1><p>${dashboardSubtitle()}</p><p style="margin-top:8px;font-size:11px;color:var(--muted)"><strong>Sample data:</strong> visits, saved homes, and escrow shown here are demo examples.</p></div><span class="demo-pill"><span></span> Live prototype</span></div>
        ${dashboardContent()}
      </div>
    </section>`;
}

function dashboardTitle() {
  return ({
    overview: `Welcome, ${esc(((getUser()||{}).name||'there').split(/\s+/)[0])}`,
    rentals: 'My rentals',
    visits: 'Visits & gate passes',
    payments: 'Payments & escrow',
    disputes: 'Dispute centre',
    recovery: 'Golden-Hour Recovery Kit'
  })[state.dashTab] || 'Dashboard';
}

function dashboardSubtitle() {
  return ({
    overview: 'Here is the protection status of your student housing journey.',
    rentals: 'Your active stay and shortlisted homes in one place.',
    visits: 'Every scheduled visit, 15m proximity check, and QR verification event.',
    payments: 'A clear view of every simulated payment checkpoint.',
    disputes: 'Structured records for the moments that do not go to plan.',
    recovery: 'Extract 12-digit UTRs from payment alerts and format a 1930-ready evidence packet.'
  })[state.dashTab] || '';
}

function dashboardContent() {
  if (!state.bookings.length && !['visits','disputes','recovery'].includes(state.dashTab)) return '<div class="empty-state">' + icon('home') + '<h3>No rental yet.</h3><p>Book a visit from <a href="#listings">Find a stay</a> to see it here.</p></div>';
  if (state.dashTab === 'rentals') return dashboardRentals();
  if (state.dashTab === 'visits') return dashboardVisits();
  if (state.dashTab === 'payments') return dashboardPayments();
  if (state.dashTab === 'disputes') return dashboardDisputes();
  if (state.dashTab === 'recovery') return dashboardRecovery();
  return dashboardOverview();
}

function statCards() {
  return `<div class="stats-grid">
    <article class="stat-card"><div class="stat-card-top"><span>Active protection</span>${icon('shield')}</div><strong>${dashProgress()}%</strong><small>${state.activeRental.escrowReleased ? 'Journey complete' : state.activeRental.visitVerified ? 'Visit verified' : 'Visit pending'}</small></article>
    <article class="stat-card"><div class="stat-card-top"><span>Saved homes</span>${icon('heart')}</div><strong>${state.saved.length}</strong><small>Ready to compare</small></article>
    <article class="stat-card"><div class="stat-card-top"><span>Scheduled visits</span>${icon('calendar')}</div><strong>${state.bookings.length}</strong><small>${state.activeRental.visitVerified ? 'Active visit verified' : formatDate(activeBooking()?.date || daysFromNowISO(2))}</small></article>
    <article class="stat-card"><div class="stat-card-top"><span>Protected amount</span>${icon('wallet')}</div><strong>${money(activeProperty().deposit)}</strong><small>${state.activeRental.escrowReleased ? 'Released after checks' : 'Held in demo escrow'}</small></article>
  </div>`;
}

function dashboardOverview() {
  const property = activeProperty();
  const booking = activeBooking();
  return `${statCards()}
    <div class="dash-grid">
      <article class="panel"><div class="panel-heading"><h2>Active protection</h2><button data-action="dash-tab" data-tab="rentals">View rental ${icon('arrow')}</button></div><div class="active-rental"><img src="${property.image}" alt="${property.name}" /><div>${verifiedBadge()}<h3>${property.name}</h3><p>${icon('pin')} ${property.location} - ${property.nearby}</p><span class="status-pill ${state.activeRental.escrowReleased ? '' : 'amber'}">${state.activeRental.escrowReleased ? 'Move-in approved' : state.activeRental.visitVerified ? 'Visit verified' : 'Verification in progress'}</span><div class="protection-progress"><div class="progress-label"><span>Rental checkpoints</span><strong>${dashProgress()}% protected</strong></div><div class="progress-bar"><span style="width:${dashProgress()}%"></span></div></div></div></div></article>
      <article class="panel"><div class="panel-heading"><h2>Next checkpoint</h2>${icon('qr')}</div>${visitCard(booking)}</article>
    </div>
    <div class="dash-grid">
      <article class="panel"><div class="panel-heading"><h2>Payment timeline</h2><button data-action="dash-tab" data-tab="payments">Details ${icon('arrow')}</button></div>${paymentTimeline()}</article>
      <article class="panel"><div class="panel-heading"><h2>Recent activity</h2></div><div class="activity-list">
        <div class="activity-item"><span class="activity-dot">${icon('check')}</span><div><strong>Listing Shield screened</strong><small>${property.pHashCheck} - Risk ${property.risk}/100</small></div></div>
            ${booking ? `<div class="activity-item"><span class="activity-dot">${icon('calendar')}</span><div><strong>Visit slot booked (${booking.id})</strong><small>${formatDate(booking.date || daysFromNowISO(2))} &middot; ${booking.time || '11:00 AM'}</small></div></div>` : `<div class="activity-item"><span class="activity-dot">${icon('calendar')}</span><div><strong>No visit booked yet</strong><small>Book a visit to start your protection trail.</small></div></div>`}
<div class="activity-item"><span class="activity-dot" style="background:var(--indigo-soft);color:var(--indigo)">${icon(state.activeRental.visitVerified ? 'qr' : 'clock')}</span><div><strong>${state.activeRental.visitVerified ? 'Door QR verified (11.4m away)' : 'Waiting for door QR check'}</strong><small>${state.activeRental.visitVerified ? 'Location and timestamp logged' : 'Complete this at the property'}</small></div></div>
      </div></article>
    </div>`;
}

function visitCard(booking = activeBooking()) {
  const dateParts = (booking?.date || daysFromNowISO(2)).split('-');
  const day = dateParts[2];
  const month = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(dateParts[1]) - 1];
  const next = state.activeRental.visitVerified
    ? `<div style="text-align:right"><span class="status-pill" style="margin-bottom:8px;display:inline-flex">Door QR verified - 11.4m</span><div><button class="btn btn-primary btn-sm" data-action="dash-tab" data-tab="payments">Proceed to Move-in Escrow ${icon('arrow')}</button></div></div>`
    : `<button class="btn btn-outline-light btn-sm" data-action="view-qr">View QR pass</button>`;
  return `<div class="visit-card"><div class="visit-date"><div class="date-tile"><small>${month}</small><strong>${day}</strong></div><div><h3>${activeProperty().name}</h3><p>${booking?.time || '11:00 AM'} - ${activeProperty().nearby}</p><p style="margin-top:8px;font-size:12px;color:${state.activeRental.visitVerified ? '#2f7a55' : '#6b7280'};line-height:1.55">${state.activeRental.visitVerified ? 'Physical presence confirmed. Your Rs 500 Fair Visit Token is now unlocked (credited toward your deposit or refunded if you pass).' : 'Scan the door QR at the property to unlock your Rs 500 visit token outcome.'}</p></div></div>${next}</div>`;
}

function paymentTimeline() {
  return `<div class="payment-list">
    <div class="payment-item"><span class="payment-icon">${icon('calendar')}</span><div><strong>Visit token</strong><small>No-show: 50% landlord / 50% student refund</small></div><span>Rs 500</span></div>
    <div class="payment-item"><span class="payment-icon">${icon('lock')}</span><div><strong>Security deposit</strong><small>${state.activeRental.escrowReleased ? 'Released after verification' : 'Held in demo escrow'}</small></div><span>${money(activeProperty().deposit)}</span></div>
    <div class="payment-item"><span class="payment-icon">${icon('home')}</span><div><strong>First month rent</strong><small>${state.activeRental.visitVerified ? 'Ready for move-in checkpoint' : 'Unlocks after visit verification'}</small></div><span>${money(activeProperty().rent)}</span></div>
  </div>`;
}

function dashboardRentals() {
  const property = activeProperty();
  const saved = state.saved.map(getProperty);
  return `<div class="dash-grid"><article class="panel"><div class="panel-heading"><h2>Current rental</h2><span class="status-pill ${state.activeRental.escrowReleased ? '' : 'amber'}">${state.activeRental.escrowReleased ? 'Active' : 'Pre-move-in'}</span></div><div class="active-rental"><img src="${property.image}" alt="${property.name}" /><div>${verifiedBadge()}<h3>${property.name}</h3><p>${icon('pin')} ${property.location}</p><div class="signal-row"><span class="signal-tag ${property.municipalRegistered ? 'mcd' : 'informal'}">${property.municipalStatus}</span></div><div class="protection-progress"><div class="progress-label"><span>Protection status</span><strong>${dashProgress()}%</strong></div><div class="progress-bar"><span style="width:${dashProgress()}%"></span></div></div></div></div></article><article class="panel"><div class="panel-heading"><h2>Rental summary</h2></div><div class="payment-list"><div class="payment-item"><span class="payment-icon">${icon('wallet')}</span><div><strong>Monthly rent</strong><small>${rentDeltaLabel(property)}</small></div><span>${money(property.rent)}</span></div><div class="payment-item"><span class="payment-icon">${icon('lock')}</span><div><strong>Deposit</strong><small>${state.activeRental.escrowReleased ? 'Released' : 'In demo escrow'}</small></div><span>${money(property.deposit)}</span></div><div class="payment-item"><span class="payment-icon">${icon('calendar')}</span><div><strong>Move-in</strong><small>${state.activeRental.visitVerified ? 'Visit verified' : 'After visit verification'}</small></div><span>${state.activeRental.escrowReleased ? 'Approved' : 'Pending'}</span></div></div></article></div>
    <article class="panel"><div class="panel-heading"><h2>Saved homes</h2><a href="#listings">Find more ${icon('arrow')}</a></div>${saved.length ? `<div class="property-grid" style="grid-template-columns:repeat(2,1fr)">${saved.map(propertyCard).join('')}</div>` : `<div class="empty-state">${icon('heart')}<h3>No saved homes yet</h3><p>Save a property to compare it here.</p></div>`}</article>`;
}

function dashboardVisits() {
  const active = activeBooking();
  const upcoming = active ? `${visitCard(active)}<div class="booking-summary"><div><span>Booking ID</span><strong>${active.id}</strong></div><div><span>Status</span><strong>${state.activeRental.visitVerified ? 'Visit verified' : 'Token received (demo)'}</strong></div><div><span>Check-in code</span><strong>${activeProperty().id.toUpperCase()}-GATE</strong></div></div>` : `<div class="empty-state">${icon('calendar')}<h3>No upcoming visits</h3><p>Book a visit from a listing to see it here.</p><a class="btn btn-primary btn-sm" href="#listings">Find a stay</a></div>`;
  return `<div class="dash-grid"><article class="panel"><div class="panel-heading"><h2>Upcoming visit</h2>${active ? `<span class="status-pill ${state.activeRental.visitVerified ? '' : 'violet'}">${state.activeRental.visitVerified ? 'Verified' : 'Scheduled'}</span>` : ''}</div>${upcoming}</article>
    <article class="panel"><div class="panel-heading"><h2>Visit history</h2><span class="status-pill violet">${state.bookings.length} ${state.bookings.length === 1 ? 'visit' : 'visits'}</span></div>${state.bookings.length ? `<table class="dash-table"><thead><tr><th>Property</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>${state.bookings.map((booking) => {
      const prop = getProperty(booking.propertyId);
      const isCurrent = booking.propertyId === state.activeRental.propertyId;
      const isVerified = isCurrent ? state.activeRental.visitVerified : booking.status === 'Verified';
      return `<tr><td><div class="table-property"><img src="${prop.image}" alt="" /><div><strong>${prop.name}</strong><small>${booking.id} &middot; ${booking.time}</small></div></div></td><td>${formatDate(booking.date)}</td><td><span class="status-pill ${isVerified ? '' : 'amber'}">${isVerified ? 'Verified' : 'Scheduled'}</span></td><td>${isCurrent ? `<button class="btn btn-light btn-sm" data-action="view-qr">${icon('qr')} Gate pass</button>` : `<button class="btn btn-light btn-sm" data-action="select-booking" data-id="${booking.propertyId}">Inspect</button>`}</td></tr>`;
    }).join('')}</tbody></table>` : `<div class="empty-state">${icon('clock')}<h3>No visits yet</h3><p>Your visit history will appear here.</p></div>`}</article>`;
}

function qrPanelContent() {
  const verified = state.activeRental.visitVerified;
  const nextBtn = verified
    ? `<div class="form-actions" style="margin-top:14px"><button class="btn btn-primary btn-block" data-action="dash-tab" data-tab="payments">Proceed to Move-in Escrow ${icon('arrow')}</button></div>`
    : `<div class="form-actions" style="margin-top:14px"><button class="btn btn-primary btn-block" data-action="verify-visit">Simulate door scan</button></div>`;
  return `${verified ? '<span class="status-pill">Door QR verified - 11.4m</span>' : '<span class="status-pill violet">Demo QR preview</span>'}<div class="qr-frame">${qrSvg(activeProperty().id)}</div><h3>Property gate pass</h3><p>${verified ? 'Physical presence confirmed. Your Rs 500 Fair Visit Token is now unlocked (credited toward your deposit or refunded if you pass).' : 'In the live app, scanning this at the property door within 15 metres confirms a real visit.'}</p>${nextBtn}`;
}

function dashboardPayments() {
  return `<div class="dash-grid"><article class="panel"><div class="panel-heading"><h2>Payment checkpoints</h2><span class="status-pill violet">Simulated</span></div>${paymentTimeline()}<div class="booking-summary" style="margin-bottom:0"><div><span>Total protected</span><strong>${money(activeProperty().deposit)}</strong></div><div><span>Payment partner</span><strong>Licensed PA - proposed</strong></div><div><span>Release condition</span><strong>${state.activeRental.visitVerified ? 'Visit verified - eligible' : 'Complete visit verification'}</strong></div></div></article><article class="panel"><div class="panel-heading"><h2>Escrow control</h2></div><div style="padding:10px 0 4px"><span class="status-pill ${state.activeRental.escrowReleased ? '' : 'amber'}">${state.activeRental.escrowReleased ? 'Released' : 'Held securely'}</span><h2 style="font-size:34px;letter-spacing:-1.2px;margin:16px 0 6px">${money(activeProperty().deposit)}</h2><p style="color:var(--muted);font-size:12px;line-height:1.7">${state.activeRental.escrowReleased ? 'The simulated deposit has been released after all demo checkpoints were completed.' : state.activeRental.visitVerified ? 'The visit is verified. You can now simulate the final escrow release.' : 'The deposit remains controlled until the property visit is verified. Complete the demo visit to unlock release.'}</p><button class="btn ${state.activeRental.escrowReleased ? 'btn-success' : 'btn-primary'} btn-block" style="margin-top:20px" data-action="release-escrow" ${!state.activeRental.visitVerified || state.activeRental.escrowReleased ? 'disabled' : ''}>${icon(state.activeRental.escrowReleased ? 'check' : 'lock')} ${state.activeRental.escrowReleased ? 'Escrow released' : 'Simulate escrow release'}</button></div></article></div>
    <article class="panel"><div class="panel-heading"><h2>Transaction ledger</h2><button data-action="download-ledger">${icon('download')} Export demo CSV</button></div><table class="dash-table"><thead><tr><th>Reference</th><th>Purpose</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr><td>TOK-500-2048</td><td>Visit token</td><td>Rs 500</td><td><span class="status-pill">Held</span></td></tr><tr><td>ESC-11200-2048</td><td>Security deposit</td><td>${money(activeProperty().deposit)}</td><td><span class="status-pill ${state.activeRental.escrowReleased ? '' : 'amber'}">${state.activeRental.escrowReleased ? 'Released' : 'In escrow'}</span></td></tr><tr><td>RENT-11200-2048</td><td>First month rent</td><td>${money(activeProperty().rent)}</td><td><span class="status-pill violet">${state.activeRental.visitVerified ? 'Ready' : 'Locked'}</span></td></tr></tbody></table></article>`;
}

function dashboardDisputes() {
  return `<article class="panel" style="margin-bottom:18px"><div class="panel-heading"><div><h2>Need help with a rental?</h2><p style="color:var(--muted);font-size:12px;margin:5px 0 0">Create a structured record with the property, issue, and available evidence.</p></div><button class="btn btn-primary btn-sm" data-action="new-dispute">${icon('alert')} New dispute</button></div></article>
    <article class="panel"><div class="panel-heading"><h2>Your disputes</h2><span class="status-pill amber">${state.disputes.filter((item) => item.status === 'Under review').length} open</span></div>${state.disputes.length ? `<table class="dash-table"><thead><tr><th>Case</th><th>Property</th><th>Issue</th><th>Status</th></tr></thead><tbody>${state.disputes.map((dispute) => `<tr><td><strong>${dispute.id}</strong><br /><small style="color:var(--muted)">${dispute.created}</small></td><td>${getProperty(dispute.propertyId).name}</td><td>${escapeHtml(dispute.issue)}</td><td><span class="status-pill ${dispute.status === 'Resolved' ? '' : 'amber'}">${dispute.status}</span></td></tr>`).join('')}</tbody></table>` : `<div class="empty-state">${icon('shield')}<h3>No open disputes</h3><p>Your rental record is clear.</p></div>`}</article>
    <article class="panel" style="margin-top:18px"><div class="panel-heading"><h2>Evidence checklist</h2><button data-action="dash-tab" data-tab="recovery">Open UTR extractor ${icon('arrow')}</button></div><div class="detail-grid" style="grid-template-columns:repeat(3,1fr)"><div><span class="status-pill">Available</span><h3 style="font-size:13px;margin:12px 0 6px">Booking record</h3><p style="color:var(--muted);font-size:12px;line-height:1.6">Visit slot, property, and token status.</p></div><div><span class="status-pill ${state.activeRental.visitVerified ? '' : 'amber'}">${state.activeRental.visitVerified ? 'Available' : 'Pending visit'}</span><h3 style="font-size:13px;margin:12px 0 6px">Visit evidence</h3><p style="color:var(--muted);font-size:12px;line-height:1.6">QR, 15m proximity, and timestamp.</p></div><div><span class="status-pill">Available</span><h3 style="font-size:13px;margin:12px 0 6px">Payment ledger</h3><p style="color:var(--muted);font-size:12px;line-height:1.6">UTR references and escrow states.</p></div></div></article>`;
}

function dashboardRecovery() {
  const parsed = parseRecoverySms(state.recoverySms);
  const packet = build1930Packet(state.recoverySms);
  return `
    <div class="dash-grid">
      <article class="panel">
        <div class="panel-heading"><h2>Paste bank or UPI alert SMS</h2><button data-action="load-sample-sms">Load sample scam SMS</button></div>
        <p style="color:var(--muted);font-size:12px;line-height:1.65;margin:0 0 12px">Victim freeze rates drop sharply after the 60-120 minute Golden Hour. Paste any transaction SMS below to extract the 12-digit UTR locally in your browser.</p>
        <div class="form-field">
          <label for="recoverySmsInput">Transaction SMS / Alert text</label>
          <textarea id="recoverySmsInput" data-recovery-sms style="min-height:130px" placeholder="Paste bank or UPI debit SMS containing 12-digit UTR / Ref No...">${escapeHtml(state.recoverySms)}</textarea>
        </div>
        <div class="form-actions" style="margin-top:12px">
          <button class="btn btn-light btn-sm" data-action="clear-sms">Clear text</button>
          <button class="btn btn-primary btn-sm" data-action="copy-packet">${icon('copy')} Copy 1930 packet</button>
        </div>
      </article>
      <article class="panel">
        <div class="panel-heading"><h2>Extracted fields</h2><span id="recStatus" class="status-pill ${parsed.hasUtr ? '' : 'amber'}">${parsed.hasUtr ? '12-digit UTR found' : 'Waiting for UTR'}</span></div>
        <div class="recovery-output" id="recoveryOutput">
          <div class="recovery-kv">
            <div><span>12-Digit UTR</span><strong id="recUtr">${escapeHtml(parsed.utr)}</strong></div>
            <div><span>Amount</span><strong id="recAmount">${escapeHtml(parsed.amount)}</strong></div>
            <div><span>Payee VPA</span><strong id="recVpa">${escapeHtml(parsed.vpa)}</strong></div>
            <div><span>Date</span><strong id="recDate">${escapeHtml(parsed.date)}</strong></div>
          </div>
          <pre class="packet-preview" id="recPacket">${escapeHtml(packet)}</pre>
          <button class="btn btn-light btn-block btn-sm" data-action="download-packet">${icon('download')} Download 1930 evidence (.txt)</button>
        </div>
      </article>
    </div>`;
}

function updateRecoveryOutput() {
  const parsed = parseRecoverySms(state.recoverySms);
  const packet = build1930Packet(state.recoverySms);
  const statusEl = $('#recStatus');
  if (statusEl) {
    statusEl.className = `status-pill ${parsed.hasUtr ? '' : 'amber'}`;
    statusEl.textContent = parsed.hasUtr ? '12-digit UTR found' : 'Waiting for UTR';
  }
  if ($('#recUtr')) $('#recUtr').textContent = parsed.utr;
  if ($('#recAmount')) $('#recAmount').textContent = parsed.amount;
  if ($('#recVpa')) $('#recVpa').textContent = parsed.vpa;
  if ($('#recDate')) $('#recDate').textContent = parsed.date;
  if ($('#recPacket')) $('#recPacket').textContent = packet;
}




function openSignIn(force=true) {
  openModal(`<div class="modal-body" style="padding:28px">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px">
      <span class="brand-mark" style="width:44px;height:44px;flex:0 0 44px"><svg><use href="#i-shield"/></svg></span>
      <div>
        <p style="margin:0 0 4px;font-size:11px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:var(--accent)">RentShield</p>
        <h2 style="font-size:24px;margin:0;letter-spacing:-.7px;line-height:1.1">Sign in to continue</h2>
        <p style="color:var(--muted);font-size:13px;margin:6px 0 0;line-height:1.5">Enter your details to book, save, and track visits.</p>
      </div>
    </div>
    <form id="signInForm">
      <div class="form-grid" style="grid-template-columns:1fr;gap:12px">
        <div class="form-field">
          <label for="signName">Full name <span style="color:#d45a4a">*</span></label>
          <input id="signName" required placeholder="Your full name" autocomplete="name" />
        </div>
        <div class="form-field">
          <label for="signPhone">Phone number <span style="color:#d45a4a">*</span></label>
          <input id="signPhone" required type="tel" inputmode="numeric" placeholder="10-digit mobile number" pattern="[0-9]{10}" maxlength="10" autocomplete="tel" />
        </div>
        <div class="form-field">
          <label for="signCollege">College name <span style="color:var(--muted);font-weight:600">(optional)</span></label>
          <input id="signCollege" placeholder="Your college name" autocomplete="organization" />
        </div>
      </div>
      <div class="form-actions" style="margin-top:18px">
        <button class="btn btn-primary btn-block" type="submit">Continue <svg><use href="#i-arrow"/></svg></button>
      </div>
      ${force ? '' : '<button class="btn btn-light btn-block" type="button" data-action="continue-guest" style="margin-top:10px">Browse as guest</button>'}
      <p style="color:var(--muted);font-size:11px;line-height:1.6;margin:12px 0 0;text-align:center">Demo notice: your name/phone (and reports/bookings you submit) are saved to this browser and a demo database for tracking. Don&rsquo;t enter real payment details.</p>
    </form>
  </div>`, true);
  const overlay = document.querySelector('.modal-overlay');
  if (overlay && force) overlay.dataset.locked = '1';
  const closeBtn = document.querySelector('.modal-close');
  if (closeBtn && force) closeBtn.style.display = 'none';
}

function requireAuth() {
  const u = getUser();
  if (u) return true;
  openSignIn(true);
  return false;
}

function syncHeaderAvatar() {
  const u = getUser();
  const name = u ? initials(u.name) : 'U';
  const el = document.getElementById('headerAvatar') || document.querySelector('.header-actions .avatar[data-action="open-profile"]');
  if (el) el.textContent = name;
}
function renderRoute() {
  const route = currentRoute();
  syncHeaderAvatar();
  if (!getUser() && !isGuest()) { openSignIn(false); }
  if (route === 'dashboard' && !getUser()) { location.hash = 'home'; openSignIn(false); return; }
  const view = $('#view');
  const renderers = { home: renderHome, listings: renderListings, how: renderHow, landlords: renderLandlords, safety: renderSafety, dashboard: renderDashboard };
  view.innerHTML = (renderers[route] || renderHome)();
  $$('.main-nav a').forEach((link) => link.classList.toggle('active', link.dataset.nav === route));
  const titles = { home: 'Student stays, minus the risk', listings: 'Find a verified stay', how: 'How protection works', landlords: 'List your property', safety: 'Trust & safety', dashboard: 'Your RentShield dashboard' };
  document.title = `RentShield - ${titles[route] || titles.home}`;
  $('#mainNav').classList.remove('open');
  if (window.__pendingSafety && route === 'safety') {
    const t = window.__pendingSafety;
    setTimeout(() => {
      const el = document.getElementById('safety-' + t);
      if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
      window.__pendingSafety = null;
    }, 60);
  }
}

function updateHomeGrid() {
  const grid = $('#homeGrid');
  if (!grid) return;
  grid.innerHTML = filteredHomeProperties().map(propertyCard).join('');
  $$('#homeFilters .filter-chip').forEach((chip) => chip.classList.toggle('active', chip.dataset.filter === state.homeFilter));
}

function openModal(content, small = false) {
  $('#modalRoot').innerHTML = `<div class="modal-overlay"><div class="modal ${small ? 'modal-sm' : ''}" role="dialog" aria-modal="true">${content}</div></div>`;
  document.body.classList.add('modal-open');
}
function closeModal() {
  $('#modalRoot').innerHTML = '';
  document.body.classList.remove('modal-open');
}


function stars(n){ return '<span style="color:#f2a93b;letter-spacing:1px">' + '&#9733;'.repeat(n) + '<span style="color:#d7dbe3">' + '&#9734;'.repeat(5-n) + '</span></span>'; }
function reviewsBlock(propertyId){
  const list = propertyReviews(propertyId);
  const can = hasVerifiedStay(propertyId) && !userReviewed(propertyId);
  const items = list.length ? list.map(r => `
    <div style="padding:12px 0;border-bottom:1px solid var(--line)">
      <div style="display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:4px">
        <strong style="font-size:13px">${esc(r.name||'Guest')}</strong>
        <span style="font-size:11px;color:var(--muted)">${esc(r.date||'')}</span>
      </div>
      <div style="margin-bottom:6px">${stars(Number(r.rating)||5)} <span style="font-size:11px;color:#3a9d6a;font-weight:700;margin-left:6px">&#10003; Verified stay</span></div>
      <p style="margin:0;font-size:13px;color:var(--muted);line-height:1.6">${esc(r.text||'')}</p>
    </div>`).join('') : '<p style="color:var(--muted);font-size:13px;margin:0">No verified-stay reviews yet.</p>';
  const form = can ? `
    <form data-form="review" data-id="${propertyId}" style="margin-top:14px;display:grid;gap:10px">
      <div class="form-field"><label for="reviewRating">Your rating</label>
        <select id="reviewRating" name="rating"><option value="5">5 - Excellent</option><option value="4">4 - Good</option><option value="3">3 - Okay</option><option value="2">2 - Poor</option><option value="1">1 - Bad</option></select>
      </div>
      <div class="form-field"><label for="reviewText">Your review</label>
        <textarea id="reviewText" name="text" placeholder="How was your verified stay/visit?" required style="min-height:80px"></textarea>
      </div>
      <button class="btn btn-primary" type="submit">Post verified review ${icon('arrow')}</button>
    </form>` : (hasVerifiedStay(propertyId) ? '<p style="color:#3a9d6a;font-size:12px;margin-top:12px;font-weight:700">You already reviewed this stay.</p>' : '<p style="color:var(--muted);font-size:12px;margin-top:12px">Only tenants who completed move-in can review.</p>');
  return `<div class="modal-section"><h3>Verified-stay reviews (${list.length})</h3>${items}${form}</div>`;
}
function openProperty(id) {
  const property = getProperty(id);
  const saved = state.saved.includes(id);
  openModal(`
    <button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button>
    <div class="modal-hero"><img src="${property.image}" alt="${property.name}" />${verifiedBadge()}</div>
    <div class="modal-body">
      <div class="modal-title-row"><div><h2>${property.name}</h2><p>${icon('pin')} ${property.location} - ${property.nearby}</p></div><div class="modal-price"><strong>${money(property.rent)}</strong><small>per month - ${money(property.deposit)} deposit</small></div></div>
      <div class="modal-section"><h3>About this stay</h3><p>${property.description}</p></div>
      <div class="modal-section"><h3>What is included</h3><div class="modal-amenities">${property.amenities.map((item) => `<span>${icon(item === 'Wi-Fi' ? 'wifi' : item === 'Meals' ? 'meal' : item === 'AC' ? 'snow' : item === 'Study desk' ? 'grid' : 'check')} ${item}</span>`).join('')}</div></div>
      <div class="modal-section"><h3>Listing Shield inspection</h3><div class="protection-checks">
        <div>${icon('check-circle')} <span><strong>Photo check:</strong> ${property.pHashCheck}</span></div>
        <div>${icon('check-circle')} <span><strong>Rent check:</strong> ${rentDeltaLabel(property)} (${money(property.localityMedian)})</span></div>
        <div>${icon('check-circle')} <span><strong>Municipal badge:</strong> ${property.municipalStatus}</span></div>
        <div>${icon('check-circle')} <span><strong>Risk score:</strong> ${property.risk} / 100 - Sample: KYC check</span></div>
        <div>${icon('check-circle')} <span><strong>Token policy:</strong> Rs 500 token (no-show: 50% landlord / 50% student refund)</span></div>
        <div>${icon('check-circle')} <span><strong>Arrival rule:</strong> Door QR + 15m proximity gate</span></div>
      </div></div>
      ${reviewsBlock(property.id)}
      <div class="modal-footer"><div><strong>${property.available}</strong><small>Visit token: Rs 500 (fair no-show split)</small></div><div style="display:flex;gap:8px"><button class="btn btn-light" data-action="save" data-id="${property.id}">${icon('heart')} ${saved ? 'Saved' : 'Save'}</button><button class="btn btn-primary" data-action="book-visit" data-id="${property.id}">Book a visit ${icon('arrow')}</button></div></div>
    </div>`);
}

function openBooking(id) {
  const property = getProperty(id);
  const existing = state.bookings.find((booking) => booking.propertyId === id);
  if (existing) {
    state.activeRental.propertyId = id;
    persist();
    closeModal();
    toast('Switched to your existing demo visit for this stay.');
    location.hash = 'dashboard';
    return;
  }
  openModal(`
    <button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button>
    <div class="modal-body" style="padding:28px">
      <span class="eyebrow">Book a protected visit</span><h2 style="font-size:24px;letter-spacing:-.8px;margin:10px 0 8px">See the room. Keep control.</h2><p style="color:var(--muted);font-size:13px;line-height:1.65;margin:0">Choose a slot for ${property.name}. This demo simulates a Rs 500 visit token. If you don't show up, 50% goes to the landlord and 50% is refunded to you.</p>
      <div class="booking-summary"><div><span>Property</span><strong>${property.name}</strong></div><div><span>Monthly rent</span><strong>${money(property.rent)}</strong></div><div><span>Visit token</span><strong>Rs 500 (50/50 no-show split)</strong></div></div>
      <form data-form="booking" data-id="${id}"><div class="form-grid"><div class="form-field"><label for="visitDate">Visit date</label><input id="visitDate" name="date" type="date" min="${todayISO()}" value="${daysFromNowISO(2)}" required /></div><div class="form-field"><label for="visitTime">Time slot</label><select id="visitTime" name="time"><option>10:00 AM</option><option>11:00 AM</option><option>12:30 PM</option><option>03:00 PM</option><option>05:30 PM</option></select></div></div><div class="form-actions"><button type="button" class="btn btn-light" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Confirm demo visit ${icon('arrow')}</button></div></form>
    </div>`, true);
}

function openBookingSuccess(booking) {
  const property = getProperty(booking.propertyId);
  openModal(`<button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button><div class="modal-body" style="padding:32px;text-align:center"><span class="brand-mark" style="width:54px;height:54px;border-radius:16px;margin:0 auto 16px">${icon('check')}</span><h2 style="font-size:24px;letter-spacing:-.7px;margin:0 0 8px">Your visit is protected.</h2><p style="color:var(--muted);font-size:13px;line-height:1.65;margin:0 auto 18px;max-width:340px">${property.name}<br />${formatDate(booking.date)} at ${booking.time}</p><div class="booking-summary" style="text-align:left"><div><span>Booking reference</span><strong>${booking.id}</strong></div><div><span>Visit token</span><strong>Rs 500 held (50/50 no-show split)</strong></div><div><span>Next step</span><strong>Door QR + 15m check</strong></div></div><button class="btn btn-primary btn-block" data-action="go-dashboard">Open my dashboard ${icon('arrow')}</button></div>`, true);
}

function openQR() {
  openModal(`<button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button><div class="modal-body qr-panel" style="padding:32px">${qrPanelContent()}</div>`, true);
}

function qrSvg(seed) {
  let value = [...seed].reduce((acc, char) => acc + char.charCodeAt(0), 71);
  const random = () => { value = (value * 9301 + 49297) % 233280; return value / 233280; };
  const size = 21;
  let cells = '';
  const inFinder = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (inFinder(x, y)) continue;
      if (random() > 0.53) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  }
  const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="white"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg viewBox="-2 -2 25 25" aria-label="Demo QR code" role="img"><rect x="-2" y="-2" width="25" height="25" fill="white"/><g fill="#181a1f">${cells}${finder(0,0)}${finder(14,0)}${finder(0,14)}</g></svg>`;
}

function openReport() {
  openModal(`<button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button><div class="modal-body" style="padding:28px"><span class="eyebrow">Trust & safety</span><h2 style="font-size:24px;letter-spacing:-.8px;margin:10px 0 8px">Report a suspicious listing</h2><p style="color:var(--muted);font-size:13px;line-height:1.65;margin:0 0 18px">Tell us what looked wrong. Your report is saved for review in this demo (browser + demo database).</p><form data-form="report"><div class="form-grid"><div class="form-field full"><label for="reportProperty">Property</label><select id="reportProperty" name="property">${properties.map((property) => `<option value="${property.id}">${property.name}</option>`).join('')}</select></div><div class="form-field full"><label for="reportIssue">What happened?</label><select id="reportIssue" name="issue"><option>Advance payment requested</option><option>Photos look reused</option><option>Address does not match</option><option>Ownership seems unclear</option><option>Other concern</option></select></div><div class="form-field full"><label for="reportDetails">Details</label><textarea id="reportDetails" name="details" placeholder="Share what you saw, when it happened, and any reference numbers." required></textarea></div></div><div class="form-actions"><button type="button" class="btn btn-light" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Submit demo report ${icon('arrow')}</button></div></form></div>`, true);
}

function openDispute() {
  openModal(`<button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button><div class="modal-body" style="padding:28px"><span class="eyebrow">Dispute centre</span><h2 style="font-size:24px;letter-spacing:-.8px;margin:10px 0 8px">Create a structured case</h2><p style="color:var(--muted);font-size:13px;line-height:1.65;margin:0 0 18px">Capture the issue while the details are fresh. Your case is saved for this demo (browser + demo database).</p><form data-form="dispute"><div class="form-grid"><div class="form-field full"><label for="disputeProperty">Property</label><select id="disputeProperty" name="property">${properties.map((property) => `<option value="${property.id}" ${property.id === state.activeRental.propertyId ? 'selected' : ''}>${property.name}</option>`).join('')}</select></div><div class="form-field full"><label for="disputeIssue">Issue</label><select id="disputeIssue" name="issue"><option>Deposit not reflected</option><option>Room differs from listing</option><option>Owner requested direct payment</option><option>Refund not received</option><option>Other rental issue</option></select></div><div class="form-field full"><label for="disputeDetails">What should we know?</label><textarea id="disputeDetails" name="details" placeholder="Include dates, amounts, UTR references, and what was agreed." required></textarea></div></div><div class="form-actions"><button type="button" class="btn btn-light" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Create demo case ${icon('arrow')}</button></div></form></div>`, true);
}

function openReleaseConfirm() {
  openModal(`<button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button><div class="modal-body" style="padding:28px"><span class="brand-mark" style="margin-bottom:16px">${icon('lock')}</span><h2 style="font-size:23px;letter-spacing:-.7px;margin:0 0 8px">Release the simulated escrow?</h2><p style="color:var(--muted);font-size:13px;line-height:1.65;margin:0">The visit for ${activeProperty().name} is verified. This action will mark ${money(activeProperty().deposit)} as released in the demo ledger.</p><div class="booking-summary"><div><span>Property</span><strong>${activeProperty().name}</strong></div><div><span>Deposit</span><strong>${money(activeProperty().deposit)}</strong></div><div><span>Visit status</span><strong>Verified (11.4m check)</strong></div></div><div class="form-actions"><button class="btn btn-light" data-action="close-modal">Keep held</button><button class="btn btn-primary" data-action="confirm-release">Confirm demo release ${icon('check')}</button></div></div>`, true);
}

function openResetConfirm() {
  openModal(`<button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button><div class="modal-body" style="padding:28px"><h2 style="font-size:23px;letter-spacing:-.7px;margin:0 0 8px">Reset the demo?</h2><p style="color:var(--muted);font-size:13px;line-height:1.65;margin:0">This clears saved homes, demo bookings, disputes, and verification progress stored in this browser.</p><div class="form-actions"><button class="btn btn-light" data-action="close-modal">Cancel</button><button class="btn btn-danger" data-action="confirm-reset">Reset demo</button></div></div>`, true);
}

function openGuestProfile() {
  openModal(`<button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button><div class="modal-body" style="padding:28px"><div style="display:flex;align-items:center;gap:14px;margin-bottom:18px"><span class="avatar" style="width:54px;height:54px;font-size:16px">G</span><div><h2 style="font-size:20px;margin:0 0 3px;letter-spacing:-.5px">Guest mode</h2><p style="color:var(--muted);font-size:12px;margin:0">Sign in to save bookings, reports, and your dashboard.</p></div></div><div class="form-actions"><button class="btn btn-primary" data-action="open-signin">Sign in</button><button class="btn btn-light" data-action="close-modal">Keep browsing</button></div></div>`, true);
}

function openProfile() {
  const u = getUser() || { name: 'Guest', phone: '', college: '' };
  openModal(`<button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button><div class="modal-body" style="padding:28px"><div style="display:flex;align-items:center;gap:14px;margin-bottom:20px"><span class="avatar" style="width:54px;height:54px;font-size:16px">${esc(initials(u.name))}</span><div><h2 style="font-size:20px;margin:0 0 3px;letter-spacing:-.5px">${esc(u.name)}</h2><p style="color:var(--muted);font-size:12px;margin:0">${esc(u.phone)}${u.college ? ' | ' + esc(u.college) : ''}</p></div></div><div class="booking-summary"><div><span>Saved homes</span><strong>${state.saved.length}</strong></div><div><span>Demo bookings</span><strong>${state.bookings.length}</strong></div><div><span>Protection status</span><strong>${dashProgress()}%</strong></div></div><div class="form-actions" style="margin-top:14px"><button class="btn btn-light" data-action="reset-demo">Reset demo data</button><button class="btn btn-danger" data-action="logout">Log out</button></div></div>`, true);
}

function toast(message) {
  const item = document.createElement('div');
  item.className = 'toast';
  item.innerHTML = `${icon('check-circle')}<span>${escapeHtml(message)}</span>`;
  $('#toastRoot').appendChild(item);
  setTimeout(() => { item.style.opacity = '0'; item.style.transform = 'translateY(-6px)'; item.style.transition = '.22s'; setTimeout(() => item.remove(), 240); }, 3200);
}

function downloadFile(name, content, type = 'text/plain') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.addEventListener('click', (event) => {
  const safetyEl = event.target.closest('[data-safety]');
  if (safetyEl) {
    event.preventDefault();
    const safetyTarget = safetyEl.dataset.safety;
    window.__pendingSafety = safetyTarget;
    const go = () => {
      const el = document.getElementById('safety-' + safetyTarget);
      if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
      window.__pendingSafety = null;
    };
    if (currentRoute() !== 'safety') { location.hash = 'safety'; setTimeout(go, 220); } else { go(); }
    return;
  }
  const actionEl = event.target.closest('[data-action]');
  if (!actionEl) {
    if (event.target.classList.contains('modal-overlay')) { if (event.target.dataset.locked !== '1') closeModal(); }
    return;
  }
  const action = actionEl.dataset.action;
  if (action === 'check-scam-message') { const t = document.getElementById('scamMessage'); renderScamResult(t ? t.value : ''); }
  if (action === 'fill-scam-sample') { const t = document.getElementById('scamMessage'); if (t) { t.value = 'Urgent! Single AC room near campus Rs 4500 all inclusive. Owner out of station, no visit before booking. Pay Rs 2000 token on GPay now, 3 students waiting.'; renderScamResult(t.value); } }
  if (action === 'go-recovery') { state.dashTab = 'recovery'; if (currentRoute()==='dashboard') { renderRoute(); window.scrollTo({top:0,behavior:'smooth'}); } else { location.hash = 'dashboard'; } }
  if (action === 'toggle-menu') $('#mainNav').classList.toggle('open');
  if (action === 'close-modal') { const ov = document.querySelector('.modal-overlay'); if (ov && ov.dataset.locked === '1') return; closeModal(); }
  if (action === 'continue-guest') { setGuest(); const ov=document.querySelector('.modal-overlay'); if(ov) ov.dataset.locked='0'; closeModal(); toast('Browsing as guest. Sign in when you want to book.'); }
  if (action === 'open-signin') { closeModal(); openSignIn(false); return; }
  if (action === 'logout') { clearUser(); clearGuest(); state = loadState(); closeModal(); toast('Logged out.'); renderRoute(); openSignIn(false); }
  if (action === 'open-profile' && !getUser()) { openGuestProfile(); return; }
  const needsAuth = ['book-visit','open-profile','go-dashboard','view-qr','report-listing','new-dispute','verify-visit','release-escrow','confirm-release'].includes(action);
  if (needsAuth && !getUser()) { openSignIn(false); toast('Please sign in to continue.'); return; }
  if (action === 'save') {
    const id = actionEl.dataset.id;
    const exists = state.saved.includes(id);
    state.saved = exists ? state.saved.filter((item) => item !== id) : [...state.saved, id];
    persist();
    $$(`[data-action="save"][data-id="${id}"]`).forEach((button) => {
      button.classList.toggle('saved', !exists);
      button.setAttribute('aria-label', !exists ? 'Remove from saved' : 'Save property');
      button.innerHTML = button.classList.contains('save-btn') ? icon('heart') : `${icon('heart')} ${exists ? 'Save' : 'Saved'}`;
    });
    toast(exists ? 'Removed from saved homes.' : 'Saved to your shortlist.');
  }
  if (action === 'view-property') openProperty(actionEl.dataset.id);
  if (action === 'book-visit') openBooking(actionEl.dataset.id);
  if (action === 'home-filter') { state.homeFilter = actionEl.dataset.filter; persist(); updateHomeGrid(); }
  if (action === 'listings-chip') { state.listings.chip = actionEl.dataset.chip; persist(); updateListingsResults(); }
  if (action === 'clear-listings') {
    state.listings = { query: '', budget: 'any', gender: 'any', sort: 'recommended', chip: 'all' };
    persist();
    renderRoute();
  }
  if (action === 'journey-step') { state.journeyStep = Number(actionEl.dataset.step); updateJourney(); }
  if (action === 'journey-next') { state.journeyStep = (state.journeyStep + 1) % journey.length; updateJourney(); }
  if (action === 'dash-tab') { if (!getUser()) { openSignIn(false); return; } state.dashTab = actionEl.dataset.tab; closeModal(); renderRoute(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  if (action === 'select-booking') {
    state.activeRental = { propertyId: actionEl.dataset.id, visitVerified: false, escrowReleased: false };
    persist();
    renderRoute();
    toast(`Active focus switched to ${getProperty(actionEl.dataset.id).name}.`);
  }
  if (action === 'verify-visit') {
    state.activeRental.visitVerified = true;
    const booking = activeBooking();
    if (booking) booking.status = 'Verified';
    persist();
    closeModal();
    renderRoute();
    toast('Demo visit verified (11.4m proximity). Escrow release unlocked.');
  }
  if (action === 'view-qr') openQR();
  if (action === 'go-dashboard') { closeModal(); state.dashTab = 'overview'; location.hash = 'dashboard'; }
  if (action === 'release-escrow') openReleaseConfirm();
  if (action === 'confirm-release') {
    state.activeRental.escrowReleased = true;
    const booking = activeBooking();
    if (booking) booking.movedIn = true;
    persist(); closeModal(); renderRoute(); toast('Demo escrow released. Rental journey complete.');
  }
  if (action === 'report-listing') { event.preventDefault(); openReport(); }
  if (action === 'new-dispute') openDispute();
  if (action === 'open-profile') openProfile();
  if (action === 'reset-demo') { state = clone(defaultState); persist(); closeModal(); renderRoute(); toast('Demo data reset.'); }
  if (action === 'confirm-reset') { state = clone(defaultState); persist(); closeModal(); renderRoute(); toast('Demo data reset.'); }
  if (action === 'load-sample-sms') {
    state.recoverySms = SAMPLE_SCAM_SMS;
    persist();
    if ($('#recoverySmsInput')) $('#recoverySmsInput').value = SAMPLE_SCAM_SMS;
    updateRecoveryOutput();
    toast('Sample scam alert loaded and UTR extracted.');
  }
  if (action === 'clear-sms') {
    state.recoverySms = '';
    persist();
    if ($('#recoverySmsInput')) $('#recoverySmsInput').value = '';
    updateRecoveryOutput();
  }
  if (action === 'copy-packet') {
    const packet = build1930Packet(state.recoverySms);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(packet).then(() => toast('1930 evidence packet copied.')).catch(() => toast('Packet ready - use Download if clipboard is blocked.'));
    } else {
      toast('Packet ready - use Download to save.');
    }
  }
  if (action === 'download-packet') {
    downloadFile('RentShield-1930-evidence-packet.txt', build1930Packet(state.recoverySms));
    toast('1930 evidence packet downloaded.');
  }
  if (action === 'download-pass') {
    const property = activeProperty();
    downloadFile(`RentShield-${property.id}-gate-pass.txt`, `RENTSHIELD DEMO GATE PASS\n\nProperty: ${property.name}\nAddress: ${property.location}\nBooking: ${activeBooking()?.id || 'N/A'}\nVisit: ${formatDate(activeBooking()?.date || daysFromNowISO(2))} at ${activeBooking()?.time || '11:00 AM'}\nStatus: ${state.activeRental.visitVerified ? 'Verified (11.4m proximity)' : 'Scheduled'}\n\nThis is a prototype document. No real verification or payment has occurred.\n`);
    toast('Demo gate pass downloaded.');
  }
  if (action === 'download-ledger') {
    const rows = [['Reference','Purpose','Amount','Status'],['TOK-500-2048','Visit token (50/50 no-show split)','500','Held'],['ESC-11200-2048','Security deposit',activeProperty().deposit,state.activeRental.escrowReleased ? 'Released' : 'In escrow'],['RENT-11200-2048','First month rent',activeProperty().rent,state.activeRental.visitVerified ? 'Ready' : 'Locked']];
    downloadFile('RentShield-demo-ledger.csv', rows.map((row) => row.join(',')).join('\n'), 'text/csv');
    toast('Demo ledger exported.');
  }
});

document.addEventListener('submit', (event) => {
  const form = event.target.closest('form[data-form]');
  if (!form) return;
  event.preventDefault();
  const data = new FormData(form);
  const type = form.dataset.form;
  if (type === 'home-search') {
    state.listings.query = String(data.get('query') || '').trim();
    state.listings.budget = String(data.get('budget') || 'any');
    state.listings.gender = String(data.get('gender') || 'any');
    persist();
    if (currentRoute() === 'listings') renderRoute(); else location.hash = 'listings';
  }
  if (type === 'booking') {
    const propertyId = form.dataset.id;
    const u = getUser() || {};
    const booking = { id: `VIS-${Math.floor(3000 + Math.random() * 6000)}`, propertyId, date: String(data.get('date')), time: String(data.get('time')), status: 'Visit scheduled', proximity: null };
    state.bookings.push(booking);
    state.activeRental = { propertyId, visitVerified: false, escrowReleased: false };
    persist();
    supabaseInsert('bookings', { booking_id: booking.id, property_id: propertyId, property_name: getProperty(propertyId).name, visit_date: booking.date, visit_time: booking.time, status: booking.status, user_name: u.name || null, user_phone: u.phone || null });
    openBookingSuccess(booking);
  }
  if (type === 'landlord') {
    if (!getUser()) { openSignIn(true); toast('Please sign in to submit a property profile.'); return; }
    const u = getUser() || {};
    const profile = {
      id: `LP-${Math.floor(1000 + Math.random()*9000)}`,
      owner: String(data.get('name')||'').trim(),
      property: String(data.get('property')||'').trim(),
      phone: String(data.get('phone')||'').trim(),
      city: String(data.get('city')||'').trim(),
      address: String(data.get('address')||'').trim(),
      type: String(data.get('type')||'').trim(),
      rent: String(data.get('rent')||'').trim(),
      status: 'Pending verification',
      created: new Date().toISOString().slice(0,10)
    };
    state.landlordProfiles.unshift(profile);
    persist();
    supabaseInsert('landlord_profiles', { profile_id: profile.id, owner_name: profile.owner, property_name: profile.property, phone: profile.phone, city: profile.city, address: profile.address, property_type: profile.type, monthly_rent: profile.rent, status: profile.status, user_phone: u.phone || null });
    form.reset();
    openModal(`<button class="modal-close" data-action="close-modal" aria-label="Close">${icon('close')}</button><div class="modal-body" style="padding:28px"><span class="brand-mark" style="width:52px;height:52px;margin-bottom:14px">${icon('check')}</span><h2 style="font-size:24px;letter-spacing:-.7px;margin:0 0 8px">Profile submitted.</h2><p style="color:var(--muted);font-size:13px;line-height:1.65;margin:0 0 16px">Your landlord profile was saved for review. We will verify details before listing goes live.</p><div class="booking-summary"><div><span>Profile ID</span><strong>${esc(profile.id)}</strong></div><div><span>Property</span><strong>${esc(profile.property)}</strong></div><div><span>Owner</span><strong>${esc(profile.owner)}</strong></div><div><span>City / Type</span><strong>${esc(profile.city)} / ${esc(profile.type)}</strong></div><div><span>Rent</span><strong>Rs.${esc(profile.rent)}/month</strong></div><div><span>Status</span><strong style="color:#c27a12">${esc(profile.status)}</strong></div></div><button class="btn btn-primary btn-block" data-action="close-modal">Done</button></div>`, true);
  }
  if (type === 'report') {
    const u = getUser() || {};
    const report = { propertyId: String(data.get('property')), issue: String(data.get('issue')), details: String(data.get('details')), created: new Date().toISOString() };
    state.reports.push(report);
    persist();
    supabaseInsert('reports', { property_id: report.propertyId, property_name: getProperty(report.propertyId).name, issue: report.issue, details: report.details, report_type: 'report', status: 'Submitted', user_name: u.name || null, user_phone: u.phone || null });
    closeModal(); toast('Report submitted.');
  }
  if (type === 'dispute') {
    const u = getUser() || {};
    const dispute = { id: `DSP-${Math.floor(1200 + Math.random() * 7000)}`, propertyId: String(data.get('property')), issue: String(data.get('issue')), details: String(data.get('details')), status: 'Under review', created: new Date().toISOString().slice(0,10) };
    state.disputes.unshift(dispute);
    persist();
    supabaseInsert('reports', { property_id: dispute.propertyId, property_name: getProperty(dispute.propertyId).name, issue: dispute.issue, details: dispute.details, report_type: 'dispute', status: dispute.status, case_id: dispute.id, user_name: u.name || null, user_phone: u.phone || null });
    closeModal(); state.dashTab = 'disputes'; renderRoute(); toast('Dispute case created.');
  }
  if (type === 'review') {
    const propertyId = form.dataset.id;
    const u = getUser() || {};
    if (!hasVerifiedStay(propertyId)) { toast('Only tenants who completed move-in can review.'); return; }
    if (userReviewed(propertyId)) { toast('You already reviewed this stay.'); return; }
    const review = { propertyId, name: u.name || 'Guest', phone: u.phone || '', rating: Math.min(5, Math.max(1, Number(data.get('rating') || 5))), text: String(data.get('text') || '').trim(), date: new Date().toISOString().slice(0,10), verified: true };
    if (!review.text) { toast('Write a short review.'); return; }
    state.reviews.push(review);
    persist();
    supabaseInsert('reviews', { property_id: propertyId, property_name: getProperty(propertyId).name, reviewer_name: review.name, reviewer_phone: review.phone, rating: review.rating, review_text: review.text, verified_stay: true });
    closeModal(); openProperty(propertyId); toast('Verified review posted.');
  }
});

document.addEventListener('input', (event) => {
  if (event.target.matches('[data-listings-query]')) {
    state.listings.query = event.target.value;
    persist(); updateListingsResults();
  }
  if (event.target.matches('[data-recovery-sms]')) {
    state.recoverySms = event.target.value;
    persist(); updateRecoveryOutput();
  }
});

document.addEventListener('submit', (event) => {
  if (event.target && event.target.id === 'signInForm') {
    event.preventDefault();
    const name = (document.getElementById('signName').value || '').trim();
    const phone = (document.getElementById('signPhone').value || '').trim();
    const college = (document.getElementById('signCollege').value || '').trim();
    if (!name || !/^[0-9]{10}$/.test(phone)) { toast('Enter a valid name and 10-digit number.'); return; }
    saveUser({ name, phone, college });
    state = loadState();
    persist();
    const ov = document.querySelector('.modal-overlay'); if (ov) ov.dataset.locked = '0';
    closeModal();
    syncHeaderAvatar();
    renderRoute();
    toast('Welcome, ' + name.split(/\s+/)[0] + '!');
  }
});

document.addEventListener('change', (event) => {
  const map = { '[data-listings-budget]': 'budget', '[data-listings-gender]': 'gender', '[data-listings-sort]': 'sort' };
  const selector = Object.keys(map).find((key) => event.target.matches(key));
  if (selector) { state.listings[map[selector]] = event.target.value; persist(); updateListingsResults(); }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') { const ov = document.querySelector('.modal-overlay'); if (!ov || ov.dataset.locked !== '1') closeModal(); $('#mainNav').classList.remove('open'); }
});

window.addEventListener('hashchange', () => { renderRoute(); window.scrollTo({ top: 0, behavior: 'instant' }); });
renderRoute();

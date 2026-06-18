let ipcRenderer = null
try {
  ipcRenderer = require('electron').ipcRenderer
} catch (e) {
  console.log('Running in browser, falling back to localStorage')
}

const ASSETS_DIR = './assets/'

const MOCK_DATA = {
  concerts: [
    {
      id: 'c1',
      title: '<나의 세기>',
      artist: '쏜애플 (Thornapple)',
      dates: ['2026-08-15', '2026-08-16'],
      location: '올림픽홀',
      posterUrl: ASSETS_DIR + 'media__1781767827729.png',
      description: '사이키델릭 록의 마술사 쏜애플. 날카로운 가시처럼 파고드는 섬세한 선율과 초현실적인 무대 연출을 경험하세요.',
      rating: 4.8,
      reviews: [
        { id: 'r1', stars: '★★★★★', text: '매번 레전드 갱신하는 쏜애플... 이번 세기 컨셉도 미쳤습니다.', author: 'rocker99', isMine: false }
      ]
    },
    {
      id: 'c2',
      title: 'Nothing But Thieves Live in Seoul',
      artist: 'Nothing But Thieves',
      dates: ['2026-09-20'],
      location: '올림픽공원 올림픽홀',
      posterUrl: ASSETS_DIR + 'media__1781768624396.png',
      description: '영국 얼터너티브 록의 진수, Nothing But Thieves의 강렬한 내한 공연. 파워풀한 보컬과 거친 기타 리프가 폭발합니다.',
      rating: 4.9,
      reviews: [
        { id: 'r2', stars: '★★★★★', text: '기타 리프 벌써부터 기대됨 ㅠㅠ', author: 'rock_forever', isMine: false }
      ]
    },
    {
      id: 'c3',
      title: '검정치마 <Team Baby> 10th Anniversary',
      artist: '검정치마 (The Black Skirts)',
      dates: ['2026-12-25'],
      location: '올림픽공원 K-아트홀',
      posterUrl: ASSETS_DIR + 'media__1781767827403.jpg',
      description: '독보적인 인디 팝 감성 검정치마. 아날로그 필름 같은 빈티지한 분위기와 짙은 향수를 불러일으키는 겨울 콘서트.',
      rating: 4.7,
      reviews: [
        { id: 'r3', stars: '★★★★★', text: '크리스마스에 조휴일이라니 이건 못 참지', author: 'holiday_k', isMine: false }
      ]
    },
    {
      id: 'c4',
      title: 'The Poles 단독 콘서트 <Find Me!>',
      artist: '더폴스 (The Poles)',
      dates: ['2026-07-15'],
      location: 'YES24 라이브홀',
      posterUrl: ASSETS_DIR + 'media__1781767827450.png',
      description: '인디 모던 록 밴드 더폴스의 단독 콘서트. 몽환적이고 감각적인 사운드와 함께 우주를 유영하는 듯한 경험을 선사합니다.',
      rating: 4.6,
      reviews: [
        { id: 'r4', stars: '★★★★★', text: '더폴스 라이브는 음원보다 10배 좋음', author: 'space_diver', isMine: false }
      ]
    },
    {
      id: 'c5',
      title: 'Redoor 1st Live <Youth>',
      artist: '리도어 (Redoor)',
      dates: ['2026-08-05'],
      location: '노들섬 라이브하우스',
      posterUrl: ASSETS_DIR + 'media__1781767827652.png',
      description: '청춘을 노래하는 인디 팝/록 밴드 리도어의 첫 번째 단독 라이브. 따뜻한 노을빛 같은 에너지와 감성을 느껴보세요.',
      rating: 4.5,
      reviews: [
        { id: 'r5', stars: '★★★★☆', text: '노들섬이랑 진짜 잘 어울리는 밴드!', author: 'youth_days', isMine: false }
      ]
    },
    {
      id: 'c6',
      title: 'Lacuna 단독 콘서트 <여름밤의 꿈>',
      artist: '라쿠나 (Lacuna)',
      dates: ['2026-08-22'],
      location: '무신사 개러지',
      posterUrl: ASSETS_DIR + 'media__1781769425315.jpg',
      description: '몽환적이고 동화적인 사운드를 들려주는 라쿠나. 한여름 밤의 꿈처럼 아름답고 낭만적인 무대.',
      rating: 4.7,
      reviews: [
        { id: 'r6', stars: '★★★★★', text: '라쿠나 감성 미쳤다 진짜 ㅠㅠ', author: 'dreamer', isMine: false }
      ]
    },
    {
      id: 'c7',
      title: 'SURL 1st Tour <Dry Flower>',
      artist: '설 (SURL)',
      dates: ['2026-09-05'],
      location: '롤링홀',
      posterUrl: ASSETS_DIR + 'media__1781769503309.jpg',
      description: '솔직한 가사와 세련된 밴드 사운드 SURL. 거칠면서도 따뜻한 청춘의 목소리를 라이브로 만나보세요.',
      rating: 4.8,
      reviews: [
        { id: 'r7', stars: '★★★★★', text: '기타 톤 너무 기대됩니다.', author: 'guitar_hero', isMine: false }
      ]
    },
    {
      id: 'c8',
      title: '오월오일 단독 공연 <Spring to Summer>',
      artist: '오월오일 (OWALLOIL)',
      dates: ['2026-07-20'],
      location: 'KT&G 상상마당 라이브홀',
      posterUrl: ASSETS_DIR + 'media__1781769556685.jpg',
      description: '청량하고 따스한 에너지를 발산하는 밴드 오월오일. 마음이 편안해지는 위로의 멜로디를 선사합니다.',
      rating: 4.6,
      reviews: [
        { id: 'r8', stars: '★★★★☆', text: '힐링하러 갑니다...', author: 'spring_breeze', isMine: false }
      ]
    }
  ],
  tickets: [],
  wishlist: []
}

let appData = { concerts: [], tickets: [], wishlist: [] }
let currentTicketFilter = 'reserved'
let currentDate = new Date(2026, 7, 1)

async function init() {
  // 항상 초기 상태로 리셋 (새로고침 시 위시/예매/댓글 초기화)
  appData = JSON.parse(JSON.stringify(MOCK_DATA))

  setupNavigation()
  setupSearch()
  setupTicketFilters()
  setupCalendarControls()
  setupModal()
  injectEqualizer()

  renderConcerts()
  renderTickets()
  renderCalendar()
}

function saveData() {
  // 상태 저장을 하지 않음 (리셋 기능 반영)
}

function injectEqualizer() {
  const header = document.querySelector('header');
  if (!document.getElementById('coda-eq')) {
    const eq = document.createElement('div');
    eq.id = 'coda-eq';
    eq.className = 'equalizer';
    eq.innerHTML = `
      <div class="eq-bar"></div>
      <div class="eq-bar"></div>
      <div class="eq-bar"></div>
      <div class="eq-bar"></div>
      <div class="eq-bar"></div>
    `;
    header.appendChild(eq);
  }
}

function setupNavigation() {
  const navButtons = document.querySelectorAll('nav button')
  const tabs = document.querySelectorAll('.tab-content')

  navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      navButtons.forEach(b => b.classList.remove('active'))
      tabs.forEach(t => t.classList.remove('active'))
      e.target.classList.add('active')
      const targetId = e.target.id.replace('nav-', 'tab-')
      document.getElementById(targetId).classList.add('active')
      
      if(targetId === 'tab-tickets') renderTickets();
    })
  })
}

function calculateDday(dates) {
  const today = new Date('2026-06-18')
  const target = new Date(dates[0])
  const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return 'D-Day'
  if (diffDays > 0) return `D-${diffDays}`
  return '종료'
}

const modal = document.getElementById('detail-modal')
const closeBtn = document.getElementById('close-modal')
const modalBody = document.getElementById('modal-body')

function setupModal() {
  closeBtn.addEventListener('click', () => modal.classList.remove('show'))
  window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show') })
}

window.bookTicket = function(concertId) {
  const concert = appData.concerts.find(c => c.id === concertId)
  if (!concert) return
  
  const randSeat = ['VIP석', 'R석', '스탠딩 A구역', '스탠딩 B구역'][Math.floor(Math.random()*4)] + ' ' + Math.floor(Math.random()*200+1) + '번'
  const bookNum = 'T-' + concert.dates[0].replace(/-/g, '') + '-' + Math.floor(Math.random()*9000+1000)
  
  appData.tickets.push({
    id: 't_' + Date.now(),
    title: concert.title,
    artist: concert.artist,
    date: concert.dates.join(' / '),
    location: concert.location,
    posterUrl: concert.posterUrl,
    status: 'reserved',
    seat: randSeat,
    bookingNumber: bookNum
  })
  saveData()
  alert('예매가 완료되었습니다! 마이 티켓 탭에서 확인하세요.')
  modal.classList.remove('show')
}

window.toggleWishlist = function(concertId, e) {
  if (e) e.stopPropagation();
  if(appData.wishlist.includes(concertId)) {
    appData.wishlist = appData.wishlist.filter(id => id !== concertId)
  } else {
    appData.wishlist.push(concertId)
  }
  saveData()
  if (modal.classList.contains('show')) {
    openConcertDetail(concertId)
  }
  renderConcerts()
}

// Add top-level review
window.addTopLevelReview = function(concertId) {
  const input = document.getElementById('new-review-input')
  const starsSelect = document.getElementById('new-review-stars')
  const text = input.value.trim()
  if(!text) return;

  const concert = appData.concerts.find(c => c.id === concertId)
  if(!concert.reviews) concert.reviews = []
  
  concert.reviews.push({
    id: 'r_' + Date.now(),
    stars: starsSelect.value,
    text: text,
    author: 'my_account',
    isMine: true
  })
  saveData()
  openConcertDetail(concertId)
}

window.deleteReview = function(concertId, reviewId) {
  const concert = appData.concerts.find(c => c.id === concertId)
  concert.reviews = concert.reviews.filter(r => r.id !== reviewId)
  saveData()
  openConcertDetail(concertId)
}

function openConcertDetail(concertId) {
  const concert = appData.concerts.find(c => c.id === concertId)
  if (!concert) return

  const isWished = appData.wishlist.includes(concert.id)
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(concert.location)}`
  
  let reviewsHtml = `
    <div class="reviews-section">
      <div class="reviews-title">팬 리뷰 & 기대평 (★ ${concert.rating})</div>
      <div style="margin-bottom: var(--spacing-24);">
        ${(concert.reviews || []).map(r => `
          <div class="review-item" style="position:relative;">
            <div class="review-stars">${r.stars}</div>
            <div class="review-text">"${r.text}"</div>
            <div class="review-author">- ${r.author}</div>
            ${r.isMine ? `<button onclick="deleteReview('${concert.id}', '${r.id}')" style="position:absolute; top:0; right:0; background:transparent; border:none; color:var(--color-sand); cursor:pointer;">❌</button>` : ''}
          </div>
        `).join('')}
      </div>
      
      <!-- 새 리뷰 작성 (너가 새로 다는 형식) -->
      <div style="display:flex; flex-direction:column; gap:8px; border-top:1px solid var(--color-charcoal); padding-top:16px;">
        <div style="font-family:var(--font-apercu-mono-pro); font-size:11px; color:var(--color-hi-vis-yellow);">리뷰 쓰기</div>
        <div style="display:flex; gap:8px; align-items:center;">
          <select id="new-review-stars" style="background:var(--color-ink-black); border:1px solid var(--color-charcoal); color:var(--color-hi-vis-yellow); padding:4px;">
            <option value="★★★★★">★★★★★</option>
            <option value="★★★★☆">★★★★☆</option>
            <option value="★★★☆☆">★★★☆☆</option>
            <option value="★★☆☆☆">★★☆☆☆</option>
            <option value="★☆☆☆☆">★☆☆☆☆</option>
          </select>
          <input id="new-review-input" type="text" placeholder="이 공연에 대한 기대평을 남겨주세요." style="background:transparent; border:1px solid var(--color-charcoal); color:var(--color-bone); padding:6px; flex:1; font-family:var(--font-apercu-mono-pro); font-size:13px;">
          <button onclick="addTopLevelReview('${concert.id}')" style="background:var(--color-hi-vis-yellow); color:var(--color-pure-black); border:none; border-radius:var(--radius-full); padding:6px 16px; cursor:pointer; font-family:var(--font-apercu-mono-pro); font-size:13px;">등록</button>
        </div>
      </div>
    </div>
  `

  modalBody.innerHTML = `
    <img src="${concert.posterUrl}" class="detail-hero" alt="${concert.title}" style="filter:none;">
    <div class="detail-info">
      <div class="detail-header-row">
        <div>
          <div class="detail-artist">✱ ${concert.artist}</div>
          <div class="detail-title">${concert.title}</div>
        </div>
        <button class="heart-btn" onclick="toggleWishlist('${concert.id}', event)" style="color:var(--color-hi-vis-yellow); font-size:28px;">
          ${isWished ? '♥' : '♡'}
        </button>
      </div>
      <div class="detail-meta">
        <div class="meta-item">
          <span class="meta-label">일시</span>
          <span class="meta-value">${concert.dates.join('<br>')}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">장소</span>
          <a class="meta-value map-link" href="${mapUrl}" target="_blank">
            📍 ${concert.location}
          </a>
        </div>
      </div>
      <div class="detail-desc">${concert.description}</div>
      ${reviewsHtml}
      <button class="book-btn" onclick="bookTicket('${concert.id}')">예매하기</button>
    </div>
  `
  modal.classList.add('show')
}

function renderConcerts(filterText = '') {
  const container = document.getElementById('concert-list')
  container.innerHTML = ''

  const filtered = appData.concerts.filter(c => 
    c.title.toLowerCase().includes(filterText.toLowerCase()) || 
    c.artist.toLowerCase().includes(filterText.toLowerCase()) ||
    c.location.toLowerCase().includes(filterText.toLowerCase())
  )

  filtered.forEach(concert => {
    const dday = calculateDday(concert.dates)
    const isWished = appData.wishlist.includes(concert.id)
    const card = document.createElement('div')
    card.className = 'concert-card'
    card.addEventListener('click', () => openConcertDetail(concert.id))
    
    card.innerHTML = `
      <div style="position:relative;">
        <img src="${concert.posterUrl}" class="card-image" alt="${concert.title}" style="filter:none;">
        <div style="position:absolute; top:8px; right:8px; font-size:24px; color:var(--color-hi-vis-yellow);" onclick="toggleWishlist('${concert.id}', event)">
          ${isWished ? '♥' : '♡'}
        </div>
      </div>
      <div class="card-content">
        <div class="card-artist">🎵 ${concert.artist}</div>
        <div class="card-title">${concert.title}</div>
        <div class="card-details">
          <span style="font-family:var(--font-apercu-mono-pro); font-size:13px; color:var(--color-sand);">📅 ${concert.dates.join(', ')}</span><br>
          <span style="font-family:var(--font-apercu-mono-pro); font-size:13px; color:var(--color-sand);">📍 ${concert.location}</span>
        </div>
        <div style="margin-top:16px;">
          <div class="d-day-badge">${dday}</div>
        </div>
      </div>
    `
    container.appendChild(card)
  })
}

function setupSearch() {
  const input = document.getElementById('search-input')
  input.addEventListener('input', (e) => renderConcerts(e.target.value))
}

function setupTicketFilters() {
  const tabs = document.querySelectorAll('.ticket-tab')
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      tabs.forEach(t => t.classList.remove('active'))
      e.target.classList.add('active')
      currentTicketFilter = e.target.dataset.filter
      renderTickets()
    })
  })
}

function renderTickets() {
  const container = document.getElementById('tickets-list')
  container.innerHTML = ''

  let filtered = []
  if (currentTicketFilter === 'wishlist') {
    const wishedConcerts = appData.concerts.filter(c => appData.wishlist.includes(c.id))
    if(wishedConcerts.length === 0) {
      container.innerHTML = '<p style="color:var(--color-sand);">위시리스트가 비어 있습니다.</p>'
      return
    }
    wishedConcerts.forEach(c => {
      const el = document.createElement('div')
      el.className = 'ticket-flip-container ticket-cutout'
      el.innerHTML = `
        <div class="ticket-flipper">
          <div class="ticket-front">
            <div class="ticket-front-content">
              <div class="ticket-title">${c.title}</div>
              <div class="ticket-info">
                <div>${c.dates.join(', ')} | ${c.location}</div>
                <div style="margin-top:0.5rem; color:var(--color-hi-vis-yellow); font-size: 1.1rem;">♥ 관심 공연</div>
              </div>
            </div>
            <div class="ticket-front-stub"><span style="transform: rotate(180deg);">WISH</span></div>
          </div>
        </div>
      `
      el.addEventListener('click', () => openConcertDetail(c.id))
      container.appendChild(el)
    })
    return
  } else {
    filtered = appData.tickets.filter(t => t.status === currentTicketFilter)
  }

  if (filtered.length === 0) {
    container.innerHTML = '<p style="color:var(--color-sand);">해당하는 티켓이 없습니다.</p>'
    return
  }

  filtered.forEach(ticket => {
    const el = document.createElement('div')
    el.className = 'ticket-flip-container ticket-cutout'
    el.innerHTML = `
      <div class="ticket-flipper">
        <div class="ticket-front">
          <div class="ticket-front-content">
            <div class="ticket-title">${ticket.title}</div>
            <div class="ticket-info">
              <div>${ticket.date} | ${ticket.location}</div>
              <div style="margin-top:0.5rem; color:var(--color-hi-vis-yellow); font-size: 1.1rem;">${ticket.seat}</div>
            </div>
          </div>
          <div class="ticket-front-stub"><span style="transform: rotate(180deg);">TICKET</span></div>
        </div>
        <div class="ticket-back">
          <img src="${ticket.posterUrl}" style="width:100px; height:100px; object-fit:cover; border:1px solid var(--color-hi-vis-yellow); margin-bottom:16px; filter:grayscale(100%);">
          <div style="color:var(--color-bone);">예매번호: <span style="color:var(--color-hi-vis-yellow);">${ticket.bookingNumber}</span></div>
          <div style="color:var(--color-sand); margin-top:0.5rem;">${ticket.seat}</div>
        </div>
      </div>
    `
    el.addEventListener('click', () => el.classList.toggle('flipped'))
    container.appendChild(el)
  })
}

function setupCalendarControls() {
  document.getElementById('cal-prev').addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() - 1); renderCalendar(); })
  document.getElementById('cal-next').addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() + 1); renderCalendar(); })
}

function renderCalendar() {
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  document.getElementById('cal-month-year').textContent = `${year}년 ${month + 1}월`
  const grid = document.getElementById('calendar-grid')
  grid.innerHTML = ''
  
  const days = ['일', '월', '화', '수', '목', '금', '토']
  days.forEach(d => {
    const div = document.createElement('div')
    div.className = 'calendar-day-header'
    div.textContent = d
    grid.appendChild(div)
  })

  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDate = new Date(firstDay)
  startDate.setDate(startDate.getDate() - startDate.getDay())
  const endDate = new Date(lastDay)
  if (endDate.getDay() !== 6) endDate.setDate(endDate.getDate() + (6 - endDate.getDay()))

  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    const isCurrentMonth = d.getMonth() === month
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const dayEl = document.createElement('div')
    dayEl.className = 'calendar-day'
    if (!isCurrentMonth) dayEl.classList.add('other-month')
    if (dateStr === '2026-06-18') dayEl.classList.add('today')
    
    dayEl.innerHTML = `<div class="calendar-date">${d.getDate()}</div>`
    
    const dayConcerts = appData.concerts.filter(c => c.dates.includes(dateStr))
    dayConcerts.forEach(c => {
      const marker = document.createElement('div')
      marker.className = 'event-marker'
      marker.textContent = '🎫 ' + c.artist
      marker.style.cursor = 'pointer'
      marker.addEventListener('click', (e) => { e.stopPropagation(); openConcertDetail(c.id); })
      dayEl.appendChild(marker)
    })
    
    if (dayConcerts.length > 0) {
      dayEl.style.cursor = 'pointer'
      dayEl.addEventListener('click', () => openConcertDetail(dayConcerts[0].id))
    }
    grid.appendChild(dayEl)
  }
}

init()

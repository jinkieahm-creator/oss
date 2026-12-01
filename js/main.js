const header = document.querySelector('header')
const bestTab = document.querySelector('.best_tab')


/*  ============================================ 
    스크롤시  header 흰색으로 + best_tab이 상단에 붙으면 위로 숨김
================================================ */
const onScroll = function(){
  
  header.classList.toggle('is-scrolled', window.scrollY > 10)

  const isMobile = window.innerWidth < 768;   // true/false
  const tabTop = bestTab.getBoundingClientRect().top  // .best_tab이 맨 위부터의 거리
  const headerH = header.offsetHeight //헤더 높이
  header.classList.toggle('is-hidden', isMobile && tabTop <= headerH)
  // 탭의 위에서 부터 거리가 헤더 높이 보다 작고 + 모바일일때

  // [추가] 한 화면 이상 내려가면 '맨 위로' 버튼 보이기
  btnTop.classList.toggle('is-show', window.scrollY > window.innerHeight)
} 
const btnTop = document.querySelector('.btn_top')
onScroll()
window.addEventListener('scroll', onScroll, { passive: true })

/*  ============================================ 
    .best_new 슬라이드 -2줄 3 / md-2줄 4 / lg -1줄 4 
================================================ */
const bestSwiper = new Swiper('.bestNew_swiper', {
  slidesPerView: 3,
  slidesPerGroup:3,
  spaceBetween:16,
  grid: { rows: 2, fill:'row' },
  pagination: {
    el: '.best_pagination', clickable: true,
  },
  breakpoints: {
    768: { 
      slidesPerView: 4, 
      slidesPerGroup:4, 
      grid: { rows: 2, fill:'row' }, 
    },
    992: { 
      slidesPerView: 4, 
      slidesPerGroup:1, 
      grid: { rows: 1, fill:'row' },  
    },
  }
});

/*  ============================================ 
    .milk_swiper 슬라이드 -3줄 1 / md-2줄 2 / lg -2줄 1 / xl -2줄 2
================================================ */
const milkSwiper = new Swiper('.milk_swiper', {
  slidesPerView: 1,
  slidesPerGroup:1,
  spaceBetween:16,
  grid: { rows: 3, fill:'column' },
  pagination: {
    el: '.milk_pagination', clickable: true, type: 'bullets'
  },
  breakpoints: {
    768: { 
      slidesPerView: 2, 
      slidesPerGroup:2, 
      grid: { rows: 3, fill:'column' }, 
    },
    992: { 
      slidesPerView: 1, 
      slidesPerGroup:1, 
      grid: { rows: 2, fill:'column' },  
    },
    1200: { 
      slidesPerView: 2, 
      slidesPerGroup:2, 
      grid: { rows: 2, fill:'column' },  
    },
  }
});

// type:'bullets'  992~  'progressbar'
const setMilkPagination = function(){
  const type = window.innerWidth >= 992 ?  'progressbar' : 'bullets';
  if(milkSwiper.params.pagination.type === type) return    //bullet 일때는 아래 나오는거 실행안하고 종료
  milkSwiper.pagination.destroy()   // 1. 기존 pagination 지움
  milkSwiper.params.pagination.type = type  // 2. type바꿈
  milkSwiper.pagination.init()        // 3. 다시 만들기            
  milkSwiper.pagination.render()                 
  milkSwiper.pagination.update()                
  
}
setMilkPagination()
window.addEventListener('resize', setMilkPagination)


/*  [수정] ============================================
    .stores_swiper
    ~md : 가운데정렬 1.127장 / md : 가운데정렬 1.7장
    lg  : 2장 (왼쪽정렬)     / xxl : 2장 + 간격 넓게
    lg 이상에서만 progressbar 보임 (html: d-none d-lg-block)
================================================ */
const storesSwiper = new Swiper('.stores_swiper', {
  slidesPerView: 1.127,
  spaceBetween: 8,
  centeredSlides: true,
  loop: true,
  speed: 420,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,  // 손으로 넘겨도 자동재생 계속
  },
  pagination: {
    el: '.stores_pagination', type: 'progressbar'
  },
  breakpoints: {
    768: {
      slidesPerView: 1.7,
      spaceBetween: 10,
      centeredSlides: true,
    },
    992: {
      slidesPerView: 2,
      spaceBetween: 10,
      centeredSlides: false,
    },
    1400: {
      slidesPerView: 2,
      spaceBetween: 20,
      centeredSlides: false,
    },
  }
});




/*  [추가] ============================================
    메인 비주얼 : 배너 번호(01 / 04) + 일시정지 버튼
================================================ */
const visualEl = document.querySelector('#mainVisual')
const visual = bootstrap.Carousel.getOrCreateInstance(visualEl)
const visualCur = visualEl.querySelector('.visual_count .cur')
const visualPause = visualEl.querySelector('.visual_pause')
const pad = (n) => String(n).padStart(2, '0')

visualEl.querySelector('.visual_count .total').textContent = pad(visualEl.querySelectorAll('.carousel-item').length)
visualEl.addEventListener('slid.bs.carousel', (e) => { visualCur.textContent = pad(e.to + 1) })

visualPause.addEventListener('click', () => {
  const paused = visualPause.classList.toggle('is-paused')
  paused ? visual.pause() : visual.cycle()
  visualPause.setAttribute('aria-pressed', paused)
  visualPause.setAttribute('aria-label', paused ? '배너 자동재생 시작' : '배너 자동재생 멈춤')
})


/*  [추가] ============================================
    맨 위로 버튼
================================================ */
btnTop.addEventListener('click', () => window.scrollTo({ top: 0 }))


/*  [추가] ============================================
    검색 레이어 : 열리면 입력칸에 바로 커서 / 인기 검색어 누르면 입력칸에 채우기
================================================ */
const searchLayer = document.querySelector('#searchLayer')
const searchInput = document.querySelector('#searchInput')
searchLayer.addEventListener('shown.bs.offcanvas', () => searchInput.focus())
searchLayer.querySelectorAll('.keyword_list a').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault()
    searchInput.value = a.lastChild.textContent.trim()
    searchInput.focus()
  })
})
searchLayer.querySelector('.search_form').addEventListener('submit', (e) => e.preventDefault())


/*  [추가] ============================================
    밀크티 장바구니 버튼 : 헤더 숫자 +1 + 알림
================================================ */
const cartCount = document.querySelector('.cart_count')
const cartToastEl = document.querySelector('#cartToast')
const cartToast = bootstrap.Toast.getOrCreateInstance(cartToastEl)
let cartNum = 0

document.querySelectorAll('.milk_cart').forEach((btn) => {
  btn.addEventListener('click', () => {
    cartNum++
    cartCount.textContent = cartNum
    cartCount.classList.add('is-on')
    cartCount.classList.remove('is-bump'); void cartCount.offsetWidth; cartCount.classList.add('is-bump')

    const name = btn.closest('.swiper-slide').querySelector('.milk_name').textContent
    cartToastEl.querySelector('.toast_name').textContent = name
    cartToast.show()
  })
})

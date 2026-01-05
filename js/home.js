/**
 * 똑닥 병원예약앱 홈화면 스크립트
 * 바닐라 JS로 구현
 */

(function() {
    'use strict';

    // ========================================
    // 탭 전환
    // ========================================
    function initTabs() {
        const tabButtons = document.querySelectorAll('.home-tabs__btn');
        const tabPanels = document.querySelectorAll('.home-tab-panel');
        const indicator = document.getElementById('tabIndicator');
        
        if (!tabButtons.length || !indicator) return;

        tabButtons.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;
                
                // 모든 탭 버튼에서 active 제거
                tabButtons.forEach(b => b.classList.remove('home-tabs__btn--active'));
                // 클릭한 탭 버튼에 active 추가
                btn.classList.add('home-tabs__btn--active');
                
                // 인디케이터 이동
                indicator.style.transform = `translateX(${index * 100}%)`;
                
                // 모든 탭 패널 숨기기
                tabPanels.forEach(panel => panel.classList.remove('home-tab-panel--active'));
                // 해당 탭 패널 보이기
                const targetPanel = document.getElementById(`tab-${targetTab}`);
                if (targetPanel) {
                    targetPanel.classList.add('home-tab-panel--active');
                }
            });
        });
    }

    // ========================================
    // 검색바 인터랙션
    // ========================================
    function initSearchBar() {
        const searchInput = document.querySelector('.home-hero__search-input');
        const searchBtn = document.querySelector('.home-hero__search-btn');
        
        if (searchInput) {
            searchInput.addEventListener('click', () => {
                // 검색 페이지로 이동
                // window.location.href = 'search.html';
            });
        }
        
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                // 검색 페이지로 이동
                // window.location.href = 'search.html';
            });
        }
    }

    // ========================================
    // 칩 버튼 인터랙션
    // ========================================
    function initChips() {
        const chips = document.querySelectorAll('.home-chip');
        
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                const text = chip.querySelector('.home-chip__text').textContent;
                // 필터 적용된 병원 목록 페이지로 이동
                // window.location.href = `list.html?filter=${text}`;
            });
        });
    }

    // ========================================
    // 배너 버튼 인터랙션
    // ========================================
    function initBanner() {
        const bannerBtn = document.querySelector('.home-banner__btn');
        
        if (bannerBtn) {
            bannerBtn.addEventListener('click', () => {
                // 독감 예방 접종 예약 페이지로 이동
                // window.location.href = 'list.html';
            });
        }
    }

    // ========================================
    // 진료과 클릭 인터랙션
    // ========================================
    function initDepartments() {
        const depts = document.querySelectorAll('.home-dept');
        
        depts.forEach(dept => {
            dept.addEventListener('click', (e) => {
                e.preventDefault();
                const name = dept.querySelector('.home-dept__name').textContent;
                // 진료과별 병원 목록 페이지로 이동
                // window.location.href = `list.html?dept=${name}`;
            });
        });
    }

    // ========================================
    // 하단 탭바 인터랙션
    // ========================================
    function initTabbar() {
        const tabbarItems = document.querySelectorAll('.home-tabbar__item');
        
        tabbarItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                // active 상태 변경
                tabbarItems.forEach(i => i.classList.remove('home-tabbar__item--active'));
                item.classList.add('home-tabbar__item--active');
                
                // 페이지 이동은 href로 처리
            });
        });
    }

    // ========================================
    // 추천 카드 인터랙션
    // ========================================
    function initRecommend() {
        const recommend = document.querySelector('.home-recommend__content');
        
        if (recommend) {
            recommend.addEventListener('click', () => {
                // TOP 100 페이지로 이동
                // window.location.href = 'top100.html';
            });
            recommend.style.cursor = 'pointer';
        }
    }

    // ========================================
    // 서비스 카드 인터랙션
    // ========================================
    function initServiceCards() {
        const cards = document.querySelectorAll('.home-service-card');
        
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const title = card.querySelector('.home-service-card__title').textContent;
                // 해당 서비스 페이지로 이동
            });
            card.style.cursor = 'pointer';
        });
    }

    // ========================================
    // 초기화
    // ========================================
    function init() {
        initTabs();
        initSearchBar();
        initChips();
        initBanner();
        initDepartments();
        initTabbar();
        initRecommend();
        initServiceCards();
    }

    // DOM 로드 완료 후 실행
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
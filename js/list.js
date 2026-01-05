/**
 * 똑닥 독감 예방접종 리스트 스크립트
 * 바닐라 JS로 구현
 */

(function() {
    'use strict';

    // ========================================
    // 위치 변경 버튼
    // ========================================
    function initLocationChange() {
        const changeBtn = document.getElementById('changeLocation');
        
        if (changeBtn) {
            changeBtn.addEventListener('click', () => {
                // 위치 변경 화면으로 이동
                // window.location.href = 'location.html';
            });
        }
    }

    // ========================================
    // 예약하기 버튼
    // ========================================
    function initReservationButtons() {
        const reserveBtns = document.querySelectorAll('.list-card__btn');
        
        reserveBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const hospitalName = btn.dataset.hospital;
                // 상세 페이지로 이동
                // window.location.href = 'detail.html?hospital=' + encodeURIComponent(hospitalName);
            });
        });
    }

    // ========================================
    // 뒤로가기 버튼
    // ========================================
    function initBackButton() {
        const backBtn = document.querySelector('.list-header__back');
        
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                if (window.history.length > 1) {
                    window.history.back();
                } else {
                    window.location.href = 'home.html';
                }
            });
        }
    }

    // ========================================
    // 하단 탭바
    // ========================================
    function initTabbar() {
        const tabbarItems = document.querySelectorAll('.list-tabbar__item');
        
        tabbarItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const label = item.querySelector('span').textContent;
                
                // 홈 탭이 아닌 경우에만 기본 동작 막기
                if (label !== '홈') {
                    e.preventDefault();
                    // 해당 페이지로 이동
                }
            });
        });
    }

    // ========================================
    // 카드 클릭 (전체 영역)
    // ========================================
    function initCardClick() {
        const cards = document.querySelectorAll('.list-card');
        
        cards.forEach(card => {
            // 카드 헤더 또는 정보 영역 클릭 시
            const header = card.querySelector('.list-card__header');
            const info = card.querySelector('.list-card__info');
            
            [header, info].forEach(area => {
                if (area) {
                    area.style.cursor = 'pointer';
                    area.addEventListener('click', () => {
                        const hospitalName = card.querySelector('.list-card__name').textContent;
                        // 상세 페이지로 이동
                        // window.location.href = 'detail.html?hospital=' + encodeURIComponent(hospitalName);
                    });
                }
            });
        });
    }

    // ========================================
    // 초기화
    // ========================================
    function init() {
        initLocationChange();
        initReservationButtons();
        initBackButton();
        initTabbar();
        initCardClick();
    }

    // DOM 로드 완료 후 실행
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
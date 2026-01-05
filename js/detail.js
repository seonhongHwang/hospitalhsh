/**
 * 똑닥 병원 상세페이지 스크립트
 * 바닐라 JS로 구현
 */

(function() {
    'use strict';

    // ========================================
    // 예약 모달 상태
    // ========================================
    const reserveState = {
        selectedDate: null,  // { year, month, day }
        selectedTime: null,  // "14:30"
        currentStep: 1       // 1 또는 2
    };

    // ========================================
    // 주소 복사 기능
    // ========================================
    function initCopyAddress() {
        const copyBtn = document.getElementById('copyAddress');
        const address = '서울 강남구 강남대로 338, 2층';
        
        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(address);
                    const originalText = copyBtn.textContent;
                    copyBtn.textContent = '복사됨';
                    setTimeout(() => {
                        copyBtn.textContent = originalText;
                    }, 1500);
                } catch (err) {
                    const textArea = document.createElement('textarea');
                    textArea.value = address;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                }
            });
        }
    }

    // ========================================
    // 예약 모달 - 열기/닫기
    // ========================================
    function openReserveModal() {
        const overlay = document.getElementById('reserveModalOverlay');
        if (!overlay) return;
        
        // 상태 초기화
        reserveState.selectedDate = null;
        reserveState.selectedTime = null;
        reserveState.currentStep = 1;
        
        // 스텝1 표시, 스텝2 숨기기
        document.getElementById('modalStep1').style.display = 'flex';
        document.getElementById('modalStep2').style.display = 'none';
        
        // 버튼 비활성화
        const confirmDateBtn = document.getElementById('confirmDateBtn');
        confirmDateBtn.disabled = true;
        confirmDateBtn.classList.add('reserve-modal__btn--disabled');
        
        // 캘린더 렌더링
        renderCalendar();
        
        // 모달 표시
        overlay.classList.add('is-active');
        overlay.setAttribute('aria-hidden', 'false');
        
        // 바디 스크롤 잠금
        document.body.classList.add('is-modal-open');
        
        // 포커스 이동
        document.getElementById('modalBackStep1').focus();
    }

    function closeReserveModal() {
        const overlay = document.getElementById('reserveModalOverlay');
        if (!overlay) return;
        
        overlay.classList.remove('is-active');
        overlay.setAttribute('aria-hidden', 'true');
        
        // 바디 스크롤 해제
        document.body.classList.remove('is-modal-open');
        
        // 시간 선택 초기화
        clearTimeSelection();
    }

    function goToStep(step) {
        reserveState.currentStep = step;
        
        const step1 = document.getElementById('modalStep1');
        const step2 = document.getElementById('modalStep2');
        
        if (step === 1) {
            step1.style.display = 'flex';
            step2.style.display = 'none';
            document.getElementById('modalBackStep1').focus();
        } else if (step === 2) {
            step1.style.display = 'none';
            step2.style.display = 'flex';
            
            // 시간 선택 초기화
            clearTimeSelection();
            
            // 예약하기 버튼 비활성화
            const confirmReserveBtn = document.getElementById('confirmReserveBtn');
            confirmReserveBtn.disabled = true;
            confirmReserveBtn.classList.add('reserve-modal__btn--disabled');
            
            document.getElementById('modalBackStep2').focus();
        }
    }

    function clearTimeSelection() {
        reserveState.selectedTime = null;
        const timeChips = document.querySelectorAll('.reserve-time-chip');
        timeChips.forEach(chip => {
            chip.classList.remove('reserve-time-chip--selected');
        });
    }

    // ========================================
    // 캘린더 렌더링
    // ========================================
    function renderCalendar() {
        const calendarDays = document.getElementById('calendarDays');
        const calendarMonth = document.getElementById('calendarMonth');
        if (!calendarDays || !calendarMonth) return;
        
        // 현재 날짜 기준
        const today = new Date();
        
        // 표시할 월 (2026년 1월)
        const displayMonth = 0; // 1월 (0-indexed)
        const displayYear = 2026;
        
        calendarMonth.textContent = `${displayMonth + 1}월`;
        
        // 해당 월의 첫째 날과 마지막 날
        const firstDay = new Date(displayYear, displayMonth, 1);
        const lastDay = new Date(displayYear, displayMonth + 1, 0);
        
        // 첫째 날의 요일 (0=일, 6=토)
        const startDayOfWeek = firstDay.getDay();
        
        // 이전 달의 마지막 날
        const prevMonthLastDay = new Date(displayYear, displayMonth, 0).getDate();
        
        let html = '';
        
        // 이전 달 날짜들 (빈 칸 채우기)
        for (let i = startDayOfWeek - 1; i >= 0; i--) {
            const day = prevMonthLastDay - i;
            html += `<button class="calendar-day calendar-day--other" disabled>${day}</button>`;
        }
        
        // 현재 달 날짜들
        for (let day = 1; day <= lastDay.getDate(); day++) {
            const date = new Date(displayYear, displayMonth, day);
            const dayOfWeek = date.getDay();
            
            let classes = ['calendar-day'];
            let disabled = false;
            
            // 일요일/토요일 스타일
            if (dayOfWeek === 0) classes.push('calendar-day--sun');
            if (dayOfWeek === 6) classes.push('calendar-day--sat');
            
            // 오늘 날짜 표시
            if (displayYear === today.getFullYear() && 
                displayMonth === today.getMonth() && 
                day === today.getDate()) {
                classes.push('calendar-day--today');
            }
            
            // 과거 날짜 비활성화
            const compareDate = new Date(displayYear, displayMonth, day);
            compareDate.setHours(0, 0, 0, 0);
            const todayCompare = new Date();
            todayCompare.setHours(0, 0, 0, 0);
            
            if (compareDate < todayCompare) {
                classes.push('calendar-day--disabled');
                disabled = true;
            }
            
            html += `<button class="${classes.join(' ')}" 
                            data-year="${displayYear}" 
                            data-month="${displayMonth + 1}" 
                            data-day="${day}"
                            ${disabled ? 'disabled' : ''}>${day}</button>`;
        }
        
        // 다음 달 날짜들 (남은 칸 채우기)
        const totalCells = startDayOfWeek + lastDay.getDate();
        const remainingCells = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
        
        for (let day = 1; day <= remainingCells; day++) {
            html += `<button class="calendar-day calendar-day--other" disabled>${day}</button>`;
        }
        
        calendarDays.innerHTML = html;
        
        // 날짜 클릭 이벤트 바인딩
        bindCalendarEvents();
    }

    function bindCalendarEvents() {
        const dayButtons = document.querySelectorAll('.calendar-day:not(.calendar-day--disabled):not(.calendar-day--other)');
        
        dayButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // 이전 선택 제거
                document.querySelectorAll('.calendar-day--selected').forEach(el => {
                    el.classList.remove('calendar-day--selected');
                });
                
                // 새 선택 추가
                btn.classList.add('calendar-day--selected');
                
                // 상태 업데이트
                reserveState.selectedDate = {
                    year: parseInt(btn.dataset.year),
                    month: parseInt(btn.dataset.month),
                    day: parseInt(btn.dataset.day)
                };
                
                // 선택 완료 버튼 활성화
                const confirmDateBtn = document.getElementById('confirmDateBtn');
                confirmDateBtn.disabled = false;
                confirmDateBtn.classList.remove('reserve-modal__btn--disabled');
            });
        });
    }

    // ========================================
    // 시간 선택 이벤트
    // ========================================
    function initTimeSelection() {
        const timeChips = document.querySelectorAll('.reserve-time-chip:not(.reserve-time-chip--disabled)');
        
        timeChips.forEach(chip => {
            chip.addEventListener('click', () => {
                // 이전 선택 제거
                document.querySelectorAll('.reserve-time-chip--selected').forEach(el => {
                    el.classList.remove('reserve-time-chip--selected');
                });
                
                // 새 선택 추가
                chip.classList.add('reserve-time-chip--selected');
                
                // 상태 업데이트
                reserveState.selectedTime = chip.dataset.time;
                
                // 예약하기 버튼 활성화
                const confirmReserveBtn = document.getElementById('confirmReserveBtn');
                confirmReserveBtn.disabled = false;
                confirmReserveBtn.classList.remove('reserve-modal__btn--disabled');
            });
        });
    }

    // ========================================
    // 예약 완료
    // ========================================
    function completeReservation() {
        if (!reserveState.selectedDate || !reserveState.selectedTime) return;
        
        const { month, day } = reserveState.selectedDate;
        const time = reserveState.selectedTime;
        
        // 모달 닫기
        closeReserveModal();
        
        // 예약 정보 출력
        console.log('예약 완료:', {
            date: reserveState.selectedDate,
            time: reserveState.selectedTime
        });
        
        alert(`${month}월 ${day}일 ${time} 예약이 완료되었습니다.`);
    }

    // ========================================
    // 예약하기 버튼 (기존 CTA)
    // ========================================
    function initReserveButton() {
        const reserveBtn = document.getElementById('reserveBtn');
        
        if (reserveBtn) {
            reserveBtn.addEventListener('click', () => {
                openReserveModal();
            });
        }
    }

    // ========================================
    // 모달 이벤트 바인딩
    // ========================================
    function initModalEvents() {
        const overlay = document.getElementById('reserveModalOverlay');
        const modal = document.getElementById('reserveModal');
        
        // STEP1 뒤로가기 (모달 닫기)
        const backStep1 = document.getElementById('modalBackStep1');
        if (backStep1) {
            backStep1.addEventListener('click', closeReserveModal);
        }
        
        // STEP2 뒤로가기 (STEP1으로)
        const backStep2 = document.getElementById('modalBackStep2');
        if (backStep2) {
            backStep2.addEventListener('click', () => goToStep(1));
        }
        
        // 선택 완료 버튼 (STEP2로)
        const confirmDateBtn = document.getElementById('confirmDateBtn');
        if (confirmDateBtn) {
            confirmDateBtn.addEventListener('click', () => {
                if (reserveState.selectedDate) {
                    goToStep(2);
                }
            });
        }
        
        // 예약하기 버튼 (완료)
        const confirmReserveBtn = document.getElementById('confirmReserveBtn');
        if (confirmReserveBtn) {
            confirmReserveBtn.addEventListener('click', () => {
                if (reserveState.selectedTime) {
                    completeReservation();
                }
            });
        }
        
        // 오버레이 클릭 시 닫기
        if (overlay) {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    closeReserveModal();
                }
            });
        }
        
        // ESC 키로 닫기
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay && overlay.classList.contains('is-active')) {
                closeReserveModal();
            }
        });
        
        // 시간 선택 이벤트
        initTimeSelection();
    }

    // ========================================
    // 전화 버튼
    // ========================================
    function initCallButton() {
        const callBtns = document.querySelectorAll('.detail-cta__icon-btn');
        
        if (callBtns[0]) {
            callBtns[0].addEventListener('click', () => {
                window.location.href = 'tel:02-1234-5678';
            });
        }
    }

    // ========================================
    // 공유 버튼
    // ========================================
    function initShareButton() {
        const callBtns = document.querySelectorAll('.detail-cta__icon-btn');
        
        if (callBtns[1]) {
            callBtns[1].addEventListener('click', async () => {
                const shareData = {
                    title: '뉴연세이비인후과의원',
                    text: '서울 강남구 강남대로 338, 2층',
                    url: window.location.href
                };
                
                try {
                    if (navigator.share) {
                        await navigator.share(shareData);
                    } else {
                        // 폴백: URL 복사
                        await navigator.clipboard.writeText(window.location.href);
                    }
                } catch (err) {
                    console.log('공유 취소됨');
                }
            });
        }
    }

    // ========================================
    // 뒤로가기 버튼
    // ========================================
    function initBackButton() {
        const backBtn = document.querySelector('.detail-header__back');
        
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                if (window.history.length > 1) {
                    window.history.back();
                } else {
                    window.location.href = 'list.html';
                }
            });
        }
    }

    // ========================================
    // 하단 탭바
    // ========================================
    function initTabbar() {
        const tabbarItems = document.querySelectorAll('.detail-tabbar__item');
        
        tabbarItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const label = item.querySelector('span').textContent;
                
                if (label !== '홈') {
                    e.preventDefault();
                    // 페이지 이동 로직
                }
            });
        });
    }

    // ========================================
    // 리뷰 태그 클릭
    // ========================================
    function initReviewTags() {
        const tags = document.querySelectorAll('.detail-review__tag');
        
        tags.forEach(tag => {
            tag.addEventListener('click', () => {
                tag.classList.toggle('active');
            });
        });
    }

    // ========================================
    // 칩 클릭
    // ========================================
    function initChips() {
        const chips = document.querySelectorAll('.detail-chip, .detail-tag');
        
        chips.forEach(chip => {
            chip.style.cursor = 'pointer';
        });
    }

    // ========================================
    // 지도 클릭
    // ========================================
    function initMapClick() {
        const map = document.querySelector('.detail-map');
        
        if (map) {
            map.style.cursor = 'pointer';
            map.addEventListener('click', () => {
                // 지도 앱 연동
                // window.open('https://map.kakao.com/...');
            });
        }
    }

    // ========================================
    // 초기화
    // ========================================
    function init() {
        initCopyAddress();
        initReserveButton();
        initModalEvents();
        initCallButton();
        initShareButton();
        initBackButton();
        initTabbar();
        initReviewTags();
        initChips();
        initMapClick();
    }

    // DOM 로드 완료 후 실행
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
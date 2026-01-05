/**
 * 병원예약앱 온보딩 슬라이더
 * 바닐라 JS로 구현
 */

(function() {
    'use strict';

    class OnboardingSlider {
        constructor() {
            this.track = document.getElementById('onboardingTrack');
            this.dots = document.querySelectorAll('.onboarding__dot');
            this.nextBtn = document.getElementById('nextBtn');
            this.skipBtn = document.getElementById('skipBtn');
            
            if (!this.track || !this.nextBtn) return;
            
            this.currentIndex = 0;
            this.totalSlides = 3;
            this.isDragging = false;
            this.startX = 0;
            this.currentTranslate = 0;
            this.prevTranslate = 0;
            this.dragThreshold = 50;
            
            // 버튼 텍스트 배열 (다음-다음-시작하기)
            this.buttonTexts = ['다음', '다음', '시작하기'];
            
            this.init();
        }
        
        init() {
            // 버튼 클릭 이벤트
            this.nextBtn.addEventListener('click', () => this.handleNext());
            this.skipBtn.addEventListener('click', () => this.handleSkip());
            
            // 도트 클릭 이벤트
            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.goToSlide(index));
            });
            
            // 터치 이벤트 (스와이프)
            this.track.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
            this.track.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
            this.track.addEventListener('touchend', this.handleTouchEnd.bind(this));
            
            // 마우스 이벤트 (데스크톱 드래그)
            this.track.addEventListener('mousedown', this.handleMouseDown.bind(this));
            this.track.addEventListener('mousemove', this.handleMouseMove.bind(this));
            this.track.addEventListener('mouseup', this.handleMouseEnd.bind(this));
            this.track.addEventListener('mouseleave', this.handleMouseEnd.bind(this));
        }
        
        // ========== 버튼 핸들러 ==========
        handleNext() {
            if (this.currentIndex < this.totalSlides - 1) {
                this.goToSlide(this.currentIndex + 1);
            } else {
                this.handleComplete();
            }
        }
        
        handleSkip() {
            this.handleComplete();
        }
        
        handleComplete() {
            // 온보딩 완료 처리 - home.html로 이동
            window.location.href = 'home.html';
        }
        
        // ========== 슬라이드 이동 ==========
        goToSlide(index) {
            if (index < 0) index = 0;
            if (index >= this.totalSlides) index = this.totalSlides - 1;
            
            this.currentIndex = index;
            this.currentTranslate = -index * 100;
            this.prevTranslate = this.currentTranslate;
            
            this.track.style.transition = 'transform 0.4s ease';
            this.track.style.transform = `translateX(${this.currentTranslate}%)`;
            
            this.updateIndicators();
            this.updateButtonText();
        }
        
        updateIndicators() {
            this.dots.forEach((dot, index) => {
                if (index === this.currentIndex) {
                    dot.classList.add('onboarding__dot--active');
                } else {
                    dot.classList.remove('onboarding__dot--active');
                }
            });
        }
        
        updateButtonText() {
            this.nextBtn.textContent = this.buttonTexts[this.currentIndex];
        }
        
        // ========== 터치 이벤트 ==========
        handleTouchStart(e) {
            this.isDragging = true;
            this.startX = e.touches[0].clientX;
            this.track.style.transition = 'none';
        }
        
        handleTouchMove(e) {
            if (!this.isDragging) return;
            
            const currentX = e.touches[0].clientX;
            const diff = currentX - this.startX;
            const viewportWidth = this.track.parentElement.offsetWidth;
            const percentMove = (diff / viewportWidth) * 100;
            
            // 가로 드래그가 세로 스크롤보다 크면 기본 동작 막기
            if (Math.abs(diff) > 10) {
                e.preventDefault();
            }
            
            // 경계 처리: 첫 페이지에서 오른쪽, 마지막에서 왼쪽 드래그 제한
            let newTranslate = this.prevTranslate + percentMove;
            if (newTranslate > 0) newTranslate = 0;
            if (newTranslate < -(this.totalSlides - 1) * 100) {
                newTranslate = -(this.totalSlides - 1) * 100;
            }
            
            this.currentTranslate = newTranslate;
            this.track.style.transform = `translateX(${this.currentTranslate}%)`;
        }
        
        handleTouchEnd() {
            if (!this.isDragging) return;
            this.isDragging = false;
            this.finishDrag();
        }
        
        // ========== 마우스 이벤트 ==========
        handleMouseDown(e) {
            this.isDragging = true;
            this.startX = e.clientX;
            this.track.style.transition = 'none';
            e.preventDefault();
        }
        
        handleMouseMove(e) {
            if (!this.isDragging) return;
            
            const currentX = e.clientX;
            const diff = currentX - this.startX;
            const viewportWidth = this.track.parentElement.offsetWidth;
            const percentMove = (diff / viewportWidth) * 100;
            
            let newTranslate = this.prevTranslate + percentMove;
            if (newTranslate > 0) newTranslate = 0;
            if (newTranslate < -(this.totalSlides - 1) * 100) {
                newTranslate = -(this.totalSlides - 1) * 100;
            }
            
            this.currentTranslate = newTranslate;
            this.track.style.transform = `translateX(${this.currentTranslate}%)`;
        }
        
        handleMouseEnd() {
            if (!this.isDragging) return;
            this.isDragging = false;
            this.finishDrag();
        }
        
        // ========== 드래그 마무리 ==========
        finishDrag() {
            const movedPercent = this.currentTranslate - this.prevTranslate;
            const thresholdPercent = (this.dragThreshold / this.track.parentElement.offsetWidth) * 100;
            
            if (Math.abs(movedPercent) > thresholdPercent) {
                if (movedPercent < 0 && this.currentIndex < this.totalSlides - 1) {
                    // 왼쪽으로 드래그 → 다음 슬라이드
                    this.currentIndex++;
                } else if (movedPercent > 0 && this.currentIndex > 0) {
                    // 오른쪽으로 드래그 → 이전 슬라이드
                    this.currentIndex--;
                }
            }
            
            this.goToSlide(this.currentIndex);
        }
    }

    // ========== 초기화 ==========
    function init() {
        new OnboardingSlider();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
/**
 * Modern Slider
 * A feature-rich, customizable image slider with multiple transition effects
 * Optimized for Lighthouse performance and Core Web Vitals
 */

class ModernSlider {
    constructor(element) {
      // Validate element
      if (!element || !(element instanceof HTMLElement)) {
        console.error('ModernSlider: Invalid element provided');
        return;
      }

      // Check if already initialized
      if (element.dataset.initialized === 'true') {
        console.warn('ModernSlider: Element already initialized');
        return;
      }

      this.slider = element;
      this.track = this.slider.querySelector('.slider-track');
      this.slides = this.slider.querySelectorAll('.slider-slide');
      this.prevBtn = this.slider.querySelector('.slider-arrow-prev');
      this.nextBtn = this.slider.querySelector('.slider-arrow-next');
      this.dotsContainer = this.slider.querySelector('.slider-dots');
      this.progressBar = this.slider.querySelector('.slider-progress-bar');

      // Debug: Log all found elements
      console.log('ModernSlider Elements:', {
        track: this.track,
        slides: this.slides.length,
        prevBtn: this.prevBtn,
        nextBtn: this.nextBtn,
        dotsContainer: this.dotsContainer,
        progressBar: this.progressBar
      });

      // Validate required elements
      if (!this.track || !this.slides.length) {
        console.error('ModernSlider: Required elements not found');
        return;
      }
      
      // Settings with validation
      this.currentIndex = 0;
      this.slideCount = parseInt(this.slider.dataset.slideCount, 10) || 0;
      this.autoplaySpeed = parseInt(this.slider.dataset.autoplaySpeed, 10) || 5000;
      
      // Debug logging
      console.log('ModernSlider Debug:', {
        slideCount: this.slideCount,
        actualSlides: this.slides.length,
        dataSlideCount: this.slider.dataset.slideCount
      });
      this.showArrows = this.slider.dataset.showArrows === 'true';
      this.showDots = this.slider.dataset.showDots === 'true';
      this.transitionEffect = this.slider.dataset.transition || 'slide';

      // Validate settings
      if (this.slideCount < 0) {
        console.warn('ModernSlider: Invalid slide count, setting to 0');
        this.slideCount = 0;
      }
      
      if (this.autoplaySpeed < 0) {
        console.warn('ModernSlider: Invalid autoplay speed, setting to 5000ms');
        this.autoplaySpeed = 5000;
      }

      // Validate transition effect
      const validTransitions = ['slide', 'fade', 'zoom'];
      if (!validTransitions.includes(this.transitionEffect)) {
        console.warn('ModernSlider: Invalid transition effect, using slide');
        this.transitionEffect = 'slide';
      }
      
      // State
      this.autoplayInterval = null;
      this.progressInterval = null;
      this.isTransitioning = false;
      this.touchStartX = 0;
      this.touchEndX = 0;
      this.isDragging = false;
      this.isVisible = true;
      
      this.init();
      
      // Mark as initialized
      this.slider.dataset.initialized = 'true';
    }
  
    init() {
      if (this.slideCount <= 1) return;
  
      // Use requestAnimationFrame for smooth initialization
      requestAnimationFrame(() => {
        this.createDots();
        this.attachEventListeners();
        this.setupIntersectionObserver();
        this.preloadNextImage();
        
        // Defer autoplay start
        if ('requestIdleCallback' in window) {
          requestIdleCallback(() => this.startAutoplay());
        } else {
          setTimeout(() => this.startAutoplay(), 100);
        }
        
        this.updateProgress(0);
        this.slides[0].classList.add('active');
      });
    }
  
    setupIntersectionObserver() {
      if (!('IntersectionObserver' in window)) return;
  
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          this.isVisible = entry.isIntersecting;
          if (entry.isIntersecting) {
            this.startAutoplay();
          } else {
            this.stopAutoplay();
          }
        });
      }, { threshold: 0.5 });
  
      observer.observe(this.slider);
    }
  
    preloadNextImage() {
      if (this.slideCount <= 1) return;
      
      const nextIndex = (this.currentIndex + 1) % this.slideCount;
      const nextSlide = this.slides[nextIndex];
      const img = nextSlide.querySelector('img');
      
      if (img && img.loading === 'lazy') {
        img.loading = 'eager';
      }
    }
  
    createDots() {
      if (!this.dotsContainer || !this.showDots) return;

      // Clear existing dots first
      this.dotsContainer.innerHTML = '';

      console.log('Creating dots:', {
        slideCount: this.slideCount,
        dotsContainer: this.dotsContainer,
        showDots: this.showDots
      });

      for (let i = 0; i < this.slideCount; i++) {
        const dot = document.createElement('button');
        dot.className = `slider-dot${i === 0 ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.setAttribute('data-index', i);
        
        dot.addEventListener('click', () => {
          this.goToSlide(i);
          this.resetAutoplay();
        });
        
        this.dotsContainer.appendChild(dot);
      }
    }
  
    attachEventListeners() {
      // Arrow navigation
      if (this.prevBtn && this.nextBtn && this.showArrows) {
        this.prevBtn.addEventListener('click', () => {
          this.prevSlide();
          this.resetAutoplay();
        });
        
        this.nextBtn.addEventListener('click', () => {
          this.nextSlide();
          this.resetAutoplay();
        });
      }
  
      // Keyboard navigation
      this.slider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          this.prevSlide();
          this.resetAutoplay();
        } else if (e.key === 'ArrowRight') {
          this.nextSlide();
          this.resetAutoplay();
        }
      });
  
      // Touch/Swipe support
      this.slider.addEventListener('touchstart', (e) => {
        this.touchStartX = e.touches[0].clientX;
        this.stopAutoplay();
      }, { passive: true });
  
      this.slider.addEventListener('touchmove', (e) => {
        this.isDragging = true;
      }, { passive: true });
  
      this.slider.addEventListener('touchend', (e) => {
        if (!this.isDragging) {
          this.startAutoplay();
          return;
        }
        
        this.touchEndX = e.changedTouches[0].clientX;
        this.handleSwipe();
        this.isDragging = false;
        this.resetAutoplay();
      }, { passive: true });
  
      // Mouse drag support (desktop)
      let mouseStartX = 0;
      let isMouseDragging = false;
  
      this.slider.addEventListener('mousedown', (e) => {
        mouseStartX = e.clientX;
        isMouseDragging = false;
        this.stopAutoplay();
      });
  
      this.slider.addEventListener('mousemove', (e) => {
        if (mouseStartX !== 0) {
          isMouseDragging = true;
        }
      });
  
      this.slider.addEventListener('mouseup', (e) => {
        if (isMouseDragging) {
          const mouseEndX = e.clientX;
          const diff = mouseStartX - mouseEndX;
          
          if (Math.abs(diff) > 50) {
            if (diff > 0) {
              this.nextSlide();
            } else {
              this.prevSlide();
            }
          }
        }
        
        mouseStartX = 0;
        isMouseDragging = false;
        this.resetAutoplay();
      });
  
      // Pause on hover
      this.slider.addEventListener('mouseenter', () => {
        this.stopAutoplay();
      });
  
      this.slider.addEventListener('mouseleave', () => {
        this.startAutoplay();
      });
  
      // Visibility change (pause when tab is hidden)
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stopAutoplay();
        } else {
          this.startAutoplay();
        }
      });
    }
  
    handleSwipe() {
      const swipeThreshold = 50;
      const diff = this.touchStartX - this.touchEndX;
  
      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          this.nextSlide();
        } else {
          this.prevSlide();
        }
      }
    }
  
    goToSlide(index, direction = 'next') {
      if (this.isTransitioning || index === this.currentIndex) return;
      
      this.isTransitioning = true;
      const previousIndex = this.currentIndex;
      this.currentIndex = index;
  
      // Use requestAnimationFrame for smooth transitions
      requestAnimationFrame(() => {
        // Update slides based on transition effect
        switch (this.transitionEffect) {
          case 'fade':
            this.fadeBetweenSlides(previousIndex, index);
            break;
          case 'zoom':
            this.zoomTransition(previousIndex, index);
            break;
          default:
            this.slideTransition(index);
        }
  
        this.updateDots();
        this.updateProgress(0);
        this.preloadNextImage();
      });
  
      // Reset transitioning flag
      setTimeout(() => {
        this.isTransitioning = false;
      }, 600);
    }
  
    slideTransition(index) {
      const offset = -index * 100;
      this.track.style.transform = `translateX(${offset}%)`;
      
      // Update active class
      this.slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });
    }
  
    fadeBetweenSlides(previousIndex, currentIndex) {
      this.slides[previousIndex].classList.remove('active');
      this.slides[currentIndex].classList.add('active');
    }
  
    zoomTransition(previousIndex, currentIndex) {
      this.slides[previousIndex].classList.remove('active');
      this.slides[currentIndex].classList.add('active');
      
      const offset = -currentIndex * 100;
      this.track.style.transform = `translateX(${offset}%)`;
    }
  
    nextSlide() {
      const nextIndex = (this.currentIndex + 1) % this.slideCount;
      this.goToSlide(nextIndex, 'next');
    }
  
    prevSlide() {
      const prevIndex = (this.currentIndex - 1 + this.slideCount) % this.slideCount;
      this.goToSlide(prevIndex, 'prev');
    }
  
    updateDots() {
      if (!this.dotsContainer || !this.showDots) return;
  
      const dots = this.dotsContainer.querySelectorAll('.slider-dot');
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === this.currentIndex);
      });
    }
  
    startAutoplay() {
      if (this.autoplaySpeed <= 0 || this.slideCount <= 1 || !this.isVisible) return;
  
      this.stopAutoplay();
      
      this.autoplayInterval = setInterval(() => {
        if (this.isVisible) {
          this.nextSlide();
        }
      }, this.autoplaySpeed);
  
      this.startProgressAnimation();
    }
  
    stopAutoplay() {
      if (this.autoplayInterval) {
        clearInterval(this.autoplayInterval);
        this.autoplayInterval = null;
      }
      this.stopProgressAnimation();
    }
  
    resetAutoplay() {
      this.stopAutoplay();
      this.startAutoplay();
    }
  
    startProgressAnimation() {
      if (!this.progressBar || this.autoplaySpeed <= 0) return;
  
      this.stopProgressAnimation();
      this.updateProgress(0);
  
      const startTime = Date.now();
      const duration = this.autoplaySpeed;
  
      this.progressInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / duration) * 100, 100);
        this.updateProgress(progress);
  
        if (progress >= 100) {
          this.stopProgressAnimation();
        }
      }, 16); // ~60fps
    }
  
    stopProgressAnimation() {
      if (this.progressInterval) {
        clearInterval(this.progressInterval);
        this.progressInterval = null;
      }
    }
  
    updateProgress(percent) {
      if (!this.progressBar) return;
      this.progressBar.style.width = `${percent}%`;
    }
  
    destroy() {
      this.stopAutoplay();
      // Remove event listeners and clean up
      if (this.dotsContainer) {
        this.dotsContainer.innerHTML = '';
      }
    }
  }
  
  // Initialize all sliders on the page
  document.addEventListener('DOMContentLoaded', function() {
    const sliders = document.querySelectorAll('.modern-slider');
    console.log('Found sliders:', sliders.length);
    
    sliders.forEach((slider, index) => {
      console.log(`Initializing slider ${index + 1}:`, slider);
      new ModernSlider(slider);
    });
  });
  
  // Export for use in modules
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ModernSlider;
  }
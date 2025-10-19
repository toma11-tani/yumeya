// ========================================
// DOMContentLoaded - 初期化
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initHeroSlider();
    initScrollEffects();
    initSmoothScroll();
    initToTopButton();
});

// ========================================
// モバイルメニュー
// ========================================
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });

        // メニューリンクをクリックしたらメニューを閉じる
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }
}

// ========================================
// ヒーロースライダー
// ========================================
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    let currentSlide = 0;
    const slideInterval = 5000; // 5秒ごとに切り替え

    // スライドを切り替える関数
    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    // 次のスライドへ
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    // ドットクリックイベント
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            goToSlide(index);
            // 自動再生をリセット
            clearInterval(autoSlide);
            autoSlide = setInterval(nextSlide, slideInterval);
        });
    });

    // 自動スライド
    let autoSlide = setInterval(nextSlide, slideInterval);

    // マウスオーバーで一時停止
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', function() {
            clearInterval(autoSlide);
        });

        heroSlider.addEventListener('mouseleave', function() {
            autoSlide = setInterval(nextSlide, slideInterval);
        });
    }
}

// ========================================
// スクロールエフェクト
// ========================================
function initScrollEffects() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        // ヘッダーの背景を調整
        if (currentScroll > 100) {
            header.style.background = 'rgba(44, 44, 44, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.background = 'rgba(44, 44, 44, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        // 要素のフェードインアニメーション
        animateOnScroll();

        lastScroll = currentScroll;
    });
}

// ========================================
// スクロール時のアニメーション
// ========================================
function animateOnScroll() {
    const elements = document.querySelectorAll('.menu-card, .feature-content, .shop-content, .sns-content');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;

        // 要素が画面内に入ったら表示
        if (elementTop < windowHeight * 0.85 && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// 初期状態を設定
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.menu-card, .feature-content, .shop-content, .sns-content');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
});

// ========================================
// スムーススクロール
// ========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // #のみの場合はスキップ
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// トップへ戻るボタン
// ========================================
function initToTopButton() {
    const toTopButton = document.getElementById('toTop');
    
    if (toTopButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                toTopButton.classList.add('show');
            } else {
                toTopButton.classList.remove('show');
            }
        });

        toTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ========================================
// パフォーマンス最適化 - 画像の遅延読み込み
// ========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    // data-src属性を持つ画像を監視
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// ウィンドウリサイズ時の処理
// ========================================
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // モバイルメニューが開いている場合は閉じる
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.getElementById('nav');
        
        if (window.innerWidth > 768) {
            if (menuToggle && nav) {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
            }
        }
    }, 250);
});

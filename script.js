// 页面导航和交互功能
class DevFestWebsite {
    constructor() {
        this.currentPage = 'home';
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupSmoothScrolling();
        this.setupMobileMenu();
        this.setupPageTransitions();
        this.setupIntersectionObserver();
        this.setupTypewriterEffect();
    }

    // 设置导航
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = link.getAttribute('href').substring(1);
                this.navigateToPage(targetPage);
            });
        });

        // 初始激活首页
        this.activatePage('home');
    }

    // 导航到指定页面
    navigateToPage(pageId) {
        // 更新导航激活状态
        this.updateNavActiveState(pageId);
        
        // 页面切换动画
        this.switchPage(pageId);
        
        // 更新当前页面
        this.currentPage = pageId;
    }

    // 更新导航激活状态
    updateNavActiveState(pageId) {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${pageId}`) {
                link.classList.add('active');
            }
        });
    }

    // 页面切换动画
    switchPage(newPageId) {
        const currentPage = document.querySelector('.page.active');
        const newPage = document.getElementById(newPageId);
        
        if (currentPage && newPage) {
            // 淡出当前页面
            currentPage.style.opacity = '0';
            currentPage.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                currentPage.classList.remove('active');
                
                // 显示新页面
                newPage.classList.add('active');
                newPage.style.opacity = '0';
                newPage.style.transform = 'translateY(-20px)';
                
                // 强制重绘
                newPage.offsetHeight;
                
                // 淡入新页面
                setTimeout(() => {
                    newPage.style.opacity = '1';
                    newPage.style.transform = 'translateY(0)';
                    
                    // 滚动到顶部
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 50);
            }, 300);
        }
    }

    // 激活页面
    activatePage(pageId) {
        const page = document.getElementById(pageId);
        if (page) {
            page.classList.add('active');
            page.style.opacity = '1';
            page.style.transform = 'translateY(0)';
        }
    }

    // 设置平滑滚动
    setupSmoothScrolling() {
        // 为快速导航按钮添加点击事件
        const quickNavItems = document.querySelectorAll('.quick-nav-item');
        quickNavItems.forEach(item => {
            item.addEventListener('click', () => {
                const target = item.getAttribute('onclick').match(/'([^']+)'/)[1];
                this.navigateToPage(target);
            });
        });
    }

    // 设置移动端菜单
    setupMobileMenu() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                
                // 汉堡菜单动画
                const bars = navToggle.querySelectorAll('.bar');
                bars[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'rotate(0)';
                bars[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
                bars[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(7px, -6px)' : 'rotate(0)';
            });
        }

        // 点击菜单项后关闭移动菜单
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const bars = navToggle.querySelectorAll('.bar');
                    bars[0].style.transform = 'rotate(0)';
                    bars[1].style.opacity = '1';
                    bars[2].style.transform = 'rotate(0)';
                }
            });
        });
    }

    // 设置页面过渡效果
    setupPageTransitions() {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => {
            page.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            page.style.opacity = '0';
            page.style.transform = 'translateY(20px)';
        });
    }

    // 设置交叉观察器（用于动画效果）
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    // 为卡片添加延迟动画
                    if (entry.target.classList.contains('content-card') || 
                        entry.target.classList.contains('quick-nav-item')) {
                        const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                        entry.target.style.transitionDelay = `${delay}ms`;
                    }
                }
            });
        }, observerOptions);

        // 观察所有需要动画的元素
        const animatedElements = document.querySelectorAll('.content-card, .quick-nav-item, .tech-diagram, .code-example');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // 设置打字机效果
    setupTypewriterEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const text = heroTitle.innerHTML;
            heroTitle.innerHTML = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    heroTitle.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            };
            typeWriter();
        }
    }

    // 滚动到指定区域（用于按钮）
    scrollToSection(sectionId) {
        this.navigateToPage(sectionId);
    }
}

// 工具函数
const Utils = {
    // 防抖函数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // 节流函数
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // 格式化日期
    formatDate(date) {
        return new Date(date).toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
};

// 初始化网站
document.addEventListener('DOMContentLoaded', () => {
    const website = new DevFestWebsite();
    
    // 添加滚动时的导航栏效果
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', Utils.throttle(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // 向下滚动
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // 向上滚动
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    }, 100));

    // 添加加载动画
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // 控制台欢迎信息
    console.log('%c🎉 欢迎来到 Google DevFest Workshop 网站！', 
        'color: #667eea; font-size: 18px; font-weight: bold;');
    console.log('%c👨‍💻 开发者: Weslie', 
        'color: #764ba2; font-size: 14px;');
    console.log('%c📧 联系: wesliecoding@gmail.com', 
        'color: #764ba2; font-size: 14px;');
});

// 全局函数供 HTML 调用
function scrollToSection(sectionId) {
    if (window.website) {
        window.website.scrollToSection(sectionId);
    }
}

// 将网站实例暴露给全局
window.website = new DevFestWebsite();
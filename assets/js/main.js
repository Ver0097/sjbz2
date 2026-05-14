/**
 * 青天数据标注官网 - 交互脚本
 * 处理导航栏、移动菜单、平滑滚动等交互功能
 */

document.addEventListener('DOMContentLoaded', function() {
    // ===================== 导航栏滚动效果 =====================
    const navbar = document.getElementById('navbar');
    let lastScrollY = 0;

    function handleScroll() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        lastScrollY = currentScrollY;
    }

    // 使用防抖优化滚动事件
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(handleScroll, 10);
    });

    // 初始化检查
    handleScroll();

    // ===================== 移动端菜单切换 =====================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    let isMenuOpen = false;

    function toggleMobileMenu() {
        isMenuOpen = !isMenuOpen;

        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('active');
            menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
        } else {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('active');
            menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // 点击导航链接后关闭移动菜单
    const mobileNavLinks = document.querySelectorAll('.nav-link-mobile');
    mobileNavLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (isMenuOpen) {
                toggleMobileMenu();
            }
        });
    });

    // ===================== 平滑滚动导航 =====================
    const allNavLinks = document.querySelectorAll('a[href^="#"]');

    allNavLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            const targetElement = document.querySelector(href);

            if (targetElement) {
                e.preventDefault();

                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===================== 表单处理 =====================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // 获取表单数据
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            // 简单验证
            if (!formData.name || !formData.phone || !formData.message) {
                alert('请填写必填项：姓名、电话、留言内容');
                return;
            }

            // 验证手机号格式（简单验证）
            const phoneRegex = /^1[3-9]\d{9}$/;
            if (!phoneRegex.test(formData.phone)) {
                alert('请输入正确的手机号码');
                return;
            }

            // 这里可以添加实际的表单提交逻辑
            // 由于是静态页面，仅显示提交成功提示
            alert('感谢您的咨询！我们会尽快与您联系。');

            // 重置表单
            contactForm.reset();
        });
    }

    // ===================== 滚动动画触发 =====================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // 观察需要动画的元素
    const animateElements = document.querySelectorAll('.service-card, .advantage-item, .solution-card, .testimonial-card');

    animateElements.forEach(function(element) {
        animateOnScroll.observe(element);
    });

    // ===================== 客户 Logo hover 效果 =====================
    const clientLogos = document.querySelectorAll('.client-logo');

    clientLogos.forEach(function(logo) {
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });

        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // ===================== 行业标签点击 =====================
    const industryTags = document.querySelectorAll('.industry-tag');

    industryTags.forEach(function(tag) {
        tag.addEventListener('click', function() {
            // 可以添加跳转到对应解决方案的逻辑
            const solutionSection = document.getElementById('solutions');
            if (solutionSection) {
                window.scrollTo({
                    top: solutionSection.offsetTop - navbar.offsetHeight,
                    behavior: 'smooth'
                });
            }
        });
    });
});
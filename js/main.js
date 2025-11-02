// 引入认证模块

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单切换
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            // 添加平滑过渡动画
            mobileMenu.classList.toggle('max-h-0');
            mobileMenu.classList.toggle('max-h-screen');
            mobileMenu.classList.add('transition-all', 'duration-300', 'ease-in-out');
        });
    }
    
    // 返回顶部按钮
    const backToTopButton = document.getElementById('back-to-top');
    
    if (backToTopButton) {
        // 监听滚动事件，控制返回顶部按钮的显示和隐藏
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.remove('opacity-0', 'invisible');
                backToTopButton.classList.add('opacity-100', 'visible');
                // 添加弹跳动画
                backToTopButton.classList.add('animate-bounce');
            } else {
                backToTopButton.classList.remove('opacity-100', 'visible', 'animate-bounce');
                backToTopButton.classList.add('opacity-0', 'invisible');
            }
        });
        
        // 点击返回顶部按钮，平滑滚动到页面顶部
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // 导航栏滚动效果
    const header = document.querySelector('header');
    let lastScrollY = window.scrollY;
    
    if (header) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // 向下滚动且超过50px时，添加阴影和半透明背景
            if (scrollTop > 50) {
                header.classList.add('shadow-md', 'bg-white/95', 'backdrop-blur-sm');
                header.classList.remove('shadow-sm');
            } else {
                header.classList.remove('shadow-md', 'bg-white/95', 'backdrop-blur-sm');
                header.classList.add('shadow-sm');
            }
            
            lastScrollY = scrollTop;
        });
    }
    
    // 初始化认证模块
    if (typeof Auth !== 'undefined') {
        Auth.initAuthUI();
    }
    
    // 阅读统计图表
    const readChartCanvas = document.getElementById('readChart');
    
    if (readChartCanvas && typeof Chart !== 'undefined') {
        const ctx = readChartCanvas.getContext('2d');
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
                datasets: [{
                    label: '阅读量',
                    data: [120, 190, 150, 200, 250, 300, 280],
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderColor: '#3B82F6',
                    borderWidth: 2,
                    pointBackgroundColor: '#3B82F6',
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(226, 232, 240, 0.5)'
                        },
                        ticks: {
                            color: '#6B7280',
                            font: {
                                size: 10
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#6B7280',
                            font: {
                                size: 10
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        titleColor: '#1E293B',
                        bodyColor: '#4B5563',
                        borderColor: '#E2E8F0',
                        borderWidth: 1,
                        padding: 12,
                        boxPadding: 6,
                        usePointStyle: true,
                        callbacks: {
                            label: function(context) {
                                return `阅读量: ${context.raw}`;
                            }
                        }
                    }
                }
            }
        });
    }
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 卡片悬停动画效果增强
    document.querySelectorAll('.card-hover').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)';
        });
    });
    
    // 搜索功能模拟
    const searchButtons = document.querySelectorAll('.fa-search');
    searchButtons.forEach(button => {
        button.parentElement.addEventListener('click', () => {
            const searchInput = button.parentElement.previousElementSibling || button.parentElement.querySelector('input');
            if (searchInput && searchInput.value.trim()) {
                // 创建搜索结果动画
                const searchResult = document.createElement('div');
                searchResult.className = 'fixed top-1/4 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-lg p-6 max-w-md w-full z-50 opacity-0 transition-all duration-300';
                searchResult.innerHTML = `
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="font-bold text-lg">搜索结果</h3>
                        <button class="close-search text-gray-400 hover:text-gray-600"><i class="fa fa-times"></i></button>
                    </div>
                    <p>您搜索的：<span class="font-medium">${searchInput.value}</span></p>
                    <div class="mt-3 text-gray-500">抱歉，这是一个静态演示，无法进行实际搜索。</div>
                `;
                document.body.appendChild(searchResult);
                
                // 显示搜索结果框
                setTimeout(() => {
                    searchResult.classList.add('opacity-100');
                }, 10);
                
                // 关闭按钮事件
                searchResult.querySelector('.close-search').addEventListener('click', () => {
                    searchResult.classList.remove('opacity-100');
                    setTimeout(() => {
                        document.body.removeChild(searchResult);
                    }, 300);
                });
            }
        });
    });
    
    // 订阅表单提交处理
    const subscribeForms = document.querySelectorAll('form');
    subscribeForms.forEach(form => {
        if (form.querySelector('input[type="email"]')) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailInput = form.querySelector('input[type="email"]');
                if (emailInput && emailInput.value.trim()) {
                    // 创建订阅成功提示动画
                    const successMessage = document.createElement('div');
                    successMessage.className = 'fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 opacity-0 transition-all duration-300';
                    successMessage.innerHTML = '<i class="fa fa-check-circle mr-2"></i> 订阅成功！感谢您的支持。';
                    document.body.appendChild(successMessage);
                    
                    // 显示提示
                    setTimeout(() => {
                        successMessage.classList.add('opacity-100');
                    }, 10);
                    
                    // 3秒后隐藏提示
                    setTimeout(() => {
                        successMessage.classList.remove('opacity-100');
                        setTimeout(() => {
                            document.body.removeChild(successMessage);
                        }, 300);
                    }, 3000);
                    
                    form.reset();
                } else {
                    // 使用更友好的提示方式替代alert
                    const errorMessage = document.createElement('div');
                    errorMessage.className = 'fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 opacity-0 transition-all duration-300';
                    errorMessage.innerHTML = '<i class="fa fa-exclamation-circle mr-2"></i> 请输入有效的邮箱地址';
                    document.body.appendChild(errorMessage);
                    
                    setTimeout(() => {
                        errorMessage.classList.add('opacity-100');
                    }, 10);
                    
                    setTimeout(() => {
                        errorMessage.classList.remove('opacity-100');
                        setTimeout(() => {
                            document.body.removeChild(errorMessage);
                        }, 300);
                    }, 3000);
                }
            });
        }
    });
    
    // 添加导航项悬停效果
    const navItems = document.querySelectorAll('nav a');
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.classList.add('scale-105');
        });
        item.addEventListener('mouseleave', function() {
            this.classList.remove('scale-105');
        });
    });
    
    // 图片懒加载效果
    const images = document.querySelectorAll('img');
    
    // 检查图片是否在视口中
    function checkImageVisibility() {
        images.forEach(image => {
            const rect = image.getBoundingClientRect();
            const windowHeight = window.innerHeight || document.documentElement.clientHeight;
            const isVisible = rect.top <= windowHeight && rect.bottom >= 0;
            
            if (isVisible) {
                // 如果图片有data-src属性，则加载图片
                if (image.dataset.src) {
                    image.src = image.dataset.src;
                    image.removeAttribute('data-src');
                    // 添加淡入效果
                    image.classList.add('opacity-100');
                    image.classList.remove('opacity-0');
                }
            }
        });
    }
    
    // 初始化图片懒加载
    function initImageLazyLoading() {
        images.forEach(image => {
            if (image.complete) return;
            
            // 保存原始src并设置占位图
            if (!image.dataset.src) {
                image.dataset.src = image.src;
                image.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22' + image.width + '%22%20height%3D%22' + image.height + '%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20' + image.width + '%20' + image.height + '%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_16b817f421d%20text%20%7B%20fill%3Argba(200%2C200%2C200%2C.5)%3Bfont-weight%3Anormal%3Bfont-family%3AHelvetica%2C%20monospace%3Bfont-size%3A' + (image.width * 0.09) + '%20pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_16b817f421d%22%3E%3Crect%20width%3D%22' + image.width + '%22%20height%3D%22' + image.height + '%22%20fill%3D%22%23f5f5f5%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%22' + (image.width * 0.45) + '%22%20y%3D%22' + (image.height * 0.55) + '%22%3E加载中...%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E';
            }
            
            // 添加过渡效果类
            image.classList.add('transition-opacity', 'duration-700', 'opacity-0');
        });
        
        // 初始检查可见图片
        checkImageVisibility();
        
        // 滚动时检查可见图片
        window.addEventListener('scroll', checkImageVisibility);
    }
    
    // 页面加载完成后初始化图片懒加载
    window.addEventListener('load', initImageLazyLoading);
    
    // 添加按钮悬停微动画
    const buttons = document.querySelectorAll('button, a:not(nav a, article a)');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.classList.add('shadow-md', 'transform', 'translate-y-[-2px]', 'transition-all', 'duration-300');
        });
        button.addEventListener('mouseleave', function() {
            this.classList.remove('shadow-md', 'transform', 'translate-y-[-2px]', 'transition-all', 'duration-300');
        });
        button.addEventListener('mousedown', function() {
            this.classList.add('transform', 'translate-y-[0px]');
        });
        button.addEventListener('mouseup', function() {
            this.classList.remove('transform', 'translate-y-[0px]');
        });
    });
    
    // 文章链接点击效果
    const articleLinks = document.querySelectorAll('article a');
    articleLinks.forEach(link => {
        if (link.getAttribute('href') === 'article-detail.html') {
            link.addEventListener('click', (e) => {
                // 在实际应用中，这里会跳转到文章详情页
                // 但在这个静态演示中，我们只显示一个提示
                e.preventDefault();
                const articleTitle = link.textContent;
                
                // 添加页面过渡动画
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.3s ease';
                
                setTimeout(() => {
                    alert(`即将跳转到文章：${articleTitle}`);
                    // 重置透明度
                    document.body.style.opacity = '1';
                    // 如果要实际跳转，可以取消下面一行的注释
                    // window.location.href = 'article-detail.html';
                }, 300);
            });
        }
    });
    
    // 添加标签点击动画
    const tagLinks = document.querySelectorAll('.bg-gray-100.rounded-full');
    tagLinks.forEach(tag => {
        tag.addEventListener('click', (e) => {
            e.preventDefault();
            const tagName = tag.textContent;
            
            // 创建点击效果
            tag.classList.add('scale-95');
            setTimeout(() => {
                tag.classList.remove('scale-95');
            }, 150);
            
            alert(`查看标签：${tagName} 的所有文章`);
        });
    });
    
    // 添加点赞按钮动画
    const likeButtons = document.querySelectorAll('.fa-thumbs-up');
    likeButtons.forEach(button => {
        button.parentElement.addEventListener('click', () => {
            button.classList.add('text-primary', 'animate-pulse');
            setTimeout(() => {
                button.classList.remove('animate-pulse');
            }, 1000);
        });
    });
    
    // 添加收藏按钮动画
    const bookmarkButtons = document.querySelectorAll('.fa-bookmark');
    bookmarkButtons.forEach(button => {
        button.parentElement.addEventListener('click', () => {
            if (!button.classList.contains('text-primary')) {
                button.classList.add('text-primary');
                button.classList.add('animate-bounce');
                setTimeout(() => {
                    button.classList.remove('animate-bounce');
                }, 1000);
            } else {
                button.classList.remove('text-primary');
            }
        });
    });
    
    // 页面加载完成后的淡入效果
    window.addEventListener('load', () => {
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 100 * index);
        });
    });
    
    // 滚动时的元素淡入效果
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        const windowHeight = window.innerHeight;
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementPosition < windowHeight - elementVisible) {
                element.classList.add('opacity-100', 'translate-y-0');
                element.classList.remove('opacity-0', 'translate-y-10');
            }
        });
    };
    
    // 初始化动画类
    const initializeAnimationClasses = () => {
        const elements = document.querySelectorAll('article, .card-hover, .sidebar-widget');
        elements.forEach(element => {
            element.classList.add('animate-on-scroll', 'transition-all', 'duration-700', 'ease-out', 'opacity-0', 'translate-y-10');
        });
    };
    
    // 页面加载时初始化动画类
    window.addEventListener('load', initializeAnimationClasses);
    
    // 滚动时执行动画
    window.addEventListener('scroll', animateOnScroll);
    
    // 初始执行一次，确保可见元素也能被动画化
    window.addEventListener('load', animateOnScroll);
    
    // 添加滚动进度条
    function initScrollProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.id = 'scrollProgressBar';
        progressBar.className = 'fixed top-0 left-0 h-1 bg-primary z-50 transition-all duration-300';
        progressBar.style.width = '0%';
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }
    
    // 初始化滚动进度条
    window.addEventListener('load', initScrollProgressBar);
    
    // 添加文章阅读时间估计
    function addReadingTimeEstimates() {
        const articles = document.querySelectorAll('article');
        articles.forEach(article => {
            // 计算文章内容的字数
            const content = article.textContent || article.innerText;
            const wordCount = content.split(/\s+/).length;
            
            // 假设平均阅读速度为每分钟200字
            const readingTime = Math.ceil(wordCount / 200);
            
            // 检查是否已经有阅读时间显示
            if (!article.querySelector('.reading-time')) {
                const readingTimeElement = document.createElement('div');
                readingTimeElement.className = 'reading-time text-sm text-gray-500 mt-2 flex items-center';
                readingTimeElement.innerHTML = '<i class="fa fa-clock-o mr-1"></i> 阅读时间约 ' + readingTime + ' 分钟';
                
                // 尝试将阅读时间添加到文章标题下方
                const titleElement = article.querySelector('h2, h3, h4');
                if (titleElement && titleElement.nextElementSibling) {
                    titleElement.parentNode.insertBefore(readingTimeElement, titleElement.nextElementSibling);
                } else {
                    // 如果找不到合适的位置，就添加到文章底部
                    article.appendChild(readingTimeElement);
                }
            }
        });
    }
    
    // 页面加载完成后添加阅读时间估计
    window.addEventListener('load', addReadingTimeEstimates);
});
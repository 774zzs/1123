// 认证相关功能模块
const Auth = {
    // 检查用户是否已登录
    isLoggedIn: function() {
        const user = localStorage.getItem('user');
        if (user) {
            try {
                const userObj = JSON.parse(user);
                return userObj.isLoggedIn === true;
            } catch (e) {
                return false;
            }
        }
        return false;
    },
    
    // 获取当前登录用户信息
    getCurrentUser: function() {
        if (this.isLoggedIn()) {
            try {
                const user = localStorage.getItem('user');
                return JSON.parse(user);
            } catch (e) {
                return null;
            }
        }
        return null;
    },
    
    // 登录函数
    login: function(email, password, remember = false) {
        // 在实际应用中，这里应该发送API请求到后端进行验证
        return new Promise((resolve, reject) => {
            // 模拟API请求延迟
            setTimeout(() => {
                // 简单的登录验证逻辑
                // 在实际应用中应该替换为真实的后端验证
                if (email === 'demo@example.com' && password === 'password') {
                    // 构建用户信息对象
                    const userInfo = {
                        email: email,
                        isLoggedIn: true,
                        remember: remember,
                        displayName: 'Demo User',
                        avatar: '',
                        role: 'user',
                        lastLogin: new Date().toISOString()
                    };
                    
                    // 保存登录状态到localStorage
                    localStorage.setItem('user', JSON.stringify(userInfo));
                    resolve({ success: true, user: userInfo });
                } else {
                    reject({ success: false, message: '邮箱或密码错误，请重试' });
                }
            }, 500);
        });
    },
    
    // 登出函数
    logout: function() {
        localStorage.removeItem('user');
        // 可选：清除会话相关的其他数据
        window.location.href = 'index.html';
    },
    
    // 验证登录状态并重定向
    ensureAuthenticated: function() {
        if (!this.isLoggedIn()) {
            window.location.href = 'login.html';
        }
    },
    
    // 在页面加载时检查登录状态并更新UI
    initAuthUI: function() {
        // 检查是否已登录
        if (this.isLoggedIn()) {
            const user = this.getCurrentUser();
            this.updateNavigationForLoggedInUser(user);
        } else {
            this.updateNavigationForGuestUser();
        }
    },
    
    // 更新导航栏为已登录状态
    updateNavigationForLoggedInUser: function(user) {
        // 查找导航栏中的登录按钮容器
        const authContainer = document.getElementById('auth-container');
        if (authContainer) {
            authContainer.innerHTML = `
                <div class="flex items-center space-x-4">
                    <div class="relative group">
                        <button class="flex items-center space-x-2 text-gray-600 hover:text-primary transition-custom">
                            <i class="fa fa-user-circle text-xl"></i>
                            <span class="hidden md:inline font-medium">${user.displayName || user.email}</span>
                            <i class="fa fa-caret-down text-xs"></i>
                        </button>
                        <div class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50 hidden group-hover:block transition-all duration-200 transform origin-top-right">
                            <a href="profile.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">个人资料</a>
                            <a href="dashboard.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">管理后台</a>
                            <div class="border-t border-gray-200 my-1"></div>
                            <button id="logout-button" class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">退出登录</button>
                        </div>
                    </div>
                </div>
            `;
            
            // 添加退出登录事件监听
            document.getElementById('logout-button').addEventListener('click', () => {
                this.logout();
            });
        }
    },
    
    // 更新导航栏为游客状态
    updateNavigationForGuestUser: function() {
        // 查找导航栏中的登录按钮容器
        const authContainer = document.getElementById('auth-container');
        if (authContainer) {
            authContainer.innerHTML = `
                <div class="flex items-center space-x-4">
                    <a href="login.html" class="text-gray-600 font-medium hover:text-primary transition-custom">
                        <i class="fa fa-sign-in mr-1"></i>
                        <span class="hidden md:inline">登录</span>
                    </a>
                </div>
            `;
        }
    },
    
    // 增强安全性：定期验证会话有效性
    validateSession: function() {
        // 在实际应用中，这里可以调用后端API验证会话是否有效
        // 这里简单实现一个基于时间的验证
        const user = this.getCurrentUser();
        if (user && user.lastLogin) {
            const lastLoginTime = new Date(user.lastLogin);
            const now = new Date();
            const diffHours = (now - lastLoginTime) / (1000 * 60 * 60);
            
            // 如果会话超过24小时，自动登出
            if (diffHours > 24 && !user.remember) {
                this.logout();
                return false;
            }
            
            // 更新最后活跃时间
            if (diffHours > 1) {
                user.lastLogin = now.toISOString();
                localStorage.setItem('user', JSON.stringify(user));
            }
        }
        return true;
    }
};

// 导出Auth对象供其他模块使用
if (typeof module !== 'undefined') {
    module.exports = Auth;
}
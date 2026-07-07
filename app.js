/**
 * 九感 - 主应用
 * 整合所有模块，启动应用
 */

const App = {
    /**
     * 初始化应用
     */
    init() {
        console.log('🌙 九感初始化中...');

        // 检查隐私支持
        this.checkPrivacySupport();

        // 加载用户设置
        this.loadSettings();

        // 初始化聊天组件
        Chat.init();

        // 显示启动界面
        this.showSplashScreen();

        // 清理旧数据
        this.cleanupOldData();

        console.log('✨ 九感初始化完成');
    },

    /**
     * 检查隐私支持
     */
    checkPrivacySupport() {
        const support = Privacy.getPrivacySupportStatus();
        console.log('Privacy support:', support);

        if (!support.localStorage) {
            console.warn('localStorage not supported, some features may not work');
        }
    },

    /**
     * 加载用户设置
     */
    loadSettings() {
        const settings = Storage.getSettings();
        console.log('User settings:', settings);

        // 应用设置
        this.applySettings(settings);
    },

    /**
     * 应用设置
     * @param {Object} settings - 用户设置
     */
    applySettings(settings) {
        // 主题
        if (settings.theme === 'dark') {
            document.body.classList.add('dark-theme');
        }

        // 语言
        document.documentElement.lang = settings.language || 'zh-CN';
    },

    /**
     * 显示启动界面
     */
    showSplashScreen() {
        const splashScreen = document.getElementById('splash-screen');
        const mainScreen = document.getElementById('main-screen');

        if (splashScreen && mainScreen) {
            // 2秒后隐藏启动界面
            setTimeout(() => {
                splashScreen.style.animation = 'fadeOut 0.5s ease forwards';
                mainScreen.classList.remove('hidden');
                mainScreen.style.animation = 'fadeIn 0.5s ease forwards';
            }, 2000);
        }
    },

    /**
     * 清理旧数据
     */
    cleanupOldData() {
        Privacy.checkAndClearOldData();
    },

    /**
     * 导出用户数据
     */
    exportData() {
        const data = Privacy.exportUserData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `nine_senses_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        Chat.showNotification('数据导出成功', 'success');
    },

    /**
     * 导入用户数据
     * @param {File} file - JSON文件
     */
    importData(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                const success = Privacy.importUserData(data);

                if (success) {
                    Chat.showNotification('数据导入成功', 'success');
                    Chat.loadHistory();
                } else {
                    Chat.showNotification('数据导入失败', 'error');
                }
            } catch (error) {
                console.error('Import error:', error);
                Chat.showNotification('数据格式错误', 'error');
            }
        };
        reader.readAsText(file);
    },

    /**
     * 清除所有数据
     */
    clearAllData() {
        if (confirm('确定要清除所有数据吗？此操作不可恢复。')) {
            Privacy.clearBrowserData();
            Chat.loadHistory();
            Chat.showNotification('所有数据已清除', 'success');
        }
    }
};

// 启动应用
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// 全局错误处理
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

// 未处理的Promise错误
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});

// 导出应用
window.App = App;

/**
 * 九感 - 本地存储工具
 * 用于管理用户数据的本地存储
 */

const Storage = {
    /**
     * 获取存储的数据
     * @param {string} key - 存储键
     * @param {*} defaultValue - 默认值
     * @returns {*} 存储的数据
     */
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(`nine_senses_${key}`);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage get error:', error);
            return defaultValue;
        }
    },

    /**
     * 设置存储的数据
     * @param {string} key - 存储键
     * @param {*} value - 存储的值
     */
    set(key, value) {
        try {
            localStorage.setItem(`nine_senses_${key}`, JSON.stringify(value));
        } catch (error) {
            console.error('Storage set error:', error);
        }
    },

    /**
     * 删除存储的数据
     * @param {string} key - 存储键
     */
    remove(key) {
        try {
            localStorage.removeItem(`nine_senses_${key}`);
        } catch (error) {
            console.error('Storage remove error:', error);
        }
    },

    /**
     * 清空所有存储的数据
     */
    clear() {
        try {
            Object.keys(localStorage)
                .filter(key => key.startsWith('nine_senses_'))
                .forEach(key => localStorage.removeItem(key));
        } catch (error) {
            console.error('Storage clear error:', error);
        }
    },

    /**
     * 获取历史记录
     * @returns {Array} 历史记录数组
     */
    getHistory() {
        return this.get('history', []);
    },

    /**
     * 添加历史记录
     * @param {Object} record - 记录对象 {question, answer, timestamp}
     */
    addHistory(record) {
        const history = this.getHistory();
        history.unshift({
            ...record,
            id: Date.now(),
            timestamp: new Date().toISOString()
        });

        // 只保留最近50条记录
        if (history.length > 50) {
            history.pop();
        }

        this.set('history', history);
    },

    /**
     * 清空历史记录
     */
    clearHistory() {
        this.set('history', []);
    },

    /**
     * 获取用户设置
     * @returns {Object} 用户设置
     */
    getSettings() {
        return this.get('settings', {
            theme: 'light',
            notifications: true,
            language: 'zh-CN'
        });
    },

    /**
     * 保存用户设置
     * @param {Object} settings - 用户设置
     */
    saveSettings(settings) {
        this.set('settings', settings);
    },

    /**
     * 获取今日签文
     * @returns {Object|null} 今日签文
     */
    getDailySign() {
        const sign = this.get('dailySign');
        if (sign && sign.date === new Date().toDateString()) {
            return sign;
        }
        return null;
    },

    /**
     * 保存今日签文
     * @param {Object} sign - 签文对象
     */
    saveDailySign(sign) {
        this.set('dailySign', {
            ...sign,
            date: new Date().toDateString()
        });
    }
};

// 导出存储工具
window.Storage = Storage;

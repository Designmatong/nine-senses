/**
 * 九感 - 聊天交互组件
 * 处理用户与九感的交互
 */

const Chat = {
    /**
     * 初始化聊天组件
     */
    init() {
        this.bindEvents();
        this.loadHistory();
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 问卦按钮
        const submitBtn = document.getElementById('submit-question-btn');
        if (submitBtn) {
            submitBtn.addEventListener('click', () => this.handleSubmit());
        }

        // 问题输入框
        const questionInput = document.getElementById('question-input');
        if (questionInput) {
            questionInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.handleSubmit();
                }
            });
        }

        // 求签按钮
        const getSignBtn = document.getElementById('get-sign-btn');
        if (getSignBtn) {
            getSignBtn.addEventListener('click', () => this.handleDailySign());
        }

        // 关闭模态框按钮
        const closeModalBtn = document.getElementById('close-modal-btn');
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => this.closeModal());
        }

        // 分享按钮
        const shareModalBtn = document.getElementById('share-modal-btn');
        if (shareModalBtn) {
            shareModalBtn.addEventListener('click', () => this.handleShare());
        }

        // 清空历史按钮
        const clearHistoryBtn = document.getElementById('clear-history-btn');
        if (clearHistoryBtn) {
            clearHistoryBtn.addEventListener('click', () => this.handleClearHistory());
        }

        // 点击模态框外部关闭
        const modalOverlay = document.querySelector('.modal-overlay');
        if (modalOverlay) {
            modalOverlay.addEventListener('click', () => this.closeModal());
        }
    },

    /**
     * 处理问卦提交
     */
    handleSubmit() {
        const questionInput = document.getElementById('question-input');
        const question = questionInput.value.trim();

        if (!question) {
            this.showNotification('请说出你的困惑', 'warning');
            return;
        }

        // 显示加载状态
        this.showLoading();

        // 模拟思考延迟
        setTimeout(() => {
            // 分析问题并生成签文
            const sign = Analyzer.analyzeAndGenerate(question);

            // 生成诗意回复
            const response = this.generateResponse(question, sign);

            // 保存到历史记录
            Storage.addHistory({
                question: question,
                answer: response,
                sign: sign
            });

            // 显示结果
            this.showResult(response);

            // 清空输入框
            questionInput.value = '';

            // 隐藏加载状态
            this.hideLoading();

            // 刷新历史记录
            this.loadHistory();
        }, 1500);
    },

    /**
     * 处理每日签文
     */
    handleDailySign() {
        // 检查是否已经获取过今日签文
        const existingSign = Storage.getDailySign();
        if (existingSign) {
            this.showResult(existingSign.response);
            return;
        }

        // 显示加载状态
        this.showLoading();

        setTimeout(() => {
            // 随机选择一个玄学系统
            const systems = ['zhouyi', 'tarot', 'constellation'];
            const system = systems[Math.floor(Math.random() * systems.length)];

            let sign;
            switch (system) {
                case 'zhouyi':
                    sign = Zhouyi.generateSign();
                    break;
                case 'tarot':
                    sign = Tarot.generateSign();
                    break;
                case 'constellation':
                    sign = Constellation.generateSign();
                    break;
            }

            // 生成每日签文回复
            const response = this.generateDailySignResponse(sign);

            // 保存今日签文
            Storage.saveDailySign({
                sign: sign,
                response: response
            });

            // 显示结果
            this.showResult(response);

            // 隐藏加载状态
            this.hideLoading();
        }, 1000);
    },

    /**
     * 生成问卦回复
     * @param {string} question - 用户问题
     * @param {Object} sign - 签文对象
     * @returns {string} 回复内容
     */
    generateResponse(question, sign) {
        const { divinationSystem, customPoetry, customAdvice } = sign;

        let response = '';

        // 开头
        response += '━━━━━━━━━━━━━━━━━━━━━━\n';
        response += '🌙 九感解惑\n';
        response += '━━━━━━━━━━━━━━━━━━━━━━\n\n';

        // 诗意描述
        response += `"${customPoetry}"\n\n`;

        // 签文类型
        switch (divinationSystem) {
            case 'zhouyi':
                response += `此乃「${sign.hexagram}」卦，${sign.title}。\n`;
                response += `${sign.description}\n\n`;
                response += `卦辞：${sign.poetry}\n`;
                break;
            case 'tarot':
                response += `塔罗指引：${sign.name}（${sign.nameEn}）\n`;
                response += sign.isReversed ? '（逆位）\n' : '（正位）\n';
                response += `牌义：${sign.meaning}\n`;
                break;
            case 'constellation':
                response += `星座指引：${sign.name} ${sign.symbol}\n`;
                response += `元素：${sign.element}\n`;
                response += `特质：${sign.traits}\n`;
                response += `幸运色：${sign.luckyColor}\n`;
                response += `幸运数字：${sign.luckyNumber}\n`;
                break;
        }

        response += '\n';

        // 建议
        response += `九感建议：${customAdvice}\n`;
        response += `运势：${sign.fortune}\n`;

        response += '\n';
        response += '━━━━━━━━━━━━━━━━━━━━━━\n';
        response += `  📿 九感 · ${divinationSystem === 'zhouyi' ? '周易' : divinationSystem === 'tarot' ? '塔罗' : '星座'}\n`;
        response += '━━━━━━━━━━━━━━━━━━━━━━';

        return response;
    },

    /**
     * 生成每日签文回复
     * @param {Object} sign - 签文对象
     * @returns {string} 回复内容
     */
    generateDailySignResponse(sign) {
        let response = '';

        response += '━━━━━━━━━━━━━━━━━━━━━━\n';
        response += '🌙 今日签文\n';
        response += '━━━━━━━━━━━━━━━━━━━━━━\n\n';

        // 根据类型生成签文
        switch (sign.type) {
            case 'zhouyi':
                response += `今日卦象：${sign.hexagram}（${sign.title}）\n`;
                response += `${sign.description}\n\n`;
                response += `卦辞：${sign.poetry}\n`;
                response += `建议：${sign.advice}\n`;
                break;
            case 'tarot':
                response += `今日塔罗：${sign.name}（${sign.nameEn}）\n`;
                response += sign.isReversed ? '（逆位）\n' : '（正位）\n';
                response += `牌义：${sign.meaning}\n`;
                response += `建议：${sign.advice}\n`;
                break;
            case 'constellation':
                response += `今日星座：${sign.name} ${sign.symbol}\n`;
                response += `元素：${sign.element}\n`;
                response += `特质：${sign.traits}\n`;
                response += `幸运色：${sign.luckyColor}\n`;
                response += `幸运数字：${sign.luckyNumber}\n`;
                response += `建议：${sign.advice}\n`;
                break;
        }

        response += '\n';
        response += `运势：${sign.fortune}\n`;
        response += '\n';
        response += '━━━━━━━━━━━━━━━━━━━━━━\n';
        response += '  📿 九感 · 每日签文\n';
        response += '━━━━━━━━━━━━━━━━━━━━━━';

        return response;
    },

    /**
     * 显示结果
     * @param {string} content - 结果内容
     */
    showResult(content) {
        const modal = document.getElementById('result-modal');
        const resultContent = document.getElementById('result-content');

        if (modal && resultContent) {
            resultContent.innerHTML = `<pre class="sign-text">${content}</pre>`;
            modal.classList.remove('hidden');
        }
    },

    /**
     * 关闭模态框
     */
    closeModal() {
        const modal = document.getElementById('result-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    },

    /**
     * 显示加载状态
     */
    showLoading() {
        const submitBtn = document.getElementById('submit-question-btn');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="submit-icon">⏳</span><span class="submit-text">解卦中...</span>';
        }
    },

    /**
     * 隐藏加载状态
     */
    hideLoading() {
        const submitBtn = document.getElementById('submit-question-btn');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span class="submit-icon">✨</span><span class="submit-text">问卦</span>';
        }
    },

    /**
     * 显示通知
     * @param {string} message - 通知内容
     * @param {string} type - 通知类型
     */
    showNotification(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        // 添加到页面
        document.body.appendChild(notification);

        // 3秒后自动移除
        setTimeout(() => {
            notification.remove();
        }, 3000);
    },

    /**
     * 加载历史记录
     */
    loadHistory() {
        const historyList = document.getElementById('history-list');
        if (!historyList) return;

        const history = Storage.getHistory();

        if (history.length === 0) {
            historyList.innerHTML = '<div class="history-empty">暂无历史记录</div>';
            return;
        }

        historyList.innerHTML = history.map(record => `
            <div class="history-item" data-id="${record.id}">
                <div class="history-question">${this.truncateText(record.question, 50)}</div>
                <div class="history-answer">${this.truncateText(record.answer, 80)}</div>
            </div>
        `).join('');

        // 绑定点击事件
        historyList.querySelectorAll('.history-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = parseInt(item.dataset.id);
                const record = history.find(r => r.id === id);
                if (record) {
                    this.showResult(record.answer);
                }
            });
        });
    },

    /**
     * 截断文本
     * @param {string} text - 原文本
     * @param {number} maxLength - 最大长度
     * @returns {string} 截断后的文本
     */
    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    },

    /**
     * 处理分享
     */
    handleShare() {
        const resultContent = document.getElementById('result-content');
        if (!resultContent) return;

        const content = resultContent.textContent;

        // 尝试使用Web Share API
        if (navigator.share) {
            navigator.share({
                title: '九感 - 以诗为引，以心为镜',
                text: content,
                url: window.location.href
            }).catch(err => {
                console.log('Share cancelled:', err);
            });
        } else {
            // 降级到复制到剪贴板
            navigator.clipboard.writeText(content).then(() => {
                this.showNotification('已复制到剪贴板', 'success');
            }).catch(err => {
                console.error('Copy failed:', err);
                this.showNotification('复制失败，请手动复制', 'error');
            });
        }
    },

    /**
     * 处理清空历史
     */
    handleClearHistory() {
        if (confirm('确定要清空所有历史记录吗？')) {
            Storage.clearHistory();
            this.loadHistory();
            this.showNotification('历史记录已清空', 'success');
        }
    }
};

// 导出聊天组件
window.Chat = Chat;

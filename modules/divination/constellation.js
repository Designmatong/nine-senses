/**
 * 九感 - 星座模块
 * 基于星座的签文生成
 */

const Constellation = {
    // 十二星座数据
    signs: [
        {
            name: '白羊座',
            symbol: '♈',
            element: '火象',
            dateRange: '3月21日 - 4月19日',
            traits: '热情、勇敢、冲动、直接',
            luckyColor: '红色',
            luckyNumber: '9',
            advice: '保持热情，但要学会等待'
        },
        {
            name: '金牛座',
            symbol: '♉',
            element: '土象',
            dateRange: '4月20日 - 5月20日',
            traits: '稳重、务实、固执、享受',
            luckyColor: '绿色',
            luckyNumber: '6',
            advice: '坚持就是胜利，但不要钻牛角尖'
        },
        {
            name: '双子座',
            symbol: '♊',
            element: '风象',
            dateRange: '5月21日 - 6月21日',
            traits: '聪明、善变、好奇、社交',
            luckyColor: '黄色',
            luckyNumber: '5',
            advice: '专注一件事，比什么都做更有效'
        },
        {
            name: '巨蟹座',
            symbol: '♋',
            element: '水象',
            dateRange: '6月22日 - 7月22日',
            traits: '敏感、顾家、情绪化、保护',
            luckyColor: '银色',
            luckyNumber: '2',
            advice: '照顾好自己，才能照顾好别人'
        },
        {
            name: '狮子座',
            symbol: '♌',
            element: '火象',
            dateRange: '7月23日 - 8月22日',
            traits: '自信、慷慨、骄傲、领导',
            luckyColor: '金色',
            luckyNumber: '1',
            advice: '真正的王者懂得分享荣耀'
        },
        {
            name: '处女座',
            symbol: '♍',
            element: '土象',
            dateRange: '8月23日 - 9月22日',
            traits: '完美、细致、挑剔、服务',
            luckyColor: '灰色',
            luckyNumber: '7',
            advice: '接受不完美，生活更轻松'
        },
        {
            name: '天秤座',
            symbol: '♎',
            element: '风象',
            dateRange: '9月23日 - 10月23日',
            traits: '优雅、平衡、犹豫、社交',
            luckyColor: '粉色',
            luckyNumber: '6',
            advice: '平衡是艺术，但不要害怕选择'
        },
        {
            name: '天蝎座',
            symbol: '♏',
            element: '水象',
            dateRange: '10月24日 - 11月22日',
            traits: '神秘、敏锐、占有欲、洞察',
            luckyColor: '黑色',
            luckyNumber: '8',
            advice: '信任他人，世界会更美好'
        },
        {
            name: '射手座',
            symbol: '♐',
            element: '火象',
            dateRange: '11月23日 - 12月21日',
            traits: '乐观、自由、冒险、哲学',
            luckyColor: '紫色',
            luckyNumber: '9',
            advice: '探索世界，但不要忘记回家的路'
        },
        {
            name: '摩羯座',
            symbol: '♑',
            element: '土象',
            dateRange: '12月22日 - 1月19日',
            traits: '务实、有野心、保守、责任',
            luckyColor: '棕色',
            luckyNumber: '4',
            advice: '脚踏实地，终将登顶'
        },
        {
            name: '水瓶座',
            symbol: '♒',
            element: '风象',
            dateRange: '1月20日 - 2月18日',
            traits: '独立、创新、叛逆、人道',
            luckyColor: '蓝色',
            luckyNumber: '11',
            advice: '保持独特，世界需要你的创新'
        },
        {
            name: '双鱼座',
            symbol: '♓',
            element: '水象',
            dateRange: '2月19日 - 3月20日',
            traits: '浪漫、敏感、梦幻、同情',
            luckyColor: '海蓝色',
            luckyNumber: '7',
            advice: '相信直觉，但不要迷失在梦中'
        }
    ],

    /**
     * 获取随机星座
     * @returns {Object} 星座对象
     */
    getRandomSign() {
        const index = Math.floor(Math.random() * this.signs.length);
        return this.signs[index];
    },

    /**
     * 根据日期获取星座
     * @param {Date} date - 日期
     * @returns {Object} 星座对象
     */
    getSignByDate(date) {
        const month = date.getMonth() + 1;
        const day = date.getDate();

        const signIndex = this.getSignIndexByDate(month, day);
        return this.signs[signIndex];
    },

    /**
     * 根据月日获取星座索引
     * @param {number} month - 月份
     * @param {number} day - 日期
     * @returns {number} 星座索引
     */
    getSignIndexByDate(month, day) {
        if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 0; // 白羊
        if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 1; // 金牛
        if ((month === 5 && day >= 21) || (month === 6 && day <= 21)) return 2; // 双子
        if ((month === 6 && day >= 22) || (month === 7 && day <= 22)) return 3; // 巨蟹
        if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 4; // 狮子
        if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 5; // 处女
        if ((month === 9 && day >= 23) || (month === 10 && day <= 23)) return 6; // 天秤
        if ((month === 10 && day >= 24) || (month === 11 && day <= 22)) return 7; // 天蝎
        if ((month === 11 && day >= 23) || (month === 12 && day <= 21)) return 8; // 射手
        if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 9; // 摩羯
        if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 10; // 水瓶
        if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 11; // 双鱼
        return 0; // 默认白羊
    },

    /**
     * 根据问题生成星座签文
     * @param {string} question - 用户问题
     * @returns {Object} 星座签文对象
     */
    getSignByQuestion(question) {
        let hash = 0;
        for (let i = 0; i < question.length; i++) {
            hash = ((hash << 5) - hash) + question.charCodeAt(i);
            hash = hash & hash;
        }

        const index = Math.abs(hash) % this.signs.length;
        return this.signs[index];
    },

    /**
     * 生成签文
     * @param {string} question - 用户问题
     * @returns {Object} 签文对象
     */
    generateSign(question) {
        const sign = question
            ? this.getSignByQuestion(question)
            : this.getSignByDate(new Date());

        // 生成随机运势
        const fortunes = ['大吉', '吉', '中吉', '平', '小凶'];
        const fortuneIndex = Math.floor(Math.random() * fortunes.length);

        return {
            type: 'constellation',
            name: sign.name,
            symbol: sign.symbol,
            element: sign.element,
            dateRange: sign.dateRange,
            traits: sign.traits,
            luckyColor: sign.luckyColor,
            luckyNumber: sign.luckyNumber,
            advice: sign.advice,
            fortune: fortunes[fortuneIndex]
        };
    }
};

// 导出星座模块
window.Constellation = Constellation;

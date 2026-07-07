/**
 * 九感 - 塔罗牌模块
 * 基于塔罗牌的签文生成
 */

const Tarot = {
    // 大阿卡纳牌
    majorArcana: [
        {
            number: 0,
            name: '愚者',
            nameEn: 'The Fool',
            symbol: '🃏',
            upright: '新的开始、冒险、自由、天真',
            reversed: '鲁莽、冒险、不稳定',
            advice: '跟随直觉，勇敢迈出第一步'
        },
        {
            number: 1,
            name: '魔术师',
            nameEn: 'The Magician',
            symbol: '🎭',
            upright: '创造力、技能、意志力、资源',
            reversed: '欺骗、缺乏自信、浪费才能',
            advice: '你拥有所有需要的资源，去创造吧'
        },
        {
            number: 2,
            name: '女祭司',
            nameEn: 'The High Priestess',
            symbol: '🌙',
            upright: '直觉、神秘、内在智慧、潜意识',
            reversed: '信息隐藏、缺乏直觉',
            advice: '倾听内心的声音，答案就在那里'
        },
        {
            number: 3,
            name: '女皇',
            nameEn: 'The Empress',
            symbol: '👑',
            upright: '丰收、母性、自然、富足',
            reversed: '依赖他人、缺乏安全感',
            advice: '拥抱丰盛，让美好自然生长'
        },
        {
            number: 4,
            name: '皇帝',
            nameEn: 'The Emperor',
            symbol: '🏛️',
            upright: '权威、结构、稳定、父性',
            reversed: '控制欲、固执、缺乏纪律',
            advice: '建立秩序，但不要失去灵活性'
        },
        {
            number: 5,
            name: '教皇',
            nameEn: 'The Hierophant',
            symbol: '📿',
            upright: '传统、精神指导、信仰、教育',
            reversed: '打破常规、独立思考',
            advice: '学习传统，但不要被其束缚'
        },
        {
            number: 6,
            name: '恋人',
            nameEn: 'The Lovers',
            symbol: '💕',
            upright: '爱情、和谐、选择、关系',
            reversed: '不和谐、错误选择、分离',
            advice: '用心选择，爱会引导你'
        },
        {
            number: 7,
            name: '战车',
            nameEn: 'The Chariot',
            symbol: '🏎️',
            upright: '胜利、意志力、决心、行动',
            reversed: '缺乏方向、失控',
            advice: '坚定意志，胜利就在前方'
        },
        {
            number: 8,
            name: '力量',
            nameEn: 'Strength',
            symbol: '🦁',
            upright: '内在力量、勇气、耐心、同情',
            reversed: '自我怀疑、软弱、缺乏自信',
            advice: '真正的力量来自内心的平静'
        },
        {
            number: 9,
            name: '隐士',
            nameEn: 'The Hermit',
            symbol: '🏔️',
            upright: '内省、独处、寻求真理、智慧',
            reversed: '孤立、逃避现实',
            advice: '独处是为了更好地与世界连接'
        },
        {
            number: 10,
            name: '命运之轮',
            nameEn: 'Wheel of Fortune',
            symbol: '🎡',
            upright: '转变、机遇、命运、循环',
            reversed: '坏运气、抗拒改变',
            advice: '命运之轮正在转动，顺其自然'
        },
        {
            number: 11,
            name: '正义',
            nameEn: 'Justice',
            symbol: '⚖️',
            upright: '公正、真相、因果、法律',
            reversed: '不公正、逃避责任',
            advice: '真相终将大白，保持公正'
        },
        {
            number: 12,
            name: '倒吊人',
            nameEn: 'The Hanged Man',
            symbol: '🔄',
            upright: '暂停、等待、新视角、牺牲',
            reversed: '拖延、抗拒、自我牺牲',
            advice: '换个角度看世界，会有新发现'
        },
        {
            number: 13,
            name: '死神',
            nameEn: 'Death',
            symbol: '💀',
            upright: '结束、转变、新生、放下',
            reversed: '抗拒改变、恐惧',
            advice: '结束是为了更好的开始'
        },
        {
            number: 14,
            name: '节制',
            nameEn: 'Temperance',
            symbol: '🏺',
            upright: '平衡、耐心、适度、调和',
            reversed: '失衡、极端、缺乏耐心',
            advice: '平衡是生活的艺术'
        },
        {
            number: 15,
            name: '恶魔',
            nameEn: 'The Devil',
            symbol: '😈',
            upright: '诱惑、束缚、欲望、物质主义',
            reversed: '解脱、释放、摆脱束缚',
            advice: '认清束缚，才能真正自由'
        },
        {
            number: 16,
            name: '塔',
            nameEn: 'The Tower',
            symbol: '🗼',
            upright: '突变、破坏、觉醒、重建',
            reversed: '逃避灾难、抗拒改变',
            advice: '旧的不去，新的不来'
        },
        {
            number: 17,
            name: '星星',
            nameEn: 'The Star',
            symbol: '⭐',
            upright: '希望、灵感、平静、信念',
            reversed: '失望、缺乏信心',
            advice: '希望就在前方，不要放弃'
        },
        {
            number: 18,
            name: '月亮',
            nameEn: 'The Moon',
            symbol: '🌙',
            upright: '幻觉、潜意识、恐惧、直觉',
            reversed: '克服恐惧、清晰',
            advice: '穿越迷雾，真相自会显现'
        },
        {
            number: 19,
            name: '太阳',
            nameEn: 'The Sun',
            symbol: '☀️',
            upright: '成功、快乐、活力、光明',
            reversed: '暂时的失败、缺乏自信',
            advice: '阳光总在风雨后'
        },
        {
            number: 20,
            name: '审判',
            nameEn: 'Judgement',
            symbol: '📯',
            upright: '觉醒、重生、召唤、反思',
            reversed: '自我怀疑、逃避审视',
            advice: '听从内心的召唤，做出改变'
        },
        {
            number: 21,
            name: '世界',
            nameEn: 'The World',
            symbol: '🌍',
            upright: '完成、成就、圆满、整合',
            reversed: '未完成、缺乏闭合',
            advice: '一个 cycle 结束，新的开始'
        }
    ],

    /**
     * 获取随机牌
     * @returns {Object} 塔罗牌对象
     */
    getRandomCard() {
        const index = Math.floor(Math.random() * this.majorArcana.length);
        const card = this.majorArcana[index];
        const isReversed = Math.random() > 0.7; // 30%概率是逆位

        return {
            ...card,
            isReversed,
            meaning: isReversed ? card.reversed : card.upright
        };
    },

    /**
     * 根据问题生成牌
     * @param {string} question - 用户问题
     * @returns {Object} 塔罗牌对象
     */
    getCardByQuestion(question) {
        let hash = 0;
        for (let i = 0; i < question.length; i++) {
            hash = ((hash << 5) - hash) + question.charCodeAt(i);
            hash = hash & hash;
        }

        const index = Math.abs(hash) % this.majorArcana.length;
        const card = this.majorArcana[index];
        const isReversed = (Math.abs(hash) % 10) > 6; // 基于问题决定正逆位

        return {
            ...card,
            isReversed,
            meaning: isReversed ? card.reversed : card.upright
        };
    },

    /**
     * 生成签文
     * @param {string} question - 用户问题
     * @returns {Object} 签文对象
     */
    generateSign(question) {
        const card = question
            ? this.getCardByQuestion(question)
            : this.getRandomCard();

        return {
            type: 'tarot',
            name: card.name,
            nameEn: card.nameEn,
            symbol: card.symbol,
            number: card.number,
            isReversed: card.isReversed,
            meaning: card.meaning,
            advice: card.advice,
            fortune: card.isReversed ? '平' : '吉'
        };
    }
};

// 导出塔罗牌模块
window.Tarot = Tarot;

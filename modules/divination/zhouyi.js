/**
 * 九感 - 周易模块
 * 基于周易六十四卦的签文生成
 */

const Zhouyi = {
    // 六十四卦数据
    hexagrams: [
        {
            name: '乾',
            symbol: '☰',
            title: '乾为天',
            description: '天行健，君子以自强不息',
            fortune: '大吉',
            poetry: '潜龙勿用，见龙在天。',
            advice: '积极进取，把握时机'
        },
        {
            name: '坤',
            symbol: '☷',
            title: '坤为地',
            description: '地势坤，君子以厚德载物',
            fortune: '吉',
            poetry: '含章可贞，或从王事。',
            advice: '包容万物，厚积薄发'
        },
        {
            name: '屯',
            symbol: '☳',
            title: '水雷屯',
            description: '云雷屯，君子以经纶',
            fortune: '中吉',
            poetry: '屯如邅如，乘马班如。',
            advice: '初创艰难，坚持终成'
        },
        {
            name: '蒙',
            symbol: '☶',
            title: '山水蒙',
            description: '山下出泉，蒙',
            fortune: '平',
            poetry: '发蒙利用刑人，用说桎梏。',
            advice: '虚心学习，去除蒙昧'
        },
        {
            name: '需',
            symbol: '☵',
            title: '水天需',
            description: '云上于天，需',
            fortune: '吉',
            poetry: '需于郊，利用恒。',
            advice: '耐心等待，时机将至'
        },
        {
            name: '讼',
            symbol: '☰',
            title: '天水讼',
            description: '天与水违行，讼',
            fortune: '凶',
            poetry: '不克讼，复即命。',
            advice: '避免争讼，以和为贵'
        },
        {
            name: '师',
            symbol: '☷',
            title: '地水师',
            description: '地中有水，师',
            fortune: '中吉',
            poetry: '师出以律，否臧凶。',
            advice: '纪律严明，师出有名'
        },
        {
            name: '比',
            symbol: '☵',
            title: '水地比',
            description: '地上有水，比',
            fortune: '吉',
            poetry: '比之自内，贞吉。',
            advice: '亲近贤人，团结一心'
        },
        {
            name: '小畜',
            symbol: '☴',
            title: '风天小畜',
            description: '风行天上，小畜',
            fortune: '平',
            poetry: '小畜，亨。',
            advice: '小有积蓄，循序渐进'
        },
        {
            name: '履',
            symbol: '☰',
            title: '天泽履',
            description: '上天下泽，履',
            fortune: '吉',
            poetry: '履虎尾，不咥人。',
            advice: '小心谨慎，如履薄冰'
        },
        {
            name: '泰',
            symbol: '☷',
            title: '地天泰',
            description: '天地交泰',
            fortune: '大吉',
            poetry: '小往大来，吉亨。',
            advice: '国泰民安，万事亨通'
        },
        {
            name: '否',
            symbol: '☰',
            title: '天地否',
            description: '天地不交，否',
            fortune: '凶',
            poetry: '否之匪人，不利君子贞。',
            advice: '闭塞不通，等待转机'
        },
        {
            name: '同人',
            symbol: '☰',
            title: '天火同人',
            description: '天与火，同人',
            fortune: '吉',
            poetry: '同人于野，亨。',
            advice: '志同道合，同心协力'
        },
        {
            name: '大有',
            symbol: '☲',
            title: '火天大有',
            description: '火在天上，大有',
            fortune: '大吉',
            poetry: '大有，元亨。',
            advice: '收获丰富，大有作为'
        },
        {
            name: '谦',
            symbol: '☷',
            title: '地山谦',
            description: '地中有山，谦',
            fortune: '吉',
            poetry: '谦谦君子，用涉大川。',
            advice: '谦虚谨慎，终获吉祥'
        },
        {
            name: '豫',
            symbol: '☳',
            title: '雷地豫',
            description: '雷出地奋，豫',
            fortune: '吉',
            poetry: '豫，利建侯行师。',
            advice: '欢乐和顺，顺势而为'
        },
        {
            name: '随',
            symbol: '☱',
            title: '泽雷随',
            description: '泽中有雷，随',
            fortune: '中吉',
            poetry: '随，元亨利贞。',
            advice: '随遇而安，顺其自然'
        },
        {
            name: '蛊',
            symbol: '☶',
            title: '山风蛊',
            description: '山下有风，蛊',
            fortune: '平',
            poetry: '蛊，元亨。',
            advice: '革新除弊，重振旗鼓'
        },
        {
            name: '临',
            symbol: '☷',
            title: '地泽临',
            description: '泽上有地，临',
            fortune: '吉',
            poetry: '临，元亨利贞。',
            advice: '亲临指导，居高临下'
        },
        {
            name: '观',
            symbol: '☴',
            title: '风地观',
            description: '风行地上，观',
            fortune: '平',
            poetry: '观，盥而不荐。',
            advice: '观察入微，审时度势'
        },
        {
            name: '噬嗑',
            symbol: '☲',
            title: '火雷噬嗑',
            description: '雷电噬嗑',
            fortune: '中吉',
            poetry: '噬嗑，亨。',
            advice: '果断决绝，刚柔相济'
        },
        {
            name: '贲',
            symbol: '☶',
            title: '山火贲',
            description: '山下有火，贲',
            fortune: '吉',
            poetry: '贲，亨。',
            advice: '文饰美化，注重外表'
        },
        {
            name: '剥',
            symbol: '☶',
            title: '山地剥',
            description: '山附于地，剥',
            fortune: '凶',
            poetry: '剥，不利有攸往。',
            advice: '剥落衰败，宜守不宜进'
        },
        {
            name: '复',
            symbol: '☷',
            title: '地雷复',
            description: '雷在地中，复',
            fortune: '吉',
            poetry: '复，亨。',
            advice: '一阳来复，生机再现'
        },
        {
            name: '无妄',
            symbol: '☰',
            title: '天雷无妄',
            description: '天下雷行，无妄',
            fortune: '中吉',
            poetry: '无妄，元亨利贞。',
            advice: '真实无妄，顺应自然'
        },
        {
            name: '大畜',
            symbol: '☶',
            title: '山天大畜',
            description: '天在山中，大畜',
            fortune: '大吉',
            poetry: '大畜，利贞。',
            advice: '积蓄力量，厚积薄发'
        },
        {
            name: '颐',
            symbol: '☶',
            title: '山雷颐',
            description: '山下有雷，颐',
            fortune: '平',
            poetry: '颐，贞吉。',
            advice: '颐养身心，修身养性'
        },
        {
            name: '大过',
            symbol: '☱',
            title: '泽风大过',
            description: '泽灭木，大过',
            fortune: '凶',
            poetry: '大过，栋桡。',
            advice: '过犹不及，适可而止'
        },
        {
            name: '坎',
            symbol: '☵',
            title: '坎为水',
            description: '水洊至，习坎',
            fortune: '凶',
            poetry: '习坎，有孚。',
            advice: '险阻重重，坚守信念'
        },
        {
            name: '离',
            symbol: '☲',
            title: '离为火',
            description: '明两作，离',
            fortune: '吉',
            poetry: '离，利贞亨。',
            advice: '光明磊落，附丽依附'
        },
        {
            name: '咸',
            symbol: '☱',
            title: '泽山咸',
            description: '山上有泽，咸',
            fortune: '吉',
            poetry: '咸，亨利贞。',
            advice: '感应相通，情投意合'
        },
        {
            name: '恒',
            symbol: '☳',
            title: '雷风恒',
            description: '雷风恒',
            fortune: '吉',
            poetry: '恒，亨无咎。',
            advice: '持之以恒，守正不移'
        },
        {
            name: '遁',
            symbol: '☰',
            title: '天山遁',
            description: '天下有山，遁',
            fortune: '平',
            poetry: '遁，亨。',
            advice: '适时退避，保存实力'
        },
        {
            name: '大壮',
            symbol: '☳',
            title: '雷天大壮',
            description: '雷在天上，大壮',
            fortune: '中吉',
            poetry: '大壮，利贞。',
            advice: '气势如虹，但要守正'
        },
        {
            name: '晋',
            symbol: '☲',
            title: '火地晋',
            description: '明出地上，晋',
            fortune: '吉',
            poetry: '晋，康侯用锡马蕃庶。',
            advice: '日进光明，晋升之象'
        },
        {
            name: '明夷',
            symbol: '☷',
            title: '地火明夷',
            description: '明入地中，明夷',
            fortune: '凶',
            poetry: '明夷，利艰贞。',
            advice: '韬光养晦，等待黎明'
        },
        {
            name: '家人',
            symbol: '☴',
            title: '风火家人',
            description: '风自火出，家人',
            fortune: '吉',
            poetry: '家人，利女贞。',
            advice: '家庭和睦，修身齐家'
        },
        {
            name: '睽',
            symbol: '☲',
            title: '火泽睽',
            description: '上火下泽，睽',
            fortune: '平',
            poetry: '睽，小事吉。',
            advice: '求同存异，和而不同'
        },
        {
            name: '蹇',
            symbol: '☵',
            title: '水山蹇',
            description: '山上有水，蹇',
            fortune: '凶',
            poetry: '蹇，利西南。',
            advice: '前路艰险，迂回前进'
        },
        {
            name: '解',
            symbol: '☳',
            title: '雷水解',
            description: '雷雨作，解',
            fortune: '吉',
            poetry: '解，利西南。',
            advice: '困难化解，雨过天晴'
        },
        {
            name: '损',
            symbol: '☶',
            title: '山泽损',
            description: '山下有泽，损',
            fortune: '平',
            poetry: '损，有孚。',
            advice: '有所损失，先损后益'
        },
        {
            name: '益',
            symbol: '☴',
            title: '风雷益',
            description: '风雷益',
            fortune: '大吉',
            poetry: '益，利有攸往。',
            advice: '损上益下，万事增益'
        },
        {
            name: '夬',
            symbol: '☱',
            title: '泽天夬',
            description: '泽上于天，夬',
            fortune: '中吉',
            poetry: '夬，扬于王庭。',
            advice: '果断决绝，当机立断'
        },
        {
            name: '姤',
            symbol: '☰',
            title: '天风姤',
            description: '天下有风，姤',
            fortune: '平',
            poetry: '姤，女壮。',
            advice: '偶然相遇，把握机缘'
        },
        {
            name: '萃',
            symbol: '☱',
            title: '泽地萃',
            description: '泽上于地，萃',
            fortune: '吉',
            poetry: '萃，亨。',
            advice: '聚集人才，团结一致'
        },
        {
            name: '升',
            symbol: '☷',
            title: '地风升',
            description: '地中生木，升',
            fortune: '吉',
            poetry: '升，元亨。',
            advice: '步步高升，循序渐进'
        },
        {
            name: '困',
            symbol: '☱',
            title: '泽水困',
            description: '泽无水，困',
            fortune: '凶',
            poetry: '困，亨。',
            advice: '身处困境，坚守待变'
        },
        {
            name: '井',
            symbol: '☵',
            title: '水风井',
            description: '木上有水，井',
            fortune: '吉',
            poetry: '井，改邑不改井。',
            advice: '饮水思源，修身养德'
        },
        {
            name: '革',
            symbol: '☱',
            title: '泽火革',
            description: '泽中有火，革',
            fortune: '中吉',
            poetry: '革，巳日乃孚。',
            advice: '变革更新，顺天应人'
        },
        {
            name: '鼎',
            symbol: '☲',
            title: '火风鼎',
            description: '木上有火，鼎',
            fortune: '大吉',
            poetry: '鼎，元吉亨。',
            advice: '鼎新革故，建功立业'
        },
        {
            name: '震',
            symbol: '☳',
            title: '震为雷',
            description: '洊雷，震',
            fortune: '中吉',
            poetry: '震，亨。',
            advice: '震惊百里，奋发图强'
        },
        {
            name: '艮',
            symbol: '☶',
            title: '艮为山',
            description: '兼山，艮',
            fortune: '平',
            poetry: '艮其背，不获其身。',
            advice: '当止则止，静观其变'
        },
        {
            name: '渐',
            symbol: '☴',
            title: '风山渐',
            description: '山上有木，渐',
            fortune: '吉',
            poetry: '渐，女归吉。',
            advice: '循序渐进，水到渠成'
        },
        {
            name: '归妹',
            symbol: '☳',
            title: '雷泽归妹',
            description: '泽上有雷，归妹',
            fortune: '平',
            poetry: '归妹，征凶。',
            advice: '顺应自然，回归本心'
        },
        {
            name: '丰',
            symbol: '☳',
            title: '雷火丰',
            description: '雷电皆至，丰',
            fortune: '大吉',
            poetry: '丰，亨。',
            advice: '丰盛富足，盛极必衰'
        },
        {
            name: '旅',
            symbol: '☲',
            title: '火山旅',
            description: '山上有火，旅',
            fortune: '平',
            poetry: '旅，小亨。',
            advice: '旅途奔波，谨慎行事'
        },
        {
            name: '巽',
            symbol: '☴',
            title: '巽为风',
            description: '随风，巽',
            fortune: '中吉',
            poetry: '巽，小亨。',
            advice: '柔顺谦逊，顺势而为'
        },
        {
            name: '兑',
            symbol: '☱',
            title: '兑为泽',
            description: '丽泽，兑',
            fortune: '吉',
            poetry: '兑，亨利贞。',
            advice: '喜悦和乐，朋友讲习'
        },
        {
            name: '涣',
            symbol: '☴',
            title: '风水涣',
            description: '风行水上，涣',
            fortune: '中吉',
            poetry: '涣，亨。',
            advice: '涣散离散，重新聚合'
        },
        {
            name: '节',
            symbol: '☵',
            title: '水泽节',
            description: '泽上有水，节',
            fortune: '平',
            poetry: '节，亨。',
            advice: '节制有度，适可而止'
        },
        {
            name: '中孚',
            symbol: '☴',
            title: '风泽中孚',
            description: '泽上有风，中孚',
            fortune: '吉',
            poetry: '中孚，豚鱼吉。',
            advice: '诚信为本，以诚待人'
        },
        {
            name: '小过',
            symbol: '☳',
            title: '雷山小过',
            description: '山上有雷，小过',
            fortune: '平',
            poetry: '小过，亨利贞。',
            advice: '小有过失，及时改正'
        },
        {
            name: '既济',
            symbol: '☵',
            title: '水火既济',
            description: '水在火上，既济',
            fortune: '吉',
            poetry: '既济，亨。',
            advice: '功成名就，居安思危'
        },
        {
            name: '未济',
            symbol: '☲',
            title: '火水未济',
            description: '火在水上，未济',
            fortune: '中吉',
            poetry: '未济，亨。',
            advice: '尚未成功，继续努力'
        }
    ],

    /**
     * 获取随机卦象
     * @returns {Object} 卦象对象
     */
    getRandomHexagram() {
        const index = Math.floor(Math.random() * this.hexagrams.length);
        return this.hexagrams[index];
    },

    /**
     * 根据时间获取卦象
     * @param {Date} date - 日期
     * @returns {Object} 卦象对象
     */
    getHexagramByDate(date) {
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();

        // 使用简单的哈希算法
        const hash = (day * 31 + month * 17 + year * 7) % this.hexagrams.length;
        return this.hexagrams[hash];
    },

    /**
     * 根据问题生成卦象
     * @param {string} question - 用户问题
     * @returns {Object} 卦象对象
     */
    getHexagramByQuestion(question) {
        // 计算问题的哈希值
        let hash = 0;
        for (let i = 0; i < question.length; i++) {
            hash = ((hash << 5) - hash) + question.charCodeAt(i);
            hash = hash & hash; // 转换为32位整数
        }

        const index = Math.abs(hash) % this.hexagrams.length;
        return this.hexagrams[index];
    },

    /**
     * 生成签文
     * @param {string} question - 用户问题
     * @returns {Object} 签文对象
     */
    generateSign(question) {
        const hexagram = question
            ? this.getHexagramByQuestion(question)
            : this.getHexagramByDate(new Date());

        return {
            type: 'zhouyi',
            hexagram: hexagram.name,
            symbol: hexagram.symbol,
            title: hexagram.title,
            description: hexagram.description,
            fortune: hexagram.fortune,
            poetry: hexagram.poetry,
            advice: hexagram.advice,
            number: Math.floor(Math.random() * 60) + 1
        };
    }
};

// 导出周易模块
window.Zhouyi = Zhouyi;

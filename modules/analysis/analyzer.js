/**
 * 九感 - 智能分析模块
 * 分析用户问题，生成合适的签文和建议
 */

const Analyzer = {
    // 问题类型关键词
    questionTypes: {
        love: ['爱情', '恋爱', '喜欢', '爱', '感情', '对象', '男朋友', '女朋友', '老公', '老婆', '结婚', '分手', '复合', '暗恋', '表白', '约会'],
        career: ['工作', '职业', '事业', '升职', '加薪', '跳槽', '辞职', '面试', '创业', '生意', '项目', '领导', '同事', '老板'],
        wealth: ['钱', '财富', '财运', '投资', '股票', '基金', '买房', '买车', '赚钱', '存钱', '贷款', '债务'],
        health: ['健康', '身体', '生病', '医院', '锻炼', '减肥', '睡眠', '压力', '焦虑', '抑郁'],
        study: ['学习', '考试', '考研', '高考', '留学', '读书', '论文', '毕业', '专业', '技能'],
        relationship: ['朋友', '家人', '父母', '孩子', '亲戚', '邻居', '社交', '人脉'],
        life: ['生活', '人生', '未来', '方向', '选择', '决定', '迷茫', '困惑', '目标', '梦想']
    },

    /**
     * 分析问题类型
     * @param {string} question - 用户问题
     * @returns {string} 问题类型
     */
    analyzeQuestionType(question) {
        const lowerQuestion = question.toLowerCase();

        for (const [type, keywords] of Object.entries(this.questionTypes)) {
            for (const keyword of keywords) {
                if (lowerQuestion.includes(keyword)) {
                    return type;
                }
            }
        }

        return 'general';
    },

    /**
     * 根据问题类型选择玄学系统
     * @param {string} questionType - 问题类型
     * @returns {string} 玄学系统
     */
    selectDivinationSystem(questionType) {
        const systemMap = {
            love: ['tarot', 'constellation'],  // 爱情问题更适合塔罗和星座
            career: ['zhouyi', 'tarot'],        // 事业问题更适合周易和塔罗
            wealth: ['zhouyi'],                 // 财运问题更适合周易
            health: ['constellation'],          // 健康问题更适合星座
            study: ['zhouyi', 'constellation'], // 学习问题适合周易和星座
            relationship: ['tarot', 'constellation'], // 人际关系适合塔罗和星座
            life: ['zhouyi', 'tarot'],          // 人生问题适合周易和塔罗
            general: ['zhouyi', 'tarot', 'constellation'] // 一般问题随机选择
        };

        const systems = systemMap[questionType] || systemMap.general;
        return systems[Math.floor(Math.random() * systems.length)];
    },

    /**
     * 生成问题相关的建议
     * @param {string} question - 用户问题
     * @param {string} questionType - 问题类型
     * @returns {string} 建议
     */
    generateAdvice(question, questionType) {
        const adviceMap = {
            love: [
                '爱情需要经营，真诚是最大的技巧',
                '顺其自然，缘分天注定',
                '先爱自己，才能更好地爱别人',
                '沟通是爱情的桥梁，多倾听少评判'
            ],
            career: [
                '机会总是留给有准备的人',
                '保持学习，提升自己的核心竞争力',
                '建立良好的人际关系，事业更顺利',
                '选择比努力更重要，但努力是基础'
            ],
            wealth: [
                '开源节流，积少成多',
                '投资自己是最好的投资',
                '不要把所有鸡蛋放在一个篮子里',
                '财富是结果，不是目的'
            ],
            health: [
                '身体是革命的本钱',
                '规律作息，健康饮食',
                '适当运动，释放压力',
                '保持乐观，心态决定状态'
            ],
            study: [
                '学无止境，保持好奇心',
                '方法比努力更重要',
                '坚持是成功的关键',
                '学以致用，实践出真知'
            ],
            relationship: [
                '真诚待人，以心换心',
                '保持边界，尊重彼此',
                '多倾听，少评判',
                '珍惜缘分，但不强求'
            ],
            life: [
                '人生没有标准答案',
                '活在当下，但要展望未来',
                '每一次选择都是成长',
                '接受不完美，才能拥抱完美'
            ],
            general: [
                '相信自己，你比想象中更强大',
                '保持开放，机会就在身边',
                '顺其自然，水到渠成',
                '每一步都算数，继续前行'
            ]
        };

        const adviceList = adviceMap[questionType] || adviceMap.general;
        return adviceList[Math.floor(Math.random() * adviceList.length)];
    },

    /**
     * 生成诗意描述
     * @param {string} question - 用户问题
     * @param {string} questionType - 问题类型
     * @returns {string} 诗意描述
     */
    generatePoetry(question, questionType) {
        const poetryMap = {
            love: [
                '情丝如缕，缘起缘灭皆有时',
                '心有灵犀，千里姻缘一线牵',
                '月老牵线，姻缘天定',
                '情深缘浅，且行且珍惜'
            ],
            career: [
                '鹏程万里，志在四方',
                '厚积薄发，静待花开',
                '乘风破浪，直挂云帆',
                '千里之行，始于足下'
            ],
            wealth: [
                '财如春水，源远流长',
                '积善之家，必有余庆',
                '君子爱财，取之有道',
                '财不入急门，福不走偏路'
            ],
            health: [
                '身体发肤，受之父母',
                '养生之道，贵在坚持',
                '心宽体胖，自然康健',
                '动静结合，阴阳调和'
            ],
            study: [
                '书山有路，学海无涯',
                '业精于勤，荒于嬉',
                '博观约取，厚积薄发',
                '学而不思则罔，思而不学则殆'
            ],
            relationship: [
                '以诚待人，以心换心',
                '君子之交，淡如水',
                '近朱者赤，近墨者黑',
                '投桃报李，礼尚往来'
            ],
            life: [
                '人生如梦，一樽还酹江月',
                '路漫漫其修远兮，吾将上下而求索',
                '山重水复疑无路，柳暗花明又一村',
                '采菊东篱下，悠然见南山'
            ],
            general: [
                '天道酬勤，厚德载物',
                '宁静致远，淡泊明志',
                '上善若水，水利万物而不争',
                '大道至简，知行合一'
            ]
        };

        const poetryList = poetryMap[questionType] || poetryMap.general;
        return poetryList[Math.floor(Math.random() * poetryList.length)];
    },

    /**
     * 综合分析并生成签文
     * @param {string} question - 用户问题
     * @returns {Object} 综合签文对象
     */
    analyzeAndGenerate(question) {
        const questionType = this.analyzeQuestionType(question);
        const divinationSystem = this.selectDivinationSystem(questionType);
        const advice = this.generateAdvice(question, questionType);
        const poetry = this.generatePoetry(question, questionType);

        // 根据选择的玄学系统生成签文
        let sign;
        switch (divinationSystem) {
            case 'zhouyi':
                sign = Zhouyi.generateSign(question);
                break;
            case 'tarot':
                sign = Tarot.generateSign(question);
                break;
            case 'constellation':
                sign = Constellation.generateSign(question);
                break;
            default:
                sign = Zhouyi.generateSign(question);
        }

        return {
            ...sign,
            questionType,
            divinationSystem,
            customAdvice: advice,
            customPoetry: poetry,
            timestamp: new Date().toISOString()
        };
    }
};

// 导出分析模块
window.Analyzer = Analyzer;

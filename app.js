// =============================================
// VocabBridge - 港科广学术英语词汇学习 App
// 主应用逻辑
// =============================================

// --- 全局状态管理 ---
const STATE = {
    currentMode: 'flashcard',
    currentCategory: 'calculus',
    currentWordIndex: 0,
    filteredWords: [],
    // 学习记录
    learnedWords: {},       // { wordKey: { mastery: 0-5, lastReview, nextReview, correctCount, wrongCount } }
    dailyStats: {},         // { 'YYYY-MM-DD': { learned, reviewed, points } }
    spellStreak: 0,
    spellScore: 0,
    matchScore: 0,
    matchSelected: { word: null, def: null },
    // 统计
    totalPoints: 0,
    streak: 0,
    todayLearned: 0,
    todayReviewed: 0,
    totalLearned: 0,
    totalMastered: 0,
    categoriesLearned: new Set(),
    calcMastered: 0,
    cppMastered: 0,
    perfectMatch: 0,
    dailyLearned: 0,
    // 成就
    unlockedAchievements: new Set(),
    // 打卡
    lastCheckinDate: null,
    // 复习队列
    reviewQueue: [],
};

// --- 本地存储 ---
function saveState() {
    const data = {
        ...STATE,
        learnedWords: JSON.parse(JSON.stringify(STATE.learnedWords)),
        dailyStats: JSON.parse(JSON.stringify(STATE.dailyStats)),
        categoriesLearned: [...STATE.categoriesLearned],
        unlockedAchievements: [...STATE.unlockedAchievements],
        reviewQueue: [...STATE.reviewQueue],
    };
    localStorage.setItem('vocabbridge_state', JSON.stringify(data));
}

function loadState() {
    try {
        const saved = localStorage.getItem('vocabbridge_state');
        if (saved) {
            const data = JSON.parse(saved);
            Object.assign(STATE, data);
            STATE.categoriesLearned = new Set(data.categoriesLearned || []);
            STATE.unlockedAchievements = new Set(data.unlockedAchievements || []);
            // 计算衍生统计
            recalculateStats();
        }
    } catch (e) {
        console.log('No saved state found, starting fresh.');
    }
}

function recalculateStats() {
    STATE.totalLearned = Object.keys(STATE.learnedWords).length;
    STATE.totalMastered = Object.values(STATE.learnedWords).filter(w => w.mastery >= 4).length;
    STATE.calcMastered = Object.entries(STATE.learnedWords)
        .filter(([k, v]) => k.startsWith('calculus_') && v.mastery >= 4).length;
    STATE.cppMastered = Object.entries(STATE.learnedWords)
        .filter(([k, v]) => k.startsWith('cpp_') && v.mastery >= 4).length;
}

// --- 工具函数 ---
function getToday() {
    return new Date().toISOString().split('T')[0];
}

function ensureDailyStats(date = getToday()) {
    if (!STATE.dailyStats[date]) {
        STATE.dailyStats[date] = { learned: 0, reviewed: 0, points: 0, matchCompleted: 0, spellCorrect: 0, taskRewards: {} };
    }

    const daily = STATE.dailyStats[date];
    daily.learned = daily.learned || 0;
    daily.reviewed = daily.reviewed || 0;
    daily.points = daily.points || 0;
    daily.matchCompleted = daily.matchCompleted || 0;
    daily.spellCorrect = daily.spellCorrect || 0;
    daily.taskRewards = daily.taskRewards || {};
    return daily;
}

function getWordKey(catId, wordIndex) {
    return `${catId}_${wordIndex}`;
}

function getWordObj(catId, index) {
    const cat = VOCAB_DATA[catId];
    return cat ? cat.words[index] : null;
}

function getAllWords() {
    let all = [];
    for (const [catId, cat] of Object.entries(VOCAB_DATA)) {
        cat.words.forEach((word, i) => {
            all.push({ ...word, catId, catName: cat.name, catIcon: cat.icon, catColor: cat.color, index: i });
        });
    }
    return all;
}

function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// --- Toast 通知 ---
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// --- 弹窗 ---
function showModal(id) {
    document.getElementById(id).classList.add('show');
}

function hideModal(id) {
    document.getElementById(id).classList.remove('show');
}

// --- 积分系统 ---
function addPoints(amount, options = {}) {
    STATE.totalPoints += amount;
    document.getElementById('totalPoints').textContent = STATE.totalPoints;
    updateLeaderboard();
    if (!options.skipAchievementCheck) checkAchievements();
    updateDailyTasks();
}

// --- 初始化 ---
function init() {
    loadState();
    renderCategories();
    renderAchievements();
    renderWeeklyChart();
    updateDailyTasks();
    renderLeaderboard();
    updateAllStats();
    updateDailyTasks();
    setMode('flashcard');
    loadCategory('calculus');
    setupEventListeners();

    // 每日自动检测打卡
    if (STATE.lastCheckinDate !== getToday()) {
        setTimeout(() => {
            if (STATE.lastCheckinDate !== getToday()) {
                showModal('checkinModal');
                renderCheckinCalendar();
            }
        }, 1000);
    }
}

// --- 事件监听 ---
function setupEventListeners() {
    // 模式切换
    document.querySelectorAll('.mode-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const mode = tab.dataset.mode;
            setMode(mode);
        });
    });

    // 卡片翻转
    document.getElementById('flashcard').addEventListener('click', () => {
        document.getElementById('flashcard').classList.toggle('flipped');
    });

    // 卡片按钮
    document.getElementById('btnFlip').addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('flashcard').classList.toggle('flipped');
    });

    document.getElementById('btnHard').addEventListener('click', () => rateWord(0));
    document.getElementById('btnMedium').addEventListener('click', () => rateWord(2));
    document.getElementById('btnEasy').addEventListener('click', () => rateWord(5));
    document.getElementById('btnPrev').addEventListener('click', () => navigateWord(-1));
    document.getElementById('btnNext').addEventListener('click', () => navigateWord(1));

    // 拼写
    document.getElementById('btnSpellSubmit').addEventListener('click', checkSpelling);
    document.getElementById('spellInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') checkSpelling();
    });
    document.getElementById('btnSpellHint').addEventListener('click', giveSpellHint);
    document.getElementById('btnNextSpell').addEventListener('click', nextSpellWord);

    // 匹配
    document.getElementById('btnNewMatch').addEventListener('click', startMatchGame);

    // 复习
    document.getElementById('btnStartReview').addEventListener('click', startReview);

    // 弹窗关闭
    document.getElementById('btnCloseAchieve').addEventListener('click', () => hideModal('achievementModal'));
    document.getElementById('btnCheckin').addEventListener('click', doCheckin);
    document.getElementById('btnAbout').addEventListener('click', () => showModal('aboutModal'));
    document.getElementById('btnCloseAbout').addEventListener('click', () => hideModal('aboutModal'));

    // 点击弹窗背景关闭
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.classList.remove('show');
        });
    });

    // 键盘快捷键
    document.addEventListener('keydown', (e) => {
        if (STATE.currentMode === 'flashcard') {
            if (e.key === ' ' || e.key === 'ArrowUp') {
                e.preventDefault();
                document.getElementById('flashcard').classList.toggle('flipped');
            }
            if (e.key === 'ArrowLeft') navigateWord(-1);
            if (e.key === 'ArrowRight') navigateWord(1);
            if (e.key === '1') rateWord(0);
            if (e.key === '2') rateWord(2);
            if (e.key === '3') rateWord(5);
        }
    });
}

// --- 学科分类 ---
function renderCategories() {
    const container = document.getElementById('categoryList');
    container.innerHTML = '';

    for (const [id, cat] of Object.entries(VOCAB_DATA)) {
        const learned = cat.words.filter((_, i) => {
            const key = getWordKey(id, i);
            return STATE.learnedWords[key] && STATE.learnedWords[key].mastery >= 4;
        }).length;
        const total = cat.words.length;
        const progress = Math.round((learned / total) * 100);

        const item = document.createElement('div');
        item.className = 'category-item' + (STATE.currentCategory === id ? ' active' : '');
        item.dataset.catId = id;
        item.innerHTML = `
            <span class="cat-icon">${cat.icon}</span>
            <span class="cat-name">${cat.name}</span>
            <span class="cat-count">${learned}/${total}</span>
            <div class="cat-progress-bar">
                <div class="cat-progress-fill" style="width:${progress}%;background:${cat.color}"></div>
            </div>
        `;
        item.addEventListener('click', () => loadCategory(id));
        container.appendChild(item);
    }
}

function loadCategory(catId) {
    STATE.currentCategory = catId;
    const cat = VOCAB_DATA[catId];
    STATE.filteredWords = cat.words.map((w, i) => ({ ...w, catId, catName: cat.name, catIcon: cat.icon, catColor: cat.color, index: i }));
    STATE.currentWordIndex = 0;
    STATE.categoriesLearned.add(catId);

    renderCategories();
    loadFlashcardWord();
    if (STATE.currentMode === 'match') startMatchGame();
    if (STATE.currentMode === 'spell') nextSpellWord();
}

function setMode(mode) {
    STATE.currentMode = mode;
    document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.mode-tab[data-mode="${mode}"]`).classList.add('active');
    document.querySelectorAll('.mode-content').forEach(c => c.classList.remove('active'));
    document.getElementById(mode + 'Mode').classList.add('active');

    if (mode === 'flashcard') loadFlashcardWord();
    if (mode === 'match') startMatchGame();
    if (mode === 'spell') { STATE.spellScore = 0; STATE.spellStreak = 0; nextSpellWord(); }
    if (mode === 'review') updateReviewStats();
}

// --- 单词卡片模式 ---
function loadFlashcardWord() {
    if (STATE.filteredWords.length === 0) {
        loadCategory(STATE.currentCategory);
        return;
    }
    const word = STATE.filteredWords[STATE.currentWordIndex];
    const card = document.getElementById('flashcard');
    card.classList.remove('flipped');

    document.getElementById('cardWord').textContent = word.word;
    document.getElementById('cardPhonetic').textContent = word.phonetic || '';
    document.getElementById('cardCategory').textContent = word.catIcon + ' ' + word.catName;
    document.getElementById('cardDefinition').textContent = word.definition;
    document.getElementById('cardExample').textContent = `"${word.example}"`;
    document.getElementById('cardTranslation').textContent = word.translation;
    document.getElementById('cardProgress').textContent =
        `${STATE.currentWordIndex + 1} / ${STATE.filteredWords.length}`;

    // 显示掌握状态
    const key = getWordKey(word.catId, word.index);
    const learned = STATE.learnedWords[key];
    const masteryColor = learned ? ['#DC2626','#F59E0B','#F59E0B','#10B981','#10B981','#059669'][Math.min(learned.mastery, 5)] : '#9CA3AF';
    card.style.boxShadow = `0 0 20px ${masteryColor}33, var(--shadow-lg)`;
}

function rateWord(mastery) {
    if (STATE.filteredWords.length === 0) return;
    const word = STATE.filteredWords[STATE.currentWordIndex];
    const key = getWordKey(word.catId, word.index);
    const today = getToday();

    const isNewWord = !STATE.learnedWords[key];

    if (isNewWord) {
        STATE.learnedWords[key] = {
            mastery: 0,
            lastReview: today,
            nextReview: today,
            correctCount: 0,
            wrongCount: 0,
            reviews: [],
        };
        STATE.todayLearned++;
        STATE.dailyLearned++;
    }

    const record = STATE.learnedWords[key];
    record.mastery = mastery;
    record.lastReview = today;

    // 间隔重复算法 (SM-2 简化版)
    if (mastery >= 4) {
        record.correctCount++;
        const interval = Math.pow(2, record.correctCount - 1);
        const nextDate = new Date();
        nextDate.setDate(nextDate.getDate() + interval);
        record.nextReview = nextDate.toISOString().split('T')[0];
    } else if (mastery <= 1) {
        record.wrongCount++;
        record.nextReview = today; // 明天就复习
    } else {
        const nextDate = new Date();
        nextDate.setDate(nextDate.getDate() + 1);
        record.nextReview = nextDate.toISOString().split('T')[0];
    }

    record.reviews.push({ date: today, mastery });

    // 更新每日统计
    const daily = ensureDailyStats(today);
    if (isNewWord) {
        daily.learned++;
    }
    daily.reviewed++;

    // 奖励积分
    let points = 0;
    if (mastery >= 4) points = 10;
    else if (mastery >= 2) points = 5;
    else points = 2;
    daily.points += points;
    addPoints(points);

    // 自动下一个
    if (STATE.currentWordIndex < STATE.filteredWords.length - 1) {
        STATE.currentWordIndex++;
        loadFlashcardWord();
    } else {
        showToast('🎉 本组单词已学完！可以切换学科或模式继续学习。', 'success');
        STATE.currentWordIndex = 0;
        loadFlashcardWord();
    }

    recalculateStats();
    updateAllStats();
    saveState();
}

function navigateWord(dir) {
    STATE.currentWordIndex = Math.max(0, Math.min(STATE.filteredWords.length - 1, STATE.currentWordIndex + dir));
    loadFlashcardWord();
}

// --- 释义匹配模式 ---
let matchPairs = [];
let matchCorrectCount = 0;

function startMatchGame() {
    const cat = VOCAB_DATA[STATE.currentCategory];
    const words = shuffleArray(cat.words.map((w, i) => ({ ...w, catId: STATE.currentCategory, index: i })))
        .slice(0, Math.min(6, cat.words.length));
    matchPairs = shuffleArray(words);
    matchCorrectCount = 0;
    STATE.matchSelected = { word: null, def: null };

    const grid = document.getElementById('matchGrid');
    grid.innerHTML = `
        <div class="match-word-col" id="matchWords">
            ${shuffleArray([...matchPairs]).map((w, i) => `
                <div class="match-word-item" data-index="${w.index}" data-type="word">${w.word}</div>
            `).join('')}
        </div>
        <div class="match-def-col" id="matchDefs">
            ${shuffleArray([...matchPairs]).map((w, i) => `
                <div class="match-def-item" data-index="${w.index}" data-type="def">${w.definition}</div>
            `).join('')}
        </div>
    `;

    document.getElementById('matchScore').textContent = `得分: 0/${matchPairs.length}`;
    document.getElementById('matchFeedback').textContent = '';

    // 绑定事件
    document.querySelectorAll('.match-word-item').forEach(item => {
        item.addEventListener('click', () => selectMatchItem(item, 'word'));
    });
    document.querySelectorAll('.match-def-item').forEach(item => {
        item.addEventListener('click', () => selectMatchItem(item, 'def'));
    });
}

function selectMatchItem(item, type) {
    if (item.classList.contains('matched')) return;

    // 取消之前的选择
    document.querySelectorAll(`.match-${type}-item`).forEach(i => i.classList.remove('selected'));
    item.classList.add('selected');

    STATE.matchSelected[type] = item;

    // 如果两个都选了
    if (STATE.matchSelected.word && STATE.matchSelected.def) {
        const wordIdx = STATE.matchSelected.word.dataset.index;
        const defIdx = STATE.matchSelected.def.dataset.index;

        if (wordIdx === defIdx) {
            // 正确！
            STATE.matchSelected.word.classList.add('matched');
            STATE.matchSelected.def.classList.add('matched');
            STATE.matchSelected.word.classList.remove('selected');
            STATE.matchSelected.def.classList.remove('selected');
            matchCorrectCount++;
            document.getElementById('matchScore').textContent = `得分: ${matchCorrectCount}/${matchPairs.length}`;
            document.getElementById('matchFeedback').innerHTML = '✅ <span style="color:#059669">正确！</span>';
            addPoints(5);

            if (matchCorrectCount === matchPairs.length) {
                document.getElementById('matchFeedback').innerHTML = '🎉 <span style="color:#4F46E5">全部正确！完美！</span>';
                addPoints(20);
                STATE.perfectMatch++;
                const daily = ensureDailyStats();
                daily.matchCompleted++;
                checkAchievements();
            }
        } else {
            // 错误
            STATE.matchSelected.word.classList.add('wrong');
            STATE.matchSelected.def.classList.add('wrong');
            document.getElementById('matchFeedback').innerHTML = '❌ <span style="color:#DC2626">不匹配，请再试！</span>';
            setTimeout(() => {
                STATE.matchSelected.word.classList.remove('wrong', 'selected');
                STATE.matchSelected.def.classList.remove('wrong', 'selected');
                STATE.matchSelected.word = null;
                STATE.matchSelected.def = null;
            }, 800);
            return;
        }

        STATE.matchSelected.word = null;
        STATE.matchSelected.def = null;
        updateDailyTasks();
        saveState();
    }
}

// --- 拼写练习模式 ---
let currentSpellWord = null;

function nextSpellWord() {
    const cat = VOCAB_DATA[STATE.currentCategory];
    if (!cat) return;
    const words = cat.words;
    currentSpellWord = words[Math.floor(Math.random() * words.length)];
    document.getElementById('spellDefinition').textContent = currentSpellWord.definition;
    document.getElementById('spellInput').value = '';
    document.getElementById('spellInput').className = 'spell-input';
    document.getElementById('spellInput').focus();
    document.getElementById('spellFeedback').textContent = '';
    document.getElementById('spellLetters').innerHTML = '';
    document.getElementById('spellScore').textContent = `得分: ${STATE.spellScore}`;
    document.getElementById('spellStreak').textContent = `连续正确: ${STATE.spellStreak}`;
}

function checkSpelling() {
    if (!currentSpellWord) return;
    const input = document.getElementById('spellInput').value.trim();
    const correct = currentSpellWord.word.toLowerCase();
    const inputLower = input.toLowerCase();

    if (inputLower === correct) {
        STATE.spellScore += 10;
        STATE.spellStreak++;
        document.getElementById('spellInput').className = 'spell-input correct';
        document.getElementById('spellFeedback').innerHTML = '✅ <span style="color:#059669">正确！太棒了！</span>';
        document.getElementById('spellScore').textContent = `得分: ${STATE.spellScore}`;
        document.getElementById('spellStreak').textContent = `连续正确: ${STATE.spellStreak}`;
        const daily = ensureDailyStats();
        daily.spellCorrect++;
        addPoints(10);

        if (STATE.spellStreak >= 5) {
            checkAchievements();
        }

        setTimeout(nextSpellWord, 1200);
    } else {
        STATE.spellStreak = 0;
        document.getElementById('spellInput').className = 'spell-input wrong';
        document.getElementById('spellFeedback').innerHTML = `❌ <span style="color:#DC2626">正确答案: ${currentSpellWord.word}</span>`;
        document.getElementById('spellStreak').textContent = `连续正确: 0`;

        // 显示字母对比
        renderSpellLetters(inputLower, correct);
        setTimeout(nextSpellWord, 2000);
    }
    updateDailyTasks();
    saveState();
}

function renderSpellLetters(input, correct) {
    const container = document.getElementById('spellLetters');
    const maxLen = Math.max(input.length, correct.length);
    let html = '';
    for (let i = 0; i < maxLen; i++) {
        if (i < input.length && i < correct.length) {
            if (input[i] === correct[i]) {
                html += `<span class="spell-letter correct-letter">${correct[i]}</span>`;
            } else {
                html += `<span class="spell-letter wrong-letter">${input[i]}</span>`;
            }
        } else if (i < correct.length) {
            html += `<span class="spell-letter missing-letter">${correct[i]}</span>`;
        } else {
            html += `<span class="spell-letter wrong-letter">${input[i]}</span>`;
        }
    }
    container.innerHTML = html;
}

function giveSpellHint() {
    if (!currentSpellWord) return;
    const input = document.getElementById('spellInput');
    const hint = currentSpellWord.word[0] + '_'.repeat(currentSpellWord.word.length - 1);
    document.getElementById('spellFeedback').textContent = `💡 提示: 首字母是 "${currentSpellWord.word[0]}"`;
    if (!input.value) input.value = currentSpellWord.word[0];
    input.focus();
}

// --- 智能复习模式 ---
function updateReviewStats() {
    const today = getToday();
    const due = [];
    const mastered = [];

    for (const [key, record] of Object.entries(STATE.learnedWords)) {
        if (record.mastery >= 4) mastered.push(key);
        if (record.nextReview <= today) due.push(key);
    }

    STATE.reviewQueue = shuffleArray(due);
    document.getElementById('reviewDue').textContent = STATE.reviewQueue.length;
    document.getElementById('reviewMastered').textContent = mastered.length;

    const total = Object.keys(STATE.learnedWords).length;
    const correctTotal = Object.values(STATE.learnedWords).reduce((s, r) => s + r.correctCount, 0);
    const wrongTotal = Object.values(STATE.learnedWords).reduce((s, r) => s + r.wrongCount, 0);
    const accuracy = correctTotal + wrongTotal > 0 ? Math.round((correctTotal / (correctTotal + wrongTotal)) * 100) : 0;
    document.getElementById('reviewAccuracy').textContent = accuracy + '%';
}

let reviewIndex = 0;

function startReview() {
    updateReviewStats();
    if (STATE.reviewQueue.length === 0) {
        document.getElementById('reviewContent').innerHTML =
            '<p class="review-empty" style="color:#059669">🎉 太棒了！没有需要复习的单词。去学习新单词吧！</p>';
        return;
    }
    reviewIndex = 0;
    showReviewWord();
}

function showReviewWord() {
    if (reviewIndex >= STATE.reviewQueue.length) {
        document.getElementById('reviewContent').innerHTML =
            '<p class="review-empty" style="color:#059669">🎉 本轮复习完成！</p>';
        showToast('复习完成！继续保持！', 'success');
        return;
    }

    const key = STATE.reviewQueue[reviewIndex];
    const [catId, wordIdx] = key.split('_');
    const word = getWordObj(catId, parseInt(wordIdx));
    if (!word) { reviewIndex++; showReviewWord(); return; }

    const cat = VOCAB_DATA[catId];
    document.getElementById('reviewContent').innerHTML = `
        <div class="flashcard-container" style="margin-top:0">
            <div class="flashcard" id="reviewCard" style="height:240px">
                <div class="card-inner">
                    <div class="card-front" style="background:linear-gradient(135deg, ${cat.color}, ${cat.color}dd)">
                        <span class="card-word" style="font-size:30px">${word.word}</span>
                        <span class="card-phonetic">${word.phonetic || ''}</span>
                        <span class="card-category">${cat.icon} ${cat.name}</span>
                    </div>
                    <div class="card-back">
                        <span class="card-definition">${word.definition}</span>
                        <span class="card-example">"${word.example}"</span>
                        <span class="card-translation">${word.translation}</span>
                    </div>
                </div>
            </div>
            <div class="card-controls">
                <button class="btn btn-outline" onclick="document.getElementById('reviewCard').classList.toggle('flipped')">🔄 翻转查看</button>
                <div class="card-actions">
                    <button class="btn btn-danger" onclick="reviewRate(0)">😰 忘了</button>
                    <button class="btn btn-warning" onclick="reviewRate(2)">🤔 模糊</button>
                    <button class="btn btn-success" onclick="reviewRate(5)">😊 记得</button>
                </div>
                <span style="color:var(--gray-500);font-size:13px">${reviewIndex + 1} / ${STATE.reviewQueue.length}</span>
            </div>
        </div>
    `;
}

function reviewRate(mastery) {
    const key = STATE.reviewQueue[reviewIndex];
    const record = STATE.learnedWords[key];
    if (record) {
        record.mastery = mastery;
        record.lastReview = getToday();
        if (mastery >= 4) {
            record.correctCount++;
            const nextDate = new Date();
            nextDate.setDate(nextDate.getDate() + Math.pow(2, record.correctCount));
            record.nextReview = nextDate.toISOString().split('T')[0];
        } else {
            record.wrongCount++;
            record.nextReview = getToday();
        }
        addPoints(mastery >= 4 ? 8 : 3);
    }
    reviewIndex++;
    saveState();
    showReviewWord();
    updateReviewStats();
}

// --- 每日任务 ---
function updateDailyTasks() {
    const container = document.getElementById('dailyTasks');
    const today = getToday();
    const daily = ensureDailyStats(today);
    let awardedTaskReward = false;

    container.innerHTML = DAILY_TASKS.map(task => {
        let progress = 0;
        if (task.id === 'learn_5') progress = Math.min(daily.learned, 5);
        if (task.id === 'learn_10') progress = Math.min(daily.learned, 10);
        if (task.id === 'review_10') progress = Math.min(daily.reviewed, 10);
        if (task.id === 'match_game') progress = Math.min(daily.matchCompleted || 0, 1);
        if (task.id === 'spell_5') progress = Math.min(daily.spellCorrect || 0, 5);
        const completed = progress >= task.target;

        if (completed && !daily.taskRewards[task.id]) {
            daily.taskRewards[task.id] = true;
            daily.points += task.reward;
            STATE.totalPoints += task.reward;
            awardedTaskReward = true;
        }

        return `
            <div class="task-item ${completed ? 'completed' : ''}">
                <span class="task-icon">${task.icon}</span>
                <div class="task-info">
                    <span class="task-name">${task.name}</span>
                    <span class="task-progress">${progress}/${task.target}</span>
                </div>
                <span class="task-reward">${completed ? '✅' : ''}+${task.reward}</span>
            </div>
        `;
    }).join('');

    if (awardedTaskReward) {
        document.getElementById('totalPoints').textContent = STATE.totalPoints;
        updateLeaderboard();
        saveState();
    }
}

// --- 统计更新 ---
function updateAllStats() {
    const today = getToday();
    const daily = ensureDailyStats(today);

    document.getElementById('streakCount').textContent = STATE.streak;
    document.getElementById('totalPoints').textContent = STATE.totalPoints;
    document.getElementById('wordsLearned').textContent = STATE.totalLearned;

    document.getElementById('statToday').textContent = daily.learned + ' 词';
    document.getElementById('statWeek').textContent = getWeeklyLearned() + ' 词';
    document.getElementById('statTotal').textContent = STATE.totalLearned + ' 词';
    document.getElementById('statMastered').textContent = STATE.totalMastered + ' 词';
}

function getWeeklyLearned() {
    let count = 0;
    const today = new Date();
    for (let i = 0; i < 7; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const key = d.toISOString().split('T')[0];
        if (STATE.dailyStats[key]) count += STATE.dailyStats[key].learned;
    }
    return count;
}

// --- 成就系统 ---
function renderAchievements() {
    const grid = document.getElementById('achievementsGrid');
    grid.innerHTML = ACHIEVEMENTS.map(ach => {
        const unlocked = STATE.unlockedAchievements.has(ach.id);
        return `
            <div class="achievement-badge ${unlocked ? 'unlocked' : 'locked'}" title="${ach.name}: ${ach.desc}">
                <span class="ach-icon">${ach.icon}</span>
                <span class="ach-name">${unlocked ? ach.name : '???'}</span>
            </div>
        `;
    }).join('');
}

function checkAchievements() {
    const stats = {
        totalLearned: STATE.totalLearned,
        streak: STATE.streak,
        calcMastered: STATE.calcMastered,
        cppMastered: STATE.cppMastered,
        perfectMatch: STATE.perfectMatch,
        spellStreak: STATE.spellStreak,
        dailyLearned: ensureDailyStats().learned,
        categoriesLearned: STATE.categoriesLearned.size,
    };

    ACHIEVEMENTS.forEach(ach => {
        if (!STATE.unlockedAchievements.has(ach.id) && ach.condition(stats)) {
            STATE.unlockedAchievements.add(ach.id);
            addPoints(ach.points, { skipAchievementCheck: true });
            showAchievement(ach);
        }
    });

    renderAchievements();
}

function showAchievement(ach) {
    document.getElementById('achieveEmoji').textContent = ach.icon;
    document.getElementById('achieveName').textContent = ach.name;
    document.getElementById('achieveDesc').textContent = `${ach.desc} (+${ach.points} 积分)`;
    showModal('achievementModal');
}

// --- 每日打卡 ---
function renderCheckinCalendar() {
    const container = document.getElementById('checkinCalendar');
    const today = new Date();
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        days.push({
            date: d.toISOString().split('T')[0],
            day: d.getDate(),
            isToday: i === 0,
        });
    }

    container.innerHTML = days.map(d => {
        const checked = STATE.dailyStats[d.date] && STATE.dailyStats[d.date].learned > 0;
        return `<div class="calendar-day ${checked ? 'checked' : ''} ${d.isToday ? 'today' : ''}">${d.day}</div>`;
    }).join('');

    document.getElementById('checkinDays').textContent = STATE.streak;
    document.getElementById('checkinBonus').textContent = 10 + STATE.streak * 2;
}

function doCheckin() {
    const today = getToday();
    if (STATE.lastCheckinDate === today) {
        showToast('今天已经打过卡了！', 'warning');
        return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (STATE.lastCheckinDate === yesterdayStr) {
        STATE.streak++;
    } else {
        STATE.streak = 1;
    }

    STATE.lastCheckinDate = today;
    const bonus = 10 + STATE.streak * 2;
    addPoints(bonus);

    ensureDailyStats(today).points += bonus;

    hideModal('checkinModal');
    showToast(`✅ 打卡成功！连续 ${STATE.streak} 天，获得 ${bonus} 积分！`, 'success');
    updateAllStats();
    checkAchievements();
    saveState();
}

// --- 周学习图 ---
function renderWeeklyChart() {
    const container = document.getElementById('weeklyChart');
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    const today = new Date();
    const maxWords = 20;

    let html = '';
    for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const key = d.toISOString().split('T')[0];
        const count = STATE.dailyStats[key] ? STATE.dailyStats[key].learned : 0;
        const height = Math.max(4, (count / maxWords) * 60);
        const dayName = days[d.getDay()];
        const color = count > 0 ? `var(--primary)` : 'var(--gray-200)';

        html += `
            <div class="week-bar" style="height:${height}px;background:${color}" title="${key}: ${count}词">
                <span class="bar-value">${count}</span>
                <span class="bar-label">${dayName}</span>
            </div>
        `;
    }
    container.innerHTML = html;
}

// --- 排行榜 ---
function renderLeaderboard() {
    const container = document.getElementById('leaderboard');
    let html = '';

    // 合并用户到排行榜
    const allEntries = [
        ...MOCK_LEADERBOARD,
        { name: '你', points: STATE.totalPoints, isYou: true },
    ];
    allEntries.sort((a, b) => b.points - a.points);

    const medals = ['🥇', '🥈', '🥉'];
    html = allEntries.slice(0, 6).map((entry, i) => {
        const rank = i < 3 ? medals[i] : `${i + 1}`;
        return `
            <div class="leaderboard-item ${entry.isYou ? 'you' : ''}">
                <span class="rank">${rank}</span>
                <span class="name">${entry.name}</span>
                <span class="pts">${entry.points} 分</span>
            </div>
        `;
    }).join('');

    container.innerHTML = html;
}

function updateLeaderboard() {
    renderLeaderboard();
}

// --- 启动应用 ---
document.addEventListener('DOMContentLoaded', init);

console.log('📚 VocabBridge - 港科广学术英语词汇学习 App');
console.log('🚀 已就绪！选择学科开始学习吧！');
console.log('💡 提示：按空格键翻转卡片，按1/2/3给单词评分');

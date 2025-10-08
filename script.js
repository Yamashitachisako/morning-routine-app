// 朝の身支度支援アプリ - JavaScript
// Morning Routine Support App - JavaScript

// タスクデータ
const TASKS = [
    {
        name: "起きる",
        nameEn: "Wake Up",
        icon: "😴➡️😊",
        duration: 60,
        description: "ベッドから起きて、おはようと言う",
        descriptionEn: "Get out of bed and say good morning",
        voiceJp: "おはようございます！ベッドから起きて、今日も元気にがんばりましょう！",
        voiceEn: "Good morning! Get out of bed and let's do our best today!"
    },
    {
        name: "歯みがき",
        nameEn: "Brush Teeth",
        icon: "🦷✨",
        duration: 120,
        description: "歯ブラシで歯をきれいにする",
        descriptionEn: "Clean your teeth with a toothbrush",
        voiceJp: "歯ブラシで歯をきれいにみがきましょう。上下左右、しっかりとみがいてね！",
        voiceEn: "Let's brush your teeth clean with a toothbrush. Brush up, down, left, and right thoroughly!"
    },
    {
        name: "顔を洗う",
        nameEn: "Wash Face",
        icon: "🧼💧",
        duration: 90,
        description: "石鹸で顔をきれいに洗う",
        descriptionEn: "Wash your face clean with soap",
        voiceJp: "石鹸を使って、顔をきれいに洗いましょう。目をとじて、やさしく洗ってね！",
        voiceEn: "Let's wash your face clean with soap. Close your eyes and wash gently!"
    },
    {
        name: "着替え",
        nameEn: "Get Dressed",
        icon: "👕👖",
        duration: 180,
        description: "今日の服に着替える",
        descriptionEn: "Change into today's clothes",
        voiceJp: "今日着る服に着替えましょう。きれいに服を着て、準備完了です！",
        voiceEn: "Let's change into today's clothes. Put on your clothes neatly and you're ready!"
    },
    {
        name: "朝ごはん",
        nameEn: "Breakfast",
        icon: "🍞🥛",
        duration: 300,
        description: "朝ごはんを食べる",
        descriptionEn: "Eat breakfast",
        voiceJp: "おいしい朝ごはんを食べましょう。しっかり食べて、元気な一日を始めよう！",
        voiceEn: "Let's eat a delicious breakfast. Eat well and start an energetic day!"
    },
    {
        name: "かばんの準備",
        nameEn: "Pack Bag",
        icon: "🎒📚",
        duration: 120,
        description: "学校の道具をかばんに入れる",
        descriptionEn: "Put school supplies in your bag",
        voiceJp: "学校で使う道具をかばんに入れましょう。忘れ物がないか確認してね！",
        voiceEn: "Let's put school supplies in your bag. Make sure you don't forget anything!"
    }
];

// アプリ状態
let currentTaskIndex = 0;
let totalStars = 0;
let isEnglishMode = false;
let voiceEnabled = true;

// ミニゲーム状態
let gameScore = 0;
let gameTime = 30;
let gameRunning = false;
let playerPosition = { x: 50, y: 50 };
let coins = [];
let gameInterval;
let coinInterval;

// DOM要素
const elements = {
    langToggle: document.getElementById('langToggle'),
    voiceToggle: document.getElementById('voiceToggle'),
    progressText: document.getElementById('progressText'),
    progressFill: document.getElementById('progressFill'),
    tasksList: document.getElementById('tasksList'),
    gameSection: document.getElementById('gameSection'),
    startGameBtn: document.getElementById('startGameBtn'),
    completionScreen: document.getElementById('completionScreen'),
    miniGame: document.getElementById('miniGame'),
    taskDialog: document.getElementById('taskDialog'),
    overlay: document.getElementById('overlay'),
    voiceGuide: document.getElementById('voiceGuide')
};

// 初期化
function init() {
    console.log('🚀 朝の身支度支援アプリを初期化中...');
    
    setupEventListeners();
    updateUI();
    showVoiceGuide(getText("朝の身支度アプリへようこそ！", "Welcome to Morning Routine App!"));
    
    console.log('✅ アプリの初期化が完了しました');
}

// イベントリスナー設定
function setupEventListeners() {
    // 言語切り替え
    elements.langToggle.addEventListener('click', toggleLanguage);
    
    // 音声切り替え
    elements.voiceToggle.addEventListener('click', toggleVoice);
    
    // ミニゲーム開始
    elements.startGameBtn.addEventListener('click', startMiniGame);
    
    // 再開ボタン
    document.getElementById('restartBtn').addEventListener('click', restartApp);
    
    // タスクダイアログ
    document.getElementById('completeTask').addEventListener('click', completeCurrentTask);
    document.getElementById('cancelTask').addEventListener('click', closeTaskDialog);
    
    // ミニゲーム操作
    document.getElementById('exitGame').addEventListener('click', exitMiniGame);
    document.getElementById('moveLeft').addEventListener('click', () => movePlayer(-1, 0));
    document.getElementById('moveUp').addEventListener('click', () => movePlayer(0, -1));
    document.getElementById('moveRight').addEventListener('click', () => movePlayer(1, 0));
    document.getElementById('moveDown').addEventListener('click', () => movePlayer(0, 1));
    
    // キーボード操作
    document.addEventListener('keydown', handleKeyPress);
}

// 言語切り替え
function toggleLanguage() {
    isEnglishMode = !isEnglishMode;
    console.log('🌐 言語を切り替えました:', isEnglishMode ? 'English' : '日本語');
    updateUI();
    showVoiceGuide(getText("言語を切り替えました", "Language switched"));
}

// 音声切り替え
function toggleVoice() {
    voiceEnabled = !voiceEnabled;
    console.log('🔊 音声を切り替えました:', voiceEnabled ? 'ON' : 'OFF');
    updateVoiceButton();
    showVoiceGuide(getText(
        voiceEnabled ? "音声ガイドをONにしました" : "音声ガイドをOFFにしました",
        voiceEnabled ? "Voice guide turned ON" : "Voice guide turned OFF"
    ));
}

// テキスト取得
function getText(japanese, english) {
    return isEnglishMode ? english : japanese;
}

// UI更新
function updateUI() {
    console.log('🔄 UIを更新中... currentTaskIndex:', currentTaskIndex);
    
    updateLanguageElements();
    updateProgress();
    updateTasksList();
    updateGameSection();
    updateVoiceButton();
}

// 言語要素更新
function updateLanguageElements() {
    // 言語ボタン
    elements.langToggle.querySelector('#langText').textContent = isEnglishMode ? '日本語' : 'English';
    
    // 多言語対応要素
    document.querySelectorAll('[data-jp]').forEach(element => {
        const jpText = element.getAttribute('data-jp');
        const enText = element.getAttribute('data-en');
        element.textContent = getText(jpText, enText);
    });
}

// 進行状況更新
function updateProgress() {
    const completedTasks = currentTaskIndex;
    const progressPercent = (completedTasks / TASKS.length) * 100;
    
    elements.progressText.textContent = `Progress: ${completedTasks}/${TASKS.length} ⭐${totalStars} stars`;
    elements.progressFill.style.width = `${progressPercent}%`;
}

// タスクリスト更新
function updateTasksList() {
    elements.tasksList.innerHTML = '';
    
    TASKS.forEach((task, index) => {
        const taskCard = createTaskCard(task, index);
        elements.tasksList.appendChild(taskCard);
    });
}

// タスクカード作成
function createTaskCard(task, index) {
    const card = document.createElement('div');
    card.className = 'task-card';
    
    // 状態に応じたクラス追加
    if (index < currentTaskIndex) {
        card.classList.add('completed');
    } else if (index === currentTaskIndex) {
        card.classList.add('active');
    } else {
        card.classList.add('waiting');
    }
    
    // カードの内容
    card.innerHTML = `
        <div class="task-icon">${task.icon}</div>
        <div class="task-content">
            <div class="task-name-jp">${task.name}</div>
            <div class="task-name-en">${task.nameEn}</div>
            <div class="task-description">${getText(task.description, task.descriptionEn)}</div>
        </div>
        <div class="task-action">
            ${getTaskActionHTML(index)}
        </div>
    `;
    
    // クリックイベント（音声ガイド）
    card.addEventListener('click', () => {
        const voiceText = getText(task.voiceJp, task.voiceEn);
        showVoiceGuide(voiceText);
    });
    
    // スタートボタンのイベント
    const startBtn = card.querySelector('.start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            startTask(task, index);
        });
    }
    
    return card;
}

// タスクアクション HTML取得
function getTaskActionHTML(index) {
    if (index < currentTaskIndex) {
        return `<span class="status-text status-completed">✅ ${getText('完了', 'Done')}</span>`;
    } else if (index === currentTaskIndex) {
        return `<button class="start-btn">${getText('開始', 'Start')}</button>`;
    } else {
        return `<span class="status-text status-waiting">${getText('待機中', 'Waiting')}</span>`;
    }
}

// ゲームセクション更新
function updateGameSection() {
    if (currentTaskIndex >= TASKS.length) {
        elements.gameSection.classList.remove('hidden');
    } else {
        elements.gameSection.classList.add('hidden');
    }
}

// 音声ボタン更新
function updateVoiceButton() {
    const voiceIcon = document.getElementById('voiceIcon');
    const voiceText = document.getElementById('voiceText');
    const voiceBtn = elements.voiceToggle;
    
    if (voiceEnabled) {
        voiceIcon.textContent = '🔊';
        voiceText.textContent = 'ON';
        voiceBtn.classList.add('voice-enabled');
    } else {
        voiceIcon.textContent = '🔇';
        voiceText.textContent = 'OFF';
        voiceBtn.classList.remove('voice-enabled');
    }
}

// タスク開始
function startTask(task, index) {
    console.log('🚀 タスク開始:', task.name);
    
    const startVoice = getText(
        `${task.name}を始めましょう！`,
        `Let's start ${task.nameEn}!`
    );
    showVoiceGuide(startVoice);
    
    showTaskDialog(task, index);
}

// タスクダイアログ表示
function showTaskDialog(task, index) {
    document.getElementById('taskIcon').textContent = task.icon;
    document.getElementById('taskTitle').textContent = `${task.name} / ${task.nameEn}`;
    document.getElementById('taskDescription').textContent = getText(task.description, task.descriptionEn);
    
    elements.taskDialog.classList.remove('hidden');
    elements.overlay.classList.remove('hidden');
}

// タスクダイアログ閉じる
function closeTaskDialog() {
    elements.taskDialog.classList.add('hidden');
    elements.overlay.classList.add('hidden');
}

// 現在のタスク完了
function completeCurrentTask() {
    console.log('✅ タスク完了:', TASKS[currentTaskIndex].name);
    
    totalStars++;
    currentTaskIndex++;
    
    closeTaskDialog();
    
    const completeVoice = getText(
        "よくできました！⭐を1つ獲得しました！",
        "Well done! You earned 1 star!"
    );
    showVoiceGuide(completeVoice);
    
    // 次の処理を決定
    if (currentTaskIndex >= TASKS.length) {
        console.log('🎉 すべてのタスクが完了しました！');
        setTimeout(() => {
            const allCompleteVoice = getText(
                "すべてのお仕度が完了しました！ごほうびミニゲームで遊びましょう！",
                "All morning tasks are complete! Let's play the reward mini-game!"
            );
            showVoiceGuide(allCompleteVoice);
        }, 1000);
    } else {
        console.log('➡️ 次のタスクに進みます:', TASKS[currentTaskIndex].name);
    }
    
    updateUI();
}

// ミニゲーム開始
function startMiniGame() {
    console.log('🎮 ミニゲーム開始！');
    
    elements.miniGame.classList.remove('hidden');
    
    // ゲーム状態初期化
    gameScore = 0;
    gameTime = 30;
    gameRunning = true;
    playerPosition = { x: 50, y: 50 };
    coins = [];
    
    updatePlayerPosition();
    updateGameUI();
    
    // ゲームループ開始
    gameInterval = setInterval(gameLoop, 1000);
    coinInterval = setInterval(createCoin, 2000);
    
    showVoiceGuide(getText("ミニゲーム開始！コインを集めよう！", "Mini-game started! Collect coins!"));
}

// ゲームループ
function gameLoop() {
    if (!gameRunning) return;
    
    gameTime--;
    updateGameUI();
    
    if (gameTime <= 0) {
        endMiniGame();
    }
}

// コイン作成
function createCoin() {
    if (!gameRunning) return;
    
    const coin = {
        id: Date.now(),
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 20
    };
    
    coins.push(coin);
    
    const coinElement = document.createElement('div');
    coinElement.className = 'coin';
    coinElement.id = `coin-${coin.id}`;
    coinElement.textContent = '🪙';
    coinElement.style.left = `${coin.x}%`;
    coinElement.style.top = `${coin.y}%`;
    
    document.getElementById('coinsContainer').appendChild(coinElement);
    
    // 5秒後に自動削除
    setTimeout(() => {
        removeCoin(coin.id);
    }, 5000);
}

// プレイヤー移動
function movePlayer(dx, dy) {
    if (!gameRunning) return;
    
    playerPosition.x = Math.max(5, Math.min(95, playerPosition.x + dx * 10));
    playerPosition.y = Math.max(5, Math.min(85, playerPosition.y + dy * 10));
    
    updatePlayerPosition();
    checkCoinCollection();
}

// プレイヤー位置更新
function updatePlayerPosition() {
    const player = document.getElementById('player');
    player.style.left = `${playerPosition.x}%`;
    player.style.top = `${playerPosition.y}%`;
}

// コイン収集判定
function checkCoinCollection() {
    coins.forEach(coin => {
        const distance = Math.sqrt(
            Math.pow(playerPosition.x - coin.x, 2) + 
            Math.pow(playerPosition.y - coin.y, 2)
        );
        
        if (distance < 8) {
            collectCoin(coin.id);
        }
    });
}

// コイン収集
function collectCoin(coinId) {
    gameScore++;
    removeCoin(coinId);
    updateGameUI();
    
    // 収集音効果（視覚的フィードバック）
    const player = document.getElementById('player');
    player.style.transform = 'scale(1.2)';
    setTimeout(() => {
        player.style.transform = 'scale(1)';
    }, 200);
}

// コイン削除
function removeCoin(coinId) {
    coins = coins.filter(coin => coin.id !== coinId);
    const coinElement = document.getElementById(`coin-${coinId}`);
    if (coinElement) {
        coinElement.remove();
    }
}

// ゲームUI更新
function updateGameUI() {
    document.getElementById('gameCoins').textContent = `Coins: ${gameScore}`;
    document.getElementById('gameTimer').textContent = `Time: ${gameTime}`;
}

// ミニゲーム終了
function endMiniGame() {
    console.log('🎮 ミニゲーム終了！スコア:', gameScore);
    
    gameRunning = false;
    clearInterval(gameInterval);
    clearInterval(coinInterval);
    
    elements.miniGame.classList.add('hidden');
    
    // 完了画面表示
    document.getElementById('totalStars').textContent = totalStars;
    document.getElementById('gameScore').textContent = gameScore;
    elements.completionScreen.classList.remove('hidden');
    
    const endVoice = getText(
        `ミニゲーム完了！${gameScore}枚のコインを集めました！`,
        `Mini-game completed! You collected ${gameScore} coins!`
    );
    showVoiceGuide(endVoice);
}

// ミニゲーム終了
function exitMiniGame() {
    endMiniGame();
}

// アプリ再開
function restartApp() {
    console.log('🔄 アプリを再開します');
    
    currentTaskIndex = 0;
    totalStars = 0;
    gameScore = 0;
    
    elements.completionScreen.classList.add('hidden');
    
    updateUI();
    
    showVoiceGuide(getText("新しい朝の身支度を始めましょう！", "Let's start a new morning routine!"));
}

// キーボード操作
function handleKeyPress(event) {
    if (!gameRunning) return;
    
    switch(event.key) {
        case 'ArrowLeft':
            event.preventDefault();
            movePlayer(-1, 0);
            break;
        case 'ArrowUp':
            event.preventDefault();
            movePlayer(0, -1);
            break;
        case 'ArrowRight':
            event.preventDefault();
            movePlayer(1, 0);
            break;
        case 'ArrowDown':
            event.preventDefault();
            movePlayer(0, 1);
            break;
    }
}

// 音声ガイド表示
function showVoiceGuide(text) {
    if (!voiceEnabled) return;
    
    console.log('🔊 音声ガイド:', text);
    
    document.getElementById('voiceText').textContent = text;
    elements.voiceGuide.classList.remove('hidden');
    
    // 3秒後に自動非表示
    setTimeout(() => {
        elements.voiceGuide.classList.add('hidden');
    }, 3000);
}

// アプリ開始
document.addEventListener('DOMContentLoaded', init);

console.log('📱 朝の身支度支援アプリ - スクリプト読み込み完了');

/**
 * 这是游戏的功能文件
 * 负责游戏的逻辑：生成数字、判断答案、记录次数等
 */

// ==================== 游戏数据 ====================

// 生成一个 1 到 100 之间的随机整数
// Math.random() 生成 0-1 之间的小数
// 乘以 100 再取整，就能得到 0-99，再加 1 就是 1-100
var targetNumber = Math.floor(Math.random() * 100) + 1;

// 记录猜测次数，一开始是 0
var guessCount = 0;

// 标记游戏是否已结束
var gameOver = false;

// ==================== 核心功能 ====================

/**
 * 检查玩家的猜测
 * 这个函数会在玩家点击"我猜是这个！"按钮时执行
 */
function checkGuess() {
    // 如果游戏已经结束，直接返回，不执行后面的代码
    if (gameOver) {
        return;
    }

    // 获取输入框元素
    var guessInput = document.getElementById('guessInput');

    // 获取玩家输入的数字，并转换成整数
    var guess = parseInt(guessInput.value);

    // 获取显示信息的元素
    var message = document.getElementById('message');

    // 获取显示次数的元素
    var countDisplay = document.getElementById('count');

    // ==================== 输入检查 ====================

    // 检查玩家是否输入了内容
    // isNaN 意思是 "is Not a Number"（不是一个数字）
    if (isNaN(guess)) {
        message.textContent = '请输入一个数字！';
        message.className = 'too-big';  // 用红色显示
        return;  // 结束函数，不继续执行
    }

    // 检查数字是否在 1-100 范围内
    if (guess < 1 || guess > 100) {
        message.textContent = '请输入 1 到 100 之间的数字！';
        message.className = 'too-big';  // 用红色显示
        return;
    }

    // ==================== 猜测次数 +1 ====================
    guessCount = guessCount + 1;
    countDisplay.textContent = '已经猜了 ' + guessCount + ' 次';

    // ==================== 判断答案 ====================

    if (guess === targetNumber) {
        // 猜对了！
        message.textContent = '🎉 恭喜你！答对了！答案就是 ' + targetNumber;
        message.className = 'correct';  // 用绿色显示
        gameOver = true;  // 标记游戏结束

        // 显示"再玩一次"按钮
        document.getElementById('restartBtn').style.display = 'inline-block';

        // 隐藏输入框和猜测按钮
        document.querySelector('.input-area').style.display = 'none';

    } else if (guess < targetNumber) {
        // 猜小了
        message.textContent = '📉 ' + guess + ' 太小了！再大一点';
        message.className = 'too-small';  // 用蓝色显示

    } else {
        // 猜大了
        message.textContent = '📈 ' + guess + ' 太大了！再小一点';
        message.className = 'too-big';  // 用红色显示
    }

    // 清空输入框，方便下次输入
    guessInput.value = '';
    guessInput.focus();  // 让输入框获得焦点
}

/**
 * 重新开始游戏
 * 这个函数会在玩家点击"再玩一次"按钮时执行
 */
function restartGame() {
    // 重新生成随机数
    targetNumber = Math.floor(Math.random() * 100) + 1;

    // 重置猜测次数
    guessCount = 0;

    // 重置游戏状态
    gameOver = false;

    // 重置显示信息
    document.getElementById('message').textContent = '';
    document.getElementById('count').textContent = '已经猜了 0 次';

    // 显示输入区域
    document.querySelector('.input-area').style.display = 'block';

    // 隐藏"再玩一次"按钮
    document.getElementById('restartBtn').style.display = 'none';

    // 清空输入框
    var guessInput = document.getElementById('guessInput');
    guessInput.value = '';
    guessInput.focus();
}

// ==================== 额外功能：按回车键也能猜测 ====================

// 给输入框添加键盘事件监听
// 当按下键盘按键时，检查是否是回车键（Enter，键码是 13）
document.getElementById('guessInput').addEventListener('keypress', function(event) {
    if (event.keyCode === 13) {
        checkGuess();  // 如果是回车键，执行猜测函数
    }
});

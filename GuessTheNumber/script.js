'use strict';
let score = 20;
let highScore = 0;
let secertNumber = Math.trunc(Math.random() * 20) + 1;
document.querySelector('.number').textContent = '?';
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  if (!guess) {
    //alert('🥲Please Enter a Number');
    displayMessage('⛔ No Number....');
  } else if (secertNumber == guess) {
    displayMessage('🥳 Correct Number!...');
    document.querySelector('.number').textContent = secertNumber;
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = highScore;
    }
  } else if (secertNumber !== guess) {
    if (score > 1) {
      displayMessage(guess > secertNumber ? '😒 TOO High..' : '🙂 TOO Low');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('🥲 You have lost the Game Bro!... Try Again!👍..');
      document.querySelector('.score').textContent = 0;
    }
  }
});

document.querySelector('.again').addEventListener('click', function () {
  displayMessage('Start guessing...');
  document.querySelector('.number').textContent = '?';
  secertNumber = Math.trunc(Math.random() * 20) + 1;
  document.querySelector('.score').textContent = 20;
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.guess').value = '';
  document.querySelector('.number').width = '15rem';
});

'use strict';
let number=Math.trunc(Math.random()*20)+1
console.log(number)
let score=20
let highscore=0
function display(message)
{
document.querySelector('.message').textContent=message
}

document.querySelector('.check').addEventListener('click',function()
{
   let guess=Number(document.querySelector('.guess').value)
   console.log(guess)
 
   if(!guess)
   {
    display('⛔️ No number!')
   }
   else if(number==guess)
   {
    display('🎉 Correct Number!')
    document.querySelector('.number').textContent=number
    document.querySelector('body').style.backgroundColor='#60b347'
    if(highscore<score)
    {
      highscore=score;
      document.querySelector('.highscore').textContent=highscore;
    }
   }else if(guess!=number)
   {
    if(score>1)
    {
         display(guess<number ? '📉 Too low!':'📈 Too high!')
    score--
    document.querySelector('.score').textContent=score;
    }
    else
    {
      display('💥 You lost the game!')
      document.querySelector('.score').textContent=0
    }
   
   }
})
document.querySelector('.again').addEventListener('click',function()
{
  score=20
  number=Math.trunc(Math.random()*20)+1
  console.log(number)
  document.querySelector('.score').textContent=score
  display('Start guessing...')
  document.querySelector('.number').textContent='?'
  document.querySelector('body').style.backgroundColor='#222'
  document.querySelector('.guess').value=''
})
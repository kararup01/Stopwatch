let timerDisplay = document.querySelector('.timerDisplay');
let stopBtn = document.getElementById('stopBtn');
let startBtn = document.getElementById('startBtn');
let resetBtn = document.getElementById('resetBtn');

let msec = 0;
let secs = 0;
let mins = 0;

let timerId = null;

startBtn.addEventListener('click', ()=>{
  if(timerId !== null){
    clearInterval(timerId);
  }
  timerId = setInterval(startTimer, 10);
  console.log(timerId);
});

stopBtn.addEventListener('click', ()=>{
  clearInterval(timerId);
});

resetBtn.addEventListener('click', ()=>{
  clearInterval(timerId);
  timerDisplay.innerText = `00 : 00 : 00`;
  msec = secs = mins = 0;
});


function startTimer () {
  msec++;
  if(msec == 100){
    msec = 0;
    secs++;
    if(secs == 60){
      secs = 0;
      mins++;
    }
  }

  let msecString = msec<10 ? `0${msec}` : msec;
  let secString = secs<10 ? `0${secs}` : secs;
  let minString = mins<10 ? `0${mins}` : mins;
  // console.log(msecString);

  timerDisplay.innerText = `${minString} : ${secString} : ${msecString}`;
  
};
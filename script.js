/* ============================================================
   HALLOWEEN QUIZ ENGINE
============================================================ */

let questions = [];

// menggabungkan seluruh file soal
if (typeof questionsPart1 !== "undefined")
    questions = questions.concat(questionsPart1);

if (typeof questionsPart2 !== "undefined")
    questions = questions.concat(questionsPart2);

if (typeof questionsPart3 !== "undefined")
    questions = questions.concat(questionsPart3);

let currentQuestion = 0;

let answers = new Array(90).fill(null);

let timer = 30;
let countdown = null;

/* ========================================================= */

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const questionImage = document.getElementById("questionImage");
const options = document.getElementById("options");

const progressBar = document.getElementById("progressBar");

const timerBox = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

/* ========================================================= */

startBtn.addEventListener("click", startQuiz);

prevBtn.addEventListener("click", previousQuestion);

nextBtn.addEventListener("click", nextQuestion);

submitBtn.addEventListener("click", submitQuiz);

/* ========================================================= */

function startQuiz(){

startScreen.classList.remove("active");

quizScreen.classList.add("active");

showQuestion();

}

/* ========================================================= */

function showQuestion(){

clearInterval(countdown);

timer=30;

startTimer();

let q=questions[currentQuestion];

questionNumber.innerHTML=
"Soal "+(currentQuestion+1)+" / "+questions.length;

questionText.innerHTML=q.question;

progressBar.style.width=
((currentQuestion+1)/questions.length*100)+"%";

/* gambar */

questionImage.innerHTML="";

if(q.image){

questionImage.innerHTML=
'<img src="'+q.image+'" alt="">';

}

/* pilihan */

options.innerHTML="";

q.options.forEach(function(item,index){

let div=document.createElement("div");

div.className="option";

if(answers[currentQuestion]==index){

div.classList.add("selected");

}

div.innerHTML=

"<b>"+String.fromCharCode(65+index)+".</b> "+item;

div.onclick=function(){

selectAnswer(index);

};

options.appendChild(div);

});

prevBtn.disabled=currentQuestion==0;

if(currentQuestion==questions.length-1){

nextBtn.style.display="none";

submitBtn.style.display="block";

}else{

nextBtn.style.display="block";

submitBtn.style.display="none";

}

}

/* ========================================================= */

function selectAnswer(index){

answers[currentQuestion]=index;

document.querySelectorAll(".option").forEach(function(x){

x.classList.remove("selected");

});

document.querySelectorAll(".option")[index]
.classList.add("selected");

}

/* ========================================================= */

function nextQuestion(){

if(currentQuestion<questions.length-1){

currentQuestion++;

showQuestion();

}

}

/* ========================================================= */

function previousQuestion(){

if(currentQuestion>0){

currentQuestion--;

showQuestion();

}

}

/* ========================================================= */

function startTimer(){

timerBox.innerHTML=timer;

countdown=setInterval(function(){

timer--;

timerBox.innerHTML=timer;

if(timer<=10){

timerBox.style.color="#ff4444";

timerBox.style.borderColor="#ff4444";

}else{

timerBox.style.color="#ff7b00";

timerBox.style.borderColor="#ff7b00";

}

if(timer<=0){

clearInterval(countdown);

if(currentQuestion<questions.length-1){

currentQuestion++;

showQuestion();

}else{

submitQuiz();

}

}

},1000);

}

/* ========================================================= */

function submitQuiz(){

clearInterval(countdown);

let benar=0;

let salah=0;

let skor=0;

questions.forEach(function(q,i){

if(answers[i]==q.answer){

benar++;

skor+=2;

}else{

salah++;

}

});

quizScreen.classList.remove("active");

resultScreen.classList.add("active");

document.getElementById("finalScore").innerHTML=skor;

document.getElementById("correct").innerHTML=benar;

document.getElementById("wrong").innerHTML=salah;

let akurasi=

Math.round((benar/questions.length)*100);

document.getElementById("accuracy").innerHTML=

akurasi+"%";

}

/* ========================================================= */

document.addEventListener("keydown",function(e){

if(e.key==="ArrowRight"){

if(currentQuestion<questions.length-1){

nextQuestion();

}

}

if(e.key==="ArrowLeft"){

if(currentQuestion>0){

previousQuestion();

}

}

});

/* ========================================================= */

console.log(
"🎃 Halloween Quiz Loaded Successfully"
);

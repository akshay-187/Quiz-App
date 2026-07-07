import {questions} from "./index2.js";

const startBtn= document.querySelector(".start-button");
const nextBtn= document.querySelector(".next-button");
const startTab= document.querySelector(".start-tab");
const quesTab= document.querySelector(".question-tab");
const resultTab= document.querySelector(".result-tab");

let currentQues= 0;
let correctQues= 0; 

startBtn.addEventListener("click" , () => {
  startTab.style.display= "none";
  quesTab.style.display= "flex";
})

function playQuiz(){
  document.querySelector(".question").innerHTML= `${questions[currentQues].question}`;
  document.querySelector(".options").innerHTML= 
  `
      <label>
        <input class="option-a" type="radio" name="answer" value="A">${questions[currentQues].options[0]}
      </label>     
      <label>
        <input class="option-b" type="radio" name="answer" value="B">${questions[currentQues].options[1]}
      </label>
      <label>
        <input class="option-c" type="radio" name="answer" value="C">${questions[currentQues].options[2]}
      </label>
      <label>
        <input class="option-d" type="radio" name="answer" value="D">${questions[currentQues].options[3]}
      </label>
  `
  document.querySelector(".number-of-question").innerHTML= `${currentQues+1} of ${questions.length}`
}

playQuiz();

function quizResult(){
  document.querySelector(".correct-ques").innerHTML= `Number of correct answer: ${correctQues}`;
  document.querySelector(".your-score").innerHTML= `Your Score: ${correctQues}/${questions.length}`; 
}

function quesMessage(){
  const selected= document.querySelector('input[name="answer"]:checked');
  const quesResult= document.querySelector(".result-of-ques");

  if(!selected){
    alert("Please select an answer");
    return;
  }

  if(selected.value === questions[currentQues].answer){
    quesResult.innerHTML= `Your answer was correct`;
    correctQues ++;
    console.log(correctQues);
    quizResult();
  }
  else if(selected.value !== questions[currentQues].answer){
    quesResult.innerHTML= `Oops! wrong answer`;
  }
}

function showMessage(correctQues){
  const message= document.querySelector(".message");

  if(correctQues <= 3){
    message.innerHTML= "Dont worry bro ! There are other things to do in life.";
  }
  else if(correctQues > 3 && correctQues < 6){
    message.innerHTML= "Your cricketing knowledge is quite good ";
  }
  else if(correctQues >= 6 && correctQues <= 9){
    message.innerHTML= "You nailed it !!🫡🫡";
  }
  
  else if(correctQues === 10){
    message.innerHTML= "Awesome Man! Cricket needs you.."
  }
}

nextBtn.addEventListener("click", () => {
  quesMessage();
  if(currentQues < questions.length - 1){
    currentQues++;
    showMessage(correctQues);
    playQuiz();
  }
  else{
    quesTab.style.display= "none";
    resultTab.style.display= "flex";
  }
})

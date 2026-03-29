console.log('Hello! World');

const correctAnswer =["a","a","b","a","a",]
const form = document.querySelector(".form")
const result =document.querySelector(".percentage")
const btn = document.querySelector(".btn")
const card =document.querySelector(".result")
const retry =document.querySelector(".retry-btn")
// console.log(result);

form.addEventListener("submit",function(e) {
    e.preventDefault()
    
    const userAnswer = []
    for(let i=1; i<=correctAnswer.length; i++){
        userAnswer.push(form[`q${i}`].value);
    }
    let score = 0
    console.log(userAnswer);
    const scorePerQuestion = 100 /correctAnswer.length
    for(let i=0; i<correctAnswer.length; i++){
        if( userAnswer[i] === correctAnswer[i]){
            score += scorePerQuestion
        }
    }
    console.log(score);
    result.innerText = `${score}%`

    let finalScore = 0;
    let animtion = setInterval(function(){
        result.textContent= `${finalScore}%`
        if(finalScore === score){
            clearInterval(animtion)
        } else{
            finalScore++
        }  
    },16)
    btn.disabled = true; 
    if(btn.disabled){
        btn.classList.add("attempted")
    }
    // form.reset()
    if(userAnswer.every(item => item === "")){
        alert("Please select at least one option")
          location.reload();
    }
    card.classList.remove("hide")
    card.classList.add("show")
    scrollTo(0,0)
    
}
)

retry.addEventListener('click',() =>{
    location.reload();
    scrollTo(0,0)
} 
)





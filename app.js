console.log('Hello');

const correctAnswer =["a"]
const form = document.querySelector(".form")
const result =document.querySelector(".presentage")
const btn = document.querySelector(".btn")
const retry =document.querySelector(".retry")
// console.log(form);

let score = 0
form.addEventListener("submit",function(e) {
e.preventDefault()

const userAnswer = []
for(let i=1; i<=correctAnswer.length; i++){
        userAnswer.push(form[`q${i}`].value);
    }
    console.log(userAnswer);

    for(let i=0; i<correctAnswer.length; i++){
       if( userAnswer[i] === correctAnswer[i]){
           score += 50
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
    // form.reset()
}
)







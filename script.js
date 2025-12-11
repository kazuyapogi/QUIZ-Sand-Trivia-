//selecting all required elements
const start_btn = document.querySelector(".start_btn button");
const info_box = document.querySelector(".info_box");
const exit_btn = info_box.querySelector(".buttons .quit");
const continue_btn = info_box.querySelector(".buttons .restart");
const quiz_box = document.querySelector(".quiz_box");
const result_box = document.querySelector(".result_box");
const option_list = document.querySelector(".option_list");
const time_line = document.querySelector("header .time_line");
const timeText = document.querySelector(".timer .time_left_txt");
const timeCount = document.querySelector(".timer .timer_sec");
const quiz_logo = document.querySelector(".quiz_logo");
const quiz_mascot = document.querySelector(".quiz_mascot");
const start_logo = document.querySelector(".start_logo");
const hearts_container = document.querySelector(".hearts_container");
const heart_elements = hearts_container ? hearts_container.querySelectorAll(".heart") : [];
// creating an array and passing the number, questions, options, and answers
let questions = [
    {
        numb: 1,
        question: "What is a mindful use of media?",
        answer: "Reconsidering before you post",
        options: [
            "Plagiarising",
            "Comment inappropriate jokes",
            "Reposting hateful content",
            "Reconsidering before you post"
        ]
    },
    {
        numb: 2,
        question: "What is a mindful use of media?",
        answer: "Practising critical thinking when engaging with posts",
        options: [
            "Sharing private details of life to strangers",
            "Following rage baiting accounts",
            "Clicking random websites",
            "Practising critical thinking when engaging with posts"
        ]
    },
    {
        numb: 3,
        question: "What is a mindful use of media?",
        answer: "Obtaining consent from individuals featured in posts",
        options: [
            "Posting without consent",
            "Obtaining consent from individuals featured in posts",
            "Sharing your password in social media",
            "Creating posts about disinformation"
        ]
    },
    {
        numb: 4,
        question: "This century is referred to as the age of information.",
        answer: "20th century-present time",
        options: [
            "19th century",
            "20th century-present time",
            "300 yrs BCE",
            "1975"
        ]
    },
    {
        numb: 5,
        question: "This emphasizes an individual's ability to comprehend how media operates and assess the appropriate utilization and value of media channels.",
        answer: "Media literacy",
        options: [
            "Photography skills",
            "Media literacy",
            "Gambling",
            "Misinformation"
        ]
    },
    {
        numb: 6,
        question: "Which era of media development is characterized by the invention of the alphabet and writing?",
        answer: "Pre-Industrial Age",
        options: [
            "Electronic Age",
            "Pre-Industrial Age",
            "Industrial Age",
            "Printing Press"
        ]
    },
    {
        numb: 7,
        question: "The printing press, which allowed mass production of books, belongs to which media era?",
        answer: "Industrial Age",
        options: [
            "Industrial Age",
            "Information Age",
            "Electronic Age",
            "Stone Age"
        ]
    },
    {
        numb: 8,
        question: "Which era introduced radio, television, and early telephones as major communication tools?",
        answer: "Electronic Age",
        options: [
            "Electronic Age",
            "Pre-Industrial Age",
            "Information Age",
            "Industrial Age"
        ]
    },
    {
        numb: 9,
        question: "The rise of computers, the internet, and digital communication marks which era?",
        answer: "Information Age",
        options: [
            "Industrial Age",
            "Electronic Age",
            "Information Age",
            "Pre-Industrial"
        ]
    },
    {
        numb: 10,
        question: "Cave paintings and oral traditions are associated with which media era?",
        answer: "Pre-Industrial Age",
        options: [
            "Pre-Industrial Age",
            "Electronic Age",
            "Information Age",
            "Stone Age"
        ]
    },
    {
        numb: 11,
        question: "Which of the following is an example of print media?",
        answer: "Newspaper",
        options: [
            "Television",
            "Newspaper",
            "Podcast",
            "Social Media Post"
        ]
    },
    {
        numb: 12,
        question: "Which type of media allows real-time interaction between users?",
        answer: "Social media",
        options: [
            "Social media",
            "Radio",
            "Film",
            "Poster"
        ]
    },
    {
        numb: 13,
        question: "Which of the following is considered broadcast media?",
        answer: "Television",
        options: [
            "Magazine",
            "Television",
            "Website",
            "Telephone"
        ]
    },
    {
        numb: 14,
        question: "Podcasts belong to what type of media?",
        answer: "Digital media",
        options: [
            "Digital media",
            "Print media",
            "Outdoor media",
            "Television"
        ]
    },
    {
        numb: 15,
        question: "A billboard is an example of which type of media?",
        answer: "Outdoor media",
        options: [
            "Outdoor media",
            "Broadcast media",
            "Print media",
            "Graphic Design"
        ]
    },
];

// if startQuiz button clicked
start_btn.onclick = ()=>{
    info_box.classList.add("activeInfo"); //show info box
    if(start_logo) start_logo.style.display = "none"; //hide start logo
}

// if exitQuiz button clicked
exit_btn.onclick = ()=>{
    info_box.classList.remove("activeInfo"); //hide info box
    if(start_logo) start_logo.style.display = "block"; //show start logo again
}

// if continueQuiz button clicked
continue_btn.onclick = ()=>{
    info_box.classList.remove("activeInfo"); //hide info box
    quiz_box.classList.add("activeQuiz"); //show quiz box
    if(quiz_logo) quiz_logo.style.display = "block"; //show quiz logo
    if(quiz_mascot) quiz_mascot.style.display = "block"; //show quiz mascot
    resetHearts(); //reset hearts to 5
    showQuetions(0); //calling showQestions function
    queCounter(1); //passing 1 parameter to queCounter
    startTimer(15); //calling startTimer function
    startTimerLine(0); //calling startTimerLine function
}

let timeValue =  15;
let que_count = 0;
let que_numb = 1;
let userScore = 0;
let hearts = 5;
let counter;
let counterLine;
let widthValue = 0;

const restart_quiz = result_box.querySelector(".buttons .restart");
const quit_quiz = result_box.querySelector(".buttons .quit");

// if restartQuiz button clicked
restart_quiz.onclick = ()=>{
    quiz_box.classList.add("activeQuiz"); //show quiz box
    result_box.classList.remove("activeResult"); //hide result box
    if(quiz_logo) quiz_logo.style.display = "block"; //show quiz logo
    if(quiz_mascot) quiz_mascot.style.display = "block"; //show quiz mascot
    timeValue = 15; 
    que_count = 0;
    que_numb = 1;
    userScore = 0;
    widthValue = 0;
    resetHearts(); //reset hearts to 5
    showQuetions(que_count); //calling showQestions function
    queCounter(que_numb); //passing que_numb value to queCounter
    clearInterval(counter); //clear counter
    clearInterval(counterLine); //clear counterLine
    startTimer(timeValue); //calling startTimer function
    startTimerLine(widthValue); //calling startTimerLine function
    timeText.textContent = "Time Left"; //change the text of timeText to Time Left
    next_btn.classList.remove("show"); //hide the next button
}

// if quitQuiz button clicked
quit_quiz.onclick = ()=>{
    window.location.reload(); //reload the current window
}

const next_btn = document.querySelector("footer .next_btn");
const bottom_ques_counter = document.querySelector("footer .total_que");

// if Next Que button clicked
next_btn.onclick = ()=>{
    if(hearts === 0) return; //don't proceed if no hearts left
    if(que_count < questions.length - 1){ //if question count is less than total question length
        que_count++; //increment the que_count value
        que_numb++; //increment the que_numb value
        showQuetions(que_count); //calling showQestions function
        queCounter(que_numb); //passing que_numb value to queCounter
        clearInterval(counter); //clear counter
        clearInterval(counterLine); //clear counterLine
        startTimer(timeValue); //calling startTimer function
        startTimerLine(widthValue); //calling startTimerLine function
        timeText.textContent = "Time Left"; //change the timeText to Time Left
        next_btn.classList.remove("show"); //hide the next button
    }else{
        clearInterval(counter); //clear counter
        clearInterval(counterLine); //clear counterLine
        showResult(); //calling showResult function
    }
}

// getting questions and options from array
function showQuetions(index){
    const que_text = document.querySelector(".que_text");

    //creating a new span and div tag for question and option and passing the value using array index
    let que_tag = '<span>'+ questions[index].numb + ". " + questions[index].question +'</span>';
    let option_tag = '<div class="option"><span>'+ questions[index].options[0] +'</span></div>'
    + '<div class="option"><span>'+ questions[index].options[1] +'</span></div>'
    + '<div class="option"><span>'+ questions[index].options[2] +'</span></div>'
    + '<div class="option"><span>'+ questions[index].options[3] +'</span></div>';
    que_text.innerHTML = que_tag; //adding new span tag inside que_tag
    option_list.innerHTML = option_tag; //adding new div tag inside option_tag
    
    const option = option_list.querySelectorAll(".option");

    // set onclick attribute to all available options
    for(i=0; i < option.length; i++){
        option[i].setAttribute("onclick", "optionSelected(this)");
    }
}
// creating the new div tags which for icons
let tickIconTag = '<div class="icon tick"><i class="fas fa-check"></i></div>';
let crossIconTag = '<div class="icon cross"><i class="fas fa-times"></i></div>';

// function to lose a heart
function loseHeart(){
    if(hearts > 0){
        hearts--;
        const hearts_list = document.querySelectorAll(".hearts_container .heart");
        if(hearts_list[hearts]){
            hearts_list[hearts].classList.add("lost");
        }
        
        if(hearts === 0){
            // Game over - show result
            setTimeout(() => {
                clearInterval(counter);
                clearInterval(counterLine);
                showResult();
            }, 1000);
        }
    }
}

// function to reset hearts
function resetHearts(){
    hearts = 5;
    const hearts_list = document.querySelectorAll(".hearts_container .heart");
    hearts_list.forEach(heart => {
        heart.classList.remove("lost");
    });
}

//if user clicked on option
function optionSelected(answer){
    clearInterval(counter); //clear counter
    clearInterval(counterLine); //clear counterLine
    let userAns = answer.textContent; //getting user selected option
    let correcAns = questions[que_count].answer; //getting correct answer from array
    const allOptions = option_list.children.length; //getting all option items
    
    if(userAns == correcAns){ //if user selected option is equal to array's correct answer
        userScore += 1; //upgrading score value with 1
        answer.classList.add("correct"); //adding green color to correct selected option
        answer.insertAdjacentHTML("beforeend", tickIconTag); //adding tick icon to correct selected option
        console.log("Correct Answer");
        console.log("Your correct answers = " + userScore);
    }else{
        loseHeart(); //lose a heart for wrong answer
        answer.classList.add("incorrect"); //adding red color to correct selected option
        answer.insertAdjacentHTML("beforeend", crossIconTag); //adding cross icon to correct selected option
        console.log("Wrong Answer");

        for(i=0; i < allOptions; i++){
            if(option_list.children[i].textContent == correcAns){ //if there is an option which is matched to an array answer 
                option_list.children[i].setAttribute("class", "option correct"); //adding green color to matched option
                option_list.children[i].insertAdjacentHTML("beforeend", tickIconTag); //adding tick icon to matched option
                console.log("Auto selected correct answer.");
            }
        }
    }
    for(i=0; i < allOptions; i++){
        option_list.children[i].classList.add("disabled"); //once user select an option then disabled all options
    }
    if(hearts > 0){
        next_btn.classList.add("show"); //show the next button if user still has hearts
    }
}

function showResult(){
    info_box.classList.remove("activeInfo"); //hide info box
    quiz_box.classList.remove("activeQuiz"); //hide quiz box
    if(quiz_logo) quiz_logo.style.display = "none"; //hide quiz logo
    if(quiz_mascot) quiz_mascot.style.display = "none"; //hide quiz mascot
    result_box.classList.add("activeResult"); //show result box
    const scoreText = result_box.querySelector(".score_text");
    if (userScore > 10){ // if user scored more than 10
        //creating a new span tag and passing the user score number and total question number
        let scoreTag = '<span>and congrats! , You got <p>'+ userScore +'</p> out of <p>'+ questions.length +'</p></span>';
        scoreText.innerHTML = scoreTag;  //adding new span tag inside score_Text
    }
    else if(userScore > 5){ // if user scored more than 5
        let scoreTag = '<span>and nice , You got <p>'+ userScore +'</p> out of <p>'+ questions.length +'</p></span>';
        scoreText.innerHTML = scoreTag;
    }
    else{ // if user scored 5 or less
        let scoreTag = '<span>and sorry , You got only <p>'+ userScore +'</p> out of <p>'+ questions.length +'</p></span>';
        scoreText.innerHTML = scoreTag;
    }
}

function startTimer(time){
    counter = setInterval(timer, 1000);
    function timer(){
        timeCount.textContent = time; //changing the value of timeCount with time value
        time--; //decrement the time value
        if(time < 9){ //if timer is less than 9
            let addZero = timeCount.textContent; 
            timeCount.textContent = "0" + addZero; //add a 0 before time value
        }
        if(time < 0){ //if timer is less than 0
            clearInterval(counter); //clear counter
            timeText.textContent = "Time Off"; //change the time text to time off
            loseHeart(); //lose a heart for running out of time
            const allOptions = option_list.children.length; //getting all option items
            let correcAns = questions[que_count].answer; //getting correct answer from array
            for(i=0; i < allOptions; i++){
                if(option_list.children[i].textContent == correcAns){ //if there is an option which is matched to an array answer
                    option_list.children[i].setAttribute("class", "option correct"); //adding green color to matched option
                    option_list.children[i].insertAdjacentHTML("beforeend", tickIconTag); //adding tick icon to matched option
                    console.log("Time Off: Auto selected correct answer.");
                }
            }
            for(i=0; i < allOptions; i++){
                option_list.children[i].classList.add("disabled"); //once user select an option then disabled all options
            }
            if(hearts > 0){
                next_btn.classList.add("show"); //show the next button if user still has hearts
            }
        }
    }
}

function startTimerLine(time){
    counterLine = setInterval(timer, 29);
    function timer(){
        time += 1; //upgrading time value with 1
        time_line.style.width = time + "px"; //increasing width of time_line with px by time value
        if(time > 649){ //if time value is greater than 649
            clearInterval(counterLine); //clear counterLine
        }
    }
}

function queCounter(index){
    //creating a new span tag and passing the question number and total question
    let totalQueCounTag = '<span><p>'+ index +'</p> of <p>'+ questions.length +'</p> Questions</span>';
    bottom_ques_counter.innerHTML = totalQueCounTag;  //adding new span tag inside bottom_ques_counter
}
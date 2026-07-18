// LOGIN ELEMENTS

const loginPage =
    document.getElementById("login-page");


const usernameInput =
    document.getElementById("username");


const passwordInput =
    document.getElementById("password");


const loginBtn =
    document.getElementById("login-btn");


const loginError =
    document.getElementById("login-error");



// PAGES

const startPage =
    document.getElementById("start-page");


const quizPage =
    document.getElementById("quiz-page");


const finalPage =
    document.getElementById("final-page");



// BUTTONS

const startBtn =
    document.getElementById("start-btn");


const answerOne =
    document.getElementById("answer-one");


const answerTwo =
    document.getElementById("answer-two");


const nextBtn =
    document.getElementById("next-btn");


const tryAgainBtn =
    document.getElementById("try-again-btn");



// QUIZ ELEMENTS

const questionNumber =
    document.getElementById("question-number");


const questionText =
    document.getElementById("question-text");


const correctMessage =
    document.getElementById("correct-message");


const correctImage =
    document.getElementById("correct-image");


const correctText =
    document.getElementById("correct-text");


const wrongMessage =
    document.getElementById("wrong-message");


const wrongText =
    document.getElementById("wrong-text");



// AUDIO

const birthdaySong =
    document.getElementById("birthday-song");


const clapSound =
    document.getElementById("clap-sound");



let currentQuestion = 0;



// QUESTIONS

const questions = [


    {

        question: "فاكرة اول صورة اتصورناها كانت فين❤️",

        answerOne: "Plaza",

        answerTwo: "Sports Academy",

        correctAnswer: "one",

        image: "images/question1.jpg",

        correctMessage:
            "Of course you know this one ❤️ You are amazing! 😍 عارفة يا حبيبتى كل يوم بصحى واول حاجة بتيجي فى بالى هى ضحكتك بحس ان الدنيا كلها بتضحكلى لما بشوفك وان كل حاجة حلوة فى حياتى بدات من يوم ما عرفتك",

        wrongMessage:
            "Really?! 😭😂 How could you forget that? Try again, my love ❤️ اخص عليكي يا حبيبتى دا كان يوم مميز اوى ازاى تنسى حاجة زى كدا فاكرة فى اليوم دة كان اول يوم نخرج مع بعض وكنت بهزر معاكى هزار غشيم فاكرة لما زقيتك فى العربية وهدومك اتملت تراب"

    },


    {

        question: "عارفة انا مسجلك اية على التليفون دلوقتى ❤️",

        answerOne: "shroka❤️",

        answerTwo: "Ro7 2lby",

        correctAnswer: "two",

        image: "images/question2.jpg",

        correctMessage:
            "That's right ❤️ Everything about you is perfect 😍 عايز اقولك ان انتى مش بس حبيبتى انتى صحبتى واختى وكل حاجة حلوة فى حياتى لما بتدايق او ازعل كلمة منك بتغير كل حاجة وبحس معاكى بالامان والراحة وبدعى ربنا يفضل يجمعنا على طول",

        wrongMessage:
            "Wrong! 😭 You should know this one! Think again 😂❤️ مكنتش متوقع انك تغلطى فى السؤال دة عشان كنا لسة بنكلم من يومين وقولتلك انى مسجلك روح قلبى"

    },


    {

        question: "فاكرة اول مرة قولتلك بحبك امتى ؟",

        answerOne: "اول شهر 3",

        answerTwo: "اخر شهر 2",

        correctAnswer: "one",

        image: "images/question3.jpg",

        correctMessage:
            "Correct ❤️ And I will always love you the most 😍 كل يوم بكتشف انى بحبك اكتر من اليوم اللى قبله وجودك فى حياتى هو اللى مخليني اقدر اكمل وسط كل الضغوطات اللى بتمر عليا وعلى طول بحس بالامان وان الدنيا لسة بخير طول ما انتى جنبى انتى نعمة كبيرة من ربنا وامانة ربنا سايبها معايا واوعدك اكون قد الامانة",

        wrongMessage:
            "Wow... someone else?! 😭💔 Try again 😂❤️ غريب ان انتى تغلطى فى حاجة زى كدا فى حدث زى دا خصوصا انها كانت دخلة رمضان ودا تاريخ معروف ميتغلطش فيه"

    },


    {

        question: "عارفة انا بحبك قد اية 😂☺️",

        answerOne: "بحبك قد تالين 😂",

        answerTwo: "بحبك قد 36 😉",

        correctAnswer: "one",

        image: "images/question4.jpg",

        correctMessage:
            "Exactly ❤️ Every moment with you is special 😍 بحبك مش عشان انتى جميلة بس لاكن عشان قلبك الطيب وروحك الحلوة وانتى اللى بتديني الامل فى بكرا وبتخليني اشوف الدنيا بشكل تانى ربنا يخليكي ليا يا اغلى هدية",

        wrongMessage:
            "Seriously?! 😭😂 You know the answer! Try again ❤️ طبعا لو حد قرأ السؤال دة مش هيكون فاهم حاجة بس انا متأكد انك هتجاوبى صح عشان انتى عارفة ان تاليين اكبر وانا بحبها برضة قد اية"

    },


    {

        question: "لو جيت اتقدمتلك هتحطيلى ملح فى القهوة🙂؟",

        answerOne: "لا",

        answerTwo: "اه",

        correctAnswer: "one",

        image: "images/question5.jpg",

        correctMessage:
            "جدعة والله يا حبيبتى مش ناقصة عبط بالله عليكى 😂",

        wrongMessage:
            "بالله عليكى مش ناقصة تخلف ارجعى تانى جاوبى صح 😂"

    },


    {

        question: "فاكرة كام مرة اكلنا من Buffalo burger",

        answerOne: "3",

        answerTwo: "4",

        correctAnswer: "one",

        image: "images/question6.jpg",

        correctMessage:
            "Correct ❤️ I love you more than words can explain 😍 كل لحظة بعيشها معاكى بتبقا ذكرة جميلة محفورة فى قلبى مهما الدنيا خدتنا واتخانقنا مع بعض مهما حصل هفضل احبك وادعى ربنا يجمعنا دايما مع بعض على خير وانا بحس معاكى اكنى طفل صغير فرحان بالدنيا عشان انتى النور اللى منور حياتى ومن غيرك الدنيا ضلمة",

        wrongMessage:
            "Not much?! 😭💔 You better try again 😂❤️ كنت حاسس انك هتغلطى فى حاجة زى كدا انا نفسى فضلت احسبها كذا مرة عشان افتكر 😂"

    }

];



// LOGIN

loginBtn.addEventListener(

    "click",

    function () {


        const username =
            usernameInput.value;


        const password =
            passwordInput.value;



        if (

            username === "shrouk" &&

            password === "samboka"

        ) {


            loginPage.classList.remove("active");


            startPage.classList.add("active");


            loginError.textContent = "";


        } else {


            loginError.textContent =
                "Wrong username or password 😭😂";

        }

    }

);



// START BUTTON

startBtn.addEventListener(

    "click",

    function () {


        if (birthdaySong) {

            birthdaySong.play().catch(

                function (error) {

                    console.log(

                        "Music could not start:",

                        error

                    );

                }

            );

        }


        startPage.classList.remove("active");


        quizPage.classList.add("active");


        currentQuestion = 0;


        loadQuestion();

    }

);



// ANSWER ONE

answerOne.addEventListener(

    "click",

    function () {

        checkAnswer("one");

    }

);



// ANSWER TWO

answerTwo.addEventListener(

    "click",

    function () {

        checkAnswer("two");

    }

);



// LOAD QUESTION

function loadQuestion() {


    const question =
        questions[currentQuestion];


    questionNumber.textContent =
        currentQuestion + 1;


    questionText.textContent =
        question.question;


    answerOne.textContent =
        question.answerOne;


    answerTwo.textContent =
        question.answerTwo;


    correctMessage.style.display =
        "none";


    wrongMessage.style.display =
        "none";


    answerOne.style.display =
        "block";


    answerTwo.style.display =
        "block";

}



// CHECK ANSWER

function checkAnswer(

    selectedAnswer

) {


    const question =
        questions[currentQuestion];



    if (

        selectedAnswer ===

        question.correctAnswer

    ) {


        // CLAP SOUND

        if (clapSound) {


            clapSound.currentTime = 0;


            clapSound.play();

        }



        // CONFETTI

        if (

            typeof confetti ===

            "function"

        ) {


            confetti({

                particleCount: 200,

                spread: 100,

                origin: {

                    y: 0.6

                }

            });

        }



        // SHOW IMAGE

        correctImage.src =
            question.image;


        correctText.textContent =
            question.correctMessage;


        correctMessage.style.display =
            "block";



        // HIDE ANSWERS

        answerOne.style.display =
            "none";


        answerTwo.style.display =
            "none";



    } else {


        // WRONG ANSWER

        wrongText.textContent =
            question.wrongMessage;


        wrongMessage.style.display =
            "block";


        answerOne.style.display =
            "none";


        answerTwo.style.display =
            "none";

    }

}



// NEXT QUESTION

nextBtn.addEventListener(

    "click",

    function () {


        currentQuestion++;



        if (

            currentQuestion <

            questions.length

        ) {


            loadQuestion();


        } else {


            quizPage.classList.remove(

                "active"

            );


            finalPage.classList.add(

                "active"

            );

        }

    }

);



// TRY AGAIN

tryAgainBtn.addEventListener(

    "click",

    function () {


        loadQuestion();

    }

);
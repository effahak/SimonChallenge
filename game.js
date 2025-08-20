var gamePattern=[];
var buttonColors =["green", "red", "yellow", "blue"];
var userClickedPattern = [];
var level = 0;
var started =false;


$(".btn").on("click",function(){
    var userChosenColor = $(this).attr("id");
    userClickedPattern.push(userChosenColor);
    playSound(userChosenColor);
    animatePress(userChosenColor);
    checkAnswer(level);
})

$(document).on("keydown",function(){
    if (!started) {
        $("h1").text("Level "+ level);
        nextSequence();
        started = true;
    }
});

function nextSequence(){

    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);
    $("#"+randomChosenColor).fadeOut(100).fadeIn(100)
    playSound(randomChosenColor);
    animatePress(randomChosenColor);
    level++;
    $("h1").text("Level "+ level);
  

}


function playSound(name){
    var sound = new Audio("sounds/"+name+".mp3");
    sound.play();
    
}


function animatePress(currentColor){
    $("#"+currentColor).addClass("pressed");
    setTimeout(function(){
        $("#"+currentColor).removeClass("pressed");
    },100);
}

function checkAnswer(currentLevel){
    if (gamePattern[currentLevel]===userClickedPattern[currentLevel]) {
        nextSequence();
    }
    else{
        level = 0;
        playSound("wrong");
    }
}
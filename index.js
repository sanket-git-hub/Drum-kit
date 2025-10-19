/* we are using loop for buttons because is in futcture we make another buttions like sign in log out it will not play sound 
 there for wee make a barrier     */





for (var i = 0; i < document.querySelectorAll(".drum").length; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", function () {





    //  var audio = new Audio("sounds/crash.mp3");
    //   audio.play();

    

    //       document.querySelector(".drum")
    // alert("I got clicked!");

    /* detecting clicked buttons      */

    var buttonInnerHTMl = this.innerHTML;

    makeSound(buttonInnerHTMl);
    btnAnimation(buttonInnerHTMl);
  });
}

/* detecting key buttons */

document.addEventListener("keydown", (event) => {
  makeSound(event.key);
  btnAnimation(event.key);
});

// parameter key inside the function makeSound is does'nt matter if you pass paneer insted of key in function and switch it remain same

function makeSound(key) {
  switch (key) {
    case "w":
    case "w":
      var tom1 = new Audio("sounds/tom-1.mp3");
      tom1.play();
      break;

    case "a":
      var tom2 = new Audio("sounds/tom-2.mp3");
      tom2.play();
      break;

    case "s":
      var tom3 = new Audio("sounds/tom-3.mp3");
      tom3.play();
      break;
    case "d":
      var tom4 = new Audio("sounds/tom-4.mp3");
      tom4.play();
      break;

    case "j":
      var snare = new Audio("sounds/snare.mp3");
      snare.play();
      break;
    case "k":
      var crash = new Audio("sounds/crash.mp3");
      crash.play();
      break;
    case "l":
      var kickBass = new Audio("sounds/kick-bass.mp3");
      kickBass.play();
      break;

    default:
  }
}



function btnAnimation(currentKey) {
 var  activeBtn = document.querySelector("." + currentKey);

 activeBtn.classList.add("pressed");

 setTimeout(()=>{
  activeBtn.classList.remove("pressed")},100
)


} 

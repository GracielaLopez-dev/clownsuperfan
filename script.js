console.log("JavaScript is linked and ready to go!");
var c = 0;
var c1 = 0;
var c2 = 0;
// call this function when "orange-kid" is clicked!

// call this function when "blue-man" is clicked!
function changePicture() {
  document.getElementById("glitter").play();

  c++;
  console.log(c);
  if (c == 1) {
    document.getElementById("lily").src = "image/clown (1).png";
  }
  if (c == 2) {
    document.getElementById("lily").src = "image/ballondog1.png";
  }
  if (c == 3) {
    document.getElementById("lily").src = "image/lily (2).png";
  }
}
function changeJester() {
  document.getElementById("glitter").play();

  c1++;
  console.log(c1);
  if (c1 == 1) {
    document.getElementById("clowntent").src = "image/jester (3).png";
  }
  if (c1 == 2) {
    document.getElementById("music").volume = 0.3;
    document.getElementById("music").play();
  }
  if (c1 == 3) {
    document.getElementById("clowntent").src = "image/clowntent3000.png";
  }
  let currentAudio = null;

function playSound(src="sound/CircusClownMusic.mp3") {
  if (glitter) {
    currentAudio.pause();
    currentAudio.currentTime = 1;
  }
  currentAudio = new Audio(src="sound/CircusClownMusic.mp3" );
  currentAudio.play();
}

}
function changeTent() {
  document.getElementById("glitter").play();

  c2++;
  console.log(c2);
  if (c2 == 1) {
    document.getElementById("intent").src = "image/pierrot (1).png";
  }
  if (c2 == 2) {
    document.getElementById("intent").src = "image/poem.png";
  }
  if (c2 == 3) {
    document.getElementById("intent").src = "image/In the tent.png";
  }
}
function playSound() {
  document.getElementById("glitter").play();
}

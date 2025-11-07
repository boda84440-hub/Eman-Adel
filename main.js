const yes=document.getElementById("yes");
const no=document.getElementById("no");
const text=document.getElementById("text1");
const body=document.getElementById("body");

yes.addEventListener("click",function(){
    text.innerHTML="كنت عارف انك بتحبيني 💗 <br> و انا بموت فيكي يبطتي 😚💗 ";
    text.style.color="#ffffffff";
    text.classList.add("show");
     createFloatingHearts();
     
  setTimeout(() => {
    text.innerHTML = "Forever starts with you 💍💖";
  }, 4000);
});

const funnyTexts = [
  "اكيد صباعك اتزحلق😂",
  "مش هتفضلي تقولي لأ بقى كدا 😡",
  "اتعدلي 🫵🏽",
  "دا انا بحبك حتى 🥹"
];

no.addEventListener("click", function() {
  text.innerHTML = funnyTexts[Math.floor(Math.random() * funnyTexts.length)];
  text.style.color = "#ffffffff";
  text.classList.add("show");
});


function createFloatingHearts() {
  for (let i = 0; i < 25; i++) {
    let heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.innerHTML = "";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }
}

const song = document.getElementById("loveSong");

yes.addEventListener("click", function(){
  song.play();
});

const starsContainer = document.querySelector(".stars");
const numStars = 40; // not too many ✨

for (let i = 0; i < numStars; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.top = Math.random() * 100 + "%";
  star.style.left = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";
  starsContainer.appendChild(star);
}




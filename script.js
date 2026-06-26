// ==========================
// ELEMENTS
// ==========================

const welcomeScreen = document.getElementById("welcomeScreen");
const letterScreen = document.getElementById("letterScreen");
const proposalScreen = document.getElementById("proposalScreen");
const yesScreen = document.getElementById("yesScreen");

const openLetter = document.getElementById("openLetter");
const continueBtn = document.getElementById("continueBtn");

const typewriter = document.getElementById("typewriter");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const heartsContainer = document.getElementById("hearts");

// ==========================
// LETTER TEXT
// ==========================

const letterText = `Hello, Fatima.

There is something I've been carrying in my heart...

Every conversation.

Every smile.

Every little moment with you...

has made me appreciate you even more.

And today...

I don't want to keep wondering "what if?"

❤️`;

// ==========================
// TYPEWRITER
// ==========================

let index = 0;

function typeLetter(){

if(index < letterText.length){

typewriter.innerHTML += letterText.charAt(index);

index++;

setTimeout(typeLetter,45);

}

}

// ==========================
// OPEN ENVELOPE
// ==========================

openLetter.addEventListener("click",()=>{

welcomeScreen.classList.add("hidden");

letterScreen.classList.remove("hidden");

setTimeout(typeLetter,500);

});

// ==========================
// CONTINUE
// ==========================

continueBtn.addEventListener("click",()=>{

letterScreen.classList.add("hidden");

proposalScreen.classList.remove("hidden");

});

// ==========================
// FLOATING HEARTS
// ==========================

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(5+Math.random()*5)+"s";

heart.style.fontSize=(18+Math.random()*22)+"px";

heartsContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,350);
// ==========================
// ESCAPING NO BUTTON
// ==========================

let escapeCount = 0;

function moveNoButton() {

const proposal = proposalScreen.getBoundingClientRect();

const maxX = proposal.width - noBtn.offsetWidth - 20;

const maxY = proposal.height - noBtn.offsetHeight - 20;

const randomX = Math.random() * maxX;

const randomY = Math.random() * maxY;

noBtn.style.position = "absolute";
noBtn.style.left = randomX + "px";
noBtn.style.top = randomY + "px";

escapeCount++;

if (navigator.vibrate) {

navigator.vibrate(15);

}

}

noBtn.addEventListener("mouseover", moveNoButton);

noBtn.addEventListener("touchstart", function(e){

e.preventDefault();

moveNoButton();

});

// After enough attempts...

noBtn.addEventListener("click", function(){

if(escapeCount >= 8){

popup.classList.remove("hidden");

}

});

// ==========================
// CLOSE POPUP
// ==========================

closePopup.addEventListener("click", function(){

popup.classList.add("hidden");

});

// ==========================
// YES BUTTON
// ==========================

yesBtn.addEventListener("click", function(){

proposalScreen.classList.add("hidden");

yesScreen.classList.remove("hidden");

if(navigator.vibrate){

navigator.vibrate([120,50,120]);

}

launchConfetti();

});

// ==========================
// CONFETTI
// ==========================

const canvas = document.getElementById("confetti");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;

let pieces = [];

function randomColor(){

const colors=[

"#ff4d94",

"#ff8cc8",

"#ffffff",

"#ffd700",

"#ff69b4"

];

return colors[Math.floor(Math.random()*colors.length)];

}

function launchConfetti(){

pieces=[];

for(let i=0;i<220;i++){

pieces.push({

x:Math.random()*canvas.width,

y:-20,

size:6+Math.random()*8,

speed:2+Math.random()*6,

angle:Math.random()*360,

rotation:Math.random()*360,

color:randomColor()

});

}

animateConfetti();

}

function animateConfetti(){

ctx.clearRect(0,0,canvas.width,canvas.height);

pieces.forEach(function(p){

ctx.save();

ctx.translate(p.x,p.y);

ctx.rotate(p.rotation);

ctx.fillStyle=p.color;

ctx.fillRect(0,0,p.size,p.size);

ctx.restore();

p.y+=p.speed;

p.rotation+=0.1;

});

pieces=pieces.filter(p=>p.y<canvas.height+20);

if(pieces.length){

requestAnimationFrame(animateConfetti);

}

}

// ==========================
// RESIZE
// ==========================

window.addEventListener("resize",function(){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

});
// =======================================
// PART 3C
// FINAL POLISH
// =======================================

// ---------- Touch Sparkles ----------

document.addEventListener("click", function(e){

for(let i=0;i<8;i++){

const sparkle=document.createElement("div");

sparkle.innerHTML="✨";

sparkle.style.position="fixed";

sparkle.style.left=e.clientX+"px";

sparkle.style.top=e.clientY+"px";

sparkle.style.fontSize=(12+Math.random()*12)+"px";

sparkle.style.pointerEvents="none";

sparkle.style.transition="all .8s ease";

sparkle.style.zIndex="9999";

document.body.appendChild(sparkle);

setTimeout(()=>{

sparkle.style.transform=
`translate(${Math.random()*120-60}px,
${Math.random()*120-60}px)
scale(0)`;

sparkle.style.opacity="0";

},20);

setTimeout(()=>{

sparkle.remove();

},900);

}

});

// ---------- Heart Beat ----------

const proposalTitle=document.querySelector("#proposalScreen h1");

setInterval(()=>{

proposalTitle.style.transform="scale(1.03)";

setTimeout(()=>{

proposalTitle.style.transform="scale(1)";

},300);

},1200);

// ---------- Smarter NO Button ----------

document.addEventListener("touchmove",function(e){

if(proposalScreen.classList.contains("hidden")) return;

const touch=e.touches[0];

const btn=noBtn.getBoundingClientRect();

const dx=touch.clientX-(btn.left+btn.width/2);

const dy=touch.clientY-(btn.top+btn.height/2);

const distance=Math.sqrt(dx*dx+dy*dy);

if(distance<120){

moveNoButton();

}

});

// ---------- Easter Egg ----------

let secretTap=0;

document.addEventListener("click",function(e){

if(e.target.innerHTML==="❤️"){

secretTap++;

if(secretTap>=5){

alert("💕 I knew you'd find this.\n\nYou're amazing, Fatima ❤️");

secretTap=0;

}

}

});

// ---------- Fade In ----------

document.body.style.opacity="0";

window.onload=function(){

document.body.style.transition="opacity 1.5s";

document.body.style.opacity="1";

};

// ---------- Ending ----------

console.log("Made with ❤️ by Idris.");
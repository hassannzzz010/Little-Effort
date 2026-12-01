const $ = id => document.getElementById(id);
function toast(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(window._toast);window._toast=setTimeout(()=>t.classList.remove("show"),2600)}

$("open-surprise").addEventListener("click",()=>{$("surprise").scrollIntoView({behavior:"smooth"});toast("A whole little page, just for you ♡")});

const yesReplies=[
  "I KNEW IT. Screenshot this for the official friendship records. 😌♡",
  "Correct answer! Binnie has excellent taste. Case closed. ✨",
  "Awww. Ab itni tareef bhi mat karo, nazar lag jayegi. 😂",
  "YES accepted. You are now officially stuck with my birthday-level drama. 💌"
];
// YES is a playful runaway button only. It has no acceptance action.
const noButton=$("no-btn");
const noLines=["Try again, suspicious answer. 👀","No button is feeling shy.","Error 404: convincing NO not found 😂","Itni jaldi? Dobara socho!"];
let noCount=0;
noButton.addEventListener("click",()=>{
  noCount++;
  $("answer-result").textContent=noLines[(noCount-1)%noLines.length];
  const area=document.querySelector(".answer-area");
  const maxX=Math.max(0,area.clientWidth/2-75);
  noButton.style.transform=`translate(${(Math.random()-.5)*maxX}px, ${(Math.random()-.5)*28}px)`;
});

const wishes=[
 "May Allah fill your year with peace, health, barakah and beautiful surprises. آمین",
 "May your biggest dreams find their way to you. ✨",
 "Tumhari zindagi hamesha khushiyon aur sukoon se bhari rahe. ♡",
 "May you laugh more, worry less and collect unforgettable memories.",
 "May the people around you always remind you how special you are.",
 "Allah tumhein har buri nazar se mehfooz rakhe aur kamyabi ata farmaye. آمین"
];
let last=-1;
$("wish-btn").addEventListener("click",()=>{
 let n;do{n=Math.floor(Math.random()*wishes.length)}while(n===last);last=n;
 $("wish-text").textContent=wishes[n];$("wish-star").textContent=["✧","♡","☾","✦"][n%4];
});

function sprinkle(count=70){
 const colors=["#d0b5ff","#ffafd2","#f2d9a5","#fff8ff"];
 for(let i=0;i<count;i++){
  const p=document.createElement("i");p.className="confetti";
  p.style.left=Math.random()*100+"vw";p.style.background=colors[Math.floor(Math.random()*colors.length)];
  p.style.animationDuration=(2+Math.random()*2.5)+"s";p.style.animationDelay=(Math.random()*.5)+"s";
  document.body.appendChild(p);setTimeout(()=>p.remove(),5000);
 }
}
$("celebrate-btn").addEventListener("click",()=>{sprinkle(110);toast("Birthday sparkle activated! 🎉")});

// Optional original chime, created in-browser; no external song/audio file.
let ctx=null;
$("music-btn").addEventListener("click",()=>{
 try{
  ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
  [523.25,659.25,783.99,1046.5].forEach((f,i)=>{
   const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=f;
   const t=ctx.currentTime+i*.14;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.035,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.48);
   o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.5);
  });
  toast("A tiny birthday tune for you ♫");
 }catch(e){toast("Sound is not available in this browser.")}
});


// Runaway YES button: it escapes around the viewport and never performs an action.
document.addEventListener("DOMContentLoaded", () => {
  const yesButton = document.getElementById("yes-btn");
  if (!yesButton) return;

  yesButton.setAttribute("aria-disabled", "true");
  yesButton.setAttribute("aria-label", "YES button that playfully runs away");
  yesButton.title = "Too slow! Catch me if you can 😂";

  const runAway = (event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
      if (typeof event.stopImmediatePropagation === "function") {
        event.stopImmediatePropagation();
      }
    }

    const margin = 14;
    const rect = yesButton.getBoundingClientRect();
    const maxLeft = Math.max(margin, window.innerWidth - rect.width - margin);
    const maxTop = Math.max(margin, window.innerHeight - rect.height - margin);

    let left = margin + Math.random() * Math.max(1, maxLeft - margin);
    let top = margin + Math.random() * Math.max(1, maxTop - margin);

    // Avoid landing almost exactly where it was.
    if (Math.abs(left - rect.left) < 110 && Math.abs(top - rect.top) < 70) {
      left = Math.max(margin, Math.min(maxLeft, rect.left < window.innerWidth / 2 ? maxLeft : margin));
      top = Math.max(margin, Math.min(maxTop, rect.top < window.innerHeight / 2 ? maxTop : margin));
    }

    yesButton.style.position = "fixed";
    yesButton.style.left = `${left}px`;
    yesButton.style.top = `${top}px`;
    yesButton.style.transform = "none";
    yesButton.style.zIndex = "99999";
  };

  // Escape as soon as someone tries to approach, tap, or click it.
  yesButton.addEventListener("pointerenter", runAway);
  yesButton.addEventListener("pointerdown", runAway, true);
  yesButton.addEventListener("click", runAway, true);
  yesButton.addEventListener("touchstart", runAway, { capture: true, passive: false });
  yesButton.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") runAway(event);
  }, true);

  window.addEventListener("resize", () => {
    if (yesButton.style.position === "fixed") runAway();
  });
});

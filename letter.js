// =========================================
// letter.js
// Typewriter effect for the big letter card
// =========================================

const typingText = document.getElementById("typingText");
const letterNext = document.getElementById("letterNext");

// EDIT THIS MESSAGE to personalize it for your friend.
const letterMessage = `Dear Bisma atoooo ❤️,

I am writing this with my whole heart just for you and very gratefull to be your freind and we are so lucky to have you in our life.
You are so cute and such a beautifull girl also from heart. Love yourself and believe in yourself. Don't Underestimate yourslef all time. You are so perfect only need is to accept this.
Always stay happy and enjoy everyday. Don't feel or take little things serious. Believe me nothing is perfect in this world. Perfection is just a myth. So ign all the things take them like ordinary things and enjoy your life in better way rather than thinking shit things 
I am very hounered to say that you are so kind hearted girl with pure intentions.keep it up. Does'nt matter who will take care of this or not Allah always gives you beautifull reward for this. Inshallah 
I lovee youu soo much💗 and always be there for you no matter what and where we are. always come to me when you need my help and whatever. 
You are such a strong girl. The only thing that need to change in you is overthinking and that you are taking every little thing so serious and you can change it. beleive in yourself and left everything on allah. He always do best and best for his creation. beshak. 
I'm so sorry I couldn't that day of Birthday.🤍🖤
Everyone was there for you, laughing, celebrating, making
the kind of memories I always want to be part of, and I hate
that I missed it.💘
It wasn't because I didn't want to come. You know how much
you mean to me, and missing your day is honestly one of the
things I regret the most .💖
But distance doesn't change anything between us. You are still
one of the best things that happened to me, and I carry our
friendship with me everywhere, even when I can't physically
be there.❤️‍🔥
So here's my way of celebrating you, even a little late:
Happy Birthday, januu I hope this year brings you every
single thing you've been quietly hoping for.
I promise the next one, I'll be right there next to you.

I LOVEEEE YOU SOOO MUCHHHHH 💗💓❤️‍🔥`;



let letterIndex = 0;
let typingStarted = false;

function typeWriter() {
  if (!typingText) return;

  if (letterIndex < letterMessage.length) {
    typingText.textContent += letterMessage.charAt(letterIndex);

    typingText.parentElement.scrollTop = typingText.parentElement.scrollHeight;

    letterIndex++;

    setTimeout(typeWriter, 28);
  } else {
    if (letterNext) {
      letterNext.style.display = "inline-block";
    }
  }
}

// Called from app.js once the letter screen becomes active
function startTyping() {
  if (typingStarted) return;

  typingStarted = true;

  typeWriter();
}

if (letterNext) {
  letterNext.addEventListener("click", () => {
    showScreen(3);
  });
}
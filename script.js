const PASSWORD = "ice bear";

const passwordOverlay = document.getElementById("passwordOverlay");
const passwordInput = document.getElementById("passwordInput");
const passwordFeedback = document.getElementById("passwordFeedback");
const passwordSubmitBtn = document.getElementById("passwordSubmitBtn");

function checkPassword() {
  if (passwordInput.value.trim().toLowerCase() === PASSWORD) {
    passwordOverlay.classList.add("hidden");
  } else {
    passwordFeedback.textContent = "Wrong answer — try again!";
    passwordInput.value = "";
    passwordInput.focus();
  }
}

passwordSubmitBtn.addEventListener("click", checkPassword);
passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkPassword();
});

const PHRASE = "I LIKE YOU TOO";

const cards = [
  {
    question: "What's Melise's favourite food?",
    options: [
      {
        label: "Hot pot!!!",
        correct: true,
        result: "Definitely the best food in the world duh...",
      },
      {
        label: "Ramen...",
        correct: false,
        result: "BOOO!!! That's Brandon's favourite! Not mine...",
      },
    ],
  },
  {
    question: "Which is the superior district",
    options: [
      {
        label: "Jurong",
        correct: false,
        result: "BOO! definitely NOT! NTU gives me PTSD pls...",
      },
      {
        label: "Queenstown",
        correct: false,
        result:
          "Not bad.. got ikea but.. that's about it unfortunately. It doesn't have world cup streams!",
      },
      {
        label: "TPY",
        correct: true,
        result: "OR... TYP??? --> Quoted from a certain somebody...",
      },
    ],
  },
  {
    question: "Melise's favourite hobby",
    options: [
      { label: "Coding", correct: false, result: "NO WAY" },
      { label: "Studying", correct: false, result: "Are you serious....." },
      {
        label: "Exercising",
        correct: false,
        result: "Nah.. thats a necesity, not a hobby",
      },
      {
        label: "Sleeping",
        correct: true,
        result: "Of course...8 hours is the BARE MINIMUM",
      },
    ],
  },
  {
    question: "Favourite number",
    options: [
      { label: "5", correct: true, result: "Correct — no reason why" },
      { label: "1", correct: false, result: "Close, but not it." },
    ],
  },
  {
    question: "Choose a drink:",
    options: [
      {
        label: "Coffee",
        correct: true,
        result: "Yes — Becausse its Brandon's favourite!",
      },
      {
        label: "Tea",
        correct: false,
        result: "Hmm.. the only exception is MATCHAAA",
      },
    ],
  },
  {
    question: "Worst genre EVER:",
    options: [
      {
        label: "Comedy",
        correct: false,
        result: "Not the best, but not the worst.",
      },
      { label: "Romance", correct: false, result: "AI dramas only. PERIOD." },
      {
        label: "Horror",
        correct: true,
        result: "Exactly.. who even watches that...",
      },
    ],
  },
  {
    question: "When is melise's birthday",
    options: [
      { label: "10 August", correct: false, result: "BOO, BLOCK IMMEDIATELY" },
      { label: "1 Jan", correct: false, result: "BOO, BLOCK IMMEDIATELY" },
      { label: "15 August", correct: true, result: "YAY! You remembered!" },
    ],
  },
  {
    question: "How many wishes do you promise to grant me?",
    options: [
      {
        label: "Unlimited",
        correct: true,
        result: "Yes —  AND i have evidence for it wahahah",
      },
      {
        label: "3 lorh",
        correct: false,
        result: ":( gonna poke you with ice bear",
      },
    ],
  },
  {
    filler: true,
    message: "Getting deeper here.. BETTER READ PROPERLY",
  },
  {
    question: "Please always ask me if you want to know anything.",
    options: [
      {
        label: "YESS, definitely",
        correct: true,
        result: "I'll definitely always answer your questions okay...",
      },
      {
        label: "No.. I paiseh",
        correct: false,
        result:
          ":( just ask whatever you want to know pls.. instead of overthinking and second guessing",
      },
    ],
  },
  {
    question: "Promise to tell me if you're feeling down?",
    options: [
      {
        label: "Nope",
        correct: true,
        result: "I'll be sad if you don't arh :(",
      },
      {
        label: "Okay... Sure!",
        correct: true,
        result: "Of course! Melise will always be there for you! whenever!",
      },
    ],
  },
  {
    question: "Last one — promise to treat me well?",
    options: [
      {
        label: "Definitely",
        correct: true,
        result: "Correct! but meh.. lame option",
      },
      {
        label: "Duh... Quote Brandon: Queen treatment only!",
        correct: true,
        result:
          "Better keep to your words arh! else, i'll summon ice bear to POKE YOU!",
      },
      {
        label: "Is that even a question...?",
        correct: false,
        result: "Wrong!! Better say properly arh!",
      },
    ],
  },
];

const letterSlots = [];
let letterCounter = 0;
for (const ch of PHRASE) {
  if (ch === " ") {
    letterSlots.push({ space: true });
  } else {
    letterSlots.push({ letter: ch, index: letterCounter });
    letterCounter += 1;
  }
}

// Maps card index -> letter slot index that it unlocks. Ordered so the
// least-identifying letters (word endings, repeated O's) reveal first, and
// the most-identifying letters (each word's opening letter, then the
// standalone "I") reveal last on card 10 — keeping the phrase guessable
// only once nearly every card is answered.
const REVEAL_ORDER = [4, 10, 7, 9, 6, 3, 2, 8, null, 5, 1, 0];

let index = 0;
const answers = new Array(cards.length).fill(null);
const revealed = new Array(letterCounter).fill(false);

const card = document.getElementById("card");
const scene = document.querySelector(".scene");
const frontIndex = document.getElementById("frontIndex");
const backIndex = document.getElementById("backIndex");
const frontText = document.getElementById("frontText");
const backText = document.getElementById("backText");
const optionsList = document.getElementById("optionsList");
const counter = document.getElementById("counter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const hangman = document.getElementById("hangman");
const scaryOverlay = document.getElementById("scaryOverlay");
const scaryCloseBtn = document.getElementById("scaryCloseBtn");

function showScaryPopup() {
  scaryOverlay.classList.add("show");
}

function hideScaryPopup() {
  scaryOverlay.classList.remove("show");
}

scaryCloseBtn.addEventListener("click", () => {
  hideScaryPopup();
  maybeShowFinalGuess();
});

const finalOverlay = document.getElementById("finalOverlay");
const finalInput = document.getElementById("finalInput");
const finalFeedback = document.getElementById("finalFeedback");
const finalSubmitBtn = document.getElementById("finalSubmitBtn");
const finalSkipBtn = document.getElementById("finalSkipBtn");

function normalizePhrase(str) {
  return str.trim().toUpperCase().replace(/\s+/g, " ");
}

function maybeShowFinalGuess() {
  const isLastCard = index === cards.length - 1;
  if (!isLastCard) return;
  if (revealed.every(Boolean)) {
    showBonusCard();
    return;
  }
  finalOverlay.classList.add("show");
  finalInput.value = "";
  finalFeedback.textContent = "";
  finalFeedback.className = "final-feedback";
  finalInput.focus();
}

function hideFinalGuess() {
  finalOverlay.classList.remove("show");
}

function submitFinalGuess() {
  if (normalizePhrase(finalInput.value) === normalizePhrase(PHRASE)) {
    revealed.fill(true);
    renderHangman();
    finalFeedback.textContent = "Correct! You got it.";
    finalFeedback.className = "final-feedback correct";
    setTimeout(() => {
      hideFinalGuess();
      showBonusCard();
    }, 1200);
  } else {
    finalFeedback.textContent = "Not quite — try again.";
    finalFeedback.className = "final-feedback wrong";
  }
}

finalSubmitBtn.addEventListener("click", submitFinalGuess);
finalSkipBtn.addEventListener("click", hideFinalGuess);
finalInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") submitFinalGuess();
});

const bonusOverlay = document.getElementById("bonusOverlay");
const bonusFeedback = document.getElementById("bonusFeedback");
const bonusOptionA = document.getElementById("bonusOptionA");
const bonusOptionB = document.getElementById("bonusOptionB");

function showBonusCard() {
  bonusFeedback.textContent = "";
  bonusFeedback.className = "final-feedback";
  bonusOptionA.disabled = false;
  bonusOptionB.disabled = false;
  bonusOverlay.classList.add("show");
}

function answerBonusCard() {
  bonusOptionA.disabled = true;
  bonusOptionB.disabled = true;
  bonusFeedback.textContent = "Yay! Let's do this together! 💕";
  bonusFeedback.className = "final-feedback correct";
}

bonusOptionA.addEventListener("click", answerBonusCard);
bonusOptionB.addEventListener("click", answerBonusCard);

function renderHangman() {
  hangman.innerHTML = "";
  letterSlots.forEach((slot) => {
    if (slot.space) {
      const space = document.createElement("span");
      space.className = "space";
      hangman.appendChild(space);
      return;
    }
    const span = document.createElement("span");
    span.className = "slot" + (revealed[slot.index] ? " revealed" : "");
    span.textContent = revealed[slot.index] ? slot.letter : "";
    hangman.appendChild(span);
  });
}

function removeRandomLetter() {
  const revealedIndices = revealed
    .map((isRevealed, i) => (isRevealed ? i : -1))
    .filter((i) => i !== -1);
  if (revealedIndices.length === 0) return;
  const pick =
    revealedIndices[Math.floor(Math.random() * revealedIndices.length)];
  revealed[pick] = false;
  renderHangman();
}

function render() {
  const item = cards[index];
  const answeredOptionIndex = answers[index];

  frontIndex.textContent = `Card ${index + 1} of ${cards.length}`;
  backIndex.textContent = `Card ${index + 1} of ${cards.length}`;
  counter.textContent = `${index + 1} / ${cards.length}`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === cards.length - 1;

  if (item.filler) {
    frontText.textContent = item.message;
    backText.textContent = "";
    card.classList.remove("flipped");
    optionsList.innerHTML = "";
    if (answers[index] === null) {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = "Got it!";
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        answers[index] = 0;
        goTo(index + 1);
      });
      optionsList.appendChild(btn);
    }
    renderHangman();
    return;
  }

  frontText.textContent = item.question;
  const answeredCorrectly =
    answeredOptionIndex !== null && item.options[answeredOptionIndex].correct;
  card.classList.toggle("flipped", answeredCorrectly);

  if (answeredOptionIndex !== null) {
    backText.textContent = item.options[answeredOptionIndex].result;
  } else {
    backText.textContent = "Pick an option to see your result.";
  }

  optionsList.innerHTML = "";
  item.options.forEach((option, optionIndex) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option.label;

    if (answeredOptionIndex !== null) {
      btn.disabled = true;
      if (optionIndex === answeredOptionIndex) {
        btn.classList.add("selected");
      }
    } else {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        answers[index] = optionIndex;
        optionsList
          .querySelectorAll(".option-btn")
          .forEach((b) => (b.disabled = true));

        if (option.correct) {
          if (REVEAL_ORDER[index] !== null) {
            revealed[REVEAL_ORDER[index]] = true;
            renderHangman();
          }
          btn.classList.add("selected");
          backText.textContent = option.result;
          setTimeout(() => card.classList.add("flipped"), 200);
          setTimeout(maybeShowFinalGuess, 900);
        } else {
          btn.classList.add("wrong");
          scene.classList.add("shake");
          setTimeout(() => scene.classList.remove("shake"), 400);
          removeRandomLetter();
          backText.textContent = option.result;
          showScaryPopup();
        }
      });
    }

    optionsList.appendChild(btn);
  });

  renderHangman();
}

function goTo(newIndex) {
  if (newIndex < 0 || newIndex >= cards.length) return;
  index = newIndex;
  render();
}

card.addEventListener("click", () => {
  if (answers[index] !== null) {
    card.classList.toggle("flipped");
  }
});

prevBtn.addEventListener("click", () => goTo(index - 1));
nextBtn.addEventListener("click", () => goTo(index + 1));

render();

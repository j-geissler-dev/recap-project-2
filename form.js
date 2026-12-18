const form = document.querySelector(".form");
const main = document.querySelector("main");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const daten = Object.fromEntries(formData.entries());
  console.log(daten);

  const datenCard = document.createElement("section");
  const datenIcon = document.createElement("img");
  const datenTitle = document.createElement("h2");
  const datenButton = document.createElement("button");
  const datenAnswer = document.createElement("p");
  const datenTagContainer = document.createElement("div");
  const datenTag = document.createElement("div");

  datenCard.classList.add("question-card");
  datenIcon.classList.add("question-card__icon");
  datenTitle.classList.add("question-card__title");
  datenButton.classList.add("question-card__button");
  datenAnswer.classList.add("question-card__answer", "hidden");
  datenTagContainer.classList.add("question-card__tags");
  datenTag.classList.add("question-card__tag");

  datenIcon.src = "./assets/bookmark.png";
  datenIcon.alt = "bookmark";

  datenTitle.textContent = daten.question;
  datenButton.textContent = "show answer";
  datenAnswer.textContent = daten.answer;
  datenTag.textContent = `#${daten.tag}`;

  datenTagContainer.append(datenTag);
  datenCard.append(
    datenIcon,
    datenTitle,
    datenButton,
    datenAnswer,
    datenTagContainer,
  );
  main.append(datenCard);
  form.reset();
  questionCounter.textContent = "150 characters left";
  answerCounter.textContent = "150 characters left";

  datenIcon.addEventListener("click", () => {
    datenIcon.classList.toggle("question-card__icon--active");

    if (datenIcon.classList.contains("question-card__icon--active")) {
      datenIcon.src = "./assets/bookmark_filled.png";
    } else {
      datenIcon.src = "./assets/bookmark.png";
    }
  });

  datenButton.addEventListener("click", () => {
    datenAnswer.classList.toggle("hidden");

    if (datenAnswer.classList.contains("hidden")) {
      datenButton.textContent = "show answer";
    } else {
      datenButton.textContent = "hide answer";
    }
  });
});

const questionInput = document.querySelector("#userQuestion");
const answerInput = document.querySelector("#userAnswer");
const questionCounter = document.querySelector("#charactersQuestion");
const answerCounter = document.querySelector("#charactersAnswer");

function characterCounterFunction(input, counter) {
  input.addEventListener("input", () => {
    const charactersLeft = 150 - input.value.length;
    counter.textContent = `${charactersLeft} characters left`;
  });
}

characterCounterFunction(questionInput, questionCounter);
characterCounterFunction(answerInput, answerCounter);

const bookmarkIcon = document.querySelector(".question-card__icon");

bookmarkIcon.addEventListener("click", (event) => {
  bookmarkIcon.classList.toggle("question-card__icon--active");

  if (bookmarkIcon.classList.contains("question-card__icon--active")) {
    bookmarkIcon.src = "./assets/bookmark_filled.png";
  } else {
    bookmarkIcon.src = "./assets/bookmark.png";
  }
});

const answerButton = document.querySelector(".question-card__button");
const answerText = document.querySelector(".question-card__answer");

answerButton.addEventListener("click", (event) => {
  answerText.classList.toggle("hidden");

  if (answerText.classList.contains("hidden")) {
    answerButton.textContent = "show answer";
  } else {
    answerButton.textContent = "hide answer";
  }
});

const bookmarkIcon = document.querySelector(".question-card__icon");

bookmarkIcon.addEventListener("click", () => {
  bookmarkIcon.classList.toggle("question-card__icon--active");

  if (bookmarkIcon.classList.contains("question-card__icon--active")) {
    bookmarkIcon.src = "./assets/bookmark_filled.png";
  } else {
    bookmarkIcon.src = "./assets/bookmark.png";
  }
});

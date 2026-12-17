const form = document.querySelector(".form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const daten = Object.fromEntries(formData.entries());
  console.log(daten);
});

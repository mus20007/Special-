const button = document.getElementById("surpriseBtn");
const content = document.getElementById("surpriseContent");
const image = document.getElementById("surpriseImage");

button.addEventListener("click", () => {
  // fade out the button
  button.classList.add("fade-out");

  // after fade, remove button entirely
  setTimeout(() => {
    button.style.display = "none";
    content.removeAttribute("hidden");

    // small delay to trigger transition
    setTimeout(() => {
      image.classList.add("show");
    }, 50);

  }, 600); // matches button fade duration
});

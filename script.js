const searchInput = document.getElementById("search");
const genres = document.getElementsByClassName("genre");

searchInput.addEventListener("keyup", function () {
  const value = searchInput.value.toLowerCase();

  for (let genre of genres) {
    const text = genre.innerText.toLowerCase();
    genre.style.display = text.includes(value) ? "" : "none";
  }
});
function filterMood(mood) {
  const genres = document.getElementsByClassName("genre");

  for (let genre of genres) {
    if (mood === "all") {
      genre.style.display = "";
    } else {
      const moods = genre.getAttribute("data-mood");
      genre.style.display = moods.includes(mood) ? "" : "none";
    }
  }
}

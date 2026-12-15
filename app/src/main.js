import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
/* const song = document.querySelector("audio");
document.querySelector("button").addEventListener("click", function () {
  song.play();
}); */
document.querySelector("form").addEventListener("submit", function (event) {
  //prevents page reload on submit aka the default behavior
  event.preventDefault();
  let x = document.querySelector("#name");
  console.log(x.value);
  x.value = "";
});

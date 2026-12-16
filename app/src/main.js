import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
/* document.querySelector("button").addEventListener("click", function () {
  let song = document.querySelector("audio");
  song.play();
});
 */
document.querySelector("form").addEventListener("submit", function (event) {
  //prevent default stops page reload on submit
  event.preventDefault();
  let x = document.querySelector("#name");
  console.log(x.value);
  x.value = "";
});

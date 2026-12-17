import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
/* document.querySelector("button").addEventListener("click", function () {
  let song = document.querySelector("audio");
  song.play();
});
 */
let song = document.querySelector("audio");
document.querySelector("form").addEventListener("submit", function (event) {
  //prevent default stops page reload on submit
  event.preventDefault();
  let audioFile = document.querySelector("#name");
  let audioLink = URL.createObjectURL(audioFile.files[0]);
  console.log(audioLink);
  song.src = audioLink;
});

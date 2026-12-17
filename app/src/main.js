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
  //let x = document.querySelector("#name");
  let songFile = document.querySelector("#name").files[0];
  let songURL = URL.createObjectURL(songFile);
  console.log(songURL);
  song.src = songURL;
});

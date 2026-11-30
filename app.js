function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card">
        <h2 class="card-header">${item.name}</h2>
        <img src="${item.img}" alt="" />
        <p>filler filler filler</p>
      </div> `,
  );
}
//reminder to add class to button
const buttons = document.querySelectorAll("button");
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    console.log(event.target.closest(".card").getAttribute("data-item"));
    //go find item in array
    //items[data-item]
  }),
);

/* function showCart() {
  document.querySelector(".pop").style.display = "flex";
}
showCart(); */

function filter(cat) {
  document.querySelectorAll(".card").forEach((card) => {
    let cartCat = card.getAttribute("data-cat");
    if (cartCat === cat || cat === "All") {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

filter("dairy");

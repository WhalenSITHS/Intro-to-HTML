function swap() {
  if (document.querySelector("body").classList.contains("dark")) {
    document.querySelector("body").classList.remove("dark");
    document.querySelector("body").classList.add("light");
  } else {
    document.querySelector("body").classList.remove("light");
    document.querySelector("body").classList.add("dark");
  }
}

document.querySelector("button").addEventListener("click", swap);

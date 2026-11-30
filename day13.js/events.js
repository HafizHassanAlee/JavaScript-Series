const button = document.querySelector(".button1");
const back = document.querySelector("body"); // or document.body

if (button) {
  button.addEventListener("click", function () {
    button.style.backgroundColor = "green";
    if (back) {
      back.style.backgroundColor = "yellow";
    }
  });
}
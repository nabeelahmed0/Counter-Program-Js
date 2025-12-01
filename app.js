let counterLaber = document.getElementById("counterLabel");
let increase = document.getElementById("increase");
let decrease = document.getElementById("decrease");
let ClearAll = document.getElementById("ClearAll");

let count = 0;

increase.addEventListener("click", function () {
  count++;
  counterLaber.innerHTML = count;
});
decrease.addEventListener("click", function () {
  count--;
  counterLaber.innerHTML = count;
});
ClearAll.addEventListener("click", function () {
  count = 0;
  counterLaber.innerHTML = count;
});

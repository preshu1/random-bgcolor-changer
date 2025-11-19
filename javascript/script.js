const start = document.querySelector("#start");
const stop = document.querySelector("#stop");

const randomColor = function () {
  const hex = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
};
let intervalId; //global declaration
//const changeColor = function () {
//   document.body.style.backgroundColor = randomColor();
// };
const startColorChange = function () {
  if (!intervalId) {
    intervalId = setInterval(changeColor, 1000);

    function changeColor() {
      document.body.style.backgroundColor = randomColor(); //hoisting
    }
  }
};

const stopChangeColor = function () {
  clearInterval(intervalId);
  intervalId = null; // reset memory cleanup
};

start.addEventListener("click", startColorChange);
stop.addEventListener("click", stopChangeColor);

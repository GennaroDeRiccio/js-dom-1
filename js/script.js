const light = document.getElementById("light");
const btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  if (light.src.includes("img/white_lamp.png")) {
    light.src = "img/yellow_lamp.png";
    btn.innerText = "Spegni";
  } else {
    if (light.src.includes("img/yellow_lamp.png")) {
      light.src = "img/white_lamp.png";
      btn.innerText = "Accendi";
    }
  }
});

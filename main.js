let images = ["./images/blue laptop.jpg", "./images/samsung.jpg", "./images/smartwatch.jpg"];
let i = 0;

setInterval(() => {
  i++;
  if (i >= images.length) i = 0;
  document.getElementById("slider").src = images[i];
}, 5000);

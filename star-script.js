const stars = document.querySelectorAll(".star");

let selected = 0;

function paint(rating) {
  stars.forEach((star) => {
    const value = Number(star.dataset.value);
    const fill = star.querySelector(".fill");

    if (value <= rating) {
      fill.style.opacity = 1;
    } else {
      fill.style.opacity = 0;
    }
  });
}

stars.forEach((star) => {
  star.addEventListener("mouseenter", () => {
    paint(Number(star.dataset.value));
  });
});

document.querySelector(".rating").addEventListener("mouseleave", () => {
  paint(selected);
});

paint(0);
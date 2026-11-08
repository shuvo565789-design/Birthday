/* =========================
   PAGE NAVIGATION
========================= */

function nextPage(pageNumber) {

  document.querySelectorAll(".page")
    .forEach(page => {
      page.classList.remove("active");
    });

  const next = document.getElementById("page" + pageNumber);

  if (next) {
    next.classList.add("active");
    window.scrollTo(0, 0);
  }
}


/* =========================
   FLOATING HEARTS
========================= */

function createHeart() {

  const heart = document.createElement("div");

  heart.className = "heart";

  const hearts = [
    "❤️",
    "💗",
    "💖",
    "💕",
    "💞",
    "🌸"
  ];

  heart.innerHTML =
    hearts[Math.floor(Math.random() * hearts.length)];

  heart.style.left =
    Math.random() * 100 + "vw";

  heart.style.fontSize =
    (15 + Math.random() * 25) + "px";

  heart.style.animationDuration =
    (5 + Math.random() * 6) + "s";

  document.getElementById("hearts")
    .appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 11000);
}

setInterval(createHeart, 450);


/* =========================
   PASSWORD
========================= */

function checkPassword() {

  const password =
    document.getElementById("password")
      .value
      .toLowerCase();

  const error =
    document.getElementById("error");

  if (password === "esu") {

    error.style.color = "#16803c";
    error.innerHTML =
      "Correct password... My heart is opening for you. ❤️";

    setTimeout(() => {

      nextPage(4);

      /*
       * Flower loading page stays for
       * exactly around 2 seconds.
       */

      setTimeout(() => {
        nextPage(5);
      }, 2000);

    }, 700);

  } else {

    error.innerHTML =
      "Oops! That's not the secret password... 🥺";

  }
}


/* =========================
   GIFT
========================= */

function openGift() {

  const gift =
    document.getElementById("gift");

  gift.classList.add("open");

  setTimeout(() => {

    document.getElementById("ringReveal")
      .style.display = "block";

  }, 900);
}


/* =========================
   SURPRISE
========================= */

function showMessage() {

  nextPage(8);

}


/* =========================
   ENTER KEY
========================= */

document.addEventListener("keydown", function(event) {

  if (
    event.key === "Enter" &&
    document.getElementById("page3")
      .classList.contains("active")
  ) {

    checkPassword();

  }

});


/* =========================
   INITIAL HEART BURST
========================= */

window.addEventListener("load", () => {

  for (let i = 0; i < 15; i++) {

    setTimeout(() => {
      createHeart();
    }, i * 150);

  }

});
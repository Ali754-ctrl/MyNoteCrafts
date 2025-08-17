// Carousel scroll
function scrollCarousel(direction) {
  const carousel = document.getElementById("product-carousel");
  const cardWidth = carousel.querySelector(".card").offsetWidth + 20;
  carousel.scrollBy({ left: direction * cardWidth, behavior: "smooth" });
}

// Reviews slider
let currentReview = 0;
const reviews = document.querySelectorAll(".review");

function showReview(index) {
  reviews.forEach((r, i) => r.classList.toggle("active", i === index));
}

setInterval(() => {
  currentReview = (currentReview + 1) % reviews.length;
  showReview(currentReview);
}, 4000);
// Open/Close Form
function openForm() {
  document.getElementById("form-popup").style.display = "flex";
}
function closeForm() {
  document.getElementById("form-popup").style.display = "none";
}
function submitForm(e) {
  e.preventDefault();
  closeForm();
  document.getElementById("confirmation-popup").style.display = "flex";
}
function closeConfirmation() {
  document.getElementById("confirmation-popup").style.display = "none";
}

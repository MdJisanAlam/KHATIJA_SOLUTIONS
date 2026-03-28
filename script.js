function scrollToSection() {
  document.getElementById("services").scrollIntoView({
    behavior: "smooth",
  });
}
/* Form Submit */
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  document.getElementById("popup").classList.add("active");

  this.reset(); // clear form
});

/* Close Popup */
function closePopup() {
  document.getElementById("popup").classList.remove("active");
}
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  let phoneNumber = "7324963813"; // your WhatsApp number (no +)

  let text = `Hello, I am ${name}%0AEmail: ${email}%0AMessage: ${message}`;

  let url = `https://wa.me/${phoneNumber}?text=${text}`;

  window.open(url, "_blank");
});
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");
const overlay = document.getElementById("overlay");

menuBtn.onclick = () => {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
};

overlay.onclick = () => {
  navbar.classList.remove("active");
  overlay.classList.remove("active");
};
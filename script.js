document.addEventListener("DOMContentLoaded", () => {
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const shotImages = document.querySelectorAll(".shot-item img");

  if (lightboxModal && lightboxImg && shotImages.length > 0) {
    shotImages.forEach((img) => {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxModal.classList.add("active");
        lightboxModal.setAttribute("aria-hidden", "false");
      });
    });

    // Đóng lightbox khi nhấn vào nền tối bên ngoài hoặc nhấn phím ESC
    lightboxModal.addEventListener("click", () => {
      lightboxModal.classList.remove("active");
      lightboxModal.setAttribute("aria-hidden", "true");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightboxModal.classList.contains("active")) {
        lightboxModal.classList.remove("active");
        lightboxModal.setAttribute("aria-hidden", "true");
      }
    });
  }
});
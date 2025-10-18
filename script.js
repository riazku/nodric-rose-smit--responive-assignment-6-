

      const hamburger = document.getElementById("hamburger");
      const navbar = document.querySelector(".navbar ul");

      hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navbar.classList.toggle("active");
      });
  
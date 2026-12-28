document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year
  const footerYear = document.getElementById("footerYear");
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // 2. Smooth scrolling & close mobile menu after clicking a nav link
  const navCollapseEl = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      const targetEl = document.querySelector(targetId);

      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      // Close mobile navbar if open
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapseEl) || new bootstrap.Collapse(navCollapseEl, { toggle: false });
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight active nav link based on scroll position
  const sections = document.querySelectorAll("#home, #about, #rooms, #contact");
  window.addEventListener("scroll", () => {
    let current = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  });

  // 4. Pre-select room in enquiry form when clicking a card's "Book" button
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (roomSelect && btn.dataset.room) {
        roomSelect.value = btn.dataset.room;
      }
    });
  });

  // 5. Bootstrap form validation + success alert
  const form = document.getElementById("bookingForm");
  const successAlert = document.getElementById("formSuccessAlert");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        successAlert.classList.add("d-none");
      } else {
        form.classList.remove("was-validated");
        successAlert.classList.remove("d-none");
        form.reset();
        successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
});
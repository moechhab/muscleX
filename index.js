document.addEventListener("DOMContentLoaded", () => {
  // ========================================================
  // 1. REGISTRATION POPUP CONTROL (TOUCH & CLICK RE-ENGINEERED)
  // ========================================================
  const registerBtn =
    document.querySelector(".nav button.btn") ||
    document.getElementById("register-trigger");
  const modalOverlay = document.getElementById("registerModal");
  const closeModalBtn = document.querySelector(".close-modal");

  if (registerBtn && modalOverlay) {
    // Open action handler
    const openModalProcedure = (e) => {
      e.preventDefault();
      modalOverlay.classList.add("open");
    };
    registerBtn.addEventListener("click", openModalProcedure);
    registerBtn.addEventListener("touchstart", openModalProcedure, {
      passive: false,
    });

    // Close action handler via 'X'
    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", () => {
        modalOverlay.classList.remove("open");
      });
    }

    // Close action handler when tapping backdrop space
    window.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove("open");
      }
    });
    window.addEventListener(
      "touchstart",
      (e) => {
        if (e.target === modalOverlay) {
          modalOverlay.classList.remove("open");
        }
      },
      { passive: true },
    );
  }

  // Handle Form Submission within the Modal
  const registrationForm = document.querySelector(".modal-form");
  const modalContentBox = document.querySelector(".modal-content");

  if (registrationForm && modalContentBox) {
    registrationForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Stop mobile browsers from running a tab refresh cycle

      modalContentBox.innerHTML = `
        <span class="close-modal" id="dynamic-close-btn">&times;</span>
        <div style="text-align: center; padding: 2rem 0;">
          <div style="font-size: 3.5rem; color: aqua; margin-bottom: 1rem;">✓</div>
          <h2 style="color: white; margin-bottom: 0.5rem; letter-spacing: 1px;">WELCOME TO THE SQUAD!</h2>
          <p style="color: #888; font-size: 0.9rem;">Your membership file profile is active. Prepare to grind your metrics.</p>
        </div>
      `;

      document
        .getElementById("dynamic-close-btn")
        .addEventListener("click", () => {
          modalOverlay.classList.remove("open");
        });
    });
  }

  // ========================================================
  // 2. FUNNEL ROUTING AUTOMATION (SMOOTH MOBILE SCROLL)
  // ========================================================
  // Captures the high impact "JOIN NOW →" button and pricing purchase links
  const directionalTriggers = document.querySelectorAll(".join-btn, .plan-btn");

  directionalTriggers.forEach((btn) => {
    const carryOutScrollNavigation = (e) => {
      e.preventDefault();

      // Explicitly target our fixed anchor ID section platform
      const balancePlatform = document.getElementById(
        "balance-terminal-anchor",
      );

      if (balancePlatform) {
        balancePlatform.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        // Momentary glowing flash effect to verify arrival path
        balancePlatform.style.boxShadow = "0 0 35px rgba(0, 255, 255, 0.35)";
        balancePlatform.style.transition = "box-shadow 0.4s ease";

        setTimeout(() => {
          balancePlatform.style.boxShadow = "none";
        }, 1500);
      } else {
        console.warn(
          "MuscleX Router Pipeline: Balance target terminal block was not found inside the document mapping layer.",
        );
      }
    };

    btn.addEventListener("click", carryOutScrollNavigation);
    btn.addEventListener("touchstart", carryOutScrollNavigation, {
      passive: false,
    });
  });

  // ========================================================
  // 3. SMARTPHONE TOUCH HANDLER FOR THE CONTACT CARD SLIDER
  // ========================================================
  const mobileToggleContactCard = document.querySelector(
    ".contact-toggle-card",
  );

  if (mobileToggleContactCard) {
    mobileToggleContactCard.addEventListener(
      "touchstart",
      function (e) {
        // If the touch isn't directly targetting a button link inside the tray, toggle the slider view open
        if (!e.target.closest(".contact-action-btn")) {
          this.classList.toggle("mobile-active");
        }
      },
      { passive: true },
    );
  }
});

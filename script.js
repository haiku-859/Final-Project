//----------- hamburger menu toggle -----------//
const dropdown = document.querySelector(".dropdown");
const menuBtn = document.querySelector(".menu");
const navList = document.querySelector(".nav-list");

function closeMenu() {
  navList.classList.remove("open");
  if (dropdown) dropdown.classList.remove("open");
  if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
}

function toggleMenu(event) {
  event.stopPropagation();
  const isOpen = navList.classList.toggle("open");
  if (dropdown) dropdown.classList.toggle("open", isOpen);
  if (menuBtn) menuBtn.setAttribute("aria-expanded", String(isOpen));
}

if (menuBtn && navList) {
  menuBtn.addEventListener("click", toggleMenu);

  document.addEventListener("click", (event) => {
    if (dropdown && !dropdown.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
};
  //------------------services pop-up------------------//

 function openModal(modalId) {
  document.getElementById(modalId).style.display = "flex";
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none";
}

function closeOutside(event, modalId) {
  if (event.target.id === modalId) {
    closeModal(modalId);
  }
}




  //------------------contacts copy buttons------------------//

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const number = (btn.dataset.copy || btn.textContent).trim();

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(number);
    } else {
      const tempInput = document.createElement("textarea");
      tempInput.value = number;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }

    const originalText = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => {
      btn.textContent = originalText;
    }, 2000);
  });
});
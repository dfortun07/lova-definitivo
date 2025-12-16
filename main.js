document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Inicio de sesión exitoso (demo).");
      loginForm.reset();
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Cuenta creada (demo). Ya puedes iniciar sesión.");
      registerForm.reset();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Mensaje enviado (demo). También puedes escribir por WhatsApp.");
      contactForm.reset();
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {

  const darkBtn = document.getElementById("darkModeBtn");

  if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark-mode");
  }

  if (darkBtn) {
    darkBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");

      if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "on");
      } else {
        localStorage.setItem("darkMode", "off");
      }
    });
  }

});
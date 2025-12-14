document.addEventListener("DOMContentLoaded", () => {

  /* ---------- LOGIN PAGE ---------- */
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!email || !password) {
        alert("Please fill all fields");
        return;
      }

      alert("Login successful");
      window.location.href = "dashboard.html";
    });
  }

  /* ---------- DASHBOARD NAVIGATION ---------- */
  const menuItems = document.querySelectorAll(".sidebar ul li[data-page]");
  const pages = document.querySelectorAll(".page");
  const title = document.getElementById("pageTitle");

  if (menuItems.length > 0) {
    menuItems.forEach(item => {
      item.addEventListener("click", () => {

        menuItems.forEach(i => i.classList.remove("active"));
        pages.forEach(p => p.classList.remove("active-page"));

        item.classList.add("active");
        const pageId = item.getAttribute("data-page");
        const targetPage = document.getElementById(pageId);

        if (targetPage) {
          targetPage.classList.add("active-page");
          title.textContent = item.textContent;
        }
      });
    });
  }

  /* ---------- LOGOUT ---------- */
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      alert("Logged out successfully");
      window.location.href = "login.html";
    });
  }

});

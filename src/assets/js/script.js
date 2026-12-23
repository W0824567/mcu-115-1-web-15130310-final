// 抓出所有區塊、導覽列連結、導覽列
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");
const navbar = document.querySelector(".navbar");

// 捲動時執行
window.addEventListener("scroll", () => {
  let current = "home";

  // 找出目前捲到哪個區塊
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  // 把對應的連結加上 active，其他的拿掉
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });

  // 不在首頁時，導覽列加上分隔線
  navbar.classList.toggle("scrolled", current !== "home");
});

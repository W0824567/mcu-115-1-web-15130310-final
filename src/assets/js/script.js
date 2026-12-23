// 抓出所有區塊和導覽列連結
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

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
});

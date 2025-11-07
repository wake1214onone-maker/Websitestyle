// ตัวอย่างฟังก์ชันค้นหา (แบบง่าย)
document.addEventListener("DOMContentLoaded", () => {
  const searchBox = document.getElementById("searchBox");
  if (!searchBox) return;

  searchBox.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const links = document.querySelectorAll(".sidebar a");
    links.forEach(link => {
      const text = link.textContent.toLowerCase();
      link.parentElement.style.display = text.includes(query) ? "block" : "none";
    });
  });
});

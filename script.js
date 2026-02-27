document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const form = document.getElementById("contact-form");
  const tip = document.getElementById("form-tip");

  if (form && tip) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const name = (formData.get("name") || "").toString().trim();

      tip.style.color = "#9ca3af";
      tip.textContent = "正在模拟发送留言...";

      setTimeout(() => {
        tip.style.color = "#22c55e";
        tip.textContent = name ? `谢谢你，${name}！留言已在本地模拟发送。` : "谢谢留言！已在本地模拟发送。";
        form.reset();
      }, 600);
    });
  }
});

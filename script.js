const setHeaderState = () => {
  const header = document.querySelector("[data-header]");
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const setupForm = () => {
  const form = document.querySelector("[data-contact-form]");
  const note = document.querySelector("[data-form-note]");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = form.dataset.mailSubject || "AI顧問・業務効率化の無料診断";
    const heading = form.dataset.mailHeading || "無料診断の申し込み";
    const company = data.get("company") || "";
    const name = data.get("name") || "";
    const email = data.get("email") || "";
    const tel = data.get("tel") || "";
    const message = data.get("message") || "";
    const wantsGuide = data.get("download") ? "希望する" : "希望しない";

    const body = [
      heading,
      "",
      `会社名: ${company}`,
      `お名前: ${name}`,
      `メール: ${email}`,
      `電話番号: ${tel}`,
      `会社資料: ${wantsGuide}`,
      "",
      "相談内容:",
      message,
    ].join("\n");

    const mailto = `mailto:info@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    if (note) {
      note.textContent = "メール作成画面を開きました。公開時は送信先を実アドレスへ差し替えてください。";
    }
  });
};

window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("DOMContentLoaded", () => {
  setHeaderState();
  setupForm();
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

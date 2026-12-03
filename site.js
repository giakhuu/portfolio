const films = {
  blocks: ["Build in Blocks", "build-in-blocks.mp4", "WordPress.tv excerpt · CC BY-SA 4.0"],
  framewell: ["Framewell", "framewell.mp4", "Fictional product · original motion and audio"],
  coffee: ["Before the First Sip", "coffee.mp4", "Product study · licensed stock"],
  source: ["Build in Blocks — source", "blocks-source.mp4", "WordPress.tv excerpt · CC BY-SA 4.0"],
};
const dialog = document.querySelector("#player");
const video = document.querySelector("#film-video");
let trigger;
for (const button of document.querySelectorAll("[data-film]")) {
  button.addEventListener("click", () => {
    const [title, filename, note] = films[button.dataset.film];
    trigger = button;
    document.querySelector("#film-title").textContent = title;
    document.querySelector("#film-note").textContent = note;
    document.querySelector("#film-file").href = "media/" + filename;
    video.src = "media/" + filename;
    dialog.showModal();
    video.play().catch(() => {});
  });
}
dialog.addEventListener("close", () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
  trigger?.focus();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const field = document.querySelector("#brief-template");
const status = document.querySelector("#copy-status");

const template = "Footage link and permission to use it:\nMain idea:\nStyle reference:\nCaption language:\nDeadline and format:";
document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(template);
    status.textContent = "Brief copied. Paste it into your email.";
  } catch {
    field.value = template;
    field.hidden = false;
    field.focus();
    field.select();
    status.textContent = "The template is selected. Copy it with your keyboard.";
  }
});


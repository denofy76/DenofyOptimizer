(() => {
  "use strict";
  const slider = document.querySelector("[data-compare-slider]");
  const range = slider.querySelector("[data-compare-range]");
  const labels = slider.querySelectorAll("img");
  function updateComparison() {
    const value = range.valueAsNumber;
    slider.style.setProperty("--compare-position", value + "%");
    range.setAttribute(
      "aria-valuetext",
      labels[0].alt + " " + value + "%, " + labels[1].alt + " " + (100 - value) + "%",
    );
  }
  range.addEventListener("input", updateComparison);
  document.addEventListener("denofy:language", updateComparison);
  window.addEventListener("pageshow", updateComparison);
  updateComparison();

  const dialog = document.getElementById("image-viewer");
  if (!dialog.showModal) return; // The original files remain normal links.
  const image = dialog.querySelector(".image-viewer-image");
  const viewport = dialog.querySelector(".viewer-scroll");
  const zoom = dialog.querySelector(".viewer-zoom");
  const status = dialog.querySelector(".viewer-status");
  const messages = {
    ru: ["Загрузка…", "Не удалось загрузить изображение. Закрой окно и попробуй ещё раз."],
    en: ["Loading…", "Could not load the image. Close the viewer and try again."],
    uk: ["Завантаження…", "Не вдалося завантажити зображення. Закрий вікно й спробуй ще раз."],
  };
  function setZoom(enabled, event) {
    // When zooming from a click, keep the selected point near the center.
    const rect = image.getBoundingClientRect();
    const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
    const x = event ? (event.clientX - rect.left - rect.width / 2) / scale + image.naturalWidth / 2 : 0;
    const y = event ? (event.clientY - rect.top - rect.height / 2) / scale + image.naturalHeight / 2 : 0;
    viewport.classList.toggle("zoomed", enabled);
    zoom.setAttribute("aria-pressed", String(enabled));
    viewport.scrollTo(
      enabled ? x - viewport.clientWidth / 2 : 0,
      enabled ? y - viewport.clientHeight / 2 : 0,
    );
  }
  function toggleZoom(event) {
    setZoom(!viewport.classList.contains("zoomed"), event.target === image ? event : null);
    viewport.focus({ preventScroll: true });
  }
  zoom.addEventListener("click", toggleZoom);
  image.addEventListener("click", toggleZoom);
  image.addEventListener("load", () => {
    status.textContent = "";
    zoom.disabled = false;
  });
  image.addEventListener("error", () => {
    if (dialog.open) status.textContent = messages[document.documentElement.lang][1];
  });
  for (const link of document.querySelectorAll("[data-viewer-alt]")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      status.textContent = messages[document.documentElement.lang][0];
      zoom.disabled = true;
      image.alt = link.dataset.viewerAlt;
      dialog.querySelector(".viewer-title").textContent = image.alt;
      image.src = link.href;
      dialog.showModal();
    });
  }
  dialog.querySelector(".image-viewer-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    setZoom(false);
    image.removeAttribute("src");
  });
})();

// Gallery lightbox: click a photo to view it larger in a native <dialog>.
// Reuses the tile's own <picture> (avif/webp/jpeg srcsets), so the browser
// fetches the large variant only when the dialog opens.
(() => {
  const dlg = document.getElementById("lightbox");
  const tiles = [...document.querySelectorAll(".gallery-open")];
  if (!dlg || !dlg.showModal || !tiles.length) return;

  const stage = dlg.querySelector(".lb-stage");
  const caption = dlg.querySelector(".lb-caption");
  let current = 0;

  function show(n) {
    current = (n + tiles.length) % tiles.length;
    const tile = tiles[current];
    const pic = tile.querySelector("picture").cloneNode(true);
    pic.querySelectorAll("source, img").forEach((el) => el.setAttribute("sizes", "100vw"));
    const img = pic.querySelector("img");
    img.removeAttribute("loading");
    img.removeAttribute("title");
    stage.replaceChildren(pic);
    caption.textContent = tile.dataset.caption || "";
  }

  tiles.forEach((tile, i) =>
    tile.addEventListener("click", () => {
      show(i);
      dlg.showModal();
    })
  );

  dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
  dlg.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
  dlg.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target === stage) dlg.close(); });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
  dlg.addEventListener("close", () => stage.replaceChildren());
})();

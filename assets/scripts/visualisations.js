// Tag filter for the Visualisations page. The chosen tag is kept in the URL
// (?tag=...), so filtered views can be linked to and Back works.
(() => {
  const bar = document.querySelector(".viz-filter");
  const cards = [...document.querySelectorAll(".viz-card")];
  const buttons = [...bar.querySelectorAll("[data-tag]")];
  const videos = [...document.querySelectorAll(".viz-card video")];

  const show = wanted => {
    const tag = buttons.some(b => b.dataset.tag === wanted) ? wanted : "";
    buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.tag === tag));
    cards.forEach(card => {
      card.hidden = tag !== "" && !card.dataset.tags.split(" ").includes(tag);
      if (card.hidden) card.querySelectorAll("video").forEach(v => v.pause());
    });
  };

  const fromUrl = () => show(new URLSearchParams(location.search).get("tag") || "");

  document.addEventListener("click", event => {
    const el = event.target.closest(".viz-filter [data-tag], .viz-card__tags [data-tag]");
    if (!el || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const tag = el.dataset.tag;
    history.pushState(null, "", tag ? `?tag=${tag}` : location.pathname);
    show(tag);
    if (!bar.contains(el)) {
      bar.scrollIntoView({ block: "center" });
      buttons.find(b => b.dataset.tag === tag).focus({ preventScroll: true });
    }
  });

  // Only one video plays at a time.
  videos.forEach(v => v.addEventListener("play", () => {
    videos.forEach(other => { if (other !== v) other.pause(); });
  }));

  window.addEventListener("popstate", fromUrl);
  bar.hidden = false;
  fromUrl();
})();

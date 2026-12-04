(() => {
  const cards = document.querySelectorAll("#board .index-card");
  if (!cards.length) return;

  const palette = [
    "#2b3642", "#2b3743", "#2b3943", "#2c3a42", "#2d3a40",
    "#303a40", "#333940", "#343841", "#333742", "#303643"
  ];
  const start = Math.floor(Math.random() * palette.length);
  const step = Math.random() < 0.5 ? 1 : palette.length - 1;

  cards.forEach((card, index) => {
    // 随机选起点和方向，按相近色值依次排列。
    const paletteIndex = (start + index * step) % palette.length;
    card.style.setProperty("--index-strip-color", palette[paletteIndex]);
  });
})();

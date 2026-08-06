// Show only the table of contents entries that belong to the selected content
// tab (e.g. English / Español on the home page). Pages without tabs are unaffected.
document.addEventListener("DOMContentLoaded", () => {
  const entries = [];
  for (const link of document.querySelectorAll(".md-nav--secondary a[href*='#']")) {
    const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    const block = heading?.closest(".tabbed-block");
    if (!block) continue;
    const index = [...block.parentElement.children].indexOf(block);
    const input = block.closest(".tabbed-set").querySelectorAll(":scope > input")[index];
    entries.push({ item: link.closest("li"), input });
  }

  const update = () => {
    for (const { item, input } of entries) item.hidden = !input.checked;
  };

  document.addEventListener("change", (event) => {
    if (event.target.closest(".tabbed-set")) update();
  });
  update();
});

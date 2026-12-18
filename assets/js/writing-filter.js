const params = new URLSearchParams(window.location.search);
const category = params.get("category")?.trim().toLowerCase();

if (category) {
  const rows = [...document.querySelectorAll(".archive-row[data-category]")];
  const matchingRows = rows.filter((row) => row.dataset.category === category);
  const status = document.querySelector("#category-status");
  const empty = document.querySelector("#category-empty");
  const label = category.charAt(0).toUpperCase() + category.slice(1);

  rows.forEach((row) => {
    row.hidden = row.dataset.category !== category;
  });
  status.textContent = `Showing ${label}.`;
  empty.hidden = matchingRows.length > 0;
}

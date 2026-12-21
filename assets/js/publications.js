// Reverse the groups and the papers within each group, keeping their CV numbers.
const controls = document.querySelector(".sort-order");
const years = document.querySelector("#publication-years");

for (const list of years.querySelectorAll("ol")) {
  Array.from(list.children).forEach((paper, index) => {
    paper.value = list.start + index;
  });
}

for (const button of controls.querySelectorAll("button")) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    for (const list of years.querySelectorAll("ol")) {
      list.append(...Array.from(list.children).reverse());
      list.reversed = button.dataset.order === "desc";
      list.start = list.firstElementChild.value;
    }
    years.append(...Array.from(years.children).reverse());
    for (const option of controls.querySelectorAll("button")) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}
controls.hidden = false;

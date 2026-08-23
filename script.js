const btn = document.querySelector("button");
const container = document.querySelector(".container");

btn.textContent = "New Board";

btn.addEventListener("click", () => {
  let input;
  do {
    input = Number(prompt("Enter a valid number between 1 - 100"));
  } while (input <= 0 || input > 100);

  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }

  for (let i = 0; i < input * input; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    cell.style.width = `calc(100% / ${input})`;
    cell.style.height = `calc(100% / ${input})`;
    container.append(cell);
    cell.addEventListener("mouseover", () => {
      cell.style.backgroundColor = "blue";
    });
  }
});

for (let i = 0; i < 16 * 16; i++) {
  let cell = document.createElement("div");
  cell.classList.add("cell");
  container.append(cell);
  cell.addEventListener("mouseover", () => {
    cell.style.backgroundColor = "blue";
  });
}

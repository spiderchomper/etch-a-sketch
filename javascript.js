const parent = document.querySelector("#parent");

function makeGrid(size) {
  const grid = document.querySelector("#container");
  const row = document.createElement("div");
  row.setAttribute("class", "row");
  const cell = document.createElement("div");
  cell.setAttribute("class", "sqr");

  for (let c = 0; c < size; c++) {
    row.appendChild(cell.cloneNode(true));
  }
  for (let r = 0; r < size; r++) {
    grid.appendChild(row.cloneNode(true));
  }
  return grid;
}

function getGridSize() {
  let gridSize = prompt("Enter a grid size between 5 and 100: ");
  while (gridSize < 5 || gridSize > 100) {
    gridSize = prompt("Please enter a grid size between 5 and 100: ");
  }
  return gridSize;
}

function hover() {
  const activeGrid = document.querySelectorAll(".sqr");
  activeGrid.forEach((cell) => {
    cell.addEventListener("mouseenter", (e) => {
      const toColor = e.target;
      let opacity = toColor.style.opacity;
      toColor.style.backgroundColor = "black";
      if (!opacity) {
        toColor.style.opacity = 0.1;
      } else {
        toColor.style.opacity = Number(opacity) + 0.1;
      }
    });
  });
}

let page = makeGrid(getGridSize());
hover();

const genGrid = document.querySelector("button");
genGrid.addEventListener("click", () => {
  page.remove();
  page = document.createElement("div");
  page.setAttribute("id", "container");
  parent.appendChild(page);
  makeGrid(getGridSize());
  hover();
});

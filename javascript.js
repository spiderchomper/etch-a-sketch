const grid = document.querySelector("#container");
const row = document.createElement("div");
row.setAttribute("class", "row");
const cell = document.createElement("div");
cell.setAttribute("class", "sqr");

let gridSize = 16;

function makeGrid(size) {
  for (let c = 0; c < size; c++) {
    row.appendChild(cell.cloneNode(true));
  }
  for (let r = 0; r < size; r++) {
    grid.appendChild(row.cloneNode(true));
  }
}

makeGrid(gridSize);
const activeGrid = document.querySelectorAll(".sqr");
activeGrid.forEach((cell) => {
  cell.addEventListener("mouseenter", (e) => {
    let toColor = e.target;
    toColor.style.backgroundColor = "black";
  });
});

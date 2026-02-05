// ////////////////
// Rehearsal
// ////////////////

// Show the hint when you click the button!

// The 3 steps to follow

// 1. select the elements that I need (button, hint div)
const button = document.querySelector("#show-hint");
const hint = document.querySelector(".hint");
// console.log(button, hint);

// 2. add event listener (a click on the button)

button.addEventListener("click", () => {

  // 3. change the DOM
  hint.classList.toggle("active"); 
});







// ////////////////
/// Hints
// ////////////////

// temp1.cellIndex -> index of the Column
// temp1.parentElement.rowIndex -> index of the Row



// ////////////////
// Live code
// ////////////////

const canMove = (tile) => {
  // Get the empty tile
  const empty = document.querySelector(".empty");
  // Get the empty tile row index
  const emptyTileRow = empty.parentElement.rowIndex;
  // Get the empty tile cell index
  const emptyTileCol = empty.cellIndex;
  // Get the clicked tile row index
  const currentTileRow = tile.parentElement.rowIndex;
  // Get the clicked tile cell index
  const currentTileCol = tile.cellIndex;
  console.log(emptyTileCol, emptyTileRow, currentTileCol, currentTileRow);
  
  // compare and return a boolean
  // return((emptyTileRow === currentTileRow) && (emptyTileCol === currentTileCol - 1 || emptyTileCol === currentTileCol + 1)
  // ||
  // (emptyTileCol === currentTileCol) && (emptyTileRow === currentTileRow - 1 || emptyTileRow === currentTileRow + 1));

  return(Math.abs(currentTileRow - emptyTileRow) + Math.abs(currentTileCol - emptyTileCol) === 1)
}

const swapTile = (tile) => {
  const empty = document.querySelector(".empty");
  empty.innerText = tile.innerText;
  empty.classList.remove("empty");
  tile.classList.add("empty");
  tile.innerText = "";
}

const didWeWin = (tiles) => {
  const winningSequence = "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,";
  // const tilesText = Array.from(tiles, tile => tile.textContent);
  // OR
  // const tilesText = [];
  // tiles.forEach((tile) => {
  //   tilesText.push(tile.innerText);
  // });
  return tilesText.join() === winningSequence;
}

// Grab the tile elements from the DOM (td)
const tiles = document.querySelectorAll("td");
// Iterate over the tiles
tiles.forEach((tile) => {
  // Add the event listener to each tile (click)
  tile.addEventListener("click", () => {
    // Check on click if can move the clicked tile (make a new function, returns boolean)
    // console.log(canMove(tile));
    
    if (canMove(tile)) {
      // If the tile can move swap it with the empty tile, else don't move it
      swapTile(tile);
    }
    // Check after each move if the game has been won
    if(didWeWin(tiles)) {
      alert("You win!")
    }
  });
});


































// "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,"

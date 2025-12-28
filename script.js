// sliding puzzle 3x3
const SIZE = 3;
const puzzleEl = document.getElementById('puzzle');
const shuffleBtn = document.getElementById('shuffleBtn');
const resetBtn = document.getElementById('resetBtn');
const movesEl = document.getElementById('moves');
const timeEl = document.getElementById('time');
const imageSelect = document.getElementById('imageSelect');

let tiles = []; // array of numbers; 0 means empty
let moves = 0;
let timer = null;
let seconds = 0;
let imageUrl = imageSelect.value;

// helper
const idx = (r,c) => r*SIZE + c;
const pos = n => ({r: Math.floor(n/SIZE), c: n%SIZE});

function startTimer(){
  clearInterval(timer);
  seconds = 0;
  timeEl.textContent = formatTime(seconds);
  timer = setInterval(()=> {
    seconds++;
    timeEl.textContent = formatTime(seconds);
  },1000);
}
function stopTimer(){
  clearInterval(timer);
  timer = null;
}
function formatTime(s){
  const mm = String(Math.floor(s/60)).padStart(2,'0');
  const ss = String(s%60).padStart(2,'0');
  return `${mm}:${ss}`;
}

function createTiles(){
  tiles = Array.from({length:SIZE*SIZE}, (_,i)=>i);
  render();
}

function setBackgroundOnTiles(){
  const url = imageUrl;
  // background-size is SIZE*100% so each tile maps to a fraction of the full image.
  // Use the tile's value (val) to pick the correct image piece, not the tile's current index.
  document.querySelectorAll('.tile').forEach((tile, i)=>{
    const val = Number(tile.dataset.val);
    if(val === 0){
      tile.style.backgroundImage = 'none';
      return;
    }
    const {r,c} = pos(val); // use value's position in solved state
    tile.style.backgroundImage = `url('${url}')`;
    // For SIZE N, positions should be 0%, 50%, 100% for N=3 => c*(100/(SIZE-1))
    tile.style.backgroundPosition = `${c*(100/(SIZE-1))}% ${r*(100/(SIZE-1))}%`;
  });
}

function render(){
  puzzleEl.innerHTML = '';
  tiles.forEach((val, i)=>{
    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.dataset.index = i;
    tile.dataset.val = val;
    if(val === 0){
      tile.classList.add('empty');
      tile.textContent = '';
    } else {
      tile.textContent = '';
    }
    tile.addEventListener('click', onTileClick);
    tile.addEventListener('touchstart', onTileClick, {passive:true});
    puzzleEl.appendChild(tile);
  });
  setBackgroundOnTiles();
  updateMovables();
}

function updateMovables(){
  const emptyPos = tiles.indexOf(0);
  const {r:er, c:ec} = pos(emptyPos);
  document.querySelectorAll('.tile').forEach((tile,i)=>{
    tile.classList.remove('movable');
    const {r,c} = pos(i);
    const dist = Math.abs(er - r) + Math.abs(ec - c);
    if(dist === 1){
      tile.classList.add('movable');
    }
  });
}

function onTileClick(e){
  const target = e.currentTarget;
  const i = Number(target.dataset.index);
  attemptMove(i);
}

function attemptMove(i){
  const emptyIndex = tiles.indexOf(0);
  const {r:er, c:ec} = pos(emptyIndex);
  const {r,c} = pos(i);
  const dist = Math.abs(er - r) + Math.abs(ec - c);
  if(dist === 1){
    // swap
    [tiles[emptyIndex], tiles[i]] = [tiles[i], tiles[emptyIndex]];
    moves++;
    movesEl.textContent = moves;
    render();
    if(isSolved()){
      stopTimer();
      setTimeout(()=> alert(`You solved the Puzzle Box! Moves: ${moves}, Time: ${formatTime(seconds)}`), 150);
    }
  }
}

function isSolved(){
  for(let i=0;i<tiles.length;i++){
    if(tiles[i] !== i) return false;
  }
  return true;
}

function shuffle(steps=200){
  // random legal moves from solved state to ensure solvable
  createTiles();
  let empty = tiles.indexOf(0);
  const dirs = [{dr:-1,dc:0},{dr:1,dc:0},{dr:0,dc:-1},{dr:0,dc:1}];
  for(let s=0;s<steps;s++){
    const {r,c} = pos(empty);
    const possible = [];
    for(const d of dirs){
      const nr = r + d.dr, nc = c + d.dc;
      if(nr>=0 && nr<SIZE && nc>=0 && nc<SIZE){
        possible.push(idx(nr,nc));
      }
    }
    const pick = possible[Math.floor(Math.random()*possible.length)];
    [tiles[empty], tiles[pick]] = [tiles[pick], tiles[empty]];
    empty = pick;
  }
  moves = 0;
  movesEl.textContent = moves;
  startTimer();
  render();
}

function reset(){
  createTiles();
  moves = 0;
  movesEl.textContent = moves;
  stopTimer();
  timeEl.textContent = formatTime(0);
}

imageSelect.addEventListener('change', (e)=>{
  imageUrl = e.target.value;
  setBackgroundOnTiles();
});

shuffleBtn.addEventListener('click', ()=> shuffle(300));
resetBtn.addEventListener('click', reset);

// keyboard support: arrow keys move the empty tile by swapping with appropriate neighbor
window.addEventListener('keydown', (e)=>{
  const emptyIndex = tiles.indexOf(0);
  const {r,c} = pos(emptyIndex);
  let target = null;
  if(e.key === 'ArrowUp') target = idx(Math.min(SIZE-1, r+1), c); // move tile down into empty (empty goes up visually)
  if(e.key === 'ArrowDown') target = idx(Math.max(0, r-1), c);
  if(e.key === 'ArrowLeft') target = idx(r, Math.min(SIZE-1, c+1));
  if(e.key === 'ArrowRight') target = idx(r, Math.max(0, c-1));
  if(target !== null && target !== emptyIndex){
    attemptMove(target);
    e.preventDefault();
  }
});

// On first load
createTiles();

// responsive tile sizing recalculates background-size for crispness
function updateBackgroundSize(){
  const tile = document.querySelector('.tile');
  if(!tile) return;
  // background-size: (SIZE * 100)% both ways to map correctly for each tile
  document.querySelectorAll('.tile').forEach(t=>{
    t.style.backgroundSize = `${SIZE * 100}% ${SIZE * 100}%`;
  });
}
window.addEventListener('resize', updateBackgroundSize);
updateBackgroundSize();

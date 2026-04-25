const board = document.getElementById("board")
const info = document.getElementById("info")

let turn = 1
let grid

const dirs = [
[1,0],[-1,0],[0,1],[0,-1],
[1,1],[1,-1],[-1,1],[-1,-1]
]

function reset(){
grid = Array(8).fill().map(()=>Array(8).fill(0))

grid[3][3] = -1
grid[3][4] = 1
grid[4][3] = 1
grid[4][4] = -1

turn = 1
draw()
}

function draw(){

board.innerHTML=""

let black=0
let white=0

for(let y=0;y<8;y++){
for(let x=0;x<8;x++){

const cell=document.createElement("div")
cell.className="cell"

if(canPlace(x,y,turn)){
cell.classList.add("placeable")
}

cell.onclick=()=>playerMove(x,y)

if(grid[y][x]==1){
const s=document.createElement("div")
s.className="black"
cell.appendChild(s)
black++
}

if(grid[y][x]==-1){
const s=document.createElement("div")
s.className="white"
cell.appendChild(s)
white++
}

board.appendChild(cell)
}
}

info.innerHTML=
"黒(あなた):"+black+
" 白(CPU):"+white+
"<br>ターン:"+(turn==1?"あなた":"CPU")

checkGame()
}

function playerMove(x,y){
if(turn!=1)return
if(place(x,y,turn)){
turn=-1
draw()
setTimeout(cpuMove,400)
}
}

function cpuMove(){

let moves=[]

for(let y=0;y<8;y++){
for(let x=0;x<8;x++){
if(canPlace(x,y,-1)){
moves.push([x,y])
}
}
}

if(moves.length==0){
turn=1
draw()
return
}

let m = moves[Math.floor(Math.random()*moves.length)]
place(m[0],m[1],-1)

turn=1
draw()
}

function canPlace(x,y,t){
if(grid[y][x]!=0)return false

for(const d of dirs){

let nx=x+d[0]
let ny=y+d[1]
let found=false

while(
nx>=0&&nx<8&&
ny>=0&&ny<8&&
grid[ny][nx]==-t
){
found=true
nx+=d[0]
ny+=d[1]
}

if(
found &&
nx>=0&&nx<8&&
ny>=0&&ny<8&&
grid[ny][nx]==t
){
return true
}
}

return false
}

function place(x,y,t){

if(!canPlace(x,y,t))return false

for(const d of dirs){

let nx=x+d[0]
let ny=y+d[1]

let stones=[]

while(
nx>=0&&nx<8&&
ny>=0&&ny<8&&
grid[ny][nx]==-t
){
stones.push([nx,ny])
nx+=d[0]
ny+=d[1]
}

if(
nx>=0&&nx<8&&
ny>=0&&ny<8&&
grid[ny][nx]==t
){
for(const s of stones){
grid[s[1]][s[0]]=t
}
}
}

grid[y][x]=t
return true
}

function hasMove(t){
for(let y=0;y<8;y++){
for(let x=0;x<8;x++){
if(canPlace(x,y,t)) return true
}
}
return false
}

function checkGame(){

if(hasMove(1) || hasMove(-1)){

if(turn==1 && !hasMove(1)){
turn=-1
setTimeout(cpuMove,400)
}

if(turn==-1 && !hasMove(-1)){
turn=1
}

return
}

let black=0
let white=0

for(let y=0;y<8;y++){
for(let x=0;x<8;x++){
if(grid[y][x]==1)black++
if(grid[y][x]==-1)white++
}
}

setTimeout(()=>{
if(black>white) alert("あなたの勝ち")
else if(white>black) alert("CPUの勝ち")
else alert("引き分け")
},100)
}

reset()

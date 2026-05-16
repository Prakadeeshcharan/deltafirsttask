const container = document.querySelector('#container');
let headerElement = document.querySelector('#chnrxn');
headerElement.addEventListener('click',function(){
    location.reload();
})
container.classList.add("containerred");
for(let i = 1;i<=12;i++){
    for(let j=1;j<=6;j++){
        let div = document.createElement('div');
        div.classList.add('grids');
        div.id=`cell${i}${j}`;
        div.row=i;
        div.col=j;
        container.append(div);
    }
}
let caparr = [];
for(let i=1;i<=12;i++){
    caparr[i]=[];
}
let infoarr = [];
for(let i=1;i<=12;i++){
    infoarr[i]=[];
}
for(let i=1;i<=12;i++){
    for(let j=1;j<=6;j++){
        if(i===1||i===12){
            if(j==1||j==6){
                caparr[i][j]=2;
            }
            else{
                caparr[i][j]=3;
            }
        }
        else if(j==1||j==6){
            caparr[i][j]=3;
        }
        else{
            caparr[i][j]=4;
        }
    }
}
for(let i=1;i<=12;i++){
    for(let j=1;j<=6;j++){
        
        if(i==5&&j==4 || i==8&&j==3 ||i==12&&j==1){
            infoarr[i][j]={
                atoms:0,
                owner : "lightning"
            }
            let lightningImg = document.createElement("img");
            lightningImg.src="lightning.png"
            lightningImg.classList.add("lightning");
            document.getElementById(`cell${i}${j}`).append(lightningImg);
        }
        else if(i==1&&j==6 || i==3&&j==2 || i==10&&j==5){
            infoarr[i][j]={
                atoms:0,
                owner: "bomb"
            }
            let bombImg = document.createElement("img");
            bombImg.src="bombimage.png";
            bombImg.classList.add("bomb");
            document.getElementById(`cell${i}${j}`).append(bombImg);
        }
        else if(i==10&&j==2){
            infoarr[i][j]={
                atoms : 0,
                owner : "portal12"
            }
            let portalImg = document.createElement("img");
            portalImg.src = "portal1image.png";
            portalImg.classList.add("portal");
            document.getElementById(`cell${i}${j}`).append(portalImg);
        }
        else if(i==3&&j==5){
            infoarr[i][j]={
                atoms : 0,
                owner : "portal11"
            }
            let portalImg = document.createElement("img");
            portalImg.src = "portal1image.png";
            portalImg.classList.add("portal");
            document.getElementById(`cell${i}${j}`).append(portalImg);
        }
        else if(i==1&&j==1){
            infoarr[i][j]={
                atoms : 0,
                owner : "portal21"
            }
            let portalImg = document.createElement("img");
            portalImg.src = "portal2image.png";
            portalImg.classList.add("portal");
            document.getElementById(`cell${i}${j}`).append(portalImg);
        }
        else if(i==12&&j==6){
            infoarr[i][j]={
                atoms : 0,
                owner : "portal22"
            }
            let portalImg = document.createElement("img");
            portalImg.src = "portal2image.png";
            portalImg.classList.add("portal");
            document.getElementById(`cell${i}${j}`).append(portalImg);
        }
        else{
        infoarr[i][j]={
            atoms : 0,
            owner : null
        }
    }
    }
}

let lightningSound = new Audio("lightningSound.mp3");
let bombSound = new Audio("bombSound.mp3");
let portalSound = new Audio("portalSound.mp3"); 
let gameOverSound = new Audio("gameOverSound.wav");
function lightning(row,col){
    infoarr[row][col].owner=null;
    
for(let j=1;j<=6;j++){
eclick(row,j,"lightning");
}
explosionAudio.pause();
explosionAudio.currentTime=0;
lightningSound.currentTime=0;
lightningSound.play();
}

function bomb(row,col){
infoarr[row][col].owner=null;
for(let i=row-1;i<=row+1;i++){
    for(let j=col-1;j<=col+1;j++){
        if((i>=1&&i<=12) && (j>=1&&j<=6)){
            eclick(i,j,"bomb");
        }
    }
}
explosionAudio.pause();
explosionAudio.currentTime=0;
bombSound.currentTime=0;
bombSound.play();
}
function portal21(){
    let j = Math.random();
    if(j<0.4){
eclick(11,5,"portal21");
explosionAudio.pause();
explosionAudio.currentTime=0;
portalSound.currentTime=0;
portalSound.play();
    }

}
function portal22(){
    let j = Math.random();
    if(j<0.4){
eclick(2,2,"portal22");
explosionAudio.pause();
explosionAudio.currentTime=0;
portalSound.currentTime=0;
portalSound.play();
    }

}
function portal11(){
    let j = Math.random();
    if(j<0.4){
        explosionAudio.pause();
explosionAudio.currentTime=0;
portalSound.currentTime=0;
portalSound.play();
    let k = Math.random();
    if(k<0.5){
     eclick(10,1,"portal11");
    }
else{
eclick(10,3,"portal11");
}
    }
}
function portal12(){
    let j = Math.random();
    if(j<0.4){
explosionAudio.pause();
explosionAudio.currentTime=0;
portalSound.currentTime=0;
portalSound.play();
let k = Math.random();
    if(k<0.5){
eclick(3,4,"portal12");
    }
    else{
eclick(3,6,"portal12");
    }
    }
    
}
const allAnimations = ["placingAtoms", "explosion1", "eclick", "lightningAnimation", "bombAnimation","portalSend","portalReceive"];
function animate(element , animation){
    allAnimations.forEach(function(eachAnimation){
        element.classList.remove(eachAnimation);
    });
    element.style.animation= "none";
    element.offsetWidth;
    element.style.animation="";
    element.classList.add(animation);
}
let noOfMoves=0;
let currMove = noOfMoves;
let replay = false;
let moveHistory = [];
copyVisual(infoarr,null,null,null);
function copyVisual(arr,row,col,owner){
    let visualDisplay=[];
for(let i=1;i<=12;i++){
    visualDisplay[i]=[];
}
for(let i=1;i<=12;i++){
    for(let j=1;j<=6;j++){
        if((i==row&&j==col)){
            visualDisplay[i][j] = {
            atoms : arr[i][j].atoms,
            owner : arr[i][j].owner,
            clicked : true,
            whoClicked : owner
        }
        }
        else{
        visualDisplay[i][j] = {
            atoms : arr[i][j].atoms,
            owner : arr[i][j].owner,
            clicked : null,
            whoClicked : null
        }
    }
    }
}
moveHistory.push(visualDisplay);
}
function recreateVisual(n){
for(let i=1;i<=12;i++){
    for(let j=1;j<=6;j++){ 
        document.getElementById(`cell${i}${j}`).style.backgroundImage =
"linear-gradient(rgb(30, 184, 182),rgb(5, 81, 104))";
if(n+1<=noOfMoves){
        if(moveHistory[n+1][i][j].clicked===true){
            if(moveHistory[n+1][i][j].whoClicked=="red"){
                document.getElementById(`cell${i}${j}`).style.backgroundImage= "linear-gradient(rgb(106, 4, 4),rgb(26, 19, 19))";
            }
            else if(moveHistory[n+1][i][j].whoClicked=="blue"){
                document.getElementById(`cell${i}${j}`).style.backgroundImage= "linear-gradient(rgb(0,0,255),rgb(12, 12, 105))"
            }
            else if(moveHistory[n+1][i][j].whoClicked=="yellow"){
                document.getElementById(`cell${i}${j}`).style.backgroundImage= "linear-gradient(rgb(255, 251, 0),rgb(172, 170, 16))"
            }
            else if(moveHistory[n+1][i][j].whoClicked=="green"){
                document.getElementById(`cell${i}${j}`).style.backgroundImage= "linear-gradient(rgb(9, 235, 24),rgb(12, 118, 12))"
            }
        }
    }
        document.getElementById(`cell${i}${j}`).innerHTML="";
        if(moveHistory[n][i][j].owner=="lightning"){
            let lightningImg = document.createElement("img");
            lightningImg.src="lightning.png"
            lightningImg.classList.add("lightning");
            document.getElementById(`cell${i}${j}`).append(lightningImg);
        }
        else if(moveHistory[n][i][j].owner=="bomb"){
            let bombImg = document.createElement("img");
            bombImg.src="bombimage.png";
            bombImg.classList.add("bomb");
            document.getElementById(`cell${i}${j}`).append(bombImg);
        }
        else if(moveHistory[n][i][j].owner=="portal11" || moveHistory[n][i][j].owner=="portal12"){
            let portalImg = document.createElement("img");
            portalImg.src = "portal1image.png";
            portalImg.classList.add("portal");
            document.getElementById(`cell${i}${j}`).append(portalImg);
        }
        else if(moveHistory[n][i][j].owner=="portal21" || moveHistory[n][i][j].owner=="portal22"){
            let portalImg = document.createElement("img");
            portalImg.src = "portal2image.png";
            portalImg.classList.add("portal");
            document.getElementById(`cell${i}${j}`).append(portalImg);
        
    }
    else{
        if(moveHistory[n][i][j].atoms===1){
        let atom = document.createElement("div")
        if(moveHistory[n][i][j].owner==="red"){
            atom.classList.add("redAtom1")
        }
        else if(moveHistory[n][i][j].owner==="blue"){
            atom.classList.add("blueAtom1")
        }
        else if(moveHistory[n][i][j].owner==="yellow"){
            atom.classList.add("yellowAtom1")
        }
        else if(moveHistory[n][i][j].owner==="green"){
            atom.classList.add("greenAtom1")
        }
        
        document.getElementById(`cell${i}${j}`).append(atom);
    }
    else if (moveHistory[n][i][j].atoms===2){
        let atom1 = document.createElement("div");
        let atom2 = document.createElement("div");
        if(moveHistory[n][i][j].owner==="red"){
            atom1.classList.add("redAtomRight2");
            atom2.classList.add("redAtomLeft2");
        }
        else if(moveHistory[n][i][j].owner==="blue"){
         atom1.classList.add("blueAtomRight2");
            atom2.classList.add("blueAtomLeft2");
        }
        else if(moveHistory[n][i][j].owner==="yellow"){
         atom1.classList.add("yellowAtomRight2");
            atom2.classList.add("yellowAtomLeft2");
        }
        else if(moveHistory[n][i][j].owner==="green"){
         atom1.classList.add("greenAtomRight2");
            atom2.classList.add("greenAtomLeft2");
        }
        document.getElementById(`cell${i}${j}`).append(atom1);
        document.getElementById(`cell${i}${j}`).append(atom2);


    }
    else if(moveHistory[n][i][j].atoms===3){
        let atom1 = document.createElement("div");
        let atom2 = document.createElement("div");
        let atom3 = document.createElement("div");
        if(moveHistory[n][i][j].owner==="red"){
            atom1.classList.add("redAtomRight3");
            atom2.classList.add("redAtomLeft3");
            atom3.classList.add("redAtomTop3");
        }
        else if(moveHistory[n][i][j].owner==="blue"){
            atom1.classList.add("blueAtomRight3");
            atom2.classList.add("blueAtomLeft3");
            atom3.classList.add("blueAtomTop3");
        }
        else if(moveHistory[n][i][j].owner==="yellow"){
            atom1.classList.add("yellowAtomRight3");
            atom2.classList.add("yellowAtomLeft3");
            atom3.classList.add("yellowAtomTop3");
        }
        else if(moveHistory[n][i][j].owner==="green"){
            atom1.classList.add("greenAtomRight3");
            atom2.classList.add("greenAtomLeft3");
            atom3.classList.add("greenAtomTop3");
        }
        document.getElementById(`cell${i}${j}`).append(atom1);
        document.getElementById(`cell${i}${j}`).append(atom2);
        document.getElementById(`cell${i}${j}`).append(atom3);
    
        
    }

        }
    
    }
}
}
let noOfPlayers;

playerColor = ["red","blue","yellow","green"];
let players=[];
let playerIndex=0;
let info = document.getElementById("turnInfo");
const clickAudio = new Audio("dogwolf123-retro-zap-sound-01-474786.mp3");
const wrongClickAudio = new Audio("floraphonic-90s-game-ui-5-185098.mp3");
const explosionAudio = new Audio("universfield-epic-cinematic-explosion-454857.mp3");
function switchPlayer(){
    if(!end){
    playerIndex++;
    if(playerIndex>=noOfPlayers){
        playerIndex=0;
    }
    if(players[playerIndex].alive==false){
    switchPlayer();
    }
    else{
        currentPlayer=players[playerIndex];
    }
    playerTimer=15;
    container.classList.remove("containerred");
    container.classList.remove("containerblue");
    container.classList.remove("containeryellow");
    container.classList.remove("containergreen");
    container.classList.add(`container${currentPlayer.color}`);
    info.textContent=`${currentPlayer.color} Player's Turn`;
}
}

let redIndicator = document.getElementById("redPoints");
let blueIndicator = document.getElementById("bluePoints");
let yellowIndicator = document.getElementById("yellowPoints");
let greenIndicator = document.getElementById("greenPoints");
let yellowPointsIndicator = document.getElementById("yellowPointsIndicator");
let greenPointsIndicator = document.getElementById("greenPointsIndicator");
redIndicator.textContent=0;
blueIndicator.textContent=0;
yellowIndicator.textContent=0;
greenIndicator.textContent=0;
function firstclick(row,col){
    if(infoarr[row][col].owner===null){
    infoarr[row][col].atoms = caparr[row][col]-1;
    infoarr[row][col].owner=currentPlayer.color;
    currentPlayer.alive=true;
    clickAudio.currentTime=0;
    clickAudio.play();
    animate(document.getElementById(`cell${row}${col}`),"placingAtoms");
    if(infoarr[row][col].atoms===1){
        let atom = document.createElement("div")
        if(currentPlayer.color=="red"){
            atom.classList.add("redAtom1")
            redIndicator.textContent=Number(redIndicator.textContent)+infoarr[row][col].atoms;
            players[0].points+=infoarr[row][col].atoms;
        }
        else if(currentPlayer.color=="blue"){
            atom.classList.add("blueAtom1")
            blueIndicator.textContent=Number(blueIndicator.textContent)+infoarr[row][col].atoms;
            players[1].points+=infoarr[row][col].atoms;
        }
        else if(currentPlayer.color=="yellow"){
            atom.classList.add("yellowAtom1")
            yellowIndicator.textContent=Number(yellowIndicator.textContent)+infoarr[row][col].atoms;
            players[2].points+=infoarr[row][col].atoms;
        }
        else if(currentPlayer.color=="green"){
            atom.classList.add("greenAtom1")
            greenIndicator.textContent=Number(greenIndicator.textContent)+infoarr[row][col].atoms;
            players[3].points+=infoarr[row][col].atoms;
        }
        
        document.getElementById(`cell${row}${col}`).append(atom);
    }
    else if (infoarr[row][col].atoms===2){
        let atom1 = document.createElement("div");
        let atom2 = document.createElement("div");
        if(currentPlayer.color==="red"){
            atom1.classList.add("redAtomRight2");
            atom2.classList.add("redAtomLeft2");
            redIndicator.textContent=Number(redIndicator.textContent)+infoarr[row][col].atoms;
            players[0].points+=infoarr[row][col].atoms;
        }
        else if(currentPlayer.color==="blue"){
         atom1.classList.add("blueAtomRight2");
            atom2.classList.add("blueAtomLeft2");
           blueIndicator.textContent=Number(blueIndicator.textContent)+infoarr[row][col].atoms;
           players[1].points+=infoarr[row][col].atoms;
        }
        else if(currentPlayer.color==="yellow"){
         atom1.classList.add("yellowAtomRight2");
            atom2.classList.add("yellowAtomLeft2");
           yellowIndicator.textContent=Number(yellowIndicator.textContent)+infoarr[row][col].atoms;
           players[2].points+=infoarr[row][col].atoms;
        }
        else if(currentPlayer.color==="green"){
         atom1.classList.add("greenAtomRight2");
            atom2.classList.add("greenAtomLeft2");
           greenIndicator.textContent=Number(greenIndicator.textContent)+infoarr[row][col].atoms;
           players[3].points+=infoarr[row][col].atoms;
        }
        document.getElementById(`cell${row}${col}`).append(atom1);
        document.getElementById(`cell${row}${col}`).append(atom2);


    }
    else if(infoarr[row][col].atoms===3){
        let atom1 = document.createElement("div");
        let atom2 = document.createElement("div");
        let atom3 = document.createElement("div");
        if(currentPlayer.color==="red"){
            atom1.classList.add("redAtomRight3");
            atom2.classList.add("redAtomLeft3");
            atom3.classList.add("redAtomTop3");
            redIndicator.textContent=Number(redIndicator.textContent)+infoarr[row][col].atoms;
            players[0].points+=infoarr[row][col].atoms;
        }
        else if(currentPlayer.color==="blue"){
            atom1.classList.add("blueAtomRight3");
            atom2.classList.add("blueAtomLeft3");
            atom3.classList.add("blueAtomTop3");
            blueIndicator.textContent=Number(blueIndicator.textContent)+infoarr[row][col].atoms;
            players[1].points+=infoarr[row][col].atoms;
        }
        else if(currentPlayer.color==="yellow"){
            atom1.classList.add("yellowAtomRight3");
            atom2.classList.add("yellowAtomLeft3");
            atom3.classList.add("yellowAtomTop3");
            yellowIndicator.textContent=Number(yellowIndicator.textContent)+infoarr[row][col].atoms;
            players[2].points+=infoarr[row][col].atoms;
        }
        else if(currentPlayer.color==="green"){
            atom1.classList.add("greenAtomRight3");
            atom2.classList.add("greenAtomLeft3");
            atom3.classList.add("greenAtomTop3");
            greenIndicator.textContent=Number(greenIndicator.textContent)+infoarr[row][col].atoms;
            players[3].points+=infoarr[row][col].atoms;
        }
        document.getElementById(`cell${row}${col}`).append(atom1);
        document.getElementById(`cell${row}${col}`).append(atom2);
        document.getElementById(`cell${row}${col}`).append(atom3);
    
        
    }
    noOfMoves++;
    currMove++;
    copyVisual(infoarr,row,col,currentPlayer.color);
    switchPlayer();
    }
    else{
        wrongClickAudio.currentTime=0;
        wrongClickAudio.play();
         document.getElementById(`cell${row}${col}`).style.backgroundImage= "linear-gradient(rgb(106, 4, 4),rgb(26, 19, 19))";
        setTimeout(function(){
            document.getElementById(`cell${row}${col}`).style.backgroundImage="linear-gradient(rgb(30, 184, 182),rgb(5, 81, 104))";
            
        },1000)
        check--;
    }
}
function checkAliveAndWinner(){
for(let k=0;k<noOfPlayers;k++){
    let isAlive = false;
if(players[k].alive==false){
    continue;
}
else{
    for(let i=1;i<=12;i++){
        for(let j=1;j<=6;j++){
            if(infoarr[i][j].owner===players[k].color){
                       isAlive=true;
                       break;
            }
        }
    }
    if(isAlive==false){
        players[k].alive=false;
        noOfAlive--;
    }
}
}
let count = 0;
let x;
for(let k=0;k<noOfPlayers;k++){
    if(players[k].alive==false){
        count++;
    }
    else{
        x = k;
    }
}
if(count>=noOfPlayers-1){
        info.textContent=`${players[x].color} player has Won`;
        clearInterval(playerTimerInterval);
        clearInterval(gameTimerInterval);
        pauseResumeButton.remove();
        end=true;
        endButton.textContent="RESTART";
        endButton.classList.remove("end");
        endButton.classList.add("restart");
        container.classList.remove("containerred");
    container.classList.remove("containerblue");
    container.classList.remove("containeryellow");
    container.classList.remove("containergreen");
    container.classList.add(`container${players[x].color}`);
    if(playerTimer!=0){
    leaderboardDisplay();
    previousButton.remove();
    nextButton.remove();
    playbackButtons.forEach(function(button){
        button.style.display="inline-block";
    });
    currinfo=info.textContent;
    }
}

}
let wrongClick=0;
function click(row,col){
    if(infoarr[row][col].owner==currentPlayer.color){
    clickAudio.currentTime=0;
    clickAudio.play();
    infoarr[row][col].atoms++;
    document.getElementById(`cell${row}${col}`).innerHTML="";
    if(caparr[row][col]==infoarr[row][col].atoms){
        explode(row,col);
       
        
    }
    else{
        infoarr[row][col].owner=currentPlayer.color;
        animate(document.getElementById(`cell${row}${col}`),"placingAtoms");
        if (infoarr[row][col].atoms===2){
        let atom1 = document.createElement("div");
        let atom2 = document.createElement("div");
        if(currentPlayer.color==="red"){
            atom1.classList.add("redAtomRight2");
            atom2.classList.add("redAtomLeft2");
        }
        else if(currentPlayer.color==="blue"){
         atom1.classList.add("blueAtomRight2");
            atom2.classList.add("blueAtomLeft2");
        }
        else if(currentPlayer.color==="yellow"){
         atom1.classList.add("yellowAtomRight2");
            atom2.classList.add("yellowAtomLeft2");
        }
        else if(currentPlayer.color==="green"){
         atom1.classList.add("greenAtomRight2");
            atom2.classList.add("greenAtomLeft2");
        }
        document.getElementById(`cell${row}${col}`).append(atom1);
        document.getElementById(`cell${row}${col}`).append(atom2);


    }
    else if(infoarr[row][col].atoms===3){
        let atom1 = document.createElement("div");
        let atom2 = document.createElement("div");
        let atom3 = document.createElement("div");
        if(currentPlayer.color==="red"){
            atom1.classList.add("redAtomRight3");
            atom2.classList.add("redAtomLeft3");
            atom3.classList.add("redAtomTop3");
        }
        else if(currentPlayer.color==="blue"){
            atom1.classList.add("blueAtomRight3");
            atom2.classList.add("blueAtomLeft3");
            atom3.classList.add("blueAtomTop3");
        }
        else if(currentPlayer.color==="yellow"){
            atom1.classList.add("yellowAtomRight3");
            atom2.classList.add("yellowAtomLeft3");
            atom3.classList.add("yellowAtomTop3");
        }
        else if(currentPlayer.color==="green"){
            atom1.classList.add("greenAtomRight3");
            atom2.classList.add("greenAtomLeft3");
            atom3.classList.add("greenAtomTop3");
        }
        document.getElementById(`cell${row}${col}`).append(atom1);
        document.getElementById(`cell${row}${col}`).append(atom2);
        document.getElementById(`cell${row}${col}`).append(atom3);
    
        
    }
      if(currentPlayer.color==="red"){
        redIndicator.textContent=Number(redIndicator.textContent)+1;
        players[0].points+=1;
      }
      else if(currentPlayer.color==="blue"){
        blueIndicator.textContent=Number(blueIndicator.textContent)+1;
        players[1].points+=1;
      }
      else if(currentPlayer.color==="yellow"){
        yellowIndicator.textContent=Number(yellowIndicator.textContent)+1;
        players[2].points+=1;
      }
      else if(currentPlayer.color==="green"){
        greenIndicator.textContent=Number(greenIndicator.textContent)+1;
        players[3].points+=1;
      }
    }
    checkAliveAndWinner();
    noOfMoves++;
    currMove++;
    copyVisual(infoarr,row,col,currentPlayer.color);
    switchPlayer();
    wrongClick=0;
    }
    else{
        wrongClickAudio.currentTime=0;
        wrongClickAudio.play();
         wrongClick++;
        document.getElementById(`cell${row}${col}`).style.backgroundImage= "linear-gradient(rgb(106, 4, 4),rgb(26, 19, 19))";
        setTimeout(function(){
            document.getElementById(`cell${row}${col}`).style.backgroundImage="linear-gradient(rgb(30, 184, 182),rgb(5, 81, 104))";
            
        },1000)
        if(wrongClick>2){
    window.alert("Pls Press only the grids you own!");
    wrongClick=0;
}
    }
    
}

function explode(row,col){
    explosionAudio.currentTime=0;
    explosionAudio.play();
     infoarr[row][col].owner=null
     infoarr[row][col].atoms=0;
     document.getElementById(`cell${row}${col}`).innerHTML='';
     if(row+1<=12){
        eclick(row+1,col,null);
     }
     if(row-1>=1){
        eclick(row-1,col,null);
     }
     if(col+1<=6){
        eclick(row,col+1,null);
     }
     if(col-1>=1){
        eclick(row,col-1,null);
     }
     animate(document.getElementById(`cell${row}${col}`),"explosion1");
}
function eclick(row,col,powerup){
    if(infoarr[row][col].owner=="lightning"){
        lightning(row,col);
    }
    else if(infoarr[row][col].owner=="bomb"){
        bomb(row,col);
    }
    else if(infoarr[row][col].owner=="portal21"){
         portal21();
    }
    else if(infoarr[row][col].owner=="portal22"){
        portal22();
    }
    else if(infoarr[row][col].owner=="portal11"){
        portal11();
    }
    else if(infoarr[row][col].owner=="portal12"){
        portal12();
    }
    else {
    infoarr[row][col].owner = currentPlayer.color;
    infoarr[row][col].atoms++;
    if(currentPlayer.color==="red"){
        redIndicator.textContent=Number(redIndicator.textContent)+1;
        players[0].points+=1;
    }
    else if(currentPlayer.color==="blue"){
        blueIndicator.textContent=Number(blueIndicator.textContent)+1;
        players[1].points+=1;
    }
    else if(currentPlayer.color==="yellow"){
        yellowIndicator.textContent=Number(yellowIndicator.textContent)+1;
        players[2].points+=1;
    }
    else if(currentPlayer.color==="green"){
        greenIndicator.textContent=Number(greenIndicator.textContent)+1;
        players[3].points+=1;
    }


    document.getElementById(`cell${row}${col}`).innerHTML="";
    if(caparr[row][col]==infoarr[row][col].atoms){
        explode(row,col);
        return;
    }
    if(powerup=="lightning"){
    animate(document.getElementById(`cell${row}${col}`),"lightningAnimation");
}
else if(powerup=="bomb"){
    animate(document.getElementById(`cell${row}${col}`),"bombAnimation");
}
else if(powerup=="portal11"){
    animate(document.getElementById("cell35"),"portalSend");
    animate(document.getElementById("cell102"),"portalReceive");
}
else if(powerup=="portal12"){
    animate(document.getElementById("cell102"),"portalSend");
    animate(document.getElementById("cell35"),"portalReceive");
}
else if(powerup=="portal21"){
    animate(document.getElementById("cell11"),"portalSend");
    animate(document.getElementById("cell126"),"portalReceive");
}
else if(powerup=="portal22"){
    animate(document.getElementById("cell126"),"portalSend");
    animate(document.getElementById("cell11"),"portalReceive");
}
else{
    animate(document.getElementById(`cell${row}${col}`),"eclick");
}
    
    if(infoarr[row][col].atoms===1){
        let atom = document.createElement("div")
        if(currentPlayer.color==="red"){
            atom.classList.add("redAtom1")
        }
        else if(currentPlayer.color==="blue"){
            atom.classList.add("blueAtom1")
        }
        else if(currentPlayer.color==="yellow"){
            atom.classList.add("yellowAtom1")
        }
        else if(currentPlayer.color==="green"){
            atom.classList.add("greenAtom1")
        }
        
        document.getElementById(`cell${row}${col}`).append(atom);
    }
    else if (infoarr[row][col].atoms===2){
        let atom1 = document.createElement("div");
        let atom2 = document.createElement("div");
        if(currentPlayer.color==="red"){
            atom1.classList.add("redAtomRight2");
            atom2.classList.add("redAtomLeft2");
        }
        else if(currentPlayer.color==="blue"){
         atom1.classList.add("blueAtomRight2");
            atom2.classList.add("blueAtomLeft2");
        }
        else if(currentPlayer.color==="yellow"){
         atom1.classList.add("yellowAtomRight2");
            atom2.classList.add("yellowAtomLeft2");
        }
        else if(currentPlayer.color==="green"){
         atom1.classList.add("greenAtomRight2");
            atom2.classList.add("greenAtomLeft2");
        }
        document.getElementById(`cell${row}${col}`).append(atom1);
        document.getElementById(`cell${row}${col}`).append(atom2);


    }
    else if(infoarr[row][col].atoms===3){
        let atom1 = document.createElement("div");
        let atom2 = document.createElement("div");
        let atom3 = document.createElement("div");
        if(currentPlayer.color==="red"){
            atom1.classList.add("redAtomRight3");
            atom2.classList.add("redAtomLeft3");
            atom3.classList.add("redAtomTop3");
        }
        else if(currentPlayer.color==="blue"){
            atom1.classList.add("blueAtomRight3");
            atom2.classList.add("blueAtomLeft3");
            atom3.classList.add("blueAtomTop3");
        }
        else if(currentPlayer.color==="yellow"){
            atom1.classList.add("yellowAtomRight3");
            atom2.classList.add("yellowAtomLeft3");
            atom3.classList.add("yellowAtomTop3");
        }
        else if(currentPlayer.color==="green"){
            atom1.classList.add("greenAtomRight3");
            atom2.classList.add("greenAtomLeft3");
            atom3.classList.add("greenAtomTop3");
        }
        document.getElementById(`cell${row}${col}`).append(atom1);
        document.getElementById(`cell${row}${col}`).append(atom2);
        document.getElementById(`cell${row}${col}`).append(atom3);
    
        
    }
}
}


let check=0;
let gridElements = document.querySelectorAll(".grids");
function clickListener(){
if(replay){
    return;
}
if(paused){
     wrongClickAudio.currentTime=0;
        wrongClickAudio.play();
        wrongClick++;
        document.getElementById(`cell${this.row}${this.col}`).style.backgroundImage= "linear-gradient(rgb(106, 4, 4),rgb(26, 19, 19))";
       let currentGrid = this;
        setTimeout(function(){
            document.getElementById(`cell${currentGrid.row}${currentGrid.col}`).style.backgroundImage="linear-gradient(rgb(30, 184, 182),rgb(5, 81, 104))";
            
        },1000);
        if(wrongClick>2){
    window.alert("The Game is Paused");
    wrongClick=0;
        }
        return;
}
if(end){
     wrongClickAudio.currentTime=0;
        wrongClickAudio.play();
        wrongClick++;
        document.getElementById(`cell${this.row}${this.col}`).style.backgroundImage= "linear-gradient(rgb(106, 4, 4),rgb(26, 19, 19))";
       let currentGrid = this;
        setTimeout(function(){
            document.getElementById(`cell${currentGrid.row}${currentGrid.col}`).style.backgroundImage="linear-gradient(rgb(30, 184, 182),rgb(5, 81, 104))";
            
        },1000);
        if(wrongClick>2){
    window.alert("The Game has Ended");
    wrongClick=0;
        }
        return;
}

if(check>=noOfPlayers){
            click(this.row,this.col);
        }
        else{
            firstclick(this.row,this.col);
            check++;
        }
if(check===1){
    TimerStart();
}
}

let gameTimer;
let playerTimer = 15;
let gameTimerInfo = document.getElementById("gameTimer");
let playerTimerInfo = document.getElementById("playerTimer");
let gameTimerInterval;
let playerTimerInterval;
function TimerStart(){  
    gameTimerInterval = setInterval(gameTimerIntervalFunction,1000);
    playerTimerInterval = setInterval(playerTimerIntervalFunction,1000);
}
function gameTimerIntervalFunction(){
   printGameTimer(gameTimer);
   announceWinner1();
   gameTimer--;
}
function printGameTimer(){
    if(gameTimer<=30){
        gameTimerInfo.classList.add("makeItRed");
    }
    else{
        gameTimerInfo.classList.remove("makeItRed");
    }
let minutes = Math.floor(gameTimer/60);
let seconds = gameTimer%60;
if(seconds<10){
gameTimerInfo.textContent=`0${minutes}:0${seconds}`;
}
else{
    gameTimerInfo.textContent=`0${minutes}:${seconds}`;
}

}
function announceWinner1(){
if(gameTimer==0){
    gameTimerInfo.textContent="0:00";
    let max = players[0].points;
    let maxArray = [players[0].color];
    for(let i=1;i<noOfPlayers;i++){
        if(players[i].points>max && players[i].alive==true){
            maxArray.pop();
            maxArray.push(players[i].color);
        }
        else if(players[i].points==max && players[i].alive==true){
            maxArray.push(players[i].color);
        }
    }
    if(maxArray.length==1){
        info.textContent=`${maxArray[0]} Player has won`;
    }
    else if(maxArray.length==2){
        info.textContent=`${maxArray[0]} and ${maxArray[1]} has won`;
    }
    else if(maxArray.length==3){
        info.textContent=`${maxArray[0]},${maxArray[1]} and ${maxArray[2]} has won`;
    }
    else if(maxArray.length==4){
        info.textContent="The game is a Tie";
    }

    clearInterval(gameTimerInterval);
    clearInterval(playerTimerInterval);
    end=true;
    endButton.textContent="RESTART";
    endButton.classList.remove("end");
    endButton.classList.add("restart");
    pauseResumeButton.remove();
    leaderboardDisplay();
    previousButton.remove();
    nextButton.remove();
    playbackButtons.forEach(function(button){
        button.style.display="inline-block";
    });
    currinfo=info.textContent;
}
}


function playerTimerIntervalFunction(){
   printPlayerTimer();
   if(playerTimer==0){
        playerTimerInfo.textContent="0:00"
        currentPlayer.alive=false;
        checkAliveAndWinner();
        if(!end){
            for(let i=1;i<=12;i++){
                for(let j=1;j<=6;j++){
                    if(infoarr[i][j].owner==currentPlayer.color){
                        document.getElementById(`cell${i}${j}`).innerHTML="";
                        infoarr[i][j].owner=null;
                        infoarr[i][j].atoms=0;
                    }
                }
            }
            switchPlayer();
            return;
        }
        else{
             for(let i=1;i<=12;i++){
                for(let j=1;j<=6;j++){
                    if(infoarr[i][j].owner==currentPlayer.color){
                        document.getElementById(`cell${i}${j}`).innerHTML="";
                        infoarr[i][j].owner=null;
                        infoarr[i][j].atoms=0;
                    }
                }
            }
            
        }
    }
   playerTimer--;
} 
function printPlayerTimer(){
if(playerTimer<=5){
        playerTimerInfo.classList.add("makeItRed");
    }
    else{
        playerTimerInfo.classList.remove("makeItRed");
    }
let seconds = playerTimer%60;
if(seconds<10){
playerTimerInfo.textContent=`0:0${seconds}`;
}
else{
    playerTimerInfo.textContent=`0:${seconds}`;
}

}
let currinfo="";
let paused = false;
const pauseResumeButton = document.getElementById("pauseResume");
const endButton = document.getElementById("end");
endButton.classList.add("end");
let end = false;
let noOfAlive;

const overlay = document.getElementById("overlay");
let twoPlayerButton = document.getElementById("twoplayer");
let threePlayerButton = document.getElementById("threeplayer");
let fourPlayerButton = document.getElementById("fourplayer");
twoPlayerButton.addEventListener("click",()=>{
    overlay.style.display="none";
    init(2,180);
});
threePlayerButton.addEventListener("click",()=>{
    overlay.style.display="none";
    init(3,240);
});
fourPlayerButton.addEventListener("click",()=>{
    overlay.style.display="none";
    init(4,360);
});
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");
let currentPlayer;
function leaderboardDisplay(){
let pointsArray= [];
    for(let i=0;i<noOfPlayers;i++){
         pointsArray.push(players[i]);
    }
pointsArray.sort((a,b)=>b.points-a.points);
for(let i=0;i<noOfPlayers;i++){
    if(i==0){
        document.getElementById("goldName").textContent=pointsArray[i].color;
        document.getElementById("goldPoints").textContent=pointsArray[i].points;
    }
    else if(i==1){
document.getElementById("silverName").textContent=pointsArray[i].color;
document.getElementById("silverPoints").textContent=pointsArray[i].points;
    }
    else if(i==2){
        document.getElementById("bronzeName").textContent=pointsArray[i].color;
        document.getElementById("bronzePoints").textContent=pointsArray[i].points;
    }
    else if(i==3){
        document.getElementById("loserName").textContent=pointsArray[i].color;
        document.getElementById("loserPoints").textContent=pointsArray[i].points;
    }
}
document.getElementById("leaderboardOverlay").style.display="flex";
}
const playPlayback = document.getElementById("playPlayback");
const pausePlayback = document.getElementById("pausePlayback");
const prevPlayback = document.getElementById("prevPlayback");
const nextPlayback = document.getElementById("nextPlayback");
const speedPlayback = document.getElementById("speedPlayback");
let playbackButtons = document.querySelectorAll(".playbackButtons");
let playbackInterval;
let playbackMove=0;
let playback = false;
let playbackEnd = false;
function playbackFunction(){
if(playbackMove>noOfMoves){
    playbackEnd =true;
    playback=false;
    info.textContent=currinfo;
    clearInterval(playbackInterval);
    playbackMove=0;
    return;
}
if(playbackEnd==false){
playback=true;
info.textContent="Replay Mode";
recreateVisual(playbackMove);
playbackMove++;
}
else{
    playbackEnd=false;
    playbackFunction();
}
}
function playbackIntervalFunction(){
if(speedPlayback.textContent=="1x"){
playbackInterval=setInterval(playbackFunction, 700);
}
else{
    playbackInterval=setInterval(playbackFunction, 350);
}

}
function init(n,t){
noOfPlayers=n;
noOfAlive= noOfPlayers;
gameTimer=t;
if(t==240){
    gameTimerInfo.textContent="04:00";
}
else if(t==360){
    gameTimerInfo.textContent="06:00";
}
for(let i=0;i<noOfPlayers;i++){
let player={
    name : `player${i}`,
    color : playerColor[i],
    alive : true ,
    points : 0
}
players.push(player);
}
currentPlayer = players[playerIndex];
if(noOfPlayers==2){
    yellowPointsIndicator.remove();
    greenPointsIndicator.remove();
    document.getElementById("bronze").remove();
    document.getElementById("loser").remove();
}
else if(noOfPlayers==3){
    greenPointsIndicator.remove();
    document.getElementById("loser").remove();
}
gridElements.forEach(function(grid){
    grid.addEventListener("click",clickListener);
})
pauseResumeButton.addEventListener("click",()=>{
    if(replay){
        return;
    }
    if(paused===false){
    paused=true;
    currinfo = info.textContent;
    clearInterval(playerTimerInterval);
    clearInterval(gameTimerInterval);
    info.textContent="Game is Paused";
    pauseResumeButton.textContent="RESUME";
}  
     else{
     paused=false;
     gameTimerInterval=setInterval(gameTimerIntervalFunction,1000);
     playerTimerInterval=setInterval(playerTimerIntervalFunction,1000);
     pauseResumeButton.textContent="PAUSE";
     info.textContent = currinfo;
    }
});
endButton.addEventListener("click",()=>{
    if(replay && !end){
        return;
    }
    if(!end){
    let max = players[0].points;
    let maxArray = [players[0].color];
    for(let i=1;i<noOfPlayers;i++){
        if(players[i].points>max && players[i].alive==true){
            maxArray=[];
            maxArray.push(players[i].color);
            max=players[i].points;
        }
        else if(players[i].points==max && players[i].alive==true){
            maxArray.push(players[i].color);
        }
    }
    if(maxArray.length==1){
        info.textContent=`${maxArray[0]} Player has won`;
    }
    else if(maxArray.length==2){
        info.textContent=`${maxArray[0]} and ${maxArray[1]} has won`;
    }
    else if(maxArray.length==3){
        info.textContent=`${maxArray[0]},${maxArray[1]} and ${maxArray[2]} has won`;
    }
    else if(maxArray.length==4){
        info.textContent="The game is a Tie";
    }

    clearInterval(gameTimerInterval);
    clearInterval(playerTimerInterval);
    end=true;
    endButton.textContent="RESTART";
    endButton.classList.remove("end");
    endButton.classList.add("restart");
    pauseResumeButton.remove();
    leaderboardDisplay();
    previousButton.remove();
    nextButton.remove();
    playbackButtons.forEach(function(button){
        button.style.display="inline-block";
    });
    currinfo=info.textContent;

}
else{
location.reload()
}
}); 
previousButton.addEventListener("click",()=>{
    if(currMove>0){
    replay=true;
    currMove--;
    recreateVisual(currMove);
    clearInterval(gameTimerInterval);
    clearInterval(playerTimerInterval);
    }
})
nextButton.addEventListener("click",()=>{
if(currMove<noOfMoves){
currMove++;
if(currMove==noOfMoves){
    replay=false;
    if(!end){
    gameTimerInterval=setInterval(gameTimerIntervalFunction,1000);
    playerTimerInterval=setInterval(playerTimerIntervalFunction,1000);
}   for(let i=1;i<=12;i++){
    for(let j=1;j<=6;j++){ 
        document.getElementById(`cell${i}${j}`).style.backgroundImage =
"linear-gradient(rgb(30, 184, 182),rgb(5, 81, 104))";
    }
}
}
recreateVisual(currMove);
}
})

document.getElementById("leaderboardClose").addEventListener("click",()=>{
    document.getElementById("leaderboardOverlay").style.display="none";
})
playPlayback.addEventListener("click",()=>{
    if(!playback){
    playbackIntervalFunction();
    }
    
})
pausePlayback.addEventListener("click",()=>{
    if(playback){
        playback = false;
        info.textContent="Replay Paused";
        clearInterval(playbackInterval);
    }
})
prevPlayback.addEventListener("click",()=>{
    clearInterval(playbackInterval);
    if(playbackMove==0 && !playback && !playbackEnd){
        playbackMove=noOfMoves;
    }
    if(playback){
if(playbackMove>0){
        playback=false;
        playbackMove-=2;
        recreateVisual(playbackMove);    
    }
    }
    else{
         if(playbackMove>0){
        playback=false;
        playbackMove--;
        recreateVisual(playbackMove);
         }
        else if(playbackEnd==true){
            playback = true;
            playbackEnd=false;
            playbackMove=noOfMoves;
            playbackMove--;
            recreateVisual(playbackMove);
        }
    }
    
     
})
nextPlayback.addEventListener("click",()=>{
    clearInterval(playbackInterval);
    if(playback){
        if(playbackMove<noOfMoves){
            playback = false;
            playbackMove++;
            recreateVisual(playbackMove);
        }
    }
    else{  
        if(playbackMove<noOfMoves){
            playback=false;
            playbackMove++;
            recreateVisual(playbackMove);
        }
        else if(playbackMove==noOfMoves){
                playback =false;
                info.textContent=currinfo;
                playbackMove=0;
            }
  
        
    }
})
speedPlayback.addEventListener("click",()=>{
    if(playback){
if(speedPlayback.textContent=="1x"){
speedPlayback.textContent="2x";
clearInterval(playbackInterval);
playbackInterval = setInterval(playbackFunction,350);
}
else {
    speedPlayback.textContent="1x";
    clearInterval(playbackInterval);
    playbackInterval = setInterval(playbackFunction,700);
}
    }



})

}
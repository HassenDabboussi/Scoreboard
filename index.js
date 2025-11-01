let homeScoreEl = document.getElementById("home-score");
let guestScoreEl = document.getElementById("guest-score");
let leadingEl = document.getElementById("leader");
let scoreHome = 0;
let scoreGuest = 0;

function add1PointHome(){
    scoreHome += 1;
    homeScoreEl.textContent = scoreHome;
}

function add2PointHome(){
    scoreHome += 2;
    homeScoreEl.textContent = scoreHome;
}

function add3PointHome(){
    scoreHome += 3;
    homeScoreEl.textContent = scoreHome;
}

function add1PointGuest(){
    scoreGuest += 1;
    guestScoreEl.textContent = scoreGuest;
}

function add2PointGuest(){
    scoreGuest += 2;
    guestScoreEl.textContent = scoreGuest;
}

function add3PointGuest(){
    scoreGuest += 3;
    guestScoreEl.textContent = scoreGuest;
}

function newGame(){
    scoreGuest = 0;
    scoreHome = 0;
    homeScoreEl.textContent = scoreHome;
    guestScoreEl.textContent = scoreGuest;
}


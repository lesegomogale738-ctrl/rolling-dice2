
// dice face emojis from 1 to 10
var dices = [
    '&#9856;',
    '&#9857;',
    '&#9858;',
    '&#9859;',
    '&#9860;',
    '&#9861;',
];

// Variables
var stopped = true;
var t;
var dice; 

//function to change the dice randomly
function change() {
    var random = Math.floor(Math.random() * 6);

    dice.innerHTML = dices[random];
}

//function to start and stop the dice 
function stopStart() {

    if (stopped) {

        stopped = false;

        // Change dice every 100 miliseconds
        t = setInterval(change, 100);

    } else {

        clearInterval(t);

        stopped = true;
    }
}

// Run when the page loads
window.onload = function() {

    dice = document.getElementById("dice");

    // Display a random dice face initially
    change();
};
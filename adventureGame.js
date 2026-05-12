const readline = require("readline-sync");
let playerName = "";
let playerHealth = 100;
let playerGold = 20;
let playerLocation = "village";
let gameRunning = true;
let plaryerInventory = [];

/*
Adventure Game
This game will be a text-based adventure game where the player will be able to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change based on their decisions.
*/

// Title of the game
console.log("Welcome to the Adventure Game!");

//Welcome message
console.log("Prepare yourself for an epic journey!");

// Ask for player's name, and store it in playerName variable
playerName = readline.question("What is your name, adventurer? ");
console.log(`Welcome, ${playerName}! Your adventure begins now.`);
console.log(`You have ${playerGold} gold.`);

// Main game loop
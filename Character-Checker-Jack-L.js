const input = require('readline-sync');
let userIndexWord = input.question("Pick a word, any word!:");
let userIndexLength = userIndexWord.length;
let charIndexNum = input.question("Pick a number 0-" + (userIndexLength - 1) + ":");
console.log("Your character index is:" + userIndexWord[charIndexNum]);
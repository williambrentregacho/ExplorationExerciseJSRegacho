// Prompts for two numbers
var num1 = Number(prompt("Enter the first number:"));
var num2 = Number(prompt("Enter the second number:"));

// Perform calculations and prepares output
var output = "Your numbers are " + num1 + " and " + num2 + "." + "<br>";
output += num1 + "^" + num2 + " is " + Math.pow(num1, num2) + "<br>";
output += "round() of " + num1 + " / " + num2 + " is " + Math.round(num1 / num2) + "." + "<br>";
output += "ceil() of " + num1 + " / " + num2 + " is " + Math.ceil(num1 / num2) + "." + "<br>";
output += "floor() of " + num1 + " / " + num2 + " is " + Math.floor(num1 / num2) + ".";

document.getElementById("output").innerHTML = output;

// String for letter search
var str = "holiday";

// Function to check if letter exists
function checkLetter() {
    var letter = prompt("Enter a letter:");
    var position = str.indexOf(letter);
    
    if (position !== -1) {
        var output = letter + " is the " + (position + 1) + " letter of the mystery word, which is composed of " + str.length + " letters!";
        document.getElementById("letterOutput").innerHTML = output;
    } else {
        document.getElementById("letterOutput").innerHTML = letter + " does not exist in the mystery word.";
    }
}

// Function to say name in uppercase
function sayMyName() {
    var name = prompt("What is your name?");
    document.getElementById("nameOutput").innerHTML = "Your name is " + name.toUpperCase() + ".";
}
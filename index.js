function createGreeting() {

let username = document.getElementById("nameInput").value;

let magicword = document.getElementById("magicWordInput").value;

let special = "Hello " + username + ", I hope you have a " + magicword + " kind of day!";


document.getElementById("greetingOutput").innerHTML = special;

alert(special);
}
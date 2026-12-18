var words = ["APPLE", "BREAD", "CHAIR", "DANCE", "EARTH", "FLAME", "GRAPE", "HOUSE", "JUICE", "LIGHT",
  "MANGO", "NIGHT", "OCEAN", "PHONE", "QUEEN", "RIVER", "SMILE", "TIGER", "WATER", "ZEBRA",
  "CLOCK", "PLANT", "SUGAR", "TRAIN", "BEACH", "MONEY", "STORE", "PRICE", "SHIRT", "WATCH"];

var keyRows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
var order = { gray: 1, yellow: 2, green: 3 };

var word = "";
var row = 0;
var col = 0;
var over = false;
var tiles = [];

function get(id) {
  return document.getElementById(id);
}

function say(text) {
  get("msg").innerText = text;
}

function buildKeyboard() {
  var html = "";
  for (var r = 0; r < keyRows.length; r++) {
    html += "<div class='krow'>";
    if (r == 2) html += "<button class='key' onclick='enter()'>ENTER</button>";
    for (var i = 0; i < keyRows[r].length; i++) {
      var letter = keyRows[r][i];
      html += "<button class='key' id='key-" + letter + "' onclick='press(\"" + letter + "\")'>" + letter + "</button>";
    }
    if (r == 2) html += "<button class='key' onclick='back()'>DEL</button>";
    html += "</div>";
  }
  get("keyboard").innerHTML = html;
}

function start() {
  word = words[Math.floor(Math.random() * words.length)];
  row = 0;
  col = 0;
  over = false;
  say("");

  var html = "";
  for (var r = 0; r < 6; r++) {
    html += "<div class='row'>";
    for (var c = 0; c < 5; c++) html += "<div class='tile'></div>";
    html += "</div>";
  }
  get("board").innerHTML = html;
  tiles = get("board").querySelectorAll(".tile");
  buildKeyboard();
}

function press(letter) {
  if (over || col == 5) return;
  tiles[row * 5 + col].innerText = letter;
  col++;
}

function back() {
  if (over || col == 0) return;
  col--;
  tiles[row * 5 + col].innerText = "";
}

function colorKey(letter, color) {
  var key = get("key-" + letter);
  var now = Number(key.getAttribute("data-level")) || 0;
  if (order[color] > now) {
    key.className = "key " + color;
    key.setAttribute("data-level", order[color]);
  }
}

function enter() {
  if (over) return;
  if (col < 5) {
    say("Not enough letters");
    return;
  }

  var guess = "";
  for (var i = 0; i < 5; i++) guess += tiles[row * 5 + i].innerText;

  var result = ["gray", "gray", "gray", "gray", "gray"];
  var left = word.split("");

  for (var a = 0; a < 5; a++) {
    if (guess[a] == word[a]) {
      result[a] = "green";
      left[a] = null;
    }
  }
  for (var b = 0; b < 5; b++) {
    if (result[b] == "green") continue;
    var k = left.indexOf(guess[b]);
    if (k >= 0) {
      result[b] = "yellow";
      left[k] = null;
    }
  }
  for (var c = 0; c < 5; c++) {
    tiles[row * 5 + c].className = "tile " + result[c];
    colorKey(guess[c], result[c]);
  }

  if (guess == word) {
    say("You got it!");
    over = true;
  } else if (row == 5) {
    say("The word was " + word);
    over = true;
  } else {
    row++;
    col = 0;
    say("");
  }
}

document.addEventListener("keydown", function (e) {
  if (e.key == "Enter") enter();
  else if (e.key == "Backspace") back();
  else if (/^[a-zA-Z]$/.test(e.key)) press(e.key.toUpperCase());
});

start();

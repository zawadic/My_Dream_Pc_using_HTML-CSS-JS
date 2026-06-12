let powerOn = false;

const screen = document.getElementById("screen");
const led = document.getElementById("led");
const keyboard = document.getElementById("keyboard");

/* cleaner keyboard layout */
const keys = [
  "Q","W","E","R","T","Y","U","I","O","P",
  "A","S","D","F","G","H","J","K","L",
  "Z","X","C","V","B","N","M",
  "1","2","3","4","5","6","7","8","9","0",
  "SPACE","DEL","ENTER"
];

keys.forEach(k => {
  const key = document.createElement("div");
  key.className = "key";
  key.innerText = k;

  key.onclick = () => {
    if (!powerOn) return;

    if (k === "DEL") {
      screen.innerText = screen.innerText.slice(0, -1);
    }
    else if (k === "ENTER") {
      screen.innerText += "\n";
    }
    else if (k === "SPACE") {
      screen.innerText += " ";
    }
    else {
      screen.innerText += k;
    }
  };

  keyboard.appendChild(key);
});

/* POWER */
function powerToggle() {
  powerOn = !powerOn;

  if (powerOn) {
    screen.innerText = "Booting system...\nLoading Dream OS...\n";
    led.style.background = "lime";
    led.style.boxShadow = "0 0 12px lime";
  } else {
    screen.innerText = "SYSTEM OFF";
    led.style.background = "red";
    led.style.boxShadow = "0 0 10px red";
  }
}

/* RESTART */
function restartPC() {
  if (!powerOn) return;

  screen.innerText = "Restarting system...\n";

  setTimeout(() => {
    screen.innerText = "Dream OS Ready ✔\n";
  }, 1200);
}

/* MOUSE */
function mouseClick() {
  if (!powerOn) return;
  screen.innerText += "\nMouse input detected ✔";
}
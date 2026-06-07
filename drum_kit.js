//supported: clap, hihat, kick, openhat, boom, ride, snare, tom, tink
const key_map = new Map([
  [65, "clap"], //A
  [83, "tom"], //S
  [68, "snare"], //D
  [70, "kick"], //F
  [71, "boom"], //G
  [72, "hihat"], //H
  [74, "openhat"], //J
  [75, "ride"], //K
  [76, "tink"], //L
]);

key_map.forEach((value, key, map) => {
  document.getElementById(`key_${key}`).innerHTML = value;
});

let playSound = function (e) {
  const audio = document.querySelector(
    `audio[data-key="${key_map.get(e.keyCode)}"]`,
  );
  const key = document.querySelector(`div.key[data-key="${e.keyCode}"]`);
  if (!audio) {
    alert("The audio file associated with this could not be found");
    return;
  }
  audio.currentTime = 0; //rewind to the start
  audio.play();
  key.classList.add("playing");
};
let playSoundClick = function (e) {
  const key = e.currentTarget;

  const audio = document.querySelector(
    `audio[data-key="${key_map.get(Number(key.dataset.key))}"]`,
  );

  if (!audio) {
    alert("The audio file associated with this could not be found");
    return;
  }

  audio.currentTime = 0;
  audio.play();

  key.classList.add("playing");
};

let removeTransition = function (e) {
  if (e.propertyName !== "box-shadow") return;
  this.classList.remove("playing");
};

const keys = document.querySelectorAll("div.key");
keys.forEach((key) => key.addEventListener("transitionend", removeTransition));
const keyDivs = document.querySelectorAll(".keys .key");
keyDivs.forEach((keyDiv) => {
  keyDiv.addEventListener("click", playSoundClick);
});
window.addEventListener("keydown", playSound);

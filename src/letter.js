// Keep words together while animating their letters individually.
var textWrapper = document.querySelector('.ml11 .letters');
textWrapper.innerHTML = textWrapper.textContent.split(/(\s+)/).map(function (word) {
  if (/^\s+$/.test(word)) return word;
  return "<span class='word'>" + word.replace(/([^\x00-\x80]|\w)/g, "<span class='letter'>$&</span>") + "</span>";
}).join("");

var revealDuration = 600 + document.querySelectorAll('.ml11 .letter').length * 34;

anime.timeline({loop: true})
  .add({
    targets: '.ml11 .line',
    scaleY: [0,1],
    opacity: [0.5,1],
    easing: "easeOutExpo",
    duration: 700
  })
  .add({
    targets: '.ml11 .line',
    translateX: [0, document.querySelector('.ml11 .letters').getBoundingClientRect().width + 30],
    easing: "easeOutExpo",
    duration: revealDuration,
    delay: 100
  }).add({
    targets: '.ml11 .letter',
    opacity: [0,1],
    easing: "easeOutExpo",
    duration: 600,
    offset: `-=${revealDuration + 75}`,
    delay: (el, i) => 34 * (i+1)
  }).add({
    targets: '.ml11',
    opacity: 0,
    duration: 1000,
    easing: "easeOutExpo",
    delay: 1000
  });
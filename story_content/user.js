window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script9 = function()
{
  const logoLarge = object("6WDMYr16lyg");

const header = object("6PZM09DoHVJ");
const picture = object("6jw4BzCORLJ");



const tl = gsap.timeline();

// Header
tl.to(header, {
    duration: 0.6,
    x: 410,
    y: 8,
    opacity: 0,
    ease: "power2.inOut"
}, 0);

// Large logo moves and fades
tl.to(logoLarge, {
    duration: 0.6,
    x: 0,
    y: 11,
    opacity: 0,
    ease: "power2.inOut"
}, 0);


// Picture fades
tl.to(picture, {
    duration: 1,
    opacity: 0,
    ease: "power2.out",
    onComplete: () => {
        picture.visible = false;
    }
}, "+=0.2");
}

window.Script10 = function()
{
  

// Storyline JS API
// On timeline start:
// 1) Animate 'header 1' in a straight line to x=410, y=8.
// 2) After the header finishes, shrink 'text 1', 'text 2', and 'button 1' more slowly.

const header1 = object('6MHSV6JVpho'); // header 1

const text1 = object('5xCnw64hQ0i');
const text2 = object('6LBbsG71Olz');
const button1 = object('6aAgFYqI8vh');

const TARGET_X = 410;
const TARGET_Y = 8;

// Timing
const HEADER_DURATION_MS = 700;
const SHRINK_DURATION_MS = 1200; // slower shrink

// Shrink targets (percent scale)
const END_SCALE = 0; // shrink away

let removeLoop;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

removeLoop = update(time => {
  if (removeLoop.startTime == null) {
    removeLoop.startTime = time;

    // capture start positions
    removeLoop.fromX = header1.x;
    removeLoop.fromY = header1.y;

    // capture start scales
    removeLoop.shrinkItems = [text1, text2, button1].map(o => ({
      obj: o,
      fromScaleX: o.scaleX,
      fromScaleY: o.scaleY
    }));
  }

  const elapsed = time - removeLoop.startTime;

  // --- Phase 1: header move (linear) ---
  const tHeader = clamp01(elapsed / HEADER_DURATION_MS);
  header1.x = removeLoop.fromX + (TARGET_X - removeLoop.fromX) * tHeader;
  header1.y = removeLoop.fromY + (TARGET_Y - removeLoop.fromY) * tHeader;

  // --- Phase 2: shrink after header finishes ---
  if (elapsed >= HEADER_DURATION_MS) {
    const shrinkElapsed = elapsed - HEADER_DURATION_MS;
    const tShrink = clamp01(shrinkElapsed / SHRINK_DURATION_MS);

    removeLoop.shrinkItems.forEach(item => {
      item.obj.scaleX = item.fromScaleX + (END_SCALE - item.fromScaleX) * tShrink;
      item.obj.scaleY = item.fromScaleY + (END_SCALE - item.fromScaleY) * tShrink;
    });

    // Finish everything once shrink completes
    if (tShrink >= 1) {
      header1.x = TARGET_X;
      header1.y = TARGET_Y;

      removeLoop.shrinkItems.forEach(item => {
        item.obj.scaleX = END_SCALE;
        item.obj.scaleY = END_SCALE;
      });

      const stop = removeLoop;
      removeLoop = null;
      stop();
    }
  }
});

}

};

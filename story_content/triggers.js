function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6Mm3vqcmlw1":
        Script1();
        break;
      case "6PXjG9aOFZI":
        Script2();
        break;
      case "5sOS7bFoABa":
        Script3();
        break;
      case "6O5Zyf9RuQF":
        Script4();
        break;
      case "6jhlUkwhMSl":
        Script5();
        break;
      case "5ycI2sUqzgS":
        Script6();
        break;
      case "5fqUseC1kIN":
        Script7();
        break;
      case "68s75ZySrSA":
        Script8();
        break;
      case "6qT88NrMY5s":
        Script9();
        break;
      case "5bEqcJ9TgdJ":
        Script10();
        break;
  }
}

window.InitExecuteScripts = function()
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
window.Script1 = function()
{
  const target = object('6WVk43qVNXe');
const duration = 100;
const easing = 'ease-out';
const id = '6Fzf1XRV0cC';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('6WVk43qVNXe');
const duration = 100;
const easing = 'ease-out';
const id = '5pgnXfc8ohh';
const shrinkAmount = 0.3;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('6m6X7t7WrrU');
const duration = 100;
const easing = 'ease-out';
const id = '6Fzf1XRV0cC';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('6m6X7t7WrrU');
const duration = 100;
const easing = 'ease-out';
const id = '5pgnXfc8ohh';
const shrinkAmount = 0.3;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  const target = object('6C1XMrex49I');
const duration = 100;
const easing = 'ease-out';
const id = '6Fzf1XRV0cC';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function()
{
  const target = object('6C1XMrex49I');
const duration = 100;
const easing = 'ease-out';
const id = '5pgnXfc8ohh';
const shrinkAmount = 0.3;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('5jwMDEVZMmj');
const duration = 100;
const easing = 'ease-out';
const id = '6Fzf1XRV0cC';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  const target = object('5jwMDEVZMmj');
const duration = 100;
const easing = 'ease-out';
const id = '5pgnXfc8ohh';
const shrinkAmount = 0.3;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};

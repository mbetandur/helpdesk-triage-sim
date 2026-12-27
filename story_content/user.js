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
var jumpToSlide = player.jumpToSlide;
var jumpToScene = player.jumpToScene;
var jumpToNextSlide = player.jumpToNextSlide;
var jumpToPreviousSlide = player.jumpToPreviousSlide;
var replayTimeline = player.replayTimeline;
var showLayer = player.showLayer;
var hideLayer = player.hideLayer;
var pauseTimeline = player.pauseTimeline;
var resumeTimeline = player.resumeTimeline;
var seekTimeline = player.seekTimeline;
window.Script1 = function(triggerObject)
{
  var player = GetPlayer();
if (window.triageTimer) { clearInterval(window.triageTimer); }
var startTime = Date.now();
player.SetVar("TimeElapse", 0);
window.triageTimer = setInterval(function() {
  var elapsed = Math.floor((Date.now() - startTime) / 1000);
  player.SetVar("TimeElapse", elapsed);
}, 1000);
}

window.Script2 = function(triggerObject)
{
  if (window.triageTimer) { clearInterval(window.triageTimer); }
}

};

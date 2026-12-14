# Game design

## Raise a Million Dead: Mobile

The Forgotten Graveyard prototype contains 100 graves. Players dig up graves, raise the dead, and spend souls on upgrades to digging speed and power, soul yield, and automation.

Landscape touch play uses a movement joystick, swipe-to-look, and dedicated Dig and Raise buttons. Keyboard and mouse and gamepad controls are also available. The upgrade menu includes save, export, import, and reset controls.

The existing save snapshot stores grave state, player position and view, souls, upgrades, and the number raised under the `ramd1` localStorage key.

## Raise a Million Dead: Desktop

The Desktop prototype has a 100-grave Forgotten Graveyard. Players dig, raise skeletons, and spend souls on upgrades and workers.

Use WASD to move, the mouse to look, hold left click to dig, and right click to raise. Tab opens upgrades. With a controller, use the sticks to move and look, RT to dig, LT to raise, Y to open upgrades, A to select, and B to return to play.

Desktop progress autosaves under the `ramd-desktop-v1` localStorage key. The upgrade menu can reset Desktop progress.

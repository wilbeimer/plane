// Main

namespace SpriteKind {
    export const Menu = SpriteKind.create();
    export const UI = SpriteKind.create(); 
    export const Resource = SpriteKind.create();
}

const menuColor: number = 1;
let toolBarItems: miniMenu.MenuItem[] = [];
let myMenu: Sprite = null;
let activePlanet: number = 1;
let flying = false;
let ship: Sprite = null;
let astronaut: Sprite = null;
let alien: Sprite = null;
let activeMissions: Mission[] = [missions[0]];

tiles.setCurrentTilemap(tilemap`planet0World`)

ship = sprites.create(assets.image`ship`, SpriteKind.Player)
ship.x = 200
ship.y = 215

astronaut = sprites.create(astronautRight, SpriteKind.Player)

let statusbar = statusbars.create(40, 10, StatusBarKind.Health)
statusbar.setColor(2, 13)
statusbar.x = 25
statusbar.y = 230
statusbar.setFlag(SpriteFlag.Invisible, true)

leaveship()

myMenu = miniMenu.createMenuFromArray(toolBarItems)

let planetLabel = sprites.create(assets.image`planetLabel`, SpriteKind.UI)
planetLabel.setFlag(SpriteFlag.Ghost, true)
planetLabel.setFlag(SpriteFlag.Invisible, true)

game.onUpdate(function () {
    if (!(flying)) {
        alienAttackPlayer()
    } else {
        if (activePlanet != 0) {
            if (ship.top == 0) {
                leavePlanet()
            }
        }
    }
})

game.onUpdateInterval(10000, function () {
    if (activePlanet == 2) {
        if (sprites.allOfKind(SpriteKind.Player).length <= 6){
            spawnAlien()
        }
    }
})

game.onUpdateInterval(5000, function () {
    if (activePlanet == 0) {
        return
    }

    if (sprites.allOfKind(SpriteKind.Resource).length >= 5) {
        return
    }

    for (let i = 0; i < planetList.length; i++) {
        let world = planetList[i]
        if (!world || !world.item || !world.groundTile) {
            return
        }

        if (world.planetNum == activePlanet) {
            spawnItem(world.item, world.groundTile)
            break
        }
    }
})

forever(function () {
    if (flying) {
        controlShipRotation()
    }
    else {
        controlAstonautDirection()
    }
})


browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, function (x: number, y: number) {
    handleWorldClick(x, y)

    if (!flying) {
        if (activePlanet != 1) {
            shootLaser(x)
        }
    }
})



sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (projectile: Sprite, enemy: Sprite) {
    handleLaserHit(projectile, enemy)
})

browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, function () {
    if (missionMenu) {
        closeMissionMenu()
    } else {
        openMissionMenu()
    }
})
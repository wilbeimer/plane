// Astronaut

const astronautRight: Image =assets.image`astronaut`;

const astronautLeft: Image = astronautRight.clone();
astronautLeft.flipX();

const astronautSpeed: number = 80;

const shipEnterDistance = 20;

let healthBarActive = false


function leaveship() {
    tiles.placeOnTile(astronaut, ship.tilemapLocation().getNeighboringLocation(CollisionDirection.Left))
    controller.moveSprite(astronaut, astronautSpeed, 0)
    astronaut.ay = 500

    astronaut.setFlag(SpriteFlag.Ghost, false)
    astronaut.setFlag(SpriteFlag.Invisible, false)

    if (healthBarActive) {
        statusbar.setFlag(SpriteFlag.Invisible, false)
    }
}

function enterShip() {
    astronaut.setFlag(SpriteFlag.Ghost, true)
    astronaut.setFlag(SpriteFlag.Invisible, true)
    statusbar.setFlag(SpriteFlag.Invisible, true)

    controller.moveSprite(astronaut, 0, 0)
    astronaut.ay = 0
}

browserEvents.ArrowUp.onEvent(browserEvents.KeyEvent.Pressed, function() {
    if (!flying) {
        if (horizontalDistance(ship, astronaut) < shipEnterDistance) {
            enterShip()
            takeOff()
        }
    }
})

browserEvents.W.onEvent(browserEvents.KeyEvent.Pressed, function() {
    if (!flying) {
        if (horizontalDistance(ship, astronaut) < shipEnterDistance) {
            enterShip()
            takeOff()
        }
    }
})


browserEvents.Space.onEvent(browserEvents.KeyEvent.Pressed, function () {
    if (!flying) {
        if (astronaut.isHittingTile(CollisionDirection.Bottom)) {
            astronaut.vy = -200
        }
    }
})

sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, function (alien, astronaut) {
    if (astronaut.image == assets.image`astronaut`)
    statusbar.value -= 10

    controller.moveSprite(astronaut, 0, 0)

    astronaut.vy = -100

    if (astronaut.x < alien.x) {
        astronaut.vx = -120
    } else {
        astronaut.vx = 120
    }

    pause(250)
    controller.moveSprite(astronaut, astronautSpeed, 0)

    pause(750)


    if (statusbar.value <= 0){
        game.gameOver(false)
    }
})

function controlAstonautDirection() {
    if (controller.left.isPressed()) {
        astronaut.setImage(astronautLeft)
    } else if (controller.right.isPressed()) {
        astronaut.setImage(astronautRight)
    }
}
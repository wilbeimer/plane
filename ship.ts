// Ship

const shipSpeed: number = 100;

function landship(location: tiles.Location) {
    controller.moveSprite(ship, 0, 0)
    flying = false
    animation.stopAnimation(animation.AnimationTypes.All, ship)
    ship.setImage(assets.image`ship`)
    ship.rotationDegrees = 0
    tiles.placeOnTile(ship, location)
}

function takeOff() {
    ship.setVelocity(0, -200)

    animation.runImageAnimation(
        ship,
        assets.animation`takeoffAnim`,
        40, 
        false
    )

    timer.after(200, function() {
        ship.setVelocity(0, 0)

        ship.rotationDegrees = 270
        animation.runImageAnimation(
            ship,
            assets.animation`shipFlyAnim`,
            100,
            true
        )
        controller.moveSprite(ship, shipSpeed, shipSpeed)
        flying = true
        ship.setStayInScreen(true)

        reportEvent(StepType.BoardShip, '')

        tiles.placeOnTile(ship, ship.tilemapLocation().getNeighboringLocation(CollisionDirection.Top))
    })
}

function leavePlanet() {
    tiles.setCurrentTilemap(tilemap`explorer`)
    activePlanet = 0

    let enemies = sprites.allOfKind(SpriteKind.Enemy);
    for (let i = 0; i < enemies.length; i++) {
        let enemy = enemies[i];
        sprites.destroy(enemy)
    }

    let resources = sprites.allOfKind(SpriteKind.Resource);
    for (let i = 0; i < resources.length; i++) {
        let resource = resources[i];
        sprites.destroy(resource)
    }

    reportEvent(StepType.EnterOrbit, '')
}

function controlShipRotation() {
    if (controller.left.isPressed()) {
        ship.rotationDegrees = 180
    } else if (controller.right.isPressed()) {
        ship.rotationDegrees = 0
    } else if (controller.up.isPressed()) {
        ship.rotationDegrees = 270
    } else if (controller.down.isPressed()) {
        ship.rotationDegrees = 90
    }
    if (controller.right.isPressed() && controller.up.isPressed()) {
        ship.rotationDegrees = 315
    }
    if (controller.right.isPressed() && controller.down.isPressed()) {
        ship.rotationDegrees = 45
    }
    if (controller.left.isPressed() && controller.down.isPressed()) {
        ship.rotationDegrees = 135
    }
    if (controller.left.isPressed() && controller.up.isPressed()) {
        ship.rotationDegrees = 225
    }
}
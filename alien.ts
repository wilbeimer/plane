// Alien

const alienSpeed: number = 60;
let visionDistance = 80

function spawnAlien() {
    alien = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . d d d d d d d d . . 
        . . . . . . d d d d d d d d . . 
        . . . . . . d d f d d f d d . . 
        . . . . . . d d d d d d d d . . 
        . . . . . . d d d d d d d d . . 
        . . . . . . d d d d d d d d . . 
        . . . . . . d d d d d d d d . . 
        . . . . . . . . . d d . . . . . 
        . . . . . . . . d d d d . . . . 
        . . . . . . . . . d d . . . . . 
        . . . . . . . . . d d . . . . . 
        . . . . . . . . . d d . . . . . 
        . . . . . . . . d . . d . . . . 
        `, SpriteKind.Enemy)
    let statusbar = statusbars.create(20, 4, StatusBarKind.Health)
    statusbar.attachToSprite(alien)
    statusbar.value = 100
    tiles.placeOnRandomTile(alien, assets.tile`planet1Ground`)
    tiles.placeOnTile(alien, alien.tilemapLocation().getNeighboringLocation(CollisionDirection.Top))
}

function alienAttackPlayer() {
    for (let value of sprites.allOfKind(SpriteKind.Enemy)) {
        if (horizontalDistance(astronaut, value) < visionDistance) {
            if (astronaut.x < value.x) {
                value.vx = -alienSpeed
            } else {
                value.vx = alienSpeed
            }
        } else {
            value.vx = 0
        }
    }
}


function handleLaserHit(projectile: Sprite, enemy: Sprite) {
    let statusbar = statusbars.getStatusBarAttachedTo(StatusBarKind.Health, enemy);
    statusbar.value -= 100 / 2;
    projectile.setFlag(SpriteFlag.GhostThroughSprites, true)

    if (statusbar.value <= 0) {
        sprites.destroy(enemy);
    }
}
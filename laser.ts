// Add your code here

const laserImage: Image =assets.image`laser`;
const laserSpeed: number = 140;

function shootLaser(x: number) {
    let laser = sprites.create(laserImage, SpriteKind.Projectile)
    laser.x = astronaut.x
    laser.y = astronaut.y

    if (astronaut.x < x) {
        laser.vx = laserSpeed;
        laser.rotationDegrees = 0
    }
    else if (astronaut.x > x) {
        laser.vx = -laserSpeed;
        laser.rotationDegrees = 180
    }
}

scene.onHitWall(SpriteKind.Projectile, function (laser: Sprite, location: tiles.Location) {
    sprites.destroy(laser)
})

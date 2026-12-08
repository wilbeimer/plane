// Add your code here

function horizontalDistance(sprite: Sprite, otherSprite: Sprite) {
    let distance = Math.abs(sprite.x - otherSprite.x)
    return distance
}

function mouseTouchingTile(tile: tiles.Location, x: number, y: number) {
    let isTouching = false;

    const tileWidth = 16
    const tileOffset = tileWidth/2

    let tileLeft = tile.x - tileOffset
    let tileRight = tile.x + tileOffset
    let tileTop = tile.y - tileOffset
    let tileBottom = tile.y + tileOffset
    
    if (tileLeft <= x && tileRight >= x && tileTop <= y && tileBottom >= y) {
        isTouching = true
    }

    return isTouching
}
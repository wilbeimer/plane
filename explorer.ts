enum WorldKind {
    Wild,
    Bazaar
}

interface World {
    name: string
    kind: WorldKind
    planetTile: Image
    landingTile: Image
    tilemap: tiles.TileMapData
    planetNum: number
    groundTile: Image
    item: string
}

interface WorldMap {
    planet0: World
    planet1: World
    planet2: World
    planet3: World
}

const worlds: WorldMap = {
    planet0: {
        name: "Bazaar",
        kind: WorldKind.Bazaar,
        planetTile: assets.tile`planet0`,
        landingTile: assets.tile`planet0Ground0`,
        tilemap: tilemap`planet0World`,
        planetNum: 1,
        groundTile: assets.tile`planet0Ground`,
        item: ""
    },
    planet1: {
        name: "Humus",
        kind: WorldKind.Wild,
        planetTile: assets.tile`planet1`,
        landingTile: assets.tile`planet1Ground0`,
        tilemap: tilemap`planet1World`,
        planetNum: 2,
        groundTile: assets.tile`planet1Ground`,
        item: "orrrrror"
    },
    planet2: {
        name: "Vysicle",
        kind: WorldKind.Wild,
        planetTile: assets.tile`planet2`,
        landingTile: assets.tile`planet2Ground0`,
        tilemap: tilemap`planet2World`,
        planetNum: 3,
        groundTile: assets.tile`planet2Ground`,
        item: "agamamma"
    },
    planet3: {
        name: "Apple32Star",
        kind: WorldKind.Wild,
        planetTile: assets.tile`planet3`,
        landingTile: assets.tile`planet3Ground0`,
        tilemap: tilemap`planet3World`,
        planetNum: 4,
        groundTile: assets.tile`planet3Ground`,
        item: "agamamma"
    }
}

// Same objects as above, just in a list so you can loop
const planetList: World[] = [worlds.planet0, worlds.planet1, worlds.planet2, worlds.planet3]

browserEvents.onMouseMove(function (x: number, y: number) {
    let hovering = false
    for (let i = 0; i < planetList.length; i++) {
        let world = planetList[i]

        let tileLocation = tiles.getTilesByType(world.planetTile)[0]

        if (tileLocation && mouseTouchingTile(tileLocation, x, y)) {
            hovering = true
            planetLabel.setFlag(SpriteFlag.Invisible, false)
            tiles.placeOnTile(planetLabel, tileLocation)
            planetLabel.sayText(world.name)
        }
    }

    if (!hovering) {
        planetLabel.setFlag(SpriteFlag.Invisible, true)
    }
})

function handleWorldClick(x: number, y: number) {
    for (let i = 0; i < planetList.length; i++) {
        let world = planetList[i]

        let tileLocation = tiles.getTilesByType(world.planetTile)[0]

        if (tileLocation && mouseTouchingTile(tileLocation, x, y)) {
            enterPlanet(world)
        }
    }
}

function enterPlanet(world: World) {
    planetLabel.setFlag(SpriteFlag.Invisible, true)
    
    tiles.setCurrentTilemap(world.tilemap)
    ship.y = 30
    activePlanet = world.planetNum

    reportEvent(StepType.EnterPlanet, "" + world.planetNum)


    if (world.kind == WorldKind.Wild) {
        healthBarActive = true
        
        if (world.item) {
            for (let i = 0; i < 5; i++) {
                spawnItem(world.item, world.groundTile)
            }
        }
    } else if (world.kind == WorldKind.Bazaar) {
        healthBarActive = false
        setupBazaar()
    }
}

function registerPlanetOverlaps(world: World) {
    scene.onOverlapTile(SpriteKind.Player, world.planetTile, function (sprite, location) {
        enterPlanet(world)
    })

    scene.onOverlapTile(SpriteKind.Player, world.landingTile, function (sprite, location) {
        if (flying == true) {
            landship(location)
            leaveship()
        }
    })
}

for (let i = 0; i < planetList.length; i++) {
    registerPlanetOverlaps(planetList[i])
}


function setupBazaar() {
    
}
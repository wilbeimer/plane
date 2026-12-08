interface ItemMap {
    [name: string]: Image;
};

const items: ItemMap = {
    "agamamma": img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . 3 3 . . . . . . . .
        . . . . . 3 3 3 . . . . . . . .
        . . . . 3 3 3 3 3 . . . . . . .
        . . . 3 3 3 3 3 3 3 3 . . . . .
        . . 3 3 3 3 3 3 3 3 3 3 . . . .
        . . 3 3 3 3 3 3 3 3 3 3 . . . .
        . . 3 3 3 3 3 3 3 3 3 3 . . . .
        . . . 3 3 3 3 3 3 3 3 . . . . .
        . . . 3 3 3 3 3 3 3 3 . . . . .
        . . . . 3 3 3 3 3 3 . . . . . .
        . . . . . . 3 3 . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `,
    "orrrrror": img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . c c . . . . c c . . . .
        . . c c c c c . . c c c c c . .
        . c c c c c c c c c c c c c c .
        . . c c c c c . . c c c c c . .
        . . . c c c . . . . c c c . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `
}

// Inventory: these two parallel arrays are the source of truth
let inventoryNames: string[] = []
let inventoryCounts: number[] = []

function spawnItem(itemName: string, planetGroundTile: Image) {
    let item = sprites.create(items[itemName], SpriteKind.Resource)
    item.data["itemName"] = itemName
    tiles.placeOnRandomTile(item, planetGroundTile)
    tiles.placeOnTile(item, item.tilemapLocation().getNeighboringLocation(CollisionDirection.Top))
}

function collectItem(resource: Sprite) {
    let name: string = resource.data["itemName"]
    let index = inventoryNames.indexOf(name)

    if (index >= 0) {
        inventoryCounts[index] += 1
    } else {
        inventoryNames.push(name)
        inventoryCounts.push(1)
    }

    updateMenu()

    reportEvent(StepType.Collect, name)

    sprites.destroy(resource)
}

sprites.onOverlap(SpriteKind.Player, SpriteKind.Resource, function (player: Sprite, resource: Sprite) {
    collectItem(resource)
})

function updateMenu() {
    if (myMenu) {
        miniMenu.close(myMenu)
    }

    let menuItems: miniMenu.MenuItem[] = []
    for (let i = 0; i < inventoryNames.length; i++) {
        menuItems.push(miniMenu.createMenuItem("" + inventoryCounts[i], items[inventoryNames[i]]))
    }

    myMenu = miniMenu.createMenuFromArray(menuItems)
    myMenu.setPosition(160, 235)
    miniMenu.setStyleProperty(myMenu, miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, menuColor)
    miniMenu.setStyleProperty(myMenu, miniMenu.StyleKind.All, miniMenu.StyleProperty.Foreground, 15)
    miniMenu.setMenuStyleProperty(myMenu, miniMenu.MenuStyleProperty.Rows, 1)
    miniMenu.setMenuStyleProperty(myMenu, miniMenu.MenuStyleProperty.Columns, Math.max(1, menuItems.length))
    myMenu.setFlag(SpriteFlag.RelativeToCamera, true)
}
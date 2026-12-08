// missionMenu.ts
let missionMenu: Sprite = null

function openMissionMenu() {
    let menuItems: miniMenu.MenuItem[] = []

    for (let i = 0; i < activeMissions.length; i++) {
        let mission = activeMissions[i]
        if (!mission.completed) {
            menuItems.push(miniMenu.createMenuItem(mission.name + ": " + currentObjective(mission)))
        }
    }

    // createMenuFromArray with an empty list is risky, so always give it one item
    if (menuItems.length == 0) {
        menuItems.push(miniMenu.createMenuItem("No active missions"))
    }

    missionMenu = miniMenu.createMenuFromArray(menuItems)
    missionMenu.setPosition(160, 120)
    miniMenu.setButtonEventsEnabled(missionMenu, false)
    
    miniMenu.setStyleProperty(missionMenu, miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, menuColor)
    miniMenu.setStyleProperty(missionMenu, miniMenu.StyleKind.All, miniMenu.StyleProperty.Foreground, 15)
    missionMenu.setFlag(SpriteFlag.RelativeToCamera, true)
}

function closeMissionMenu() {
    if (missionMenu) {
        miniMenu.close(missionMenu)
        missionMenu = null
    }
}

// Call this when a mission's step changes so an open menu doesn't show stale text
function refreshMissionMenu() {
    if (missionMenu) {
        closeMissionMenu()
        openMissionMenu()
    }
}
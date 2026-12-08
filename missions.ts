// missions.ts

enum StepType {
    BoardShip,
    EnterPlanet,
    EnterOrbit,
    Collect
}

interface MissionStep {
    description: string
    type: StepType
    id: string       // EnterPlanet: planet number as text, Collect: item name, BoardShip: unused
    amount: number   // Collect: how many. Others: 0
}

interface Mission {
    name: string
    reward: number
    steps: MissionStep[]
    currentStep: number
    completed: boolean
}

const missions: Mission[] = [
    {
        name: "First Flight",
        reward: 20,
        steps: [
            { description: "Get in your ship (up arrow when near ship)", type: StepType.BoardShip, id: "", amount: 0 },
            { description: "Enter orbit", type: StepType.EnterOrbit, id: "", amount: 0},
            { description: "Fly to Humus (hover to see name)", type: StepType.EnterPlanet, id: "2", amount: 0 },
            { description: "Collect 10 agamamma", type: StepType.Collect, id: "agamamma", amount: 10 }
        ],
        currentStep: 0,
        completed: false
    }
]

// Does this event satisfy this step?
function stepIsDone(step: MissionStep, type: StepType, id: string): boolean {
    if (step.type != type) {
        return false
    }
    if (type == StepType.BoardShip) {
        return true
    } else if (type == StepType.EnterOrbit) {
        return true
    } else if (type == StepType.EnterPlanet) {
        return step.id == id
    } else if (type == StepType.Collect) {
        let index = inventoryNames.indexOf(step.id)
        return index >= 0 && inventoryCounts[index] >= step.amount
    }
    return false
}

// Call this whenever something mission-relevant happens in the game
function reportEvent(type: StepType, id: string) {
    for (let i = 0; i < missions.length; i++) {
        let mission = missions[i]
        if (mission.completed) {
            continue
        }

        let step = mission.steps[mission.currentStep]
        if (stepIsDone(step, type, id)) {
            refreshMissionMenu()
            mission.currentStep += 1
            if (mission.currentStep >= mission.steps.length) {
                mission.completed = true
                info.changeScoreBy(mission.reward)   // pays out once
            }
        }
    }
}

// Text for a UI label showing the player's objective
function currentObjective(mission: Mission): string {
    if (mission.completed) {
        return "Complete!"
    }
    return mission.steps[mission.currentStep].description
}
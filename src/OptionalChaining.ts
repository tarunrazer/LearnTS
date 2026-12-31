type Manager = {
    team?: {
        scrumMaster?: {
            holdScrumMeeting?: () => void
        }
    }
}

function manage(manager: Manager) {
    manager.team?.scrumMaster?.holdScrumMeeting?.();
}   
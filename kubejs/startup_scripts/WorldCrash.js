// This script is made by me, crash the terrible
// If you see this in another modpack idc, use this wherever you want, if you make it better let me know
// I am not a programmer

WorldgenEvents.remove(e => {
    // Ore Removals
    e.removeOres(o => {
        o.worldgenLayer = 'underground_ores';
        o.blocks = [
            // Create Ores
            "create:zinc_ore",
            "create:deepslate_zinc_ore",
        ]
    })
})

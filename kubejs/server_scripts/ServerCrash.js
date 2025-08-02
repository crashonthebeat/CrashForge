// This script is made by me, crash the terrible
// If you see this in another modpack idc, use this wherever you want, if you make it better let me know
// I am not a programmer

const guidebook = Item.of('eccentrictome:tome', '{"eccentrictome:mods":{alexsmobs:{0:{Count:1b,id:"alexsmobs:animal_dictionary"}},cookingforblockheads:{0:{Count:1b,id:"cookingforblockheads:no_filter_edition"}},tconstruct:{0:{Count:1b,id:"tconstruct:materials_and_you"}},timber_frames:{0:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"timber_frames:guide"}}}}}')

ServerEvents.recipes(event => {
    // Remove recipes
    ['cyclic:crafting_stick', 'cyclic:copper_pickaxe', 'cyclic:copper_sword', 'cyclic:copper_shovel',
    'cyclic:copper_axe', 'cyclic:copper_hoe', 'cyclic:emerald_chestplate', 'cyclic:emerald_boots', 
    'cyclic:emerald_helmet', 'cyclic:emerald_leggings', 'cyclic:emerald_sword', 'cyclic:emerald_pickaxe', 
    'cyclic:emerald_hoe', 'cyclic:emerald_shovel', 'cyclic:emerald_axe', 'cyclic:copper_nugget', 
    'cyclic:copper_ingot', 'everycomp:q/croptopia/cinnamon_hedge'].forEach(recipe => {
        event.remove({ output: recipe})
    })

    // Making black dye easier
    event.remove({ output: 'minecraft:black_dye', input: 'minecraft:coal' });
    event.remove({ output: 'minecraft:black_dye', input: 'minecraft:charcoal' });
    event.shapeless(
        Item.of('minecraft:black_dye', 1),
        [
            'minicoal:mini_coal'
        ]
    ).id('crashpack:minicoal_blackdye')
    event.shapeless(
        Item.of('minecraft:black_dye', 1),
        [
            'minicoal:mini_charcoal'
        ]
    ).id('crashpack:minicharoal_blackdye')
})

// Give Starting Items
PlayerEvents.loggedIn(event => {
    if (!event.player.stages.has('starting_items')) {
        event.player.stages.add('starting_items')

        // Give Eccentric Tome
        giveGuide(event.player.give(guidebook))
    }
})

// Add Command to get guide back
ServerEvents.customCommand('getguide', event => {
  event.player.give(guidebook)
})

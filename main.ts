namespace SpriteKind {
    export const art = SpriteKind.create()
    export const secretCoin = SpriteKind.create()
}
function spawnItems (currentSectionIndex: number, secret: boolean) {
    tempItemsArray = itemsPerSection
    if (secret) {
        tempItemsArray = itemsPerSecret
    }
    if (tempItemsArray[currentSectionIndex] == spriteutils.nullConsts(spriteutils.NullConsts.Undefined)) {
        tempItemsArray[currentSectionIndex] = []
        tempItemsArray[currentSectionIndex][0] = []
        for (let value of tiles.getTilesByType(assets.tile`myTile3`)) {
            tempItemsArray[currentSectionIndex][0].push([value.column, value.row])
            tiles.setTileAt(value, assets.tile`myTile5`)
        }
        tempItemsArray[currentSectionIndex][1] = []
        for (let value2 of tiles.getTilesByType(assets.tile`myTile4`)) {
            tempItemsArray[currentSectionIndex][1].push([value2.column, value2.row])
            tiles.setTileAt(value2, assets.tile`transparency16`)
        }
    }
    destroyAllKinds()
    for (let index = 0; index <= tempItemsArray[currentSectionIndex][0].length - 1; index++) {
        if (tempItemsArray[currentSectionIndex][0][index] && tempItemsArray[currentSectionIndex][0][index].length > 0) {
            blob = sprites.create(assets.image`playerStandImg`, SpriteKind.Food)
            animation.runImageAnimation(
            blob,
            assets.animation`slimeBall`,
            100,
            true
            )
            tiles.placeOnTile(blob, tiles.getTileLocation(tempItemsArray[currentSectionIndex][0][index][0], tempItemsArray[currentSectionIndex][0][index][1]))
        }
    }
    for (let index2 = 0; index2 <= tempItemsArray[currentSectionIndex][1].length - 1; index2++) {
        if (tempItemsArray[currentSectionIndex][1][index2] && tempItemsArray[currentSectionIndex][1][index2].length > 0) {
            coin = sprites.create(assets.image`playerStandImg`, SpriteKind.secretCoin)
            animation.runImageAnimation(
            coin,
            assets.animation`myAnim`,
            50,
            true
            )
            tiles.placeOnTile(coin, tiles.getTileLocation(tempItemsArray[currentSectionIndex][1][index2][0], tempItemsArray[currentSectionIndex][1][index2][1]))
        }
    }
    levelSecret = secret
}
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (sprite.isHittingTile(CollisionDirection.Left) || sprite.isHittingTile(CollisionDirection.Right)) {
        loadTilemap(sprite.tilemapLocation().column, true, secretLevel)
    } else if (sprite.isHittingTile(CollisionDirection.Top) || sprite.isHittingTile(CollisionDirection.Bottom)) {
        loadTilemap(sprite.tilemapLocation().row, false, secretLevel)
    }
})
function loadTilemap (placeOfCollision: number, column: boolean, secret: boolean) {
    if (currentTilemapIndex == 0 && (placeOfCollision == 0 && column)) {
        tiles.setCurrentTilemap(secretMaps[currentTilemapIndex])
        tiles.placeOnTile(playerHitbox, tiles.getTileLocation(10, 9))
        secretLevel = true
        spawnItems(currentTilemapIndex, true)
        console.log(JSON.stringify(tempItemsArray))
    } else if (currentTilemapIndex == 0 && (placeOfCollision == 11 && (column && secret))) {
        tiles.setCurrentTilemap(normalMaps[currentTilemapIndex])
        tiles.placeOnTile(playerHitbox, tiles.getTileLocation(1, 25))
        secretLevel = false
        spawnItems(currentTilemapIndex, false)
        console.log(JSON.stringify(tempItemsArray))
    } else if (currentTilemapIndex == 0 && (placeOfCollision == 23 && column)) {
        tiles.setCurrentTilemap(normalMaps[1])
        tiles.placeOnTile(playerHitbox, tiles.getTileLocation(1, 8))
        currentTilemapIndex = 1
        secretLevel = false
        spawnItems(currentTilemapIndex, false)
        console.log(JSON.stringify(tempItemsArray))
    } else {
    	
    }
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (playerHitbox.vy == 0) {
        playerHitbox.vy = -175 * currentSize
    }
})
function createLeftAnim (anim: Image[]) {
    tempRRRR = []
    for (let Frame of anim) {
        image2 = Frame
        image2.flipX()
        tempRRRR.push(image2)
    }
    return tempRRRR
}
function playeranim () {
    leftFace = createLeftAnim(assets.animation`playerStandAnim`)
    leftWalk = createLeftAnim(assets.animation`playerMoveAnim`)
    leftJump = createLeftAnim(assets.animation`playerJumpAnim`)
    leftFall = createLeftAnim(assets.animation`playerFallAnim`)
    characterAnimations.loopFrames(
    mySprite,
    assets.animation`playerStandAnim`,
    200,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    mySprite,
    leftFace,
    200,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    mySprite,
    assets.animation`playerMoveAnim`,
    200,
    characterAnimations.rule(Predicate.MovingRight)
    )
    characterAnimations.loopFrames(
    mySprite,
    leftWalk,
    200,
    characterAnimations.rule(Predicate.MovingLeft)
    )
    characterAnimations.loopFrames(
    mySprite,
    assets.animation`playerJumpAnim`,
    200,
    characterAnimations.rule(Predicate.MovingUp, Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    mySprite,
    leftJump,
    200,
    characterAnimations.rule(Predicate.MovingUp, Predicate.FacingLeft)
    )
    characterAnimations.runFrames(
    mySprite,
    assets.animation`playerFallAnim`,
    50,
    characterAnimations.rule(Predicate.MovingDown, Predicate.FacingRight)
    )
    characterAnimations.runFrames(
    mySprite,
    leftFall,
    50,
    characterAnimations.rule(Predicate.MovingDown, Predicate.FacingLeft)
    )
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.secretCoin, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)
    extraEffects.createSpreadEffectOnAnchor(otherSprite, extraEffects.createSingleColorSpreadEffectData(8, ExtraEffectPresetShape.Spark), 100)
})
function destroyAllKinds () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    sprites.destroyAllSpritesOfKind(SpriteKind.secretCoin)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    timer.after(50, function () {
        tempItemsArray = itemsPerSection
        if (levelSecret) {
            tempItemsArray = itemsPerSecret
        }
        for (let itemTypeGroupingsIndex = 0; itemTypeGroupingsIndex <= tempItemsArray[currentTilemapIndex].length - 1; itemTypeGroupingsIndex++) {
            for (let itemCoordinatesIndex = 0; itemCoordinatesIndex <= tempItemsArray[currentTilemapIndex][0].length - 1; itemCoordinatesIndex++) {
                if (otherSprite.tilemapLocation().column == tempItemsArray[currentTilemapIndex][0][currentTilemapIndex][0] && otherSprite.tilemapLocation().row == tempItemsArray[currentTilemapIndex][0][currentTilemapIndex][1]) {
                    tempItemsArray[currentTilemapIndex][0][currentTilemapIndex] = []
                    extraEffects.createSpreadEffectOnAnchor(sprite, extraEffects.createSingleColorSpreadEffectData(4, ExtraEffectPresetShape.Explosion), 50, 75 + currentSize ** 2)
                    currentSize += 0.5
                }
            }
        }
    })
})
let leftFall: Image[] = []
let leftJump: Image[] = []
let leftWalk: Image[] = []
let leftFace: Image[] = []
let image2: Image = null
let tempRRRR: Image[] = []
let levelSecret = false
let coin: Sprite = null
let blob: Sprite = null
let mySprite: Sprite = null
let playerHitbox: Sprite = null
let currentSize = 0
let itemsPerSecret: number[][][][] = []
let itemsPerSection: number[][][][] = []
let secretMaps: tiles.TileMapData[] = []
let normalMaps: tiles.TileMapData[] = []
let secretLevel = false
let currentTilemapIndex = 0
let tempItemsArray: number[][][][] = []
currentTilemapIndex = 0
namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 180
    export const ARCADE_SCREEN_HEIGHT = 180
}
secretLevel = false
normalMaps = [tilemap`nor1`, tilemap`level`]
secretMaps = [tilemap`sec1`]
itemsPerSection = []
itemsPerSecret = []
tiles.setCurrentTilemap(normalMaps[0])
currentSize = 1
playerHitbox = sprites.create(assets.image`playerStandImg`, SpriteKind.Player)
tiles.placeOnTile(playerHitbox, tiles.getTileLocation(1, 25))
scene.cameraFollowSprite(playerHitbox)
controller.moveSprite(playerHitbox, 100, 0)
playerHitbox.setFlag(SpriteFlag.Invisible, true)
playerHitbox.ay = 400
mySprite = sprites.create(assets.image`playerStandImg`, SpriteKind.art)
mySprite.setFlag(SpriteFlag.GhostThroughWalls, true)
mySprite.sx = 1
mySprite.sy = 1
playeranim()
spawnItems(currentTilemapIndex, false)
music.play(music.createSong(assets.song`level1Song`), music.PlaybackMode.LoopingInBackground)
game.stats = true
console.log(JSON.stringify(tempItemsArray))
game.onUpdate(function () {
    mySprite.setPosition(playerHitbox.x, playerHitbox.y)
    mySprite.sy = Math.abs(playerHitbox.vy * (currentSize * 0.0056)) + currentSize
    mySprite.sx = currentSize
    playerHitbox.scale = currentSize
})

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
        tempItemsArray[currentSectionIndex][2] = []
        for (let value3 of tiles.getTilesByType(assets.tile`myTile6`)) {
            tempItemsArray[currentSectionIndex][2].push([value3.column, value3.row])
            tiles.setTileAt(value3, assets.tile`myTile5`)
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
    for (let index2 = 0; index2 <= tempItemsArray[currentSectionIndex][2].length - 1; index2++) {
        if (tempItemsArray[currentSectionIndex][2][index2] && tempItemsArray[currentSectionIndex][2][index2].length > 0) {
            groundAngle = sprites.create(assets.image`playerStandImg`, SpriteKind.Enemy)
            groundAngle.vx = -20
            sprites.setDataNumber(groundAngle, "direction", -1)
            sprites.setDataString(groundAngle, "enemyType", "groundCrawler")
            tiles.placeOnTile(groundAngle, tiles.getTileLocation(tempItemsArray[currentSectionIndex][2][index2][0], tempItemsArray[currentSectionIndex][2][index2][1]))
            animateEnemies(groundAngle)
        }
    }
    levelSecret = secret
    if (currentTilemapIndex <= 1) {
        color.setColor(7, color.parseColorString("#00A7B3"))
        color.setColor(6, color.parseColorString("#184581"))
        color.setColor(5, color.parseColorString("#2B006B"))
    } else if (currentTilemapIndex >= 2) {
        color.setColor(7, color.parseColorString("#508b96"))
        color.setColor(6, color.parseColorString("#42688f"))
        color.setColor(5, color.parseColorString("#294875"))
    }
}
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (sprite.isHittingTile(CollisionDirection.Left) || sprite.isHittingTile(CollisionDirection.Right)) {
        loadTilemap(sprite.tilemapLocation().column, true, secretLevel)
    } else if (sprite.isHittingTile(CollisionDirection.Top) || sprite.isHittingTile(CollisionDirection.Bottom)) {
        loadTilemap(sprite.tilemapLocation().row, false, secretLevel)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (currentSize > 1) {
        blobShot = sprites.createProjectileFromSprite(assets.image`playerStandImg`, playerHitbox, direction * 250, 0)
        music.play(music.createSoundEffect(WaveShape.Square, 697, 1, 255, 0, 300, SoundExpressionEffect.Vibrato, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
        if (blobShot.vx > 0) {
            animation.runImageAnimation(
            blobShot,
            assets.animation`blobShot`,
            100,
            true
            )
        } else {
            animation.runImageAnimation(
            blobShot,
            createLeftAnim(assets.animation`blobShot`),
            100,
            true
            )
        }
        blobShot.setFlag(SpriteFlag.AutoDestroy, false)
        blobShot.setFlag(SpriteFlag.DestroyOnWall, true)
        extraEffects.createSpreadEffectOnAnchor(blobShot, extraEffects.createSingleColorSpreadEffectData(4, ExtraEffectPresetShape.Spark), 200)
        currentSize += -0.5
    }
})
function destroyCurrentArray_for_Item (mySprite: Sprite) {
    tempItemsArray = itemsPerSection
    if (levelSecret) {
        tempItemsArray = itemsPerSecret
    }
    tempCurrentSection = tempItemsArray[currentTilemapIndex]
    for (let itemTypeIndex = 0; itemTypeIndex <= tempItemsArray[currentTilemapIndex].length - 1; itemTypeIndex++) {
        itemType = tempItemsArray[currentTilemapIndex][itemTypeIndex]
        for (let itemCoordinatesIndex = 0; itemCoordinatesIndex <= tempItemsArray[currentTilemapIndex][itemTypeIndex].length - 1; itemCoordinatesIndex++) {
            console.log(`ItemTypeIndex ${itemTypeIndex} : Loc: ${JSON.stringify(tempItemsArray[currentTilemapIndex][itemTypeIndex][itemCoordinatesIndex])}`)
            if (mySprite.tilemapLocation().column == tempItemsArray[currentTilemapIndex][itemTypeIndex][itemCoordinatesIndex][0] && mySprite.tilemapLocation().row == tempItemsArray[currentTilemapIndex][itemTypeIndex][itemCoordinatesIndex][1]) {
                tempItemsArray[currentTilemapIndex][itemTypeIndex][itemCoordinatesIndex] = []
                console.log(`ItemTypeIndex ${itemTypeIndex} : Loc: ${JSON.stringify(tempItemsArray[currentTilemapIndex][itemTypeIndex][itemCoordinatesIndex])}`)
            }
        }
    }
}
function loadTilemap (placeOfCollision: number, column: boolean, secret: boolean) {
    if (currentTilemapIndex == 0 && (placeOfCollision == 0 && (column && !(secret)))) {
        tiles.setCurrentTilemap(secretMaps[currentTilemapIndex])
        tiles.placeOnTile(playerHitbox, tiles.getTileLocation(10, 9))
        secretLevel = true
        spawnItems(currentTilemapIndex, true)
    } else if (currentTilemapIndex == 0 && (placeOfCollision == 11 && (column && secret))) {
        tiles.setCurrentTilemap(normalMaps[currentTilemapIndex])
        tiles.placeOnTile(playerHitbox, tiles.getTileLocation(1, 25))
        secretLevel = false
        spawnItems(currentTilemapIndex, false)
    } else if (currentTilemapIndex == 0 && (placeOfCollision == 23 && column)) {
        tiles.setCurrentTilemap(normalMaps[1])
        tiles.placeOnTile(playerHitbox, tiles.getTileLocation(1, 8))
        currentTilemapIndex = 1
        secretLevel = false
        spawnItems(currentTilemapIndex, false)
    } else if (currentTilemapIndex == 1 && (placeOfCollision == 0 && (column && !(secret)))) {
        tiles.setCurrentTilemap(normalMaps[0])
        tiles.placeOnTile(playerHitbox, tiles.getTileLocation(22, 23))
        currentTilemapIndex = 0
        secretLevel = false
        spawnItems(currentTilemapIndex, false)
    } else if (currentTilemapIndex == 1 && (placeOfCollision == 15 && (column && !(secret)))) {
        tiles.setCurrentTilemap(normalMaps[2])
        tiles.placeOnTile(playerHitbox, tiles.getTileLocation(1, 13))
        currentTilemapIndex = 2
        secretLevel = false
        spawnItems(currentTilemapIndex, false)
    } else if (currentTilemapIndex == 2 && (placeOfCollision == 0 && (column && !(secret)))) {
        tiles.setCurrentTilemap(normalMaps[1])
        tiles.placeOnTile(playerHitbox, tiles.getTileLocation(14, 45))
        currentTilemapIndex = 1
        secretLevel = false
        spawnItems(currentTilemapIndex, false)
    } else {
    	
    }
}
function animateEnemies (mySprite: Sprite) {
    if (sprites.readDataString(mySprite, "enemyType") == "groundCrawler") {
        characterAnimations.loopFrames(
        mySprite,
        assets.animation`enemyGround`,
        150,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite,
        createLeftAnim(assets.animation`enemyGround`),
        150,
        characterAnimations.rule(Predicate.MovingRight)
        )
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
scene.onOverlapTile(SpriteKind.Projectile, assets.tile`myTile7`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`transparency16`)
    scene.cameraShake(2, 500)
    music.play(music.createSoundEffect(WaveShape.Noise, 651, 0, 255, 0, 500, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    tiles.setWallAt(tiles.getTileLocation(location.column + 1, location.row), false)
    tiles.setTileAt(tiles.getTileLocation(location.column + 1, location.row), assets.tile`myTile8`)
    tiles.setWallAt(tiles.getTileLocation(location.column + 1, location.row - 1), false)
    tiles.setTileAt(tiles.getTileLocation(location.column + 1, location.row - 1), assets.tile`myTile8`)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.secretCoin, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)
    extraEffects.createSpreadEffectOnAnchor(otherSprite, extraEffects.createSingleColorSpreadEffectData(8, ExtraEffectPresetShape.Spark), 100)
    destroyCurrentArray_for_Item(otherSprite)
})
function destroyAllKinds () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    sprites.destroyAllSpritesOfKind(SpriteKind.secretCoin)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    if (currentSize < 2) {
        extraEffects.createSpreadEffectOnAnchor(sprite, extraEffects.createSingleColorSpreadEffectData(4, ExtraEffectPresetShape.Explosion), 50, 75 + currentSize ** 2)
        currentSize += 0.5
        destroyCurrentArray_for_Item(otherSprite)
    }
})
sprites.onDestroyed(SpriteKind.Projectile, function (sprite) {
    extraEffects.createSpreadEffectOnAnchor(sprite, extraEffects.createSingleColorSpreadEffectData(4, ExtraEffectPresetShape.Explosion), 100)
})
let leftFall: Image[] = []
let leftJump: Image[] = []
let leftWalk: Image[] = []
let leftFace: Image[] = []
let image2: Image = null
let tempRRRR: Image[] = []
let itemType: number[][] = []
let tempCurrentSection: number[][][] = []
let direction = 0
let blobShot: Sprite = null
let levelSecret = false
let groundAngle: Sprite = null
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
let tempItemsArray: number[][][][] = []
let currentTilemapIndex = 0
currentTilemapIndex = 0
namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 180
    export const ARCADE_SCREEN_HEIGHT = 180
}
secretLevel = false
normalMaps = [tilemap`nor1`, tilemap`level`, tilemap`nor3`]
secretMaps = [tilemap`sec1`, tilemap`sec2`, tilemap`level14`]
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
mySprite.sx = currentSize
mySprite.sy = currentSize
playeranim()
spawnItems(currentTilemapIndex, false)
music.play(music.createSong(assets.song`level1Song`), music.PlaybackMode.LoopingInBackground)
game.stats = true
game.onUpdate(function () {
    mySprite.setPosition(playerHitbox.x, playerHitbox.y)
    mySprite.sy = Math.abs(playerHitbox.vy * (currentSize * 0.0056)) + currentSize
    mySprite.sx = currentSize
    playerHitbox.scale = currentSize
    if (controller.right.isPressed()) {
        direction = 1
    } else if (controller.left.isPressed()) {
        direction = -1
    }
    for (let buggerBehaviour of sprites.allOfKind(SpriteKind.Enemy)) {
        if ((!(tiles.tileAtLocationIsWall(tiles.getTileLocation(buggerBehaviour.tilemapLocation().column - 1, buggerBehaviour.tilemapLocation().row + 1))) || tiles.tileAtLocationIsWall(tiles.getTileLocation(buggerBehaviour.tilemapLocation().column - 1, buggerBehaviour.tilemapLocation().row))) && sprites.readDataNumber(buggerBehaviour, "direction") == -1) {
            groundAngle.vx = 20
            sprites.setDataNumber(buggerBehaviour, "direction", 1)
        } else if ((!(tiles.tileAtLocationIsWall(tiles.getTileLocation(buggerBehaviour.tilemapLocation().column + 1, buggerBehaviour.tilemapLocation().row + 1))) || tiles.tileAtLocationIsWall(tiles.getTileLocation(buggerBehaviour.tilemapLocation().column + 1, buggerBehaviour.tilemapLocation().row))) && sprites.readDataNumber(buggerBehaviour, "direction") == 1) {
            groundAngle.vx = -20
            sprites.setDataNumber(buggerBehaviour, "direction", -1)
        }
    }
})

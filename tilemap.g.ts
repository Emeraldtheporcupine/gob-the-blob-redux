// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile6 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile7 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "sec1":
            case "level3":return tiles.createTilemap(hex`0c000c00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000020000000000000000000000010101010100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010101010101010101010101030303030303030303030303`, img`
. . . . . . . . . . . . 
. . . . . . . . . . . . 
. . . . . . . . . . . . 
. . . . . . . . . . . . 
. . . . . . . . . . . . 
2 2 2 2 2 . . . . . . . 
. . . . . . . . . . . . 
. . . . . . . . . . . . 
. . . . . . . . . . . . 
. . . . . . . . . . . . 
2 2 2 2 2 2 2 2 2 2 2 2 
. . . . . . . . . . . . 
`, [myTiles.transparency16,myTiles.tile1,myTiles.tile5,myTiles.tile2], TileScale.Sixteen);
            case "nor1":
            case "level1":return tiles.createTilemap(hex`18001c00020202020202020202020202020202020000000000000000020000000000000000000000000000020000000000000000020000000000000000000000000000020000000000000000020000000000000000000000000000020000000000000000020000000000000000000001000000020000000000000000020000000000000000000002000000020000000000000000020000000000000000000002000000020000000000000000020000000000000000000002000000020000000000000000020000000000000000000002000000020000000000000000020000000000000000000002000000020000000000000000020000000000000000000002000000020000000000000000020000000000000000000002000600020000000000000000020000000000070707070702070707020000000000000000020000000000010101010101010101010000000000000000020000000000000000000000000000000000000707070707020000000000000000000000000000000000000101010101020000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000020700000000000000000000000000000000000000000000040100000000000000000000000000000000000000000000000000070707000000000000000000000000000000000000000000010101070707070000000000000000000000000000000000000000010101010000000000000000000000000000000000000000000000000000070707070707070707070707000000000000000000000000010101010101010101010101070707070707070507070707020202020202020202020202010101010101010101010101030202020202020202020202020202020202020202020202020202020202020202020202`, img`
2222222222222222........
2..............2........
2..............2........
2..............2........
2..........2...2........
2..........2...2........
2..........2...2........
2..........2...2........
2..........2...2........
2..........2...2........
2..........2...2........
2..........2...2........
2..........2...2........
2.....2222222222........
2.......................
2..................22222
2.......................
2.......................
2.......................
22......................
........................
...222..................
......2222..............
........................
............222222222222
............2...........
2222222222222...........
........................
`, [myTiles.transparency16,myTiles.tile1,myTiles.tile2,myTiles.tile3,myTiles.tile4,myTiles.tile5,myTiles.tile6,myTiles.tile7], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile":
            case "tile1":return tile1;
            case "myTile0":
            case "tile2":return tile2;
            case "myTile1":
            case "tile3":return tile3;
            case "myTile2":
            case "tile4":return tile4;
            case "myTile4":
            case "tile6":return tile6;
            case "myTile5":
            case "tile7":return tile7;
            case "myTile3":
            case "tile5":return tile5;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.

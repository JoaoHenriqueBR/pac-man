let Pacman: game.LedSprite = null
let comida: game.LedSprite = null
let fantasma: game.LedSprite = null
input.onButtonPressed(Button.A, function () {
    Pacman = game.createSprite(2, 2)
    comida = game.createSprite(4, 4)
    fantasma = game.createSprite(0, 0)
    fantasma.change(LedSpriteProperty.Blink, 50)
    comida.set(LedSpriteProperty.Brightness, 8)
    while (true) {
        basic.pause(400)
        if (fantasma.get(LedSpriteProperty.X) < Pacman.get(LedSpriteProperty.X)) {
            fantasma.change(LedSpriteProperty.X, 1)
        } else if (fantasma.get(LedSpriteProperty.X) > Pacman.get(LedSpriteProperty.X)) {
            fantasma.change(LedSpriteProperty.X, -1)
        } else if (fantasma.get(LedSpriteProperty.Y) < Pacman.get(LedSpriteProperty.Y)) {
            fantasma.change(LedSpriteProperty.Y, 1)
        } else if (fantasma.get(LedSpriteProperty.Y) > Pacman.get(LedSpriteProperty.Y)) {
            fantasma.change(LedSpriteProperty.Y, -1)
        }
        if (input.acceleration(Dimension.X) > 200) {
            Pacman.change(LedSpriteProperty.X, 1)
        } else if (input.acceleration(Dimension.X) < -200) {
            Pacman.change(LedSpriteProperty.X, -1)
        }
        if (input.acceleration(Dimension.Y) > 200) {
            Pacman.change(LedSpriteProperty.Y, 1)
        } else if (input.acceleration(Dimension.Y) < -200) {
            Pacman.change(LedSpriteProperty.Y, -1)
        }
        if (Pacman.isTouching(comida)) {
            game.addScore(1)
            comida.set(LedSpriteProperty.X, randint(0, 5))
            comida.set(LedSpriteProperty.Y, randint(0, 5))
            if (comida.get(LedSpriteProperty.X) < 2 && comida.get(LedSpriteProperty.Y) < 2) {
                fantasma.set(LedSpriteProperty.X, 4)
                fantasma.set(LedSpriteProperty.Y, 4)
            } else if (comida.get(LedSpriteProperty.X) > 2 && comida.get(LedSpriteProperty.Y) < 2) {
                fantasma.set(LedSpriteProperty.X, 0)
                fantasma.set(LedSpriteProperty.Y, 4)
            } else if (comida.get(LedSpriteProperty.X) < 2 && comida.get(LedSpriteProperty.Y) > 2) {
                fantasma.set(LedSpriteProperty.X, 4)
                fantasma.set(LedSpriteProperty.Y, 0)
            } else {
                fantasma.set(LedSpriteProperty.X, 0)
                fantasma.set(LedSpriteProperty.Y, 0)
            }
        }
        if (Pacman.isTouching(fantasma)) {
            game.gameOver()
        }
    }
})

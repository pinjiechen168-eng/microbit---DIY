let a = 0
let t = 1000
basic.forever(function () {
    a = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P2,
    PingUnit.Centimeters
    )
    if (a > 0 && a <= 10) {
        t = 100
    } else if (a > 10 && a <= 20) {
        t = 250
    } else if (a > 20 && a <= 30) {
        t = 500
    } else {
        t = 1000
    }
})
basic.forever(function () {
    music.playTone(988, music.beat(BeatFraction.Quarter))
    basic.pause(t)
})

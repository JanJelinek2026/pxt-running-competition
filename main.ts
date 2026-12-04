radio.setFrequencyBand(13) //0-83
radio.setTransmitPower(4) //0-7 dBm
radio.setGroup(46); //0-255

let actualLight = 0
let refferenceLight: number = 0
let tresholdLight = 30
let start: number = 0
let gameStarted: boolean = false

Sensors.SetLightLevel()
Sensors.OnLightDrop(function() { 
    radio.onReceivedValue(function(name: string, value: number) {
        if (name === "start") {
           input.onButtonPressed(Button.A, function() {
               radio.sendValue("konec", 2)
           })
        }
    })
})





radio.sendValue("nahoda", randint(1,9))


radio.onReceivedValue(function(name: string, value: number) {
    if (name === "nahoda") {
        radio.sendValue("return", value)
        basic.showNumber(value)
    }    
})

//  Programm name:    Test-Strom-Sensor
//  LDR Lichtabhängiger Widerstands-Sensor-Modul
//  ACS712
//  *************************************
//  V0 Erstausgabe    11.6.2026
// 
//  Init Variablen
//  =========================
let analogOutPin0 = AnalogPin.P0
//  P0..4, 10
let digitalOutPin6 = DigitalPin.P6
//  P5..20
let digitalOutPWMPin7 = DigitalPin.P7
//  P5..20
let analogInPin1 = AnalogPin.P1
//  P0..4, 10
let digitalInPinNr8 = DigitalPin.P8
//  P5..20
pins.setPull(digitalInPinNr8, PinPullMode.PullNone)
let digInP8 = 0
let anaInP1 = 0
basic.showIcon(IconNames.Heart)
basic.pause(1000)
led.enable(false)
let nr = 0
let time = 0
let u_factor = 3.3 / 1024
let i_factor = 200
//  mV/A
let calc_U = 0
let calc_I = 0
//  PWM
pins.analogWritePin(analogOutPin0, 0)
pins.analogSetPeriod(analogOutPin0, 1000)
//  Periode 100us, Bereich 10-250000 einstellbar, Muss nach write aufgerufen werden
pins.analogWritePin(digitalOutPWMPin7, 0)
pins.digitalWritePin(digitalOutPin6, 0)
//  Buttons
//  =========================
input.onButtonPressed(Button.A, function on_button_pressed_a() {
    console.log("A: write Pins")
    pins.analogWritePin(analogOutPin0, 1023 / 2)
    pins.digitalWritePin(digitalOutPin6, 1)
    pins.analogWritePin(digitalOutPWMPin7, 500)
})
input.onButtonPressed(Button.B, function on_button_pressed_b() {
    console.log("B: wrinte Pins 0")
    pins.analogWritePin(analogOutPin0, 0)
    pins.digitalWritePin(digitalOutPin6, 0)
    pins.analogWritePin(digitalOutPWMPin7, 0)
})
//  Funktions
//  =========================
//  Daten anzeigen
function showData() {
    let show = true
    if (show) {
        serial.writeValue("time: ", time)
        serial.writeLine("")
        serial.writeString("digInP8: " + digInP8)
        serial.writeLine("")
        serial.writeString("anaInP1: " + anaInP1 + "; calc_U: " + Math.round(calc_U * 100) / 100 + "; calc_I: " + Math.round(calc_I * 1000))
        serial.writeLine("")
    }
    
}

//  Main Loop
//  =========================
basic.forever(function on_forever() {
    
    nr += 1
    time = Math.round(input.runningTime() / 1000)
    digInP8 = pins.digitalReadPin(digitalInPinNr8)
    anaInP1 = pins.analogReadPin(analogInPin1)
    calc_U = anaInP1 * u_factor
    calc_I = (calc_U - 2.65) / i_factor * 1000
    if (nr > 10) {
        showData()
        nr = 0
    }
    
    pause(100)
})

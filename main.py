# Programm name:    Test-Strom-Sensor
# LDR Lichtabhängiger Widerstands-Sensor-Modul
# ACS712
# *************************************
# V0 Erstausgabe    11.6.2026
#

# Init Variablen
# =========================

analogOutPin0 = AnalogPin.P0    # P0..4, 10
digitalOutPin6 = DigitalPin.P6    # P5..20
digitalOutPWMPin7 = DigitalPin.P7    # P5..20

analogInPin1 = AnalogPin.P1    # P0..4, 10
digitalInPinNr8 = DigitalPin.P8    # P5..20
pins.set_pull(digitalInPinNr8, PinPullMode.PULL_NONE)
digInP8 = 0
anaInP1 = 0

basic.show_icon(IconNames.HEART)
basic.pause(1000)
led.enable(False)
nr = 0
time = 0
u_factor = 3.3 / 1024
i_factor = 200      # mV/A
calc_U = 0
calc_I = 0

# PWM
pins.analog_write_pin(analogOutPin0, 0)
pins.analog_set_period(analogOutPin0,1000)     # Periode 100us, Bereich 10-250000 einstellbar, Muss nach write aufgerufen werden
pins.analog_write_pin(digitalOutPWMPin7, 0)

pins.digital_write_pin(digitalOutPin6, 0)

# Buttons
# =========================
def on_button_pressed_a():
    print("A: write Pins")
    pins.analog_write_pin(analogOutPin0, 1023/2)
    pins.digital_write_pin(digitalOutPin6, 1)
    pins.analog_write_pin(digitalOutPWMPin7, 500)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_b():
    print("B: wrinte Pins 0")
    pins.analog_write_pin(analogOutPin0, 0)
    pins.digital_write_pin(digitalOutPin6, 0)
    pins.analog_write_pin(digitalOutPWMPin7, 0)
input.on_button_pressed(Button.B, on_button_pressed_b)

# Funktions
# =========================
# Daten anzeigen
def showData():

    show = True
    if show:
        serial.write_value("time: ", time)
        serial.write_line("")
        serial.write_string("digInP8: " + digInP8)
        serial.write_line("")
        serial.write_string("anaInP1: " + anaInP1+ "; calc_U: "+ Math.round(calc_U*100)/100+"; calc_I: "+ Math.round(calc_I*1000))
        serial.write_line("")

# Main Loop
# =========================
def on_forever():
    global nr, time, digInP8, anaInP1, calc_U, calc_I
    
    nr += 1
    time = Math.round(input.running_time()/1000)
    digInP8 = pins.digital_read_pin(digitalInPinNr8)
    anaInP1 = pins.analog_read_pin(analogInPin1)
    calc_U = anaInP1 * u_factor
    calc_I = (calc_U - 2.65) / i_factor * 1000
    if nr > 10:
        showData()
        nr = 0
    pause(100)
basic.forever(on_forever)

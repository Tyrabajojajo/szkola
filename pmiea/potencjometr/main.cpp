#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);

const int pot = A0;
const int motorPWM = 9;
const int IN1 = 7;
const int IN2 = 8;

const int offset = 512;

void setup() {
  pinMode(motorPWM, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);

  lcd.init();
  lcd.backlight();
}

void loop() {
  int wartosc = analogRead(pot);

  int sterowanie = offset - wartosc;

  sterowanie = map(sterowanie, -512, 512, -255, 255);
  sterowanie = constrain(sterowanie, -255, 255);

  if (sterowanie > 3) {
    digitalWrite(IN1, HIGH);
    digitalWrite(IN2, LOW);
    analogWrite(motorPWM, sterowanie);
  }
  else if (sterowanie < -3) {
    digitalWrite(IN1, LOW);
    digitalWrite(IN2, HIGH);
    analogWrite(motorPWM, -sterowanie);
  }
  else {
    digitalWrite(IN1, LOW);
    digitalWrite(IN2, LOW);
    analogWrite(motorPWM, 0);
  }

  int procent = map(wartosc, 0, 1023, 100, -100);

  lcd.setCursor(0, 0);
  lcd.print("Potencjometr:   ");

  lcd.setCursor(0, 1);
  lcd.print(procent);
  lcd.print("%      ");

  delay(50);
}
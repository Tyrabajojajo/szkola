
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

// Adres LCD: najczêœciej 0x27 lub 0x3F
LiquidCrystal_I2C lcd(0x27, 16, 2);

// Wlasne znaki 5x8

// 0 - sniezynka
byte snowflake[8] = {
  B00100,
  B10101,
  B01110,
  B11111,
  B01110,
  B10101,
  B00100,
  B00000
};

// 1 - choinka
byte tree[8] = {
  B00100,
  B01110,
  B11111,
  B00100,
  B01110,
  B11111,
  B00100,
  B00000
};

// 2 - gwiazdka
byte star[8] = {
  B00100,
  B01110,
  B11111,
  B01110,
  B00100,
  B00000,
  B00100,
  B00000
};

// 3 - prezent
byte gift[8] = {
  B00000,
  B01010,
  B11111,
  B10101,
  B11111,
  B11111,
  B11111,
  B00000
};

// 4 - dzwonek
byte bell[8] = {
  B00100,
  B01110,
  B01110,
  B01110,
  B11111,
  B00100,
  B00000,
  B00100
};

// 5 - druga sniezynka
byte snow2[8] = {
  B00100,
  B00100,
  B10101,
  B01110,
  B10101,
  B00100,
  B00100,
  B00000
};

// 6 - bombka
byte ball[8] = {
  B00100,
  B01110,
  B01110,
  B01110,
  B01110,
  B00100,
  B00000,
  B00000
};

// 7 - laseczka cukrowa
byte candy[8] = {
  B01100,
  B10010,
  B10010,
  B01100,
  B00110,
  B01001,
  B01001,
  B00110
};

unsigned long previousTime = 0;
int frame = 0;
int scroll = 0;

const char message[] = "   WESOLYCH SWIAT!   ";
const int messageLength = sizeof(message) - 1;

void setup() {
  lcd.init();
  lcd.backlight();

  // Tworzenie wlasnych znakow
  lcd.createChar(0, snowflake);
  lcd.createChar(1, tree);
  lcd.createChar(2, star);
  lcd.createChar(3, gift);
  lcd.createChar(4, bell);
  lcd.createChar(5, snow2);
  lcd.createChar(6, ball);
  lcd.createChar(7, candy);

  lcd.clear();

  lcd.setCursor(0, 0);
  lcd.print("   SWIETA 2026  ");
}

void loop() {

  // Animacja co 250 ms
  if (millis() - previousTime >= 900) {

    previousTime = millis();

    lcd.clear();

    // GORNY WIERSZ - przesuwany napis
    lcd.setCursor(0, 0);

    for (int i = 0; i < 16; i++) {
      lcd.print(message[(scroll + i) % messageLength]);
    }

    scroll++;

    if (scroll >= messageLength) {
      scroll = 0;
    }

    // DOLNY WIERSZ - animacja swiateczna
    lcd.setCursor(0, 1);

    // Snieg poruszajacy sie po ekranie
    for (int i = 0; i < 16; i++) {

      if ((i + frame) % 5 == 0) {
        lcd.write(byte(0));
      }
      else if ((i + frame) % 7 == 0) {
        lcd.write(byte(5));
      }
      else {
        lcd.print(" ");
      }
    }

    // Choinka na srodku
    lcd.setCursor(7, 1);

    if (frame % 2 == 0) {
      lcd.write(byte(1));
    } else {
      lcd.write(byte(2));
    }

    // Prezenty po bokach
    lcd.setCursor(3, 1);
    lcd.write(byte(3));

    lcd.setCursor(12, 1);
    lcd.write(byte(3));

    // Migajaca bombka
    if (frame % 2 == 0) {
      lcd.setCursor(9, 1);
      lcd.write(byte(6));

      lcd.setCursor(5, 1);
      lcd.write(byte(4));
    }
    else {
      lcd.setCursor(9, 1);
      lcd.write(byte(2));

      lcd.setCursor(5, 1);
      lcd.write(byte(7));
    }

    frame++;
  }
}

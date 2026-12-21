🎄 Christmas LCD Animation

<p align="center">
<img src="https://img.shields.io/badge/Arduino-UNO-00979D?style=for-the-badge&logo=arduino&logoColor=white" />
<img src="https://img.shields.io/badge/Display-LCD%2016x2-blue?style=for-the-badge" />
<img src="https://img.shields.io/badge/Language-C%2B%2B-orange?style=for-the-badge&logo=c%2B%2B" />
<img src="https://img.shields.io/badge/Theme-Christmas-red?style=for-the-badge" />
</p>

<p align="center">
<b>✨ Wprowadź świąteczny klimat na swoim wyświetlaczu LCD! ✨</b>
<br>
Animowany świąteczny baner stworzony na Arduino UNO z wykorzystaniem własnych znaków 5×8 i funkcji <code>createChar()</code>.
</p>

❄️ O projekcie

Christmas LCD Animation to niewielki projekt elektroniczny, który zamienia zwykły wyświetlacz LCD 16×2 w świąteczny ekran pełen animowanych ikonek.

Projekt wykorzystuje niestandardowe znaki tworzone bezpośrednio w pamięci LCD, dzięki czemu możemy wyświetlać własne grafiki, takie jak:

❄️ Animowane płatki śniegu
🎄 Świąteczna choinka
⭐ Migająca gwiazdka
🎁 Prezenty
🔔 Dzwonek
🍬 Świąteczna laseczka

Wszystko uzupełnia przewijający się napis WESOŁYCH ŚWIĄT!

🖥️ Wykorzystane komponenty
Komponent	Ilość
Arduino UNO	1
LCD 16×2 z modułem I2C	1
Przewody połączeniowe	4
Kabel USB	1
🔌 Schemat połączenia
LCD I2C	Arduino UNO
GND	GND
VCC	5V
SDA	A4
SCL	A5
⚙️ Wykorzystane technologie
Arduino C++ – logika programu i sterowanie animacją.
LiquidCrystal_I2C – obsługa wyświetlacza LCD.
createChar() – tworzenie własnych znaków 5×8 pikseli.
millis() – kontrolowanie animacji bez blokowania programu.
lcd.write() – wyświetlanie własnych ikon.
🚀 Uruchomienie projektu
Podłącz wyświetlacz LCD do Arduino UNO zgodnie z tabelą powyżej.
Otwórz Arduino IDE.
Zainstaluj bibliotekę LiquidCrystal_I2C.
Pobierz kod z tego repozytorium.
Otwórz plik .ino.
Wgraj program na Arduino UNO.
Ciesz się świąteczną animacją! 🎅

Uwaga: Domyślny adres I2C w programie to 0x27. W przypadku innego modułu może być konieczna zmiana na 0x3F.

🎞️ Animacja

Animacja wykorzystuje własne bitmapy 5×8 pikseli zapisane w pamięci CGRAM wyświetlacza.

Prędkość animacji można zmienić za pomocą wartości w warunku millis():

cpp
if (millis() - previousTime >= 600) {

Wartość	Efekt
250 ms	Szybka animacja
400 ms	Średnia prędkość
600 ms	Spokojna animacja
800 ms	Wolna animacja
1000 ms	Bardzo wolna animacja
🎨 Możliwości projektu

Projekt można w przyszłości rozbudować o:

🎅 Animowanego Mikołaja.
🌨️ Bardziej rozbudowaną animację padającego śniegu.
🎄 Choinkę ze zmieniającymi się ozdobami.
⏰ Zegar z datą.
🎵 Świąteczną melodię z wykorzystaniem buzzera.
📁 Struktura repozytorium
text
Christmas-LCD-Animation/
│
├── Christmas_LCD.ino
└── README.md

❤️ Autor

Projekt wykonany z wykorzystaniem Arduino UNO oraz wyświetlacza LCD 16×2.

<p align="center">
<b>🎄 MERRY CHRISTMAS & HAPPY CODING! 🎄</b>
<br>
<sub>Made with ❤️ and Arduino</sub>
</p>
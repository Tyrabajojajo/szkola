# ⚡ Dwukierunkowe Sterowanie Silnikiem DC z Arduino i LCD

Projekt oparty na platformie **Arduino**, który umożliwia płynną regulację kierunku oraz prędkości obrotowej silnika prądu stałego (DC) za pomocą potencjometru. Dodatkowo aktualny stan i procentowe wychylenie są prezentowane na wyświetlaczu LCD ze złączem I2C.

---

## 🛠️ Wymagane Komponenty

* **Arduino** (np. Uno, Nano, Mega)
* **Sterownik silnika** (np. L298N lub L9110S)
* **Silnik DC** (np. silnik szczotkowy 5V-12V)
* **Potencjometr** (10kΩ)
* **Wyświetlacz LCD 16x2** z konwerterem **I2C**
* Płytka stykowa i przewody połączeniowe
* Zewnętrzne źródło zasilania dla silnika (zalecane)

---

## 📌 Schemat Połączeń (Pinout)

| Komponent | Pin Arduino | Opis |
| :--- | :--- | :--- |
| **Potencjometr (środkowy pin)** | `A0` | Odczyt pozycji potencjometru |
| **Sterownik silnika (ENA / PWM)** | `Pin 9` | Regulacja prędkości (PWM) |
| **Sterownik silnika (IN1)** | `Pin 7` | Kierunek obrotów 1 |
| **Sterownik silnika (IN2)** | `Pin 8` | Kierunek obrotów 2 |
| **Wyświetlacz LCD (SDA)** | `A4` (lub SDA) | Transmisja danych I2C |
| **Wyświetlacz LCD (SCL)** | `A5` (lub SCL) | Sygnał zegarowy I2C |

> **⚠️ Uwaga:** Pamiętaj o pozycjonowaniu wspólnej masy (`GND`) między Arduino, sterownikiem silnika a zewnętrznym zasilaczem.

---

## 💻 Wymagane Biblioteki

Aby kod zadziałał poprawnie, upewnij się, że masz zainstalowaną bibliotekę do obsługi wyświetlacza LCD przez I2C:
* **LiquidCrystal_I2C** (możesz ją pobrać bezpośrednio z Menedżera Bibliotek w Arduino IDE).
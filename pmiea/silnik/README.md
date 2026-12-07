<div align="center">

# ⚙️ DC Motor Controller — Arduino

**Płynna regulacja prędkości i kierunku obrotów silnika DC przy użyciu potencjometru oraz sygnału PWM.**

![Platform](https://img.shields.io/badge/Platform-Arduino-00979D?style=for-the-badge&logo=arduino&logoColor=white)
![Language](https://img.shields.io/badge/Language-C%2B%2B-00599C?style=for-the-badge&logo=c%2B%2B&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

</div>

---

## 📖 O projekcie

Ten projekt to lekki i responsywny sterownik silnika prądu stałego (DC) oparty na mikrokontrolerze **Arduino**. Umożliwia intuicyjną kontrolę nad napędem w obu kierunkach za pomocą zwykłego potencjometru (lub pojedynczej osi joysticka).

Zaimplementowana **martwa strefa (deadzone)** w centralnym położeniu zapobiega przypadkowemu drganiu silnika w stanie spoczynku, a wbudowany podgląd w **Monitorze Szeregowym** ułatwia kalibrację i debugowanie w czasie rzeczywistym.

### ✨ Główne funkcje
* 🔄 **Dwukierunkowe sterowanie** — płynne przejście między jazdą do przodu, zatrzymaniem a biegiem wstecznym.
* ⚡ **Regulacja prędkości PWM** — pełny zakres mocy od `0` do `255`.
* 🎯 **Martwa strefa (`±2%`)** — stabilny postój w pozycji neutralnej bez buczenia silnika.
* 📊 **Telemetria na żywo** — podgląd aktualnego wysterowania procentowego oraz wartości PWM przez UART (`9600 baud`).

---

## 🛠️ Wymagane komponenty

* **Płytka Arduino** (np. Uno, Nano, Mega)
* **Mostek H / sterownik silnika** (np. `L298N`, `TB6612FNG` lub `L9110S`)
* **Silnik prądu stałego (DC)**
* **Potencjometr obrotowy** (np. `10kΩ`) lub moduł joysticka analogowego
* **Zasilanie zewnętrzne dla silnika** (dopasowane do napięcia silnika)
* **Przewody połączeniowe** i płytka stykowa

---

## 🔌 Schemat podłączenia

| Komponent | Pin / Wyprowadzenie | Pin Arduino | Funkcja |
| :--- | :---: | :---: | :--- |
| **Sterownik silnika** | `ENA` (PWM) | `D9` | Regulacja prędkości obrotowej |
| **Sterownik silnika** | `IN1` | `D7` | Kierunek obrotów — kanał A |
| **Sterownik silnika** | `IN2` | `D8` | Kierunek obrotów — kanał B |
| **Potencjometr** | Środkowy pin (Sygnał) | `A0` | Odczyt pozycji (`0–1023`) |
| **Potencjometr** | Skrajne piny | `5V` / `GND` | Zasilanie dzielnika napięcia |

> [!TIP]
> Pamiętaj o połączeniu masy (`GND`) zewnętrznego zasilacza silnika z masą (`GND`) płytki Arduino — bez wspólnej masy sterowanie PWM nie będzie działać poprawnie.

---

## ⚙️ Zasada działania

```text
[Potencjometr A0] ──► Odczyt (0..1023)
                           │
                           ▼
                   Mapowanie (-100..100%)
                           │
                           ├──► |wartość| < 3%  ──► STOP (PWM = 0)
                           ├──► wartość > 0     ──► PRZÓD (IN1: HIGH, IN2: LOW)
                           └──► wartość < 0     ──► TYŁ   (IN1: LOW, IN2: HIGH)
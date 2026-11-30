# 🧺 Projekt Sterownika Pralki (Arduino + LCD + Klawiatura)

Projekt prostego prototypu sterownika pralki opartego na platformie Arduino, wyposażonego w wyświetlacz LCD oraz klawiaturę matrycową. Całość opiera się na prostej maszynie stanów zdefiniowanej za pomocą makr `#define`.

---

## 🛠️ Wykorzystane komponenty

* **Arduino** (np. Uno / Mega)
* **Wyświetlacz LCD 16x2** (z interfejsem I2C, np. `Adafruit_LiquidCrystal`)
* **Klawiatura matrycowa 4x4** (`Keypad`)
* **Element wykonawczy (silnik)** – sterowany przez pin cyfrowy (np. przekaźnik / silnik DC podłączony do pinu 10)

---

## 🔌 Schemat połączeń (Pinout)

### Klawiatura matrycowa 4x4
* **Wiersze (Row Pins):** Piny Arduino `2, 3, 4, 5`
* **Kolumny (Col Pins):** Piny Arduino `6, 7, 8, 9`

### Silnik / Przekaźnik
* **Sterowanie silnikiem:** Pin Arduino `10`

### Wyświetlacz LCD (I2C)
* Podłączony standardowo do linii SDA i SCL wybranego modelu Arduino.

---

## 📋 Stany maszyny stanów (State Machine)

1. **`STAN_WYLACZONY` (0):** Ekran powitalny. Urządzenie czeka na włączenie.
   * Klawisz `0` – Przejście do menu wyboru programów.
2. **`STAN_MENU` (1):** Wybór programu prania.
   * Klawisz `1` – Uruchomienie programu **STANDARD** (czas trwania: 5 sekund).
   * Klawisz `2` – Uruchomienie programu **BAWEŁNA** (czas trwania: 3,5 sekundy).
   * Klawisz `0` lub `*` – Powrót do stanu wyłączenia.
3. **`STAN_STANDARD` (2):** Trwa pranie w trybie standardowym (silnik włączony). Po upływie czasu następuje zakończenie i powrót do wyłączenia.
4. **`STAN_BAWELNA` (3):** Trwa pranie w trybie bawełna (silnik włączony). Po upływie czasu następuje zakończenie i powrót do wyłączenia.

---

## 🚀 Instrukcja obsługi

1. Skopiuj kod źródłowy do środowiska **Arduino IDE**.
2. Upewnij się, że masz zainstalowane wymagane biblioteki:
   * `Adafruit_LiquidCrystal`
   * `Keypad`
3. Wgraj program na płytkę Arduino.
4. Po uruchomieniu na wyświetlaczu pojawi się komunikat `Wylaczone` oraz podpowiedź `0 = Wlacz`.
5. Naciśnij `0`, wybierz program klawiszem `1` lub `2` i obserwuj pracę symulowanego silnika oraz odliczanie czasu!

---

## 📄 Licencja
Projekt udostępniany w celach edukacyjnych i hobbystycznych. Możesz go dowolnie modyfikować i rozbudowywać (np. dodając odczyt temperatury z czujnika czy obsługę grzałki).
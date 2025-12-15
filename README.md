# Tango PHP Formatter 🐘 
**The Definitive PHP Formatter for VS Code**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg?style=flat-square)](https://marketplace.visualstudio.com/items?itemName=SarkarMrinal.tango-php-formatter)
[![PHP](https://img.shields.io/badge/PHP-8.2%2B-xD.svg?style=flat-square&logo=php&logoColor=white)](https://php.net)

---

## 💡 The Story Behind Tango PHP Formatter 

> *"I was searching everywhere for a solid extension to format my **Laravel API** code, but I just couldn't find one that worked reliably without a headache. So, I decided to build it myself."*

**Tango PHP Formatter** was born out of necessity. It combines the industry-standard power of **Prettier** with the robustness of the **PHP Plugin**, all wrapped up in a zero-configuration package. It's designed to let you focus on your logic, not your semicolons.

---

## ✨ Why You'll Love It

### 🚀 **Instant, Zero-Config Formatting**
Stop fighting with `.json` config files. Tango works immediately upon installation. Just press format, and watch your code dance into place.

### 🐘 **Perfect for Laravel & Modern PHP**
Whether you are building a complex API in **Laravel**, a Symfony app, or raw PHP scripts, this handles your function formatting, array alignment, and closure indentation perfectly.

### ⚡ **Blazing Fast & 100% Offline**
It is heavily optimized. It lazy-loads the formatting engine only when you need it, ensuring your VS Code startup remains instant. Plus, it runs entirely locally—**zero network calls**, ensuring 100% privacy for your code.

### 🛡️ **Smart Defaults (The "Tango Standard")**
We've chosen the settings that professional PHP developers actually use:
-   **100 Character Line Width**: Readable on modern screens without aggressive wrapping.
-   **4 Space Indentation**: The clean, standard structure.
-   **Single Quotes**: For that idiomatic, clean PHP look.

---

## 📦 Installation

### Option 1: Install from VSIX (Manual)
1.  Download `tango-php-formatter-1.0.0.vsix` from the **[Releases](https://github.com/SarkarMrinal/tango-php-formatter/releases)** page.
2.  Open **VS Code**.
3.  Go to the **Extensions** view (`Ctrl+Shift+X`).
4.  Click the `...` (Views and More Actions) menu at the top right.
5.  Select **Install from VSIX...** and choose the downloaded file.

### Option 2: Marketplace (Coming Soon)

---

## 🚀 Usage

Tango PHP Formatter replaces the default PHP formatter.

1.  Open any `.php` file.
2.  **Right Click** > **Format Document**.
    *   *Or shortcut:* `Shift + Alt + F` (Windows) / `Shift + Option + F` (Mac).
3.  Select **Tango PHP Formatter** if prompted.

---

## ⚙️ Customization (Optional)

It is opinionated, but it listens to you. You can tweak the rhythm in **VS Code Settings**:

| Setting | Default | Description |
| :--- | :--- | :--- |
| `tango-php-formatter.printWidth` | `100` | Line length before wrapping. |
| `tango-php-formatter.tabWidth` | `4` | Number of spaces per indent. |
| `tango-php-formatter.singleQuote` | `true` | Convert `"` to `'` where possible. |

---

## ❤️ Powered By

- **[Prettier](https://prettier.io/)**
- **[@prettier/plugin-php](https://github.com/prettier/plugin-php)**

---

### 👨‍💻 Built By
**[@SarkarMrinal](https://github.com/SarkarMrinal)**


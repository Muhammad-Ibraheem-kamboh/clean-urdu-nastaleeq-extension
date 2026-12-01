<p align="center">
  <img src="icon128.png" alt="Clean Urdu & English Typography Logo" width="84" />
</p>

# Clean Urdu & English Typography (Chrome Extension) ✍️

<p align="center">
  <img src="preview.png" alt="Extension Popup Interface" width="380">
</p>

<p align="center">
  <strong>High-readability Urdu Nastaleeq & customizable modern English typography across the web with zero layout shifts.</strong>
</p>

<p align="center">
  <a href="https://github.com/Muhammad-Ibraheem-kamboh/clean-urdu-nastaleeq-extension/releases">
    <img src="https://img.shields.io/github/v/release/Muhammad-Ibraheem-kamboh/clean-urdu-nastaleeq-extension?color=0052FF&label=Release&style=flat-square" alt="Release"/>
  </a>
  <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-E34F26?style=flat-square&logo=googlechrome&logoColor=white" alt="Manifest V3"/>
  <img src="https://img.shields.io/badge/Scripts-Nastaleeq%20%7C%20Inter%20%7C%20Lexend-098551?style=flat-square" alt="Fonts"/>
  <a href="LICENSE">
    <img src="https://img.shields.io/github/license/Muhammad-Ibraheem-kamboh/clean-urdu-nastaleeq-extension?style=flat-square&color=0052FF" alt="License"/>
  </a>
</p>

---

## 🌟 Technical Problem Solved

Standard web font extensions often suffer from architectural limitations:
1. **DOM Structure Mutations**: Indiscriminately overriding `*` elements disrupts responsive layouts, flexboxes, and tables.
2. **Icon & Symbol Corruption**: Universal font replacement causes icon fonts (Material Symbols, FontAwesome, SVG icons) to display as missing glyph boxes.
3. **Ascender/Descender Collisions**: Complex scripts like Nastaleeq require expanded vertical rhythm to prevent adjacent text line overlapping.
4. **Content Security Policy (CSP) Restrictions**: Modern applications (such as Gemini, Claude, and GitHub) restrict local extension font protocol execution (`chrome-extension://`).
5. **Code Block Degradation**: Monospace developer blocks (`code`, `pre`, `kbd`) often lose tabular spacing.

---

## 🛡️ Architecture & Engineering Solutions

- **Zero-Reflow CSS `unicode-range` Interception**: Targets specifically Arabic script ranges (`U+0600-06FF`, `U+0750-077F`, `U+08A0-08FF`, `U+FB50-FDFF`, `U+FE70-FEFF`) leaving Latin and numeric characters completely untouched.
- **Strict Component Isolation**: Explicitly preserves code blocks and icon font libraries.
- **Dynamic Vertical Rhythm**: Automatically enforces proportional line-height (`2.1`) for right-to-left and Nastaleeq-script contexts.
- **CSP-Compliant Font Streaming**: Delivers authorized font assets via recognized endpoints and local system fallbacks.
- **Dual-Script Typography Engine**: Supports synchronized English font styling (Inter, Lexend, Merriweather) alongside native Nastaleeq rendering.

---

## 🚀 1-Click Installation (For Users)

1. Download **`clean-urdu-nastaleeq-v1.0.0.zip`** from [Releases](https://github.com/Muhammad-Ibraheem-kamboh/clean-urdu-nastaleeq-extension/releases).
2. Unzip the folder on your computer.
3. Open Google Chrome (or Edge/Brave) and navigate to `chrome://extensions`.
4. Turn on **Developer mode** toggle in the top-right corner.
5. Click **Load unpacked** and select the unzipped folder. That's it!

---

## 👨‍💻 Author & Contributions
Created by **Muhammad Ibrahim (Abdaal)** ([@Muhammad-Ibraheem-kamboh](https://github.com/Muhammad-Ibraheem-kamboh)).

Contributions, issues, and feature requests are welcome! If this extension makes reading Urdu easier on the web, please give it a **⭐ Star on GitHub**!

---

## 📜 License
Distributed under the **MIT License**. See `LICENSE` for details.

# Clean Urdu & English Typography (Chrome Extension)

A lightweight Manifest V3 Chrome extension providing high-readability Urdu Nastaleeq and selectable modern English typography across web applications without causing document layout reflows or breaking UI components.

## Technical Problem Solved

Standard web font extensions often suffer from architectural limitations:
1. **DOM Structure Mutations**: Indiscriminately overriding `*` elements disrupts responsive layouts, flexboxes, and tables.
2. **Icon & Symbol Corruption**: Universal font replacement causes icon fonts (Material Symbols, FontAwesome, SVG icons) to display as missing glyph boxes.
3. **Ascender/Descender Collisions**: Complex scripts like Nastaleeq require expanded vertical rhythm to prevent adjacent text line overlapping.
4. **Content Security Policy (CSP) Restrictions**: Modern applications (such as Gemini, Claude, and GitHub) restrict local extension font protocol execution (`chrome-extension://`).
5. **Code Block Degradation**: Monospace developer blocks (`code`, `pre`, `kbd`) often lose tabular spacing.

## Architecture & Engineering Solutions

- **Zero-Reflow CSS `unicode-range` Interception**: Targets specifically Arabic script ranges (`U+0600-06FF`, `U+0750-077F`, `U+08A0-08FF`, `U+FB50-FDFF`, `U+FE70-FEFF`) leaving Latin and numeric characters completely untouched.
- **Strict Component Isolation**: Explicitly preserves code blocks and icon font libraries.
- **Dynamic Vertical Rhythm**: Automatically enforces proportional line-height (`2.1`) for right-to-left and Nastaleeq-script contexts.
- **CSP-Compliant Font Streaming**: Delivers authorized font assets via recognized endpoints and local system fallbacks.
- **Dual-Script Typography Engine**: Supports synchronized English font styling (Inter, Lexend, Merriweather) alongside native Nastaleeq rendering.

## Installation

1. Clone or download this repository.
2. Navigate to `chrome://extensions` in Google Chrome.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the repository root folder.

## License
MIT License

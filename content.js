// Clean Urdu & English Typography Engine v2.2
(function() {
  const STYLE_ID = 'clean-typography-en-style';

  const FONTS_CONFIG = {
    'inter': {
      name: 'Inter',
      fallback: 'sans-serif',
      regular: 'https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2',
      bold: 'https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa25L7SUc.woff2'
    },
    'lexend': {
      name: 'Lexend',
      fallback: 'sans-serif',
      regular: 'https://fonts.gstatic.com/s/lexend/v26/wlpwgwvFAVdoq2_v-6QU.woff2',
      bold: 'https://fonts.gstatic.com/s/lexend/v26/wlpwgwvFAVdoq2_v9aQU4Wc.woff2'
    },
    'merriweather': {
      name: 'Merriweather',
      fallback: 'serif',
      regular: 'https://fonts.gstatic.com/s/merriweather/v33/u-4e0qyriQwlOrhSvowK_l5UcA6zuSYEqOzpPe3HOZJ5eX1WtLaQwmYiSeqqJ-k.woff2',
      bold: 'https://fonts.gstatic.com/s/merriweather/v33/u-4e0qyriQwlOrhSvowK_l5UcA6zuSYEqOzpPe3HOZJ5eX1WtLaQwmYiSeqkJ-mFqA.woff2'
    }
  };

  function applyEnglishFont(fontKey) {
    const existing = document.getElementById(STYLE_ID);
    if (!fontKey || fontKey === 'none' || !FONTS_CONFIG[fontKey]) {
      if (existing) existing.remove();
      return;
    }

    const cfg = FONTS_CONFIG[fontKey];
    const fontName = 'CleanActiveEnglishFont';

    const css = `
      /* 1. Declare the active English font using Google Fonts CDN (Allowed by CSP everywhere) */
      @font-face {
        font-family: '${fontName}';
        font-style: normal;
        font-weight: 100 500;
        src: url('${cfg.regular}') format('woff2');
        font-display: swap;
      }
      @font-face {
        font-family: '${fontName}';
        font-style: normal;
        font-weight: 600 900;
        src: url('${cfg.bold}') format('woff2');
        font-display: swap;
      }

      /* 2. Overwrite common web fonts so Gemini, Google, Meta & Twitter adopt it seamlessly */
      @font-face {
        font-family: 'Google Sans';
        font-style: normal;
        font-weight: 100 500;
        src: url('${cfg.regular}') format('woff2');
        font-display: swap;
      }
      @font-face {
        font-family: 'Google Sans';
        font-style: normal;
        font-weight: 600 900;
        src: url('${cfg.bold}') format('woff2');
        font-display: swap;
      }

      @font-face {
        font-family: 'Google Sans Text';
        font-style: normal;
        font-weight: 100 500;
        src: url('${cfg.regular}') format('woff2');
        font-display: swap;
      }
      @font-face {
        font-family: 'Google Sans Text';
        font-style: normal;
        font-weight: 600 900;
        src: url('${cfg.bold}') format('woff2');
        font-display: swap;
      }

      @font-face {
        font-family: 'Roboto';
        font-style: normal;
        font-weight: 100 500;
        src: url('${cfg.regular}') format('woff2');
        font-display: swap;
      }
      @font-face {
        font-family: 'Roboto';
        font-style: normal;
        font-weight: 600 900;
        src: url('${cfg.bold}') format('woff2');
        font-display: swap;
      }

      /* 3. Urdu Nastaleeq Override: English font MUST yield to Nastaleeq for all Urdu characters */
      @font-face {
        font-family: '${fontName}';
        font-style: normal;
        font-weight: 100 900;
        src: local('Jameel Noori Nastaleeq'), local('Noto Nastaliq Urdu');
        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF;
      }
      @font-face {
        font-family: 'Google Sans';
        font-style: normal;
        font-weight: 100 900;
        src: local('Jameel Noori Nastaleeq'), local('Noto Nastaliq Urdu');
        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF;
      }
      @font-face {
        font-family: 'Google Sans Text';
        font-style: normal;
        font-weight: 100 900;
        src: local('Jameel Noori Nastaleeq'), local('Noto Nastaliq Urdu');
        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF;
      }

      /* 4. Override CSS Variables used by Gemini, Claude, ChatGPT, etc. */
      :root, html, body {
        --gem-font-family: '${fontName}', ${cfg.fallback} !important;
        --font-family-body: '${fontName}', ${cfg.fallback} !important;
        --font-family-display: '${fontName}', ${cfg.fallback} !important;
      }

      /* 5. Direct DOM Selector Overrides */
      body, main, article, section,
      p, li, a, h1, h2, h3, h4, h5, h6,
      message-content, message-content *,
      markdown-renderer, markdown-renderer *,
      .model-response-text, .model-response-text *,
      .query-content, .query-content *,
      .conversation-container, .conversation-container *,
      input, textarea, button, label, blockquote, dt, dd, th, td {
        font-family: '${fontName}', ${cfg.fallback} !important;
      }

      /* 6. Protect Code Blocks, Icons, Material Symbols and SVGs */
      code, code *,
      pre, pre *,
      kbd, samp, var,
      [class*="icon" i], [class*="Icon"],
      [class*="material-symbols" i], [class*="material-icons" i],
      [class*="fa-" i], [class*="glyph" i], [class*="octicon" i],
      svg, svg *, i, [aria-hidden="true"] {
        font-family: inherit !important;
      }
      code, pre, kbd, samp {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace !important;
      }

      /* 7. Preserve Urdu Nastaleeq styling with line heights */
      :lang(ur), :lang(ur-PK), [lang="ur"], [dir="rtl"] {
        font-family: 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif !important;
        line-height: 2.1 !important;
      }
    `;

    if (existing) {
      existing.textContent = css;
    } else {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = css;
      (document.head || document.documentElement).appendChild(style);
    }
  }

  // 1. Initial load from local storage
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get({ englishFont: 'none' }, function(data) {
      applyEnglishFont(data.englishFont);
    });

    // 2. Listen for storage changes across tabs
    chrome.storage.onChanged.addListener(function(changes, area) {
      if (area === 'local' && changes.englishFont) {
        applyEnglishFont(changes.englishFont.newValue);
      }
    });
  }

  // 3. Listen for instant direct messages from popup
  if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
      if (request && request.action === 'setEnglishFont') {
        applyEnglishFont(request.font);
        sendResponse({ status: 'applied', font: request.font });
      }
    });
  }
})();

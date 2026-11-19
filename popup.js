document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.font-card');
  const toast = document.getElementById('save-toast');

  function showToast(fontName) {
    if (!toast) return;
    toast.textContent = `Applied: ${fontName} ✅`;
    toast.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 1800);
  }

  function setActiveCard(fontKey) {
    if (!fontKey) fontKey = 'none';
    cards.forEach(card => {
      if (card.getAttribute('data-font') === fontKey) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });
  }

  // 1. Instant sync from popup's localStorage (zero flicker)
  const cachedFont = localStorage.getItem('cleanUrduEnglishFont');
  if (cachedFont) {
    setActiveCard(cachedFont);
  }

  // 2. Fetch authoritative state from chrome.storage.local
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get({ englishFont: cachedFont || 'none' }, function(data) {
      if (data && data.englishFont) {
        setActiveCard(data.englishFont);
        localStorage.setItem('cleanUrduEnglishFont', data.englishFont);
      }
    });
  }

  // 3. Click handler for each option
  cards.forEach(card => {
    card.addEventListener('click', function() {
      const selectedFont = this.getAttribute('data-font') || 'none';
      const label = this.querySelector('.font-name')?.textContent?.trim() || selectedFont;

      // Update UI
      setActiveCard(selectedFont);
      showToast(selectedFont === 'none' ? 'Original Site Fonts' : label.split(' ')[0]);

      // Cache locally
      localStorage.setItem('cleanUrduEnglishFont', selectedFont);

      // Save to chrome.storage.local
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ englishFont: selectedFont });
      }

      // Also dispatch direct message to the active tab for zero-delay live update
      if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.query) {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
          if (tabs && tabs[0] && tabs[0].id) {
            chrome.tabs.sendMessage(tabs[0].id, {
              action: 'setEnglishFont',
              font: selectedFont
            }, function(response) {
              // Ignore errors if tab doesn't have content script
              if (chrome.runtime.lastError) {}
            });
          }
        });
      }
    });
  });
});

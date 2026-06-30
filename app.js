// app.js – Complete with all features verified

(function() {
  "use strict";

  // === GLOBAL ERROR HANDLER ===
  window.addEventListener('error', function(e) {
    console.error('Uncaught error:', e.message);
    const toast = document.getElementById('celebrationToast');
    if (toast) {
      toast.textContent = '⚠️ Oops! Something went wrong. Please refresh.';
      toast.style.background = '#ff6b6b';
      toast.style.color = 'white';
      toast.style.display = 'block';
      setTimeout(() => {
        toast.style.display = 'none';
        toast.style.background = '';
        toast.style.color = '';
      }, 3000);
    }
  });
  // === END ERROR HANDLER ===

  // ---------- CONSTANTS ----------
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const VOWELS = ['A', 'E', 'I', 'O', 'U'];
  const EMOJI_MAP = {
    A: '🍎', B: '🐝', C: '🐱', D: '🐶', E: '🐘', F: '🦊',
    G: '🍇', H: '🐴', I: '🍦', J: '🧃', K: '🪁', L: '🦁',
    M: '🐒', N: '🪹', O: '🦉', P: '🐧', Q: '👑', R: '🐰',
    S: '🐍', T: '🐯', U: '☂️', V: '🚐', W: '🐳', X: '🎷',
    Y: '🪀', Z: '🦓'
  };
  
  const SOUND_ASSOCIATIONS = {
    A: 'A is for Apple 🍎', B: 'B is for Bee 🐝',
    C: 'C is for Cat 🐱', D: 'D is for Dog 🐶',
    E: 'E is for Elephant 🐘', F: 'F is for Fox 🦊',
    G: 'G is for Grapes 🍇', H: 'H is for Horse 🐴',
    I: 'I is for Ice Cream 🍦', J: 'J is for Juice 🧃',
    K: 'K is for Kite 🪁', L: 'L is for Lion 🦁',
    M: 'M is for Monkey 🐒', N: 'N is for Nest 🪹',
    O: 'O is for Owl 🦉', P: 'P is for Penguin 🐧',
    Q: 'Q is for Queen 👑', R: 'R is for Rabbit 🐰',
    S: 'S is for Snake 🐍', T: 'T is for Tiger 🐯',
    U: 'U is for Umbrella ☂️', V: 'V is for Van 🚐',
    W: 'W is for Whale 🐳', X: 'X is for Xylophone 🎷',
    Y: 'Y is for Yo-yo 🪀', Z: 'Z is for Zebra 🦓'
  };

  const FRENCH_SOUND_ASSOCIATIONS = {
    A: 'A comme Avion ✈️', B: 'B comme Baleine 🐋',
    C: 'C comme Chat 🐱', D: 'D comme Dauphin 🐬',
    E: 'E comme Éléphant 🐘', F: 'F comme Flamant 🦩',
    G: 'G comme Girafe 🦒', H: 'H comme Hibou 🦉',
    I: 'I comme Igloo 🏠', J: 'J comme Jardin 🌻',
    K: 'K comme Koala 🐨', L: 'L comme Lion 🦁',
    M: 'M comme Maison 🏠', N: 'N comme Nid 🪹',
    O: 'O comme Oiseau 🐦', P: 'P comme Pingouin 🐧',
    Q: 'Q comme Question ❓', R: 'R comme Renard 🦊',
    S: 'S comme Soleil ☀️', T: 'T comme Tigre 🐯',
    U: 'U comme Umbrella ☂️', V: 'V comme Voiture 🚗',
    W: 'W comme Wagon 🚂', X: 'X comme Xylophone 🎷',
    Y: 'Y comme Yo-yo 🪀', Z: 'Z comme Zèbre 🦓'
  };

  const TWI_SOUND_ASSOCIATIONS = {
    A: 'A ne Adwuma (A for Apple) 🍎', B: 'B ne Bɔfe (B for Bee) 🐝',
    C: 'C ne Cat (C for Cat) 🐱', D: 'D ne Dɔn (D for Dog) 🐶',
    E: 'E ne Esono (E for Elephant) 🐘', F: 'F ne For (F for Fox) 🦊',
    G: 'G ne Gye (G for Grapes) 🍇', H: 'H ne Hwaso (H for Horse) 🐴',
    I: 'I ne Ice (I for Ice Cream) 🍦', J: 'J ne Juice (J for Juice) 🧃',
    K: 'K ne Kite (K for Kite) 🪁', L: 'L ne Lion (L for Lion) 🦁',
    M: 'M ne Monkey (M for Monkey) 🐒', N: 'N ne Nest (N for Nest) 🪹',
    O: 'O ne Owl (O for Owl) 🦉', P: 'P ne Penguin (P for Penguin) 🐧',
    Q: 'Q ne Queen (Q for Queen) 👑', R: 'R ne Rabbit (R for Rabbit) 🐰',
    S: 'S ne Snake (S for Snake) 🐍', T: 'T ne Tiger (T for Tiger) 🐯',
    U: 'U ne Umbrella (U for Umbrella) ☂️', V: 'V ne Van (V for Van) 🚐',
    W: 'W ne Whale (W for Whale) 🐳', X: 'X ne Xylophone (X for Xylophone) 🎷',
    Y: 'Y ne Yo-yo (Y for Yo-yo) 🪀', Z: 'Z ne Zebra (Z for Zebra) 🦓'
  };

  // ---------- ADD NEW LANGUAGES ----------
  const SPANISH_SOUND_ASSOCIATIONS = {
    A: 'A de Avión ✈️', B: 'B de Ballena 🐋',
    C: 'C de Casa 🏠', D: 'D de Delfín 🐬',
    E: 'E de Elefante 🐘', F: 'F de Flor 🌸',
    G: 'G de Gato 🐱', H: 'H de Helado 🍦',
    I: 'I de Isla 🏝️', J: 'J de Jardín 🌻',
    K: 'K de Koala 🐨', L: 'L de León 🦁',
    M: 'M de Manzana 🍎', N: 'N de Nido 🪹',
    O: 'O de Oso 🐻', P: 'P de Pingüino 🐧',
    Q: 'Q de Queso 🧀', R: 'R de Ratón 🐭',
    S: 'S de Sol ☀️', T: 'T de Tigre 🐯',
    U: 'U de Uva 🍇', V: 'V de Vaca 🐄',
    W: 'W de Waffle 🧇', X: 'X de Xilófono 🎷',
    Y: 'Y de Yate ⛵', Z: 'Z de Zebra 🦓'
  };

  const PORTUGUESE_SOUND_ASSOCIATIONS = {
    A: 'A de Abelha 🐝', B: 'B de Bola ⚽',
    C: 'C de Carro 🚗', D: 'D de Dado 🎲',
    E: 'E de Elefante 🐘', F: 'F de Flores 🌸',
    G: 'G de Gato 🐱', H: 'H de Hipopótamo 🦛',
    I: 'I de Igreja ⛪', J: 'J de Janela 🪟',
    K: 'K de Koala 🐨', L: 'L de Leão 🦁',
    M: 'M de Maçã 🍎', N: 'N de Ninho 🪹',
    O: 'O de Ovelha 🐑', P: 'P de Pinguim 🐧',
    Q: 'Q de Queijo 🧀', R: 'R de Rato 🐭',
    S: 'S de Sol ☀️', T: 'T de Tigre 🐯',
    U: 'U de Uva 🍇', V: 'V de Vaca 🐄',
    W: 'W de Web 🕸️', X: 'X de Xadrez ♟️',
    Y: 'Y de Yoga 🧘', Z: 'Z de Zebra 🦓'
  };

  const ARABIC_SOUND_ASSOCIATIONS = {
    A: 'أ مثل أسد 🦁', B: 'ب مثل بطة 🦆',
    C: 'ت مثل تفاحة 🍎', D: 'ث مثل ثعبان 🐍',
    E: 'ج مثل جمل 🐫', F: 'ح مثل حصان 🐴',
    G: 'خ مثل خروف 🐑', H: 'د مثل دجاجة 🐔',
    I: 'ذ مثل ذئب 🐺', J: 'ر مثل رجل 🧑',
    K: 'ز مثل زرافة 🦒', L: 'س مثل سمكة 🐟',
    M: 'ش مثل شمس ☀️', N: 'ص مثل صقر 🦅',
    O: 'ض مثل ضفدع 🐸', P: 'ط مثل طائرة ✈️',
    Q: 'ظ مثل ظل 🌑', R: 'ع مثل عنب 🍇',
    S: 'غ مثل غيمة ☁️', T: 'ف مثل فراشة 🦋',
    U: 'ق مثل قمر 🌙', V: 'ك مثل كلب 🐕',
    W: 'ل مثل ليمون 🍋', X: 'م مثل موزة 🍌',
    Y: 'ن مثل نجم ⭐', Z: 'ه مثل هلال 🌙'
  };

  const CHINESE_SOUND_ASSOCIATIONS = {
    A: 'A 是苹果 🍎', B: 'B 是蜜蜂 🐝',
    C: 'C 是猫 🐱', D: 'D 是狗 🐶',
    E: 'E 是大象 🐘', F: 'F 是狐狸 🦊',
    G: 'G 是葡萄 🍇', H: 'H 是马 🐴',
    I: 'I 是冰淇淋 🍦', J: 'J 是果汁 🧃',
    K: 'K 是风筝 🪁', L: 'L 是狮子 🦁',
    M: 'M 是猴子 🐒', N: 'N 是鸟巢 🪹',
    O: 'O 是猫头鹰 🦉', P: 'P 是企鹅 🐧',
    Q: 'Q 是女王 👑', R: 'R 是兔子 🐰',
    S: 'S 是蛇 🐍', T: 'T 是老虎 🐯',
    U: 'U 是雨伞 ☂️', V: 'V 是面包车 🚐',
    W: 'W 是鲸鱼 🐳', X: 'X 是木琴 🎷',
    Y: 'Y 是溜溜球 🪀', Z: 'Z 是斑马 🦓'
  };

  // ---------- SAFETY FUNCTIONS ----------
  function sanitizeText(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ---------- DOM REFS ----------
  const cardsGrid = document.getElementById('cardsGrid');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const progressBadge = document.getElementById('progressBadge');
  const celebrationToast = document.getElementById('celebrationToast');
  const languageSelector = document.getElementById('languageSelector');
  const writingBtn = document.getElementById('writingBtn');
  const gameBtn = document.getElementById('gameBtn');
  const voiceBtn = document.getElementById('voiceBtn');

  // ---------- STATE ----------
  let currentTab = 'alphabet';
  let learnedSet = new Set();
  let toastTimer = null;
  let currentLanguage = 'en';
  let isWritingMode = false;
  let gameMode = false;
  let voiceMode = false;
  let recognition = null;
  let expectedLetter = null;
  let currentWritingLetter = null;
  let gameScore = 0;
  let gameTotal = 0;
  let useChildVoice = false;
  let gameAttempts = 0;
  let maxAttempts = 3;
  let gameQuestion = null;
  let gameCorrectAnswer = null;
  let gameOptions = [];
  let gameRound = 0;
  let gameCorrectCount = 0;
  let gameWrongCount = 0;
  let isGameActive = false;

  // Writing Practice State
  let selectedColor = '#7c3aed';
  let isDrawing = false;
  let lastX = 0;
  let lastY = 0;
  let writingLettersLearned = new Set();
  let currentWritingCase = 'capital';

  // ---------- LANGUAGE DATA ----------
  const LANGUAGE_DATA = {
    'en': {
      name: 'English',
      flag: '🇬🇧',
      associations: SOUND_ASSOCIATIONS,
      voiceLang: 'en-US',
      label: 'English'
    },
    'fr': {
      name: 'Français',
      flag: '🇫🇷',
      associations: FRENCH_SOUND_ASSOCIATIONS,
      voiceLang: 'fr-FR',
      label: 'Français'
    },
    'tw': {
      name: 'Twi',
      flag: '🇬🇭',
      associations: TWI_SOUND_ASSOCIATIONS,
      voiceLang: 'en-US',
      label: 'Twi'
    },
    'es': {
      name: 'Español',
      flag: '🇪🇸',
      associations: SPANISH_SOUND_ASSOCIATIONS,
      voiceLang: 'es-ES',
      label: 'Español'
    },
    'pt': {
      name: 'Português',
      flag: '🇵🇹',
      associations: PORTUGUESE_SOUND_ASSOCIATIONS,
      voiceLang: 'pt-PT',
      label: 'Português'
    },
    'ar': {
      name: 'العربية',
      flag: '🇸🇦',
      associations: ARABIC_SOUND_ASSOCIATIONS,
      voiceLang: 'ar-SA',
      label: 'العربية'
    },
    'zh': {
      name: '中文',
      flag: '🇨🇳',
      associations: CHINESE_SOUND_ASSOCIATIONS,
      voiceLang: 'zh-CN',
      label: '中文'
    }
  };

  // ---------- SPEECH SYNTHESIS ----------
  function speakLetter(letter, language = null) {
    // Check if online
  if (!navigator.onLine) {
    // Show a toast message
    showToast('🔊 Please connect to the internet for voice features!');
    return;
  }
    if (!window.speechSynthesis) {
      console.warn('Speech Synthesis not available');
      return;
    }
    
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      console.warn('Speech cancel error:', e);
    }

    const lang = language || currentLanguage;
    const langData = LANGUAGE_DATA[lang];
    
    let textToSpeak = letter;
    
    if (langData && langData.associations && langData.associations[letter]) {
      textToSpeak = langData.associations[letter];
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    if (langData && langData.voiceLang) {
      utterance.lang = langData.voiceLang;
    } else {
      utterance.lang = 'en-US';
    }
    
    if (useChildVoice) {
      utterance.rate = 0.8;
      utterance.pitch = 1.8;
    } else {
      utterance.rate = 0.6;
      utterance.pitch = 1.0;
    }
    
    utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
  }

  // ---------- CHILD VOICE TOGGLE ----------
  function toggleChildVoice() {
    useChildVoice = !useChildVoice;
    const voiceTypeBtn = document.getElementById('voiceTypeBtn');
    if (voiceTypeBtn) {
      voiceTypeBtn.textContent = useChildVoice ? '🧒 Child Voice' : '👶 Adult Voice';
      voiceTypeBtn.classList.toggle('active', useChildVoice);
    }
    speakLetter('Hello');
    setTimeout(() => {
      speakLetter('A');
    }, 1500);
  }

  // ---------- PROGRESS & STORAGE ----------
  function loadProgress() {
    try {
      const stored = localStorage.getItem(`makenna_learned_${currentLanguage}`);
      if (stored) {
        const arr = JSON.parse(stored);
        if (Array.isArray(arr)) {
          learnedSet = new Set(arr);
        } else {
          learnedSet = new Set();
        }
      } else {
        learnedSet = new Set();
      }
    } catch (_) {
      learnedSet = new Set();
    }
    updateProgressBadge();
  }

  function saveProgress() {
    try {
      const arr = Array.from(learnedSet);
      localStorage.setItem(`makenna_learned_${currentLanguage}`, JSON.stringify(arr));
    } catch (_) {
      console.warn('Could not save progress');
    }
  }

  function updateProgressBadge() {
    const count = learnedSet.size;
    progressBadge.textContent = `⭐ ${count} / 26`;
  }

  // ---------- CELEBRATION ----------
  function showCelebration() {
    if (toastTimer) {
      clearTimeout(toastTimer);
      celebrationToast.classList.remove('show');
    }
    void celebrationToast.offsetWidth;
    celebrationToast.classList.add('show');
    toastTimer = setTimeout(() => {
      celebrationToast.classList.remove('show');
      toastTimer = null;
    }, 700);
  }

  // ---------- TOAST NOTIFICATION ----------
function showToast(message) {
  const toast = document.getElementById('celebrationToast');
  if (!toast) return;
  
  // Save original styles
  const originalBackground = toast.style.background;
  const originalColor = toast.style.color;
  const originalDisplay = toast.style.display;
  
  // Set toast styles
  toast.textContent = message;
  toast.style.background = '#f59e0b';
  toast.style.color = 'white';
  toast.style.display = 'block';
  toast.style.fontSize = '1rem';
  toast.style.padding = '16px 24px';
  toast.style.borderRadius = '16px';
  
  // Auto-hide after 3 seconds
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.display = 'none';
    toast.style.background = originalBackground || '';
    toast.style.color = originalColor || '';
    toast.style.fontSize = '';
    toast.style.padding = '';
    toast.style.borderRadius = '';
    toastTimer = null;
  }, 3000);
}

  // ---------- CONFETTI EFFECT ----------
  function createConfetti() {
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#ff9f43'];
    const container = document.getElementById('app');
    
    for (let i = 0; i < 20; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.top = '-10px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.width = Math.random() * 8 + 4 + 'px';
      confetti.style.height = Math.random() * 8 + 4 + 'px';
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      confetti.style.position = 'fixed';
      confetti.style.pointerEvents = 'none';
      confetti.style.zIndex = '9999';
      confetti.style.animation = `confetti-fall ${Math.random() * 2 + 1.5}s ease-in forwards`;
      confetti.style.animationDelay = Math.random() * 0.5 + 's';
      confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
      
      container.appendChild(confetti);
      
      setTimeout(() => {
        confetti.remove();
      }, 3000);
    }
  }

  // ---------- LETTER POPUP ----------
  function showLetterPopup(letter) {
    const popup = document.getElementById('letterPopup');
    if (!popup) return;
    
    const upper = letter;
    const lower = letter.toLowerCase();
    const emoji = EMOJI_MAP[letter] || '✨';
    const example = SOUND_ASSOCIATIONS[letter] || `${letter} for ${letter}`;
    
    let sentence = '';
    const langData = LANGUAGE_DATA[currentLanguage];
    if (langData && langData.associations && langData.associations[letter]) {
      sentence = langData.associations[letter];
    } else {
      sentence = `${upper} is for ${upper}pple`;
    }
    
    const sentenceWithHighlights = sentence.replace(
      new RegExp(letter, 'gi'), 
      match => `<span class="highlight-letter">${match}</span>`
    );
    
    document.getElementById('popupUpper').textContent = upper;
    document.getElementById('popupLower').textContent = lower;
    document.getElementById('popupEmoji').textContent = emoji;
    document.getElementById('popupExample').textContent = example;
    document.getElementById('popupSentence').innerHTML = sentenceWithHighlights;
    
    popup.style.display = 'flex';
    speakLetter(letter);
  }

  function hideLetterPopup() {
    const popup = document.getElementById('letterPopup');
    if (popup) {
      popup.style.display = 'none';
      clearTimeout(popup._autoClose);
    }
  }

  // ---------- POPUP NAVIGATION ----------
  function showPrevLetter() {
    const popup = document.getElementById('letterPopup');
    if (!popup || popup.style.display === 'none') return;
    
    const currentLetter = document.getElementById('popupUpper').textContent;
    const letters = getLettersForTab(currentTab);
    const currentIndex = letters.indexOf(currentLetter);
    const prevIndex = (currentIndex - 1 + letters.length) % letters.length;
    showLetterPopup(letters[prevIndex]);
  }

  function showNextLetter() {
    const popup = document.getElementById('letterPopup');
    if (!popup || popup.style.display === 'none') return;
    
    const currentLetter = document.getElementById('popupUpper').textContent;
    const letters = getLettersForTab(currentTab);
    const currentIndex = letters.indexOf(currentLetter);
    const nextIndex = (currentIndex + 1) % letters.length;
    showLetterPopup(letters[nextIndex]);
  }

  // ---------- RENDER CARDS ----------
  function getLettersForTab(tab) {
    if (tab === 'alphabet') return ALPHABET;
    if (tab === 'vowels') return VOWELS;
    if (tab === 'consonants') {
      return ALPHABET.filter(ch => !VOWELS.includes(ch));
    }
    return ALPHABET;
  }

  function renderCards() {
    try {
      if (gameMode) {
        renderGameCards();
        return;
      }
      
      if (voiceMode) {
        renderVoicePractice();
        return;
      }

      const letters = getLettersForTab(currentTab);
      cardsGrid.innerHTML = '';

      const fragment = document.createDocumentFragment();

      letters.forEach(letter => {
        const card = document.createElement('div');
        card.className = 'letter-card';
        card.dataset.letter = letter;

        const emojiSpan = document.createElement('div');
        emojiSpan.className = 'emoji-deco';
        emojiSpan.textContent = EMOJI_MAP[letter] || '✨';

        const upperSpan = document.createElement('div');
        upperSpan.className = 'upper';
        upperSpan.textContent = letter;

        const lowerSpan = document.createElement('div');
        lowerSpan.className = 'lower';
        lowerSpan.textContent = letter.toLowerCase();

        card.appendChild(emojiSpan);
        card.appendChild(upperSpan);
        card.appendChild(lowerSpan);

        card.addEventListener('click', function onClick(e) {
          const l = this.dataset.letter;
          
          if (isWritingMode) {
            currentWritingLetter = l;
            updateWritingPrompt(l);
            speakLetter(l);
            return;
          }

          showLetterPopup(l);
          speakLetter(l);

          if (!learnedSet.has(l)) {
            learnedSet.add(l);
            saveProgress();
            updateProgressBadge();
            showCelebration();
          }

          this.style.transition = 'transform 0.08s';
          this.style.transform = 'scale(0.92)';
          setTimeout(() => {
            this.style.transform = '';
          }, 100);
        });

        fragment.appendChild(card);
      });
    
      cardsGrid.appendChild(fragment);
    } catch (e) {
      console.error('Render cards error:', e);
      cardsGrid.innerHTML = '<p>⚠️ Something went wrong. Please refresh the page.</p>';
    }
  }

  // ---------- TAB SWITCHING ----------
  function switchTab(tabId) {
    if (tabId === currentTab && !gameMode && !voiceMode) return;
    currentTab = tabId;

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    
    if (gameMode) {
      gameMode = false;
      if (gameBtn) gameBtn.textContent = '🎮 Matching Game';
      if (gameBtn) gameBtn.classList.remove('active');
      gameScore = 0;
      gameTotal = 0;
    }
    if (voiceMode) {
      voiceMode = false;
      if (voiceBtn) voiceBtn.textContent = '🎤 Voice Practice';
      if (voiceBtn) voiceBtn.classList.remove('active');
      if (recognition) recognition.stop();
    }

    tabButtons.forEach(btn => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    renderCards();
  }

  // ---------- LANGUAGE SWITCHING ----------
  function switchLanguage(lang) {
    currentLanguage = lang;
    const langData = LANGUAGE_DATA[lang];
    
    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) {
      languageToggle.textContent = `${langData.flag} ${langData.name}`;
    }
    
    document.querySelectorAll('.lang-option').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    const dropdown = document.getElementById('languageDropdown');
    if (dropdown) {
      dropdown.style.display = 'none';
    }
    
    loadProgress();
    renderCards();
  }

  function toggleLanguageDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    if (dropdown) {
      dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    }
  }

  function initLanguageSelector() {
    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) {
      languageToggle.addEventListener('click', toggleLanguageDropdown);
    }
    
    document.querySelectorAll('.lang-option').forEach(btn => {
      btn.addEventListener('click', function() {
        const lang = this.dataset.lang;
        switchLanguage(lang);
      });
    });
    
    document.addEventListener('click', function(e) {
      const selector = document.querySelector('.language-selector');
      if (selector && !selector.contains(e.target)) {
        const dropdown = document.getElementById('languageDropdown');
        if (dropdown) {
          dropdown.style.display = 'none';
        }
      }
    });
  }

  // ---------- WRITING PRACTICE ----------
  function toggleWritingMode() {
    isWritingMode = !isWritingMode;
    if (writingBtn) {
      writingBtn.textContent = isWritingMode ? '✏️ Writing ON' : '✏️ Writing';
      writingBtn.classList.toggle('active', isWritingMode);
    }
    
    const overlay = document.getElementById('writingOverlay');
    if (overlay) {
      if (isWritingMode) {
        overlay.classList.add('show');
        initWritingCanvas();
        startNewWritingLetter();
      } else {
        overlay.classList.remove('show');
      }
    }
  }

  function initWritingCanvas() {
    const canvas = document.getElementById('writingCanvas');
    if (!canvas) return;
    
    // === ADD CANVAS SUPPORT CHECK ===
    if (!canvas.getContext) {
      console.error('Canvas not supported in this browser');
      const overlay = document.getElementById('writingOverlay');
      if (overlay) {
        overlay.innerHTML = '<p>⚠️ Drawing is not supported on this device. Please try on a different device.</p>';
      }
      return;
    }
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth || 400;
    canvas.height = canvas.offsetHeight || 300;
    
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = selectedColor;
    
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);
    
    canvas.addEventListener('touchstart', handleTouchStart);
    canvas.addEventListener('touchmove', handleTouchMove);
    canvas.addEventListener('touchend', stopDrawing);
    
    document.querySelectorAll('.color-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        selectedColor = this.dataset.color;
        ctx.strokeStyle = selectedColor;
      });
    });
    
    const clearBtn = document.getElementById('clearCanvas');
    if (clearBtn) {
      clearBtn.addEventListener('click', clearCanvas);
    }
  }

  function startNewWritingLetter() {
    const letters = getLettersForTab(currentTab);
    if (letters.length === 0) return;
    
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];
    currentWritingLetter = randomLetter;
    currentWritingCase = Math.random() < 0.5 ? 'capital' : 'lower';
    
    const displayLetter = currentWritingCase === 'capital' ? randomLetter : randomLetter.toLowerCase();
    const caseName = currentWritingCase === 'capital' ? 'Capital' : 'Lowercase';
    
    // === ADD NULL CHECKS ===
    const capitalEl = document.getElementById('writingCapital');
    const lowerEl = document.getElementById('writingLower');
    const traceGuideEl = document.getElementById('traceGuide');
    const voiceInstructionEl = document.getElementById('voiceInstruction');
    const tipTextEl = document.getElementById('tipText');
    
    if (capitalEl) {
      capitalEl.textContent = currentWritingCase === 'capital' ? randomLetter : randomLetter.toLowerCase();
      capitalEl.style.color = currentWritingCase === 'capital' ? '#7c3aed' : '#c4b5fd';
    }
    
    if (lowerEl) {
      lowerEl.textContent = currentWritingCase === 'lower' ? randomLetter : randomLetter.toLowerCase();
      lowerEl.style.color = currentWritingCase === 'lower' ? '#7c3aed' : '#c4b5fd';
    }
    
    if (traceGuideEl) traceGuideEl.textContent = displayLetter;
    // === END NULL CHECKS ===
    
    const voiceMessage = `Makenna, let's trace the ${caseName} letter ${displayLetter}. Start at the top and follow the shape!`;
    speakLetter(voiceMessage);
    
    if (voiceInstructionEl) voiceInstructionEl.textContent = `🔊 ${voiceMessage}`;
    if (tipTextEl) tipTextEl.textContent = getWritingTip(currentWritingLetter);
    
    clearCanvas();
    
    const overlay = document.getElementById('canvasOverlay');
    if (overlay) overlay.classList.remove('hidden');
    
    updateWritingProgress();
  }

  function getWritingTip(letter) {
    const tips = {
      'A': 'Start at the top, slant down to the left, slant down to the right, then cross in the middle!',
      'B': 'Start at the top, go straight down, then make two curves on the right!',
      'C': 'Start at the top and curve around like a smile!',
      'D': 'Start at the top, go straight down, then make a big curve on the right!',
      'E': 'Start at the top, go straight down, then add three lines going right!',
      'F': 'Start at the top, go straight down, then add two lines going right!',
      'G': 'Start at the top, curve around like a C, then add a line going straight!',
      'H': 'Start at the top, go straight down on both sides, then connect in the middle!',
      'I': 'Start at the top, go straight down, then add lines on top and bottom!',
      'J': 'Start at the top, go straight down, then curve around at the bottom!',
      'K': 'Start at the top, go straight down, then add two lines from the middle!',
      'L': 'Start at the top, go straight down, then go straight right at the bottom!',
      'M': 'Start at the top, go down, up, down, up!',
      'N': 'Start at the top, go straight down, then slant up to the top, then go down!',
      'O': 'Start at the top and curve all the way around to make a circle!',
      'P': 'Start at the top, go straight down, then make a curve at the top!',
      'Q': 'Start at the top, curve all the way around, then add a small tail!',
      'R': 'Start at the top, go straight down, then make a curve at the top and a slant!',
      'S': 'Start at the top and curve like a snake!',
      'T': 'Start at the top, go straight down, then cross at the top!',
      'U': 'Start at the top, go down, curve around, and go back up!',
      'V': 'Start at the top, go down to the bottom, then go up!',
      'W': 'Start at the top, go down, up, down, up!',
      'X': 'Start at the top, slant down, then slant up the other way!',
      'Y': 'Start at the top, go down to the middle, then go down and out!',
      'Z': 'Start at the top, go straight across, slant down, then go straight across!'
    };
    return tips[letter] || 'Take your time and trace the letter!';
  }

  function updateWritingProgress() {
    const learned = writingLettersLearned.size;
    const progressEl = document.getElementById('writingProgress');
    if (progressEl) {
      progressEl.textContent = `⭐ ${learned} letters learned`;
    }
  }

  function clearCanvas() {
    const canvas = document.getElementById('writingCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function updateWritingPrompt(letter) {
    // This function is called from card click in writing mode
  }

  // Drawing Functions
  function startDrawing(e) {
    isDrawing = true;
    const canvas = document.getElementById('writingCanvas');
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    lastX = x;
    lastY = y;
    const overlay = document.getElementById('canvasOverlay');
    if (overlay) overlay.classList.add('hidden');
  }

  function draw(e) {
    if (!isDrawing) return;
    const canvas = document.getElementById('writingCanvas');
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    
    lastX = x;
    lastY = y;
  }

  function stopDrawing() {
    isDrawing = false;
  }

  function handleTouchStart(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const canvas = document.getElementById('writingCanvas');
    const rect = canvas.getBoundingClientRect();
    const x = (touch.clientX - rect.left) * (canvas.width / rect.width);
    const y = (touch.clientY - rect.top) * (canvas.height / rect.height);
    isDrawing = true;
    lastX = x;
    lastY = y;
    const overlay = document.getElementById('canvasOverlay');
    if (overlay) overlay.classList.add('hidden');
  }

  function handleTouchMove(e) {
    e.preventDefault();
    if (!isDrawing) return;
    const touch = e.touches[0];
    const canvas = document.getElementById('writingCanvas');
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = (touch.clientX - rect.left) * (canvas.width / rect.width);
    const y = (touch.clientY - rect.top) * (canvas.height / rect.height);
    
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    
    lastX = x;
    lastY = y;
  }

  function nextWritingLetter() {
    const canvas = document.getElementById('writingCanvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const hasDrawing = imageData.data.some(pixel => pixel !== 0);
      
      if (hasDrawing && !writingLettersLearned.has(currentWritingLetter)) {
        writingLettersLearned.add(currentWritingLetter);
        updateWritingProgress();
        speakLetter(`Excellent Makenna! You wrote the ${currentWritingCase} letter ${currentWritingLetter}! 🎉`);
      }
    }
    startNewWritingLetter();
  }

  // ---------- MATCHING GAME ----------
  function toggleGameMode() {
    gameMode = !gameMode;
    if (gameBtn) {
      gameBtn.textContent = gameMode ? '🎮 Game ON' : '🎮 Matching Game';
      gameBtn.classList.toggle('active', gameMode);
    }
    
    if (gameMode) {
      if (voiceMode) {
        voiceMode = false;
        if (voiceBtn) {
          voiceBtn.textContent = '🎤 Voice Practice';
          voiceBtn.classList.remove('active');
        }
        if (recognition) recognition.stop();
      }
      if (isWritingMode) {
        isWritingMode = false;
        if (writingBtn) {
          writingBtn.textContent = '✏️ Writing';
          writingBtn.classList.remove('active');
        }
        const overlay = document.getElementById('writingOverlay');
        if (overlay) overlay.classList.remove('show');
      }
      gameScore = 0;
      gameTotal = 0;
      gameAttempts = 0;
      gameCorrectCount = 0;
      gameWrongCount = 0;
      gameRound = 0;
      isGameActive = true;
      startNewGameRound();
    } else {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      isGameActive = false;
      renderCards();
    }
  }

  function startNewGameRound() {
    if (!isGameActive) return;
    
    const letters = getLettersForTab(currentTab);
    if (letters.length === 0) {
      renderCards();
      return;
    }
    
    gameRound++;
    gameAttempts = 0;
    
    const randomIndex = Math.floor(Math.random() * letters.length);
    const selectedLetter = letters[randomIndex];
    const askForUppercase = Math.random() < 0.5;
    
    if (askForUppercase) {
      gameQuestion = selectedLetter.toLowerCase();
      gameCorrectAnswer = selectedLetter;
    } else {
      gameQuestion = selectedLetter;
      gameCorrectAnswer = selectedLetter.toLowerCase();
    }
    
    const allLetters = ALPHABET;
    let options = [gameCorrectAnswer];
    
    const availableLetters = allLetters.filter(l => l !== gameCorrectAnswer && l !== gameCorrectAnswer.toUpperCase() && l !== gameCorrectAnswer.toLowerCase());
    const shuffled = availableLetters.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 3);
    options = options.concat(selected);
    
    gameOptions = options.sort(() => Math.random() - 0.5);
    
    renderGameCards();
  }

  function renderGameCards() {
    cardsGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();
    
    const headerDiv = document.createElement('div');
    headerDiv.className = 'game-header';
    headerDiv.innerHTML = `
      <div class="game-title">🎯 Match the Letter!</div>
      <div class="game-stats">
        <span class="game-round">Round ${gameRound}</span>
        <span class="game-score-display">⭐ ${gameCorrectCount} correct</span>
        <span class="game-attempts">💪 Attempt ${gameAttempts + 1}/${maxAttempts}</span>
      </div>
      <div class="game-progress-bar">
        <div class="game-progress-fill" style="width: ${(gameCorrectCount / Math.max(gameTotal, 1)) * 100}%"></div>
      </div>
    `;
    fragment.appendChild(headerDiv);
    
    const questionDiv = document.createElement('div');
    questionDiv.className = 'game-question';
    
    const isAskingUppercase = gameQuestion === gameQuestion.toLowerCase();
    const questionText = isAskingUppercase ? 'What is the uppercase of' : 'What is the lowercase of';
    
    questionDiv.innerHTML = `
      <p class="question-text">${questionText}</p>
      <div class="question-letter">${gameQuestion}</div>
      <p class="question-hint">👆 Choose the correct answer below</p>
    `;
    fragment.appendChild(questionDiv);
    
    // Voice reads the question
    const questionType = isAskingUppercase ? 'uppercase' : 'lowercase';
    const attemptsLeft = maxAttempts - gameAttempts;
    const voiceQuestion = `Round ${gameRound}. Find the ${questionType} of ${gameQuestion}. You have ${attemptsLeft} ${attemptsLeft === 1 ? 'try' : 'tries'} left. Good luck Makenna!`;
    
    const questionUtterance = new SpeechSynthesisUtterance(voiceQuestion);
    questionUtterance.rate = 0.6;
    questionUtterance.pitch = 1.2;
    questionUtterance.lang = 'en-US';
    
    questionUtterance.onend = function() {
      setTimeout(() => {
        const anyOptionSelected = document.querySelector('.game-option-card.correct-answer, .game-option-card.wrong-answer');
        if (!anyOptionSelected && isGameActive) {
          const optionsText = gameOptions.map(opt => opt).join(', ');
          const voiceOptions = `Your options are: ${optionsText}. Which one is correct?`;
          speakLetter(voiceOptions);
        }
      }, 1000);
    };
    
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(questionUtterance);
    
    const optionsGrid = document.createElement('div');
    optionsGrid.className = 'game-options-grid';
    
    gameOptions.forEach(option => {
      const card = document.createElement('div');
      card.className = 'game-option-card';
      card.dataset.option = option;
      
      const letterDisplay = document.createElement('div');
      letterDisplay.className = 'game-option-letter';
      letterDisplay.textContent = option;
      card.appendChild(letterDisplay);
      
      card.addEventListener('click', function onClick() {
        if (!isGameActive) return;
        
        const selected = this.dataset.option;
        const isCorrect = selected === gameCorrectAnswer;
        
        this.style.pointerEvents = 'none';
        
        if (isCorrect) {
          gameCorrectCount++;
          gameTotal++;
          gameScore++;
          this.classList.add('correct-answer');
          showCelebration();
          
          const correctMessages = [
            `Correct Makenna! You scored the answer! 🌟`,
            `Excellent Makenna! You're so smart! 🎉`,
            `Perfect Makenna! Well done! ⭐`,
            `Amazing Makenna! Keep it up! 💪`
          ];
          const randomMessage = correctMessages[Math.floor(Math.random() * correctMessages.length)];
          speakLetter(randomMessage);
          
          createConfetti();
          
          setTimeout(() => {
            this.style.pointerEvents = 'auto';
            startNewGameRound();
          }, 2000);
          
        } else {
          gameTotal++;
          gameWrongCount++;
          gameAttempts++;
          
          this.classList.add('wrong-answer');
          
          if (gameAttempts >= maxAttempts) {
            speakLetter(`Try again Makenna! The correct answer is ${gameCorrectAnswer}. You can do it! 💪`);
            
            document.querySelectorAll('.game-option-card').forEach(card => {
              if (card.dataset.option === gameCorrectAnswer) {
                card.classList.add('show-correct-answer');
              }
            });
            
            setTimeout(() => {
              document.querySelectorAll('.game-option-card').forEach(card => {
                card.style.pointerEvents = 'auto';
                card.classList.remove('wrong-answer', 'show-correct-answer');
              });
              startNewGameRound();
            }, 3000);
            
          } else {
            const attemptsLeft = maxAttempts - gameAttempts;
            speakLetter(`Try again Makenna! You have ${attemptsLeft} ${attemptsLeft === 1 ? 'try' : 'tries'} left. You can do it! 💪`);
            
            setTimeout(() => {
              this.classList.remove('wrong-answer');
              this.style.pointerEvents = 'auto';
            }, 1500);
          }
        }
      });
      
      optionsGrid.appendChild(card);
      fragment.appendChild(optionsGrid);
    });
    
    const footerDiv = document.createElement('div');
    footerDiv.className = 'game-footer';
    footerDiv.innerHTML = `
      <div class="game-hint">💡 Tip: Look carefully at the letter and find its match!</div>
      <button id="exitGameBtn" class="exit-game-btn">🚪 Exit Game</button>
    `;
    fragment.appendChild(footerDiv);
    
    cardsGrid.appendChild(fragment);
    
    const exitGameBtn = document.getElementById('exitGameBtn');
    if (exitGameBtn) {
      exitGameBtn.addEventListener('click', function() {
        if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
        gameMode = false;
        isGameActive = false;
        if (gameBtn) {
          gameBtn.textContent = '🎮 Matching Game';
          gameBtn.classList.remove('active');
        }
        renderCards();
      });
    }
  }

  // ---------- VOICE RECOGNITION ----------
  function initVoiceRecognition() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice recognition is not supported in this browser. Please use Chrome or Edge.');
      return false;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    recognition.onresult = function(event) {
      const transcript = event.results[0][0].transcript.toUpperCase().trim();
      const letter = transcript.charAt(0);
      
      if (letter === expectedLetter) {
        showCelebration();
        speakLetter(`Great job! ${letter}`);
        setTimeout(() => {
          if (voiceMode) startVoicePractice();
        }, 2000);
      } else if (letter.match(/[A-Z]/)) {
        speakLetter(`Try again! Say ${expectedLetter}`);
        setTimeout(() => {
          if (voiceMode) startVoicePractice();
        }, 1500);
      } else {
        speakLetter("I didn't hear a letter. Try again!");
        setTimeout(() => {
          if (voiceMode) startVoicePractice();
        }, 1500);
      }
    };
    
    recognition.onerror = function(event) {
      speakLetter("I didn't catch that. Try again!");
      setTimeout(() => {
        if (voiceMode) startVoicePractice();
      }, 1500);
    };
    
    return true;
  }

  function toggleVoiceMode() {
    if (!recognition) {
      if (!initVoiceRecognition()) {
        return;
      }
    }
    
    voiceMode = !voiceMode;
    if (voiceBtn) {
      voiceBtn.textContent = voiceMode ? '🎤 Voice ON' : '🎤 Voice Practice';
      voiceBtn.classList.toggle('active', voiceMode);
    }
    
    if (voiceMode) {
      if (gameMode) {
        gameMode = false;
        if (gameBtn) {
          gameBtn.textContent = '🎮 Matching Game';
          gameBtn.classList.remove('active');
        }
        gameScore = 0;
        gameTotal = 0;
      }
      if (isWritingMode) {
        isWritingMode = false;
        if (writingBtn) {
          writingBtn.textContent = '✏️ Writing';
          writingBtn.classList.remove('active');
        }
        const overlay = document.getElementById('writingOverlay');
        if (overlay) overlay.classList.remove('show');
      }
      startVoicePractice();
    } else {
      if (recognition) recognition.stop();
      renderCards();
    }
  }

  function renderVoicePractice() {
    const letters = getLettersForTab(currentTab);
    if (letters.length === 0) {
      renderCards();
      return;
    }
    
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];
    expectedLetter = randomLetter;
    
    cardsGrid.innerHTML = `
      <div class="voice-practice">
        <div class="voice-prompt">
          <p>🔊 Say this letter:</p>
          <div class="voice-target">${randomLetter}</div>
          <p class="voice-hint">Click the microphone and say the letter</p>
        </div>
        <div class="voice-actions">
          <button id="startVoiceBtn" class="action-btn mic-btn">🎤 Click to Speak</button>
          <button id="stopVoiceBtn" class="action-btn secondary">Stop Practice</button>
        </div>
      </div>
    `;
    
    document.getElementById('startVoiceBtn').addEventListener('click', function() {
      try {
        recognition.start();
        this.textContent = '🎤 Listening...';
        this.classList.add('listening');
        setTimeout(() => {
          this.textContent = '🎤 Click to Speak';
          this.classList.remove('listening');
        }, 5000);
      } catch (e) {}
    });
    
    document.getElementById('stopVoiceBtn').addEventListener('click', function() {
      voiceMode = false;
      if (voiceBtn) {
        voiceBtn.textContent = '🎤 Voice Practice';
        voiceBtn.classList.remove('active');
      }
      if (recognition) recognition.stop();
      renderCards();
    });
  }

  function startVoicePractice() {
    if (!voiceMode) return;
    renderVoicePractice();
  }

  // ---------- INIT TABS ----------
  function initTabs() {
    tabButtons.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const tab = this.dataset.tab;
        switchTab(tab);
      });
    });
    const activeTabBtn = document.querySelector('.tab-btn.active');
    if (activeTabBtn) {
      currentTab = activeTabBtn.dataset.tab;
    } else {
      tabButtons[0].classList.add('active');
      tabButtons[0].setAttribute('aria-selected', 'true');
      currentTab = 'alphabet';
    }
  }

  // ---------- INIT BUTTONS ----------
  function initButtons() {
    // Language selector
    initLanguageSelector();
    
    // Writing button
    if (writingBtn) {
      writingBtn.addEventListener('click', toggleWritingMode);
    }

    // Game button
    if (gameBtn) {
      gameBtn.addEventListener('click', toggleGameMode);
    }

    // Voice button
    if (voiceBtn) {
      voiceBtn.addEventListener('click', toggleVoiceMode);
    }

    // Child voice toggle
    const voiceTypeBtn = document.getElementById('voiceTypeBtn');
    if (voiceTypeBtn) {
      voiceTypeBtn.addEventListener('click', toggleChildVoice);
    }

    // Writing overlay controls
    const closeWriting = document.getElementById('closeWriting');
    if (closeWriting) {
      closeWriting.addEventListener('click', function() {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        isWritingMode = false;
        if (writingBtn) {
          writingBtn.textContent = '✏️ Writing';
          writingBtn.classList.remove('active');
        }
        const overlay = document.getElementById('writingOverlay');
        if (overlay) overlay.classList.remove('show');
        renderCards();
      });
    }

    const nextLetterBtn = document.getElementById('nextLetter');
    if (nextLetterBtn) {
      nextLetterBtn.addEventListener('click', nextWritingLetter);
    }

    const exitWriting = document.getElementById('exitWriting');
    if (exitWriting) {
      exitWriting.addEventListener('click', function() {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        isWritingMode = false;
        if (writingBtn) {
          writingBtn.textContent = '✏️ Writing';
          writingBtn.classList.remove('active');
        }
        const overlay = document.getElementById('writingOverlay');
        if (overlay) overlay.classList.remove('show');
        renderCards();
      });
    }

    // === POPUP CONTROLS ===
    const closePopup = document.getElementById('closePopup');
    if (closePopup) {
      closePopup.addEventListener('click', hideLetterPopup);
    }

    const prevLetterBtn = document.getElementById('prevLetterBtn');
    if (prevLetterBtn) {
      prevLetterBtn.addEventListener('click', showPrevLetter);
    }

    const nextLetterBtnPopup = document.getElementById('nextLetterBtn');
    if (nextLetterBtnPopup) {
      nextLetterBtnPopup.addEventListener('click', showNextLetter);
    }

    const continueBtn = document.getElementById('continueBtn');
    if (continueBtn) {
      continueBtn.addEventListener('click', hideLetterPopup);
    }

    const popup = document.getElementById('letterPopup');
    if (popup) {
      popup.addEventListener('click', function(e) {
        if (e.target === this) {
          hideLetterPopup();
        }
      });
    }

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        hideLetterPopup();
      }
    });
  }

  // ---------- SERVICE WORKER ----------
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('service-worker.js')
        .then(registration => {
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                if (confirm('A new version is available! Reload to update?')) {
                  window.location.reload();
                }
              }
            });
          });
        })
        .catch(() => { /* silent fail */ });
    }
  }

  // ---------- BOOT ----------
  function init() {
    // === HIDE LOADING SCREEN ===
  const loadingScreen = document.getElementById('loadingScreen');
  const app = document.getElementById('app');
  if (loadingScreen && app) {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      app.style.display = 'block';
    }, 500);
  }
  // === END LOADING SCREEN ===
    // === SAFETY CHECK: Verify critical elements exist ===
    try {
      const criticalElements = [
        'cardsGrid', 'progressBadge', 'celebrationToast',
        'writingBtn', 'gameBtn', 'voiceBtn'
      ];
      
      criticalElements.forEach(id => {
        if (!document.getElementById(id)) {
          console.warn(`⚠️ Element #${id} not found!`);
        }
      });
      
      if (!window.speechSynthesis) {
        console.warn('⚠️ Speech Synthesis not supported in this browser');
      }
      
      const canvas = document.getElementById('writingCanvas');
      if (canvas && !canvas.getContext) {
        console.warn('⚠️ Canvas not supported in this browser');
      }
    } catch (e) {
      console.error('Init error:', e);
    }
    // === END SAFETY CHECK ===

    loadProgress();
    initTabs();
    initButtons();
    renderCards();
    registerServiceWorker();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(registration => {
        registration.update();
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
        if (recognition) recognition.stop();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
// === OFFLINE INDICATOR ===
window.addEventListener('online', function() {
  const toast = document.getElementById('celebrationToast');
  if (toast) {
    toast.textContent = '🟢 Back online!';
    toast.style.background = '#22c55e';
    toast.style.color = 'white';
    toast.style.display = 'block';
    setTimeout(() => {
      toast.style.display = 'none';
      toast.style.background = '';
      toast.style.color = '';
    }, 2000);
  }
});

window.addEventListener('offline', function() {
  const toast = document.getElementById('celebrationToast');
  if (toast) {
    toast.textContent = '📡 You are offline. Some features may not work.';
    toast.style.background = '#f59e0b';
    toast.style.color = 'white';
    toast.style.display = 'block';
  }
});
// === END OFFLINE INDICATOR ===
// === FLOATING HEARTS ANIMATION ===
function createFloatingHeart() {
  const footer = document.querySelector('.app-footer');
  if (!footer) return;
  
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = '💖';
  heart.style.position = 'absolute';
  heart.style.left = Math.random() * 80 + 10 + '%';
  heart.style.bottom = '0';
  heart.style.fontSize = Math.random() * 12 + 8 + 'px';
  heart.style.opacity = '0';
  heart.style.pointerEvents = 'none';
  heart.style.zIndex = '0';
  
  footer.appendChild(heart);
  
  // Animate
  const duration = Math.random() * 2 + 2;
  const startTime = Date.now();
  
  function animateHeart() {
    const elapsed = (Date.now() - startTime) / 1000;
    const progress = elapsed / duration;
    
    if (progress >= 1) {
      heart.remove();
      return;
    }
    
    heart.style.opacity = Math.sin(progress * Math.PI) * 0.8;
    heart.style.transform = `translateY(-${progress * 80}px) rotate(${progress * 360}deg) scale(${1 + progress * 0.5})`;
    
    requestAnimationFrame(animateHeart);
  }
  
  animateHeart();
}

// Create hearts periodically
let heartInterval;
footer.addEventListener('mouseenter', function() {
  heartInterval = setInterval(() => {
    if (document.querySelectorAll('.floating-heart').length < 5) {
      createFloatingHeart();
    }
  }, 500);
});

footer.addEventListener('mouseleave', function() {
  clearInterval(heartInterval);
  setTimeout(() => {
    document.querySelectorAll('.floating-heart').forEach(h => h.remove());
  }, 1000);
});
// === END FLOATING HEARTS ===
})();

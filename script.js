const outputEl = document.getElementById("passwordOutput");
const copyBtn = document.getElementById("copyBtn");
const generateBtn = document.getElementById("generateBtn");
const regenerateBtn = document.getElementById("regenerateBtn");
const lengthRange = document.getElementById("lengthRange");
const lengthNumber = document.getElementById("lengthNumber");
const strengthLabel = document.getElementById("strengthLabel");
const messageEl = document.getElementById("message");

const optUpper = document.getElementById("optUpper");
const optLower = document.getElementById("optLower");
const optNumber = document.getElementById("optNumber");
const optSymbol = document.getElementById("optSymbol");
const optUrlSafe = document.getElementById("optUrlSafe");
const optLetterDigits = document.getElementById("optLetterDigits");
const optExcludeSimilar = document.getElementById("optExcludeSimilar");

const heroTitleEl = document.getElementById("heroTitle");
const heroSubEl = document.getElementById("heroSub");
const outputLabelEl = document.getElementById("outputLabel");
const lengthLabelEl = document.getElementById("lengthLabel");
const charsetLegendEl = document.getElementById("charsetLegend");
const optUpperLabelEl = document.getElementById("optUpperLabel");
const optLowerLabelEl = document.getElementById("optLowerLabel");
const optNumberLabelEl = document.getElementById("optNumberLabel");
const optSymbolLabelEl = document.getElementById("optSymbolLabel");
const optUrlSafeLabelEl = document.getElementById("optUrlSafeLabel");
const optLetterDigitsLabelEl = document.getElementById("optLetterDigitsLabel");
const optExcludeSimilarLabelEl = document.getElementById("optExcludeSimilarLabel");

const CHAR_SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  number: "0123456789",
  symbol: "!@#$%^&*()-_=+[]{};:,.?/|~",
  urlSafeSymbol: "-._~",
};

const SIMILAR_CHARS = /[0O1lI]/g;

const I18N = {
  ja: {
    title: "PassGen | パスワード生成",
    heroTitle: "パスワード生成ツール",
    heroSub: "文字種と長さを指定して、毎回強力なパスワードを生成できます。",
    outputLabel: "生成結果",
    outputPlaceholder: "ここにパスワードが表示されます",
    copyBtn: "コピー",
    lengthLabel: "文字数",
    charsetLegend: "使う文字種",
    optionUpper: "英大文字 (A-Z)",
    optionLower: "英小文字 (a-z)",
    optionNumber: "数字 (0-9)",
    optionSymbol: "記号 (!@#$...)",
    optionUrlSafe: "URLセーフなパスワード (記号を -._~ に限定)",
    optionLetterDigits: "先頭だけ英字・残りは数字 (例: A1234567)",
    optionExcludeSimilar: "紛らわしい文字を除外 (0/O, 1/l/I)",
    generateBtn: "生成",
    regenerateBtn: "再生成",
    strengthPrefix: "強度",
    strength: {
      neutral: "未生成",
      weak: "弱い",
      medium: "普通",
      strong: "強い",
    },
    messages: {
      generated: "新しいパスワードを生成しました。",
      noPasswordToCopy: "コピーするパスワードがありません。",
      copied: "クリップボードにコピーしました。",
      copyFailed: "コピーに失敗しました。ブラウザ権限を確認してください。",
      generateFailed: "生成に失敗しました。",
    },
    errors: {
      noCharset: "最低1つの文字種を選択してください。",
      shortLength: "文字数は選択した文字種の数以上にしてください。",
      noLetterCase: "英大文字または英小文字を選択してください。",
    },
  },
  en: {
    title: "PassGen | Password Generator",
    heroTitle: "Password Generator",
    heroSub: "Create strong passwords by selecting character types and length.",
    outputLabel: "Generated Password",
    outputPlaceholder: "Your password will appear here",
    copyBtn: "Copy",
    lengthLabel: "Length",
    charsetLegend: "Character Types",
    optionUpper: "Uppercase (A-Z)",
    optionLower: "Lowercase (a-z)",
    optionNumber: "Numbers (0-9)",
    optionSymbol: "Symbols (!@#$...)",
    optionUrlSafe: "URL-safe password (symbols limited to -._~)",
    optionLetterDigits: "Letter first, digits after (e.g. A1234567)",
    optionExcludeSimilar: "Exclude similar characters (0/O, 1/l/I)",
    generateBtn: "Generate",
    regenerateBtn: "Regenerate",
    strengthPrefix: "Strength",
    strength: {
      neutral: "Not generated",
      weak: "Weak",
      medium: "Medium",
      strong: "Strong",
    },
    messages: {
      generated: "Generated a new password.",
      noPasswordToCopy: "There is no password to copy.",
      copied: "Copied to clipboard.",
      copyFailed: "Copy failed. Please check browser permissions.",
      generateFailed: "Failed to generate a password.",
    },
    errors: {
      noCharset: "Select at least one character type.",
      shortLength: "Length must be at least the number of selected character types.",
      noLetterCase: "Select uppercase and/or lowercase letters.",
    },
  },
};

const currentLanguage = navigator.language && navigator.language.toLowerCase().startsWith("ja") ? "ja" : "en";
const t = I18N[currentLanguage];

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.title = t.title;
  heroTitleEl.textContent = t.heroTitle;
  heroSubEl.textContent = t.heroSub;
  outputLabelEl.textContent = t.outputLabel;
  outputEl.placeholder = t.outputPlaceholder;
  copyBtn.textContent = t.copyBtn;
  lengthLabelEl.textContent = t.lengthLabel;
  charsetLegendEl.textContent = t.charsetLegend;
  optUpperLabelEl.textContent = t.optionUpper;
  optLowerLabelEl.textContent = t.optionLower;
  optNumberLabelEl.textContent = t.optionNumber;
  optSymbolLabelEl.textContent = t.optionSymbol;
  optUrlSafeLabelEl.textContent = t.optionUrlSafe;
  optLetterDigitsLabelEl.textContent = t.optionLetterDigits;
  optExcludeSimilarLabelEl.textContent = t.optionExcludeSimilar;
  generateBtn.textContent = t.generateBtn;
  regenerateBtn.textContent = t.regenerateBtn;
}

function clampLength(value) {
  const num = Number.parseInt(value, 10);
  if (Number.isNaN(num)) {
    return 16;
  }
  return Math.min(64, Math.max(6, num));
}

function secureRandomInt(maxExclusive) {
  // Rejection sampling keeps each index equally likely.
  if (maxExclusive <= 0) {
    return 0;
  }
  const maxUint = 0x100000000;
  const threshold = maxUint - (maxUint % maxExclusive);
  const array = new Uint32Array(1);

  while (true) {
    crypto.getRandomValues(array);
    if (array[0] < threshold) {
      return array[0] % maxExclusive;
    }
  }
}

function pickRandomChar(pool) {
  return pool[secureRandomInt(pool.length)];
}

function shuffleString(value) {
  const arr = value.split("");
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = secureRandomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join("");
}

function getEnabledPools() {
  const pools = [];

  if (optUpper.checked) pools.push(CHAR_SETS.upper);
  if (optLower.checked) pools.push(CHAR_SETS.lower);
  if (optNumber.checked) pools.push(CHAR_SETS.number);
  if (optSymbol.checked) {
    pools.push(optUrlSafe.checked ? CHAR_SETS.urlSafeSymbol : CHAR_SETS.symbol);
  }

  if (optExcludeSimilar.checked) {
    return pools.map((pool) => pool.replace(SIMILAR_CHARS, ""));
  }

  return pools;
}

function removeSimilar(pool) {
  return optExcludeSimilar.checked ? pool.replace(SIMILAR_CHARS, "") : pool;
}

function buildLetterDigitsPassword(length) {
  let letters = "";
  if (optUpper.checked) letters += CHAR_SETS.upper;
  if (optLower.checked) letters += CHAR_SETS.lower;
  letters = removeSimilar(letters);
  if (letters.length === 0) {
    throw new Error(t.errors.noLetterCase);
  }

  const digits = removeSimilar(CHAR_SETS.number);
  let result = pickRandomChar(letters);
  while (result.length < length) {
    result += pickRandomChar(digits);
  }
  return result;
}

function getStrength(length, selectedCount) {
  if (length < 10 || selectedCount <= 1) return "weak";
  if (length < 14 || selectedCount <= 2) return "medium";
  return "strong";
}

function setMessage(text) {
  messageEl.textContent = text;
}

function buildPassword() {
  const length = clampLength(lengthNumber.value);
  lengthRange.value = String(length);
  lengthNumber.value = String(length);

  if (optLetterDigits.checked) {
    return buildLetterDigitsPassword(length);
  }

  const pools = getEnabledPools().filter((pool) => pool.length > 0);
  if (pools.length === 0) {
    throw new Error(t.errors.noCharset);
  }

  if (length < pools.length) {
    throw new Error(t.errors.shortLength);
  }

  const allChars = pools.join("");

  // First include one char from each selected type, then fill the rest.
  let result = pools.map((pool) => pickRandomChar(pool)).join("");
  while (result.length < length) {
    result += pickRandomChar(allChars);
  }

  return shuffleString(result);
}

function renderStrength(password) {
  const length = password.length;
  const selectedCount = optLetterDigits.checked
    ? [optUpper, optLower].filter((x) => x.checked).length + 1
    : [optUpper, optLower, optNumber, optSymbol].filter((x) => x.checked).length;
  const strength = getStrength(length, selectedCount);
  strengthLabel.className = `strength ${strength}`;
  strengthLabel.textContent = `${t.strengthPrefix}: ${t.strength[strength]}`;
}

function renderNeutralStrength() {
  strengthLabel.className = "strength neutral";
  strengthLabel.textContent = `${t.strengthPrefix}: ${t.strength.neutral}`;
}

function generatePassword() {
  try {
    const password = buildPassword();
    outputEl.value = password;
    renderStrength(password);
    setMessage(t.messages.generated);
  } catch (error) {
    outputEl.value = "";
    renderNeutralStrength();
    setMessage(error.message || t.messages.generateFailed);
  }
}

async function copyPassword() {
  const value = outputEl.value;
  if (!value) {
    setMessage(t.messages.noPasswordToCopy);
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
    } else {
      outputEl.select();
      outputEl.setSelectionRange(0, value.length);
      document.execCommand("copy");
      outputEl.setSelectionRange(value.length, value.length);
    }
    setMessage(t.messages.copied);
  } catch {
    setMessage(t.messages.copyFailed);
  }
}

lengthRange.addEventListener("input", () => {
  lengthNumber.value = lengthRange.value;
});

lengthNumber.addEventListener("input", () => {
  lengthRange.value = String(clampLength(lengthNumber.value));
});

optUrlSafe.addEventListener("change", () => {
  if (optUrlSafe.checked) {
    optSymbol.checked = true;
  }
});

function syncLetterDigitsMode() {
  // Numbers/symbols/URL-safe do not apply when the format is fixed to letter + digits.
  const on = optLetterDigits.checked;
  [optNumber, optSymbol, optUrlSafe].forEach((el) => {
    el.disabled = on;
  });
}

optLetterDigits.addEventListener("change", syncLetterDigitsMode);

generateBtn.addEventListener("click", generatePassword);
regenerateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

applyTranslations();
syncLetterDigitsMode();
renderNeutralStrength();
generatePassword();

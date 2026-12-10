// V3: Validarea datelor de intrare și cazuri de test

const bitLengthInput = document.getElementById("bitLength");
const bitStringInput = document.getElementById("bitString");
const processBtn = document.getElementById("processBtn");
const testValidBtn = document.getElementById("testValidBtn");
const testInvalidCharBtn = document.getElementById("testInvalidCharBtn");
const testLengthMismatchBtn = document.getElementById("testLengthMismatchBtn");
const outputEl = document.getElementById("output");

// Polinomul CRC-8 standard: x^8 + x^2 + x + 1 (9 biți)
const CRC8_POLYNOMIAL = "100000111";

function validateInput(declaredLengthStr, rawBits) {
  const errors = [];

  if (!rawBits) {
    errors.push("Șirul de biți este gol. Introdu o secvență formată din 0 și 1.");
  } else if (!/^[01]+$/.test(rawBits)) {
    errors.push("Șirul de biți poate conține DOAR caracterele '0' și '1'.");
  }

  let parsedLength = null;
  if (declaredLengthStr !== "") {
    parsedLength = Number(declaredLengthStr);
    if (!Number.isInteger(parsedLength) || parsedLength <= 0) {
      errors.push("Dimensiunea specificată trebuie să fie un număr întreg pozitiv (ex. 8).");
    } else if (rawBits && rawBits.length !== parsedLength) {
      errors.push(
        `Lungimea șirului (${rawBits.length} biți) nu corespunde dimensiunii specificate (${parsedLength} biți).`
      );
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    parsedLength
  };
}

function calculateCRC8(bitString) {
  // 1. Adăugăm 8 biți de 0 la finalul șirului
  const paddedBits = (bitString + "00000000").split("").map(Number);
  const polyBits = CRC8_POLYNOMIAL.split("").map(Number);

  // 2. Împărțire modulo-2 (XOR) pe biți
  for (let i = 0; i <= paddedBits.length - polyBits.length; i++) {
    if (paddedBits[i] === 1) {
      for (let j = 0; j < polyBits.length; j++) {
        paddedBits[i + j] = paddedBits[i + j] ^ polyBits[j];
      }
    }
  }

  // 3. Restul de 8 biți de la final este codul CRC-8
  const crcBinary = paddedBits.slice(-8).join("");
  const crcHex = "0x" + parseInt(crcBinary, 2).toString(16).toUpperCase().padStart(2, "0");

  return {
    crcBinary,
    crcHex,
    encodedFrame: bitString + crcBinary
  };
}

function runProcess() {
  const declaredLengthStr = bitLengthInput.value.trim();
  const rawBits = bitStringInput.value.trim();

  const validation = validateInput(declaredLengthStr, rawBits);

  if (!validation.isValid) {
    outputEl.textContent = [
      "EROARE DE VALIDARE:",
      ...validation.errors.map((err) => `- ${err}`)
    ].join("\n");
    return;
  }

  const result = calculateCRC8(rawBits);

  outputEl.textContent = [
    "VALIDARE REUȘITĂ (V3)",
    `Dimensiune specificată: ${validation.parsedLength !== null ? validation.parsedLength : "(nespecificată)"}`,
    `Șir de biți introdus:   ${rawBits} (${rawBits.length} biți)`,
    `Cod CRC-8 (binar):      ${result.crcBinary}`,
    `Cod CRC-8 (hex):        ${result.crcHex}`,
    `Șir codificat final:    ${result.encodedFrame}`
  ].join("\n");
}

processBtn.addEventListener("click", runProcess);

testValidBtn.addEventListener("click", () => {
  bitLengthInput.value = "8";
  bitStringInput.value = "11010011";
  runProcess();
});

testInvalidCharBtn.addEventListener("click", () => {
  bitLengthInput.value = "5";
  bitStringInput.value = "10201";
  runProcess();
});

testLengthMismatchBtn.addEventListener("click", () => {
  bitLengthInput.value = "8";
  bitStringInput.value = "11010";
  runProcess();
});
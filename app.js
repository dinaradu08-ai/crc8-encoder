// V2: Implementarea algoritmului CRC-8 (polinom 0x07 -> 100000111)

const bitLengthInput = document.getElementById("bitLength");
const bitStringInput = document.getElementById("bitString");
const processBtn = document.getElementById("processBtn");
const outputEl = document.getElementById("output");

// Polinomul CRC-8 standard: x^8 + x^2 + x + 1 (9 biți)
const CRC8_POLYNOMIAL = "100000111";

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

processBtn.addEventListener("click", () => {
  const declaredLength = bitLengthInput.value.trim();
  const rawBits = bitStringInput.value.trim();

  if (!rawBits) {
    outputEl.textContent = "Te rog să introduci un șir de biți.";
    return;
  }

  const result = calculateCRC8(rawBits);

  outputEl.textContent = [
    `Dimensiune specificată: ${declaredLength || "(nespecificată)"}`,
    `Șir de biți introdus:   ${rawBits} (${rawBits.length} biți)`,
    `Cod CRC-8 (binar):      ${result.crcBinary}`,
    `Cod CRC-8 (hex):        ${result.crcHex}`,
    `Șir codificat final:    ${result.encodedFrame}`
  ].join("\n");
});
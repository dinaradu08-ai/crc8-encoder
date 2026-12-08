// V1: Preluarea și afișarea șirului de biți și a dimensiunii specificate

const bitLengthInput = document.getElementById("bitLength");
const bitStringInput = document.getElementById("bitString");
const processBtn = document.getElementById("processBtn");
const outputEl = document.getElementById("output");

processBtn.addEventListener("click", () => {
  const declaredLength = bitLengthInput.value.trim();
  const rawBits = bitStringInput.value.trim();

  outputEl.textContent = [
    `Dimensiune specificată: ${declaredLength || "(nespecificată)"}`,
    `Șir de biți introdus: ${rawBits || "(gol)"}`,
    `Lungime reală a șirului: ${rawBits.length}`
  ].join("\n");
});
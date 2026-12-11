# Codificator CRC-8

Aplicație web (HTML, CSS și JavaScript) pentru codificarea unui șir de biți utilizând algoritmul **CRC-8** (polinom generator `0x07`, adică $x^8 + x^2 + x + 1 \rightarrow$ `100000111`), dezvoltată progresiv cu ajutorul **Google Gemini** și gestionată prin **GitHub**.

## Funcționalități
- Introducerea unui șir de biți (`0` și `1`) și specificarea opțională a dimensiunii așteptate.
- Validarea intrărilor (verificare șir gol, caractere diferite de `0` sau `1`, număr valid pentru dimensiune și potrivirea lungimii).
- Calcularea codului **CRC-8** prin împărțire modulo-2 (operații XOR) și afișarea rezultatului în binar, hexazecimal și a șirului codificat final (`date + CRC-8`).
- Cazuri de test rapide, copierea rezultatului și resetarea formularului.

## Evoluția versiunilor (GitHub)
- **V1:** Inițializarea repository-ului pe GitHub, structura de bază (`index.html`, `app.js`, `README.md`, `.gitignore`) și preluarea/afișarea șirului de biți și a dimensiunii.
- **V2:** Implementarea algoritmului CRC-8 (`calculateCRC8`) și afișarea codului CRC-8 (binar/hex) și a șirului codificat final.
- **V3:** Adăugarea validării intrărilor (`validateInput`) și a butoanelor de test pentru scenarii valide și invalide.
- **V4:** Îmbunătățirea interfeței grafice (`style.css`), butoane utile (`Copiază`, `Resetează`) și actualizarea documentației finale (`README.md`).

## Cum a contribuit AI-ul (Google Gemini)
- **Înțelegerea algoritmului:** Explicarea principiului CRC-8, a împărțirii modulo-2 (XOR), a adăugării celor 8 biți de `0` și a polinomului `0x07`.
- **Generare și structurare:** Împărțirea proiectului în etape clare (`V1`–`V4`) și scrierea codului HTML/CSS/JS.
- **Depanare și workflow:** Sprijin la conectarea repo-ului local cu GitHub, realizarea commit-urilor succesive și verificarea rezultatelor.
- **Testare și documentare:** Definirea cazurilor de test pentru validare și redactarea documentației `README.md`.

## Rulare locală
Deschide fișierul `index.html` în orice browser web modern (sau rulează-l prin Live Server în VS Code).
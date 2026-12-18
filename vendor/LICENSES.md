# Libraries in this folder and their licences

All of them allow use in a product that is sold. Keep this file and the notices inside the files.

| File | Library | Version | Licence | Home |
|---|---|---|---|---|
| `jspdf.umd.min.js` | jsPDF | 2.5.2 | MIT, (c) 2010-2021 James Hall, yWorks GmbH and others (full list at the top of the file) | github.com/parallax/jsPDF |
| `jszip.min.js` | JSZip (with pako, MIT) | 3.10.1 | MIT (dual MIT / GPLv3, used here under MIT), (c) 2009-2016 Stuart Knightley and others | github.com/Stuk/jszip |
| `pdf.min.js`, `pdf.worker.min.js` | PDF.js | 3.11 | Apache License 2.0, (c) 2023 Mozilla Foundation | github.com/mozilla/pdf.js |
| `msal-browser.min.js`, `msal-redirect-bridge.min.js` | MSAL Browser | see `LICENSE-msal-browser.txt` | MIT, (c) Microsoft Corporation | github.com/AzureAD/microsoft-authentication-library-for-js |
| `tesseract/` | Tesseract.js, Tesseract core, English reading data | see `tesseract/LICENSE-tesseract.js.md` | Apache License 2.0 | github.com/naptha/tesseract.js |

PDF.js 3.11 has a known hole (CVE-2024-4367). It is closed here by opening every file with `isEvalSupported: false` (`js/receipts.js`, `js/tng.js`). Move to a newer PDF.js before going live.

## MIT License (jsPDF, JSZip, pako, MSAL Browser)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Apache License 2.0 (PDF.js, Tesseract.js)

The full text is in `tesseract/LICENSE-tesseract.js.md` and at apache.org/licenses/LICENSE-2.0.

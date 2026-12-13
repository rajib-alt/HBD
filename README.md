# বৃষ্টির জন্য

Open index.html in a browser. When using the repository, the website files are inside dist. The downloadable folder contains those files directly. No build or installation is required. For mobile microphone access, serve the folder over HTTPS. A local file may only support tapping.

## Personalize
Edit js/config.js in UTF-8. Change name, message, letter, sign and button labels there. The {name} marker inserts the recipient's name. Keep paragraphs short and recheck the smallest screen after edits.

For photos, put JPEG, WebP or PNG files in assets/images/memories/. Set gallery to true and add entries to photos following the commented example. Use one short Bengali caption and descriptive Bengali alt text per item. Only successful loads are displayed. If no photos have loaded by the end of the celebration, the story continues to the letter. Photos on a public host are accessible to visitors. Remove sensitive metadata before uploading.

## Viewing and sharing
Upload the contents of the extracted folder to a static HTTPS host with index.html at the root. Keep all subfolders intact. For GitHub Pages, place these contents at the root of the publishing branch. Check visibility before sharing. Test the direct site URL in Chrome on the recipient's phone if possible.

## Interaction
Use Tab and Enter or tap the buttons. The top corner control switches motion on or off. The story uses the device's reduced-motion preference by default. No music, third-party requests, analytics or audio storage are included. Local Noto fonts are bundled with their license.

Microphone use is optional. Tap to activate, stay quiet through calibration, then blow when prompted. Input is processed locally. The detector compares sustained loudness against the median ambient level and a minimum floor. Loud speech or room noise may trigger it. Android audio processing may suppress breath sounds. Adjust blow settings in js/config.js if needed. A timeout includes permission waiting time. Tap the cake or the alternate button at any time. After denial or timeout the site keeps the tap option and suppresses further requests for that page session.

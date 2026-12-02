# A Birthday Surprise

A mobile-friendly birthday page made with plain HTML, CSS, and JavaScript. Open `index.html` in a browser or host the repository as a static site.

## Personalize the gifts

Put your media files in an `assets` folder at the project root:

- `birthday-video.mp4` — video shown in the first gift
- `letter-photo.jpg` — photo displayed above the letter in the second gift
- `birthday-photo.jpg` — photo shown in the third gift
- `birthday-song.wav` — instrumental Happy Birthday melody started with the third gift

Edit the `birthdayLetter` text near the top of `script.js` to change your letter. The included instrumental birthday melody starts when the third gift opens and has playback controls. Browsers may block audio/video autoplay; the video has built-in playback controls.

Tap the numbered boxes (1, 2, 3) to open them in order. The lids animate as they open, and the first box plays its video full-screen. The final box reveals a full-screen photo celebration with the birthday song and floating charms. Either full-screen view can be closed with its close button or the Escape key. The page adapts to narrow mobile screens and respects reduced-motion preferences.

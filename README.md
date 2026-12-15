# Cat Race: Android app (installable web app)

Files: `index.html` (the whole app), `sw.js` (offline cache), `manifest.webmanifest`, icons, `.nojekyll`.

## Put it online (GitHub Pages, free)
1. Create a GitHub repository, e.g. `cat-race`, and upload every file in this folder (keep `.nojekyll`).
2. Repository Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
3. After a minute the app is at `https://<your-user>.github.io/cat-race/`.

## Install on the Android phone or tablet
1. Open that address in **Chrome**.
2. Menu ⋮ → **Add to Home screen** → Install. It now opens full screen like an app, and works offline once opened (map tiles you have viewed are kept, about 50 MB at most).
3. First open: choose a 6-digit PIN.
4. Allow Location (GPS) and Nearby devices (Bluetooth) when Chrome asks.

## Calypso
Emo's unit: **Ultrasonic Portable Mini, CMI1022** (reads up to 25 m/s = 48.6 kn; readings at the limit are flagged in the data log and ignored). It sends apparent wind speed, angle and battery once a second; it has no compass or tilt sensor. So heading comes from the GPS (corrected for current) and heel for Hull flight from the phone's own accelerometer. Mount the phone firmly, screen facing aft or forward.
Instruments → Connect Calypso → pick the "ULTRASONIC…" device. (A Portable with compass would be set to 4 Hz with compass on, and its heading and heel used instead.) If the link drops it reconnects by itself (2, 4, 8… up to 30 s apart). Emo's sensor is on the forestay (fixed, good).

Calibration, once per mounting:
1. **Set level now**: boat level and still (trolley or beach), phone in its mount. Zeroes heel. Redo if the phone mount moves.
2. **AWA offset and upwash**: sail 3+ tacks in steady wind. After each tack the app compares 30 s before and after: a lopsided AWA means the sensor isn't on the centreline; a jump in true wind direction at every tack means sail upwash. The suggestion appears under Instruments; tap Apply. Repeat on another day to confirm.

## Polars
Upload a `.csv` (recommended: save from Excel or Google Sheets) or `.txt`. First row `TWA\TWS,6,8,10,...`, then one row per angle. "Download CSV template" gives the right layout. Expedition-style files also load.

## Updating
Change `index.html`, bump `V` in `sw.js` (e.g. `catrace-v2`), upload both. Phones pick up the new version on the next open with signal.

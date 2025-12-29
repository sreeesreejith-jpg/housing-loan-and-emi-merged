# Step-by-Step Guide to Generate APK using PWABuilder

Follow these exact steps to turn your Housing Loan EMI Calculator into an Android App (APK).

## Phase 1: Deploy Your App Online
PWABuilder requires your app to be live on the internet with a secure (HTTPS) link. You cannot use `localhost` or a file on your computer.

1.  **Host your files**: Upload `index.html`, `style.css`, `script.js`, `manifest.json`, `service-worker.js`, and the icons to a host.
    *   *Recommendation*: use **GitHub Pages** (free) or **Netlify Drop** (drag & drop your folder).
2.  **Get your URL**: Once uploaded, copy your website link (e.g., `https://yourname.github.io/housing-emi/`).

## Phase 2: Analyze on PWABuilder
1.  Open [PWABuilder.com](https://www.pwabuilder.com/).
2.  Paste your **App URL** into the input box on the homepage.
3.  Click **"Start"**.
4.  Wait for the analysis to complete. You should see a "PWA Score" card.
    *   *Note*: As long as it finds the Manifest and Service Worker (which we created), you are good to go.

## Phase 3: Generate the Android Package
1.  Click the **"Package for Store"** button (usually on the right side).
2.  Select **"Android"**.
3.  You will see a form for customization. You can mostly leave the defaults, but check these:
    *   **Package ID**: It might suggest something like `com.housingemi.app`.
    *   **App Name**: Ensure it says "Housing EMI".
4.  **Signing Key**:
    *   Select **"Generate New Key"**. This is required to install the APK on a phone.
    *   (Advanced users can upload their own, but for personal use, generate a new one).
5.  Click **"Download Package"**.

## Phase 4: Install on Phone
1.  You will download a ZIP file. Extract it.
2.  Look for a file ending in `.apk`. It might be named `signing-key.apk` or `app-release-signed.apk`.
3.  Send this file to your phone (via WhatsApp, USB, or Drive).
4.  Open the file on your phone.
    *   You may need to allow **"Install from Unknown Sources"** since it wasn't downloaded from the Play Store.
    *   Tap "Install".

**Done!** Your Housing Loan EMI Calculator is now a native Android app on your device.

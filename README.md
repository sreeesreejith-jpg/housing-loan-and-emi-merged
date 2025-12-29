# Housing Loan EMI Calculator

A comprehensive, mobile-friendly **Progressive Web App (PWA)** for calculating Housing Loan EMIs. This tool helps users estimate their monthly payments, track balances after rent and EMI, and determine excess funds.

## Features

- **Smart Calculator**: Calculates EMI based on plot cost, construction cost, and other expenses.
- **Detailed Breakdowns**: 
  - **Balance Salary**: (Net Salary - EMI)
  - **Balance After Rent**: (Net Salary - Rent)
  - **Excess for Loan**: Shows the difference between your current rent and future EMI impact.
- **Indian Number Formatting**: All figures are formatted for readability (e.g., 1,00,000).
- **PWA Ready**: 
  - Installable on Android/iOS.
  - Offline support via Service Worker.
  - App-like experience (standalone mode).

## How to Build/Install

### Web Install
1. Open the hosted URL on your mobile browser.
2. Select **"Add to Home Screen"** or **"Install App"**.

### Generate APK (Android)
See [PWABUILDER_STEPS.md](./PWABUILDER_STEPS.md) for detailed instructions on how to convert this project into an Android APK using PWABuilder.

## Development

- `index.html`: Main structure.
- `style.css`: Styling and responsiveness.
- `script.js`: Calculation logic.
- `manifest.json` & `service-worker.js`: PWA configuration.

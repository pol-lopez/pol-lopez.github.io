# pol-lopez.github.io

This site serves what the aescot Android app needs from the web: the Android App Links verification file (`.well-known/assetlinks.json`), the fallback page for invite links (`/join/<code>`, rendered by `404.html`), and a small landing page. The APK releases are published as GitHub Releases of this repository under the asset name `aescot.apk`.

The app's source code lives in a separate repository. This repository only holds the static site and the workflow that keeps the backend project active.

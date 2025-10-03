# Privacy Assistant — Firefox (H4CK theme)


A lightweight Firefox WebExtension adding small privacy tools: per-site rules toggle, heuristic tracker scanning, cookie clearing, and a dark "hacking" UI.


## Install for testing


1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click _Load Temporary Add-on_.
3. Select the `manifest.json` file from this project root.


## Notes


- This is an early prototype. The tracker heuristics are string‑based hints; tune them in Options.
- For robust blocking you would normally use declarativeNetRequest or the browser's built‑in content blocking APIs, but this extension focuses on local heuristics and per-site controls.

## Screenshots

![App Screenshot](screenshot/screen.jpg)

![App Screenshot](screenshot/screen02.jpg)

## License
MIT
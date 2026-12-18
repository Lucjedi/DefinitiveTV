# DefinitiveTV

**IPTV player for Samsung Smart TVs (Tizen) and Android TV** — Xtream Codes and M3U lists, live TV with EPG, movies and series, multiple audio tracks, subtitles you can style, and full remote-control navigation.

![DefinitiveTV](docs/DefinitiveTV-banner.png)

> DefinitiveTV is only a player. It does not include, sell or point to any channels or content. You need your own playlist from your provider.

## Features

**Lists**
- Xtream Codes (server, user, password) and M3U / M3U8 links
- Several lists side by side, with a demo mode to try the app without a list
- Backup and restore to a USB drive (lists, settings, favorites, categories, progress)

**Live TV**
- Channel list with live preview and EPG (now / next)
- Favorites, channel numbers, CH+ / CH−
- Per-channel stream format (TS or M3U8) for channels that misbehave
- Automatic reconnect when the stream freezes or drops

**Movies and series**
- Posters, details, seasons and episodes
- "Continue watching" with saved progress

**Player**
- YouTube-style time bar that speeds up the longer you hold the arrow
- Audio track and subtitle menus, aspect ratio, resolution variants
- Playback speed for movies and series (1x to 5x)
- Subtitles with custom size, color, outline, background and position, with a live 16:9 preview
- Preferred audio and subtitle languages

**Organize**
- Reorder and hide categories with the red button
- Parental control with PIN
- 15 interface languages, light and dark themes
- Text size (Small, Normal, Large, Extra large) and font choice (Default, Inter, Nunito, Atkinson Hyperlegible)

![Home screen](docs/DefinitiveTV-inicio.png)
![Subtitle settings](docs/DefinitiveTV-legendas.png)

## Compatibility

- **Samsung TVs** running Tizen 3.0 (2017) or newer. Tested on a 2017 model and a 2024 model.
- **Android 8.0 or newer**: Android TV / Google TV, TV boxes, Chromecast with Google TV, Fire TV, phones and tablets. The Android app uses the native ExoPlayer, so MPEG-TS, MKV, multiple audio tracks and subtitles work like on the TV.

## Install

Your TV must be in **Developer Mode** (Apps → type `12345` → turn Developer Mode on and enter your PC's IP → restart the TV).

**Option 1 — Apps2Samsung (easiest)**
Install [Apps2Samsung](https://github.com/Apps2Samsung) on your PC, find DefinitiveTV in the community list (or pick "custom .wgt" and select `DefinitiveTV.wgt`), and install.

**Option 2 — TizenBrewInstaller**
Download `DefinitiveTV.wgt` from [Releases](../../releases) and use "Select file to install".
On some TVs, updates fail with *"Author certificate not match"*. `tools/proteger-certificado.bat` keeps the certificate from being lost between installs.

**Option 3 — Tizen Studio**
Create a Samsung certificate profile, then use `tools/assinar-wgt.bat` (sign) or `tools/instalar-na-tv.bat` (sign and install). Edit the lines at the top of each script first.

## Install on Android

Download `DefinitiveTV.apk` from [Releases](../../releases) and install it (allow "Install unknown apps" for your browser or file manager). On Android TV / TV boxes, apps like *Downloader* make this easy.

The remote works like on the Samsung TV: arrows, OK, Back, colored buttons (red = edit categories), play/pause and channel up/down. Backups are saved to the device's **Documents** folder.

## Try it on a PC

Open `index.html` in Google Chrome and choose **Demo mode**. Keyboard: arrows, Enter = OK, Esc = Back, R = red, F = yellow, PageUp/PageDown = CH+/CH−.
To test a real list on a PC, Chrome's CORS protection must be turned off in a separate test profile (see `LEIA-ME.md`). This is not needed on the TV.

## Build

The app is plain HTML, CSS and ES5 JavaScript (the 2017 TVs run an old browser engine).

- **Tizen:** a `.wgt` is a zip of `config.xml`, `index.html`, `icon.png`, `css/`, `js/` and `img/`.
- **Android:** the same web code is wrapped with [Capacitor](https://capacitorjs.com/) (`android/`), plus a small native plugin (`DtvPlayerPlugin.java`) that drives ExoPlayer under a transparent WebView. Locally: `npm install`, `npm run sync`, then open `android/` in Android Studio.

Publishing a GitHub release runs the workflow that builds and attaches both `DefinitiveTV.wgt` and `DefinitiveTV.apk`. To sign the APK, add the repository secrets `ANDROID_KEYSTORE_B64` (base64 of the keystore) and `ANDROID_KEYSTORE_PASSWORD`; without them a debug APK is built.

## Support the project

DefinitiveTV is free. If it is useful to you: Pix / PayPal **lucjedi@gmail.com** · [www.lucjedi.com](https://www.lucjedi.com)

## License

[MIT](LICENSE) © 2026 Lucjedi

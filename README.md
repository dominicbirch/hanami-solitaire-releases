# Hanami Solitaire

Play Klondike, Spider, FreeCell and Yukon among cherry blossoms. Start a winnable daily deal or share an opening hand with a friend.

**[Play Hanami in your browser](https://dominicbirch.github.io/hanami-solitaire-releases/)** · **[Try the 3D table](https://dominicbirch.github.io/hanami-solitaire-releases/?view=3d)** · [Latest release](https://github.com/dominicbirch/hanami-solitaire-releases/releases/latest) · [Install on Garuda Linux](#garuda-linux) · [Host a game](HOSTING.md)

[![Klondike on the Sakura table, with illustrated crane card backs](docs/table.jpg)](https://dominicbirch.github.io/hanami-solitaire-releases/)

The browser game runs on GitHub Pages with WebAssembly. Once its files have downloaded, you can return offline. Your saves, personal themes and scores stay in your browser. For live races and a shared leaderboard, use a desktop launcher.

Try the Three.js table to watch cards lift, turn and settle as you play. Switch views at any time under **Settings → Table → 3D cards** without losing your hand. The browser uses the classic table if WebGL 2 is unavailable.

## Downloads for v1.0.0

These downloads include the classic table. The 3D option is available in the [browser game](https://dominicbirch.github.io/hanami-solitaire-releases/?view=3d).

| Download | How to play |
| --- | --- |
| [Hanami.html](https://github.com/dominicbirch/hanami-solitaire-releases/releases/download/v1.0.0/Hanami.html) | Save this one file and open it in a modern browser for offline solo play. |
| [Garuda Linux installer](https://github.com/dominicbirch/hanami-solitaire-releases/releases/download/v1.0.0/hanami-solitaire-1.0.0-1-x86_64.pkg.tar.zst) | Install on a 64-bit Intel or AMD desktop and launch from the Games menu. |
| [Hanami-desktop.zip](https://github.com/dominicbirch/hanami-solitaire-releases/releases/download/v1.0.0/Hanami-desktop.zip) | Unzip and run the launcher for Windows, macOS or Linux on x64 or ARM64. Includes live races and shared scores. |
| [Hanami-web.zip](https://github.com/dominicbirch/hanami-solitaire-releases/releases/download/v1.0.0/Hanami-web.zip) | Extract the static game to your web server for browser-based solo play. |
| [SHA256SUMS.txt](https://github.com/dominicbirch/hanami-solitaire-releases/releases/download/v1.0.0/SHA256SUMS.txt) | Verify the four downloads. The installer and desktop launchers are unsigned. |

GitHub’s automatic **Source code** archives contain the documentation and screenshot for this downloads repository. They do not include the game’s source code.

## Garuda Linux

Download the installer and `SHA256SUMS.txt` above into the same folder. Open a terminal there and run these commands to check the file and install it if the checksum matches.

```sh
awk '$2 == "hanami-solitaire-1.0.0-1-x86_64.pkg.tar.zst"' SHA256SUMS.txt | sha256sum -c - &&
  sudo pacman -U ./hanami-solitaire-1.0.0-1-x86_64.pkg.tar.zst
```

Choose **Games → Hanami Solitaire** or run `hanami-solitaire` as your regular user. The game opens in your default browser. Leave the launcher terminal open while playing. Press **Ctrl+C** there to stop the host.

To uninstall, run `sudo pacman -R hanami-solitaire`. Your saved games and themes stay in your browser.

## Your first hand

Try moving the ace of hearts onto its foundation, then the red queen onto the black king. Drag cards or tap to move them. Press **H** for a hint and **Z** to undo. The timer starts on your first move.

Choose scenery and card backs under **Settings → Table**. Add your own artwork in **Personal theme**, or pick a soundtrack and card sounds under **Sound**. Your artwork stays in your browser profile.

For shared games, use the installer or a desktop launcher. By default, only your computer can connect. Follow the [hosting guide](HOSTING.md) to invite friends on a trusted home network.

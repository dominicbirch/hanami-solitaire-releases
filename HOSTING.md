# Running Hanami Solitaire

Each executable contains the game, its artwork, fonts, sounds and a small web server. It opens your default browser at <http://127.0.0.1:4173/>. Keep the launcher running while you play. Press Ctrl+C in its terminal to stop it.

## Pick your version

| System | Intel or AMD 64-bit | ARM 64-bit |
| --- | --- | --- |
| Windows | `hanami-windows-amd64.exe` | `hanami-windows-arm64.exe` |
| macOS | `hanami-darwin-amd64` | `hanami-darwin-arm64` for Apple silicon |
| Linux | `hanami-linux-amd64` | `hanami-linux-arm64` |

On Windows, double-click the program. On macOS or Linux, open a terminal in the download folder, make your file executable if necessary and run it. For example, on an Apple silicon Mac use these commands.

```sh
chmod +x hanami-darwin-arm64
./hanami-darwin-arm64
```

The launchers are unsigned and have no verified publisher or notarization. Your OS may warn or restrict launching them. If the browser doesn't open automatically, use the address the launcher prints.

## Garuda Linux

On an x86-64 Garuda desktop, download the package and `SHA256SUMS.txt` from the same [release](https://github.com/dominicbirch/hanami-solitaire-releases/releases/latest). Open a terminal in their directory. Verify the package before installing it. For version 1.0.0, run

```sh
awk '$2 == "hanami-solitaire-1.0.0-1-x86_64.pkg.tar.zst"' SHA256SUMS.txt | sha256sum -c - &&
  sudo pacman -U ./hanami-solitaire-1.0.0-1-x86_64.pkg.tar.zst
```

This is an unsigned local package. Keep your system's package signature settings intact. The installer registers **Games → Hanami Solitaire** and the `hanami-solitaire` command. Start the game as a regular user. It opens your default browser at <http://127.0.0.1:4173/>. Keep the terminal running, then press Ctrl+C to stop the host when you're done.

To uninstall, run `sudo pacman -R hanami-solitaire`. This leaves browser saves, themes and your local score file in place.

## Host for friends at home

The default address accepts connections only from your own machine. To play from other devices on your trusted network, launch a single copy on the host computer. For example, on 64-bit Linux use

```sh
./hanami-linux-amd64 -listen 0.0.0.0:4173 -no-open
```

Allow inbound TCP on port 4173 only on your private network. On each device, open a URL using the host computer's LAN address, for example `http://192.168.1.20:4173/`. Use that same address on the host computer when creating deal links for friends. A link containing `127.0.0.1` or `localhost` only reaches the device opening the link.

The host serves over plain HTTP. Anyone who can reach it can read scores and submit their own. Entries are player-reported, with no accounts, anti-cheat checks or verification of completed games. Keep this setup on a trusted network. Avoid forwarding the port from the public internet.

## Race a friend

Open the same Hanami server on both devices. On the first device, choose **New Game → Race a friend**, enter a nickname and create a race. Share the eight-character room code with your friend. They can join using the same menu on their device.

Both players get the same deal when the second player joins. The server shares nicknames, move counts and foundation progress between players. The first completed game reported to the server wins. Connection delays can affect close finishes.

Either player can leave to close the room. The server holds up to 128 rooms in memory. Rooms expire after two hours without an update from either player and disappear when you stop the server. Races work with `-scores off`.

## Saves and shared scores

Browser data is specific to the device, browser profile and site address. Use the same address and port to keep your local progress. A static copy of the contents of `dist/` can also be served by an ordinary web server at the site root. Live races and shared rankings require the Hanami server.

The server keeps the top 100 submitted wins for each game and rule setting. Higher score wins, then fewer moves, then shorter time. Equal results keep their submission order. Submitting an identical result twice adds one entry. Each entry contains a display name, game setting, score, moves, time in seconds, deal number and UTC submission date. Use a nickname you're comfortable sharing.

The host stores the table in a single file under its user configuration folder.

| System | Default file |
| --- | --- |
| Windows | `%AppData%\Hanami\scores.json` |
| macOS | `~/Library/Application Support/Hanami/scores.json` |
| Linux | `$XDG_CONFIG_HOME/Hanami/scores.json`, usually `~/.config/Hanami/scores.json` |

Choose a different writable file with `-scores /path/to/scores.json`, or disable shared rankings entirely with `-scores off`. Only one launcher should write to a given file at a time. Stop the server before backing up or replacing that file.

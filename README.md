# Tool Deck

A personal command center for your own tools. HTML tools run inside the deck; other files are offered as downloads. No build step: it is plain files.

## Put it on the web with GitHub Pages

1. Create a new **public** repository on GitHub (the free plan only publishes Pages from public repositories).
2. Upload everything in this folder to it, including `.nojekyll`.
3. In the repository, go to Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Add a tool

1. Put an HTML tool in `tools/`, or a file to download in `downloads/`.
2. Open `tools.js`, copy an existing entry, and change the details. Give each entry a unique `id`.
3. Commit and push. The site updates in about a minute.

Set `pinned: true` to show a tool on the home screen. Everything appears in the left-hand list either way.

## Keeping it unlisted

Every page carries a `noindex` tag, which asks search engines to leave the site out of results. Add this line to the `<head>` of each HTML tool you add:

    <meta name="robots" content="noindex,nofollow">

Unlisted is not private. Anyone with the address can open the site, and the repository itself is public, so do not put secrets, keys, or personal data in it. `robots.txt` only takes effect if the site sits at the root of a domain (a `USERNAME.github.io` repository or a custom domain).

## Shortcuts

- `/` jumps to search
- `Esc` clears the search, or closes the open tool
- Each tool has its own address (`#/t/its-id`) that you can bookmark

## Password lock

The **Lock** button in the deck sets, changes or removes a password screen for the deck. The deck saves the setting to `lock.js` through the same GitHub connection that uploads use. Only a salted fingerprint of the password is stored, never the password.

This keeps out casual visitors only. The repository is public, so every file can still be read on GitHub, and a tool's own address (`tools/...`) opens without the password.

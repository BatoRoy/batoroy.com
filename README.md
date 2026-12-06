# batoroy.com

A terminal you can type in (`index.html`) and a Neovim easter egg (`nvim/`).

## Adding or changing a project

Edit `site.json`. Both pages read it, so nothing else needs to change.

```json
"projects": {
  "neovim": [
    { "name": "smartclose.nvim", "desc": "close open brackets with one key" }
  ]
}
```

- A group (`"neovim"`) becomes a folder in `projects`, and a `## heading` in the nvim page. Groups show in the order they're written.
- `name` must match the GitHub repo name; the link becomes `github.com/BatoRoy/<name>`.
- Add `"url": "https://..."` to link somewhere else instead.
- `desc` is optional.

`about` is what `cat about.txt` prints. If the JSON has a typo, both pages show an error saying `site.json` could not be loaded.

## Trying it locally

```sh
python -m http.server 8765
```

Then open http://127.0.0.1:8765/. Opening `index.html` as a file does not work, because the browser won't load `site.json` from disk.

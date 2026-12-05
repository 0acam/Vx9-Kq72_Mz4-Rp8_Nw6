# shotflick | Middleman

Static profile site. No build step, no dependencies.

## Deploy on GitHub Pages

1. Push the contents of this folder to the root of a repository.
2. Repository Settings, Pages, Source: Deploy from a branch, Branch: `main`, Folder: `/ (root)`.

## Structure

```
index.html
css/style.css
js/main.js
assets/            avatar, logos, banner
vouches/
  vouches.js       list of vouches
  images/          vouch screenshots
```

## Adding a vouch

1. Put the screenshot in `vouches/images/`.
2. Add an entry to `vouches/vouches.js`:

```js
window.VOUCHES = [
  {
    name: "username",
    platform: "discord",
    date: "2026-12-05",
    message: "Smooth deal, would use again.",
    image: "screenshot.png"
  }
];
```

- `name` is required.
- `platform` is `discord` or `roblox`. Optional.
- `date` is `YYYY-MM-DD`. Optional. Newest shows first.
- `message` and `image` are both optional, use either or both.
- `image` is the file name inside `vouches/images/`.

The vouch count in the header and sidebar updates automatically.

## Profile picture

Add a square image named `avatar.png` to `assets/`. Until then `assets/avatar.svg` is used.

## Banner

The faded banner is `assets/banner.webm` and `assets/banner.mp4` (looping video), with `assets/banner.jpg` as the still shown first and for reduced-motion users.

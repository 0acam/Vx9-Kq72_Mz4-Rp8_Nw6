# shotflick | Middleman

Static profile site. No dependencies.

## Setup on GitHub (one time)

1. Push the contents of this folder to the root of a repository.
2. Repository Settings, Pages, Source: set it to GitHub Actions.

## Adding vouches

Drop screenshots into `vouches/images/` and commit them. Every push runs the workflow in `.github/workflows/pages.yml`, which lists the images in that folder and republishes the site. The Vouches tab and the vouch count update on their own, newest upload first. Nothing else needs editing.

On GitHub you can do this from the browser: open `vouches/images`, Add file, Upload files, Commit. The site updates in about a minute.

Supported formats: png, jpg, jpeg, webp, gif, avif.

## Optional: vouches with a name and message

Screenshots alone show as image cards. To add a name, platform, date or message to one, add an entry to `vouches/vouches.js` and set `image` to the file name in `vouches/images/`:

```js
window.VOUCHES = [
  {
    name: "username",
    platform: "discord",
    date: "2026-12-05",
    message: "Smooth deal, would use again.",
    image: "screenshot1.png"
  }
];
```

- `platform` is `discord` or `roblox`.
- `date` is `YYYY-MM-DD`.
- Every field is optional. An entry with only a `message` also works.
- An image that has an entry is shown once, with its details.

## Structure

```
index.html
css/style.css
js/main.js
scripts/build-vouches.js     lists vouches/images at deploy time
.github/workflows/pages.yml  deploy workflow
assets/                      favicon, logos, banner (looping video with still poster)
vouches/
  vouches.js                 optional text vouches
  images.js                  generated list of images
  images/                    vouch screenshots
```

## Preview locally

```
node scripts/build-vouches.js
python3 -m http.server
```

Then open http://localhost:8000. Re-run the first command after adding images.

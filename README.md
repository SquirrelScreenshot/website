# Squirrel website

The project website for [Squirrel](https://github.com/SquirrelScreenshot/squirrel), live at **https://squirrel.abdullahcxd.org**, and the source of its showcase video.

It's plain HTML, CSS and a little JavaScript in `public/`, served by a Cloudflare Worker with static assets. There's no Worker script and no build step.

- `public/_headers` sets the security headers (a strict Content-Security-Policy, so no inline scripts or styles).
- `public/_redirects` makes `/download` point to the latest release.
- `public/404.html` is the not-found page.

## Run it locally

```sh
npm install
npm run dev        # http://localhost:8787
```

## Deploy

Either deploy from your machine:

```sh
npx wrangler login
npm run deploy
```

Or let GitHub Actions deploy every push to `main`: add `CLOUDFLARE_API_TOKEN` (a token with the "Edit Cloudflare Workers" template) and `CLOUDFLARE_ACCOUNT_ID` as repository secrets. Until they're set, the workflow skips deploying.

## The showcase video

`video/` is a [Remotion](https://www.remotion.dev) project that animates the three steps (shortcut, drag, clipboard) and sharing a link. It's drawn from code, so it never shows a real desktop.

```sh
cd video
npm install
npx remotion studio                      # preview and edit
npx remotion render Showcase ../public/media/showcase.mp4 --codec=h264 --crf=22
```

The README GIF and poster frame are made from the MP4 with ffmpeg:

```sh
cd public/media
ffmpeg -i showcase.mp4 -vf "fps=15,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle" showcase.gif
ffmpeg -ss 3.8 -i showcase.mp4 -frames:v 1 -vf scale=1280:-1 -q:v 3 showcase-poster.jpg
```

`npm run deploy` stamps each media link with a hash of the file (`showcase.mp4?v=…`), so visitors get a re-rendered video at once even though media is cached for a week. Run `npm run version-media` if you commit new media without deploying.

Copy `showcase.gif` to `docs/` in the `squirrel` repo and to `profile/` in the `.github` repo when it changes. Remotion is free for individuals and teams of up to three; larger companies need a [license](https://www.remotion.dev/license).

## License

MIT

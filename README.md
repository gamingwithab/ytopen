# NativeHop

<img src="assets/icon.svg" width="64" height="64" alt="NativeHop icon">

**From web to app. Without the friction.**

Formerly YTOpen. The existing repository and share-link path are retained for compatibility.

A dependency-free, self-hostable link bridge for opening YouTube videos, Shorts and live streams from social apps and mobile browsers.

## Why

Social media in-app browsers do not always open the native YouTube app when a creator shares a normal video URL. NativeHop provides a small self-hosted intermediary that attempts the appropriate app link and always offers a regular YouTube link as a fallback. It is intended for independent creators, community managers and developers who do not need a paid redirect platform or analytics service.

## Current capabilities

- Generate shareable links from YouTube watch, short, live, embed and shortened video URLs.
- Attempt Android intent links and iOS YouTube custom-scheme links; desktop visitors are directed to YouTube's web player.
- Offer a manual Open in YouTube App button and a browser fallback when app launching is blocked.
- Validate the video identifier, scheme and supported hostname; construct destinations from fixed trusted hosts rather than arbitrary URLs.
- Run entirely as a static HTML page with no runtime dependencies, server-side application or API key.

NativeHop does not remove YouTube advertising, bypass subscriptions or override OS/browser restrictions. Native app opening is best-effort and depends on the device, installed apps and browser policy. The page contains no analytics or tracking code; your hosting provider, social platform and YouTube may independently process traffic data.

## Run locally

Requires Python 3 (or any static web server). No build step.

```sh
git clone https://github.com/gamingwithab/ytopen.git
cd ytopen
python3 -m http.server 8080
```

Open http://localhost:8080, paste a valid YouTube video URL, and copy the generated link. The app opener accepts a validated 11-character video ID via the `v` query parameter, e.g. `http://localhost:8080/?v=abcdefghijk` (illustrative ID).

## Deploy

Serve `index.html` at an HTTPS URL on any static host, such as GitHub Pages or Cloudflare Pages. On GitHub Pages, select your default branch and repository root as the publishing source. Clipboard access and app-launch behavior may depend on the security context and user gestures. Use the deployed URL in social posts or creator profiles.

## Development and testing

With Node.js 22 or 24 installed:

```sh
node --test
```

The dependency-free tests exercise the actual inline application script in a simulated browser environment, including supported URL formats, rejected inputs, platform-specific destinations, and the copy/fallback flow. They do not prove that an installed native app will launch on a real device. See [the manual test matrix](ROADMAP.md#device-validation) before a production release.

## Compatibility

The existing `?v=VIDEO_ID` link format is unchanged. NativeHop currently supports YouTube only; additional platform adapters are planned, not implemented. Keep the existing public hosting path for previously shared links.

## Project status

Early-stage public utility. There are no verified adoption or download figures yet. The current implementation is deliberately small; the next step is to validate actual device compatibility and separate reusable link logic from the page. See [ROADMAP.md](ROADMAP.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). NativeHop is independent and is not affiliated with YouTube, Google or Instagram. Third-party names identify supported platforms only.

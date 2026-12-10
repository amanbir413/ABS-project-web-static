# Amanbir Labs website

Static, data-driven software product site. No build step or package install is required; publish the folder on a static host that serves directory `index.html` files for clean routes.

## Pages

- `/` — brand homepage and product/project directory
- `/applications/camgridlite/` — CamGridLite product page
- `/applications/tonerprint/` — TonerPrint product page
- CivicTrack links directly to the live application in a new tab: https://civictrack-balj.onrender.com/

## Updating products and releases

Edit [`data.js`](data.js). Product cards, page content, features, FAQs, specifications and download states are generated from `window.AMANBIR.products`. Add a product object and a matching `applications/<id>/index.html` page shell to add a route. The route shell sets `data-page="product"` and `data-product="<id>"`.

Download fields are intentionally empty until actual release URLs are ready:

- CamGridLite: `download.version`, `download.installer`, `download.portable`, `download.size`, `download.notes`
- TonerPrint: `download.version`, `download.apk`, `download.notes`

Use real URLs for these fields. The call to action becomes an anchor only when its corresponding URL is configured; otherwise it remains visibly unavailable. Contact and social links are in `window.AMANBIR.contact`.

## Screenshots and previews

The current interface previews are CSS illustrations, not product screenshots. Place authentic screenshots here when available:

- `assets/screenshots/camgridlite.webp`
- `assets/screenshots/tonerprint.webp`
- `assets/screenshots/civictrack.webp`

Set the matching `screenshot` field in `data.js` to the root-relative path (for example, `/assets/screenshots/camgridlite.webp`). The product hero then displays that image and labels it as a product screenshot. Keep screenshots optimized for web and avoid including private camera feeds or personal information.

The site mark is `assets/mark.svg`. Shared layout and responsive styling are in `styles.css`; route rendering is in `app.js`.

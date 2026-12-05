# Lavison drinks menu preview

This folder contains a two-theme menu website for Lavison Clinics and Lavison Center. The menu is available in English and Arabic, and the top menu opens a small admin area.

## Open it on a Mac

Double-click **Open menu.command**. It starts the preview in your browser. Keep the Terminal window open while using the menu; close that window when you are finished.

You can also open these theme links after the preview starts:

- `http://127.0.0.1:8000/?brand=clinics`
- `http://127.0.0.1:8000/?brand=center`

The Clinics and Center controls in the header switch themes without leaving the page. The language control is in the top header.

Select any drink row to expand its name, category, and price above the image preview. Uploaded drink photos appear when available; otherwise, the matching category illustration is shown.

## Admin preview

Open the three-line menu at the top and choose **Admin access**.

- Username: `admin`
- Initial password: lavison2026 (you can change it from the panel).

The admin preview can add menu items, upload a photo for each drink, edit names and prices, hide items, and delete items. The username stays admin, and the admin can change the password from the panel. Menu edits, photos, and the changed password are stored in the current browser.

## Before publishing

The menu items and prices were copied from the [current Lavison cafeteria menu](https://itlavison.taildfe517.ts.net/cafeteria/). The category order follows that menu. Please confirm the prices before sharing the menu with customers.

The reference menu labels its prices in **EGP** (ج.م). The English Clinics and Center wordmarks and theme colors are taken from the Lavison brand guide.

This is a front-end preview. Its demo sign-in and browser-only storage are not suitable for a public admin account. A live version needs secure server-side login and shared storage so menu, price, and photo changes reach all customers and devices.

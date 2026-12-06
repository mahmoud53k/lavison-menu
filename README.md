# Lavison drinks menu preview

This folder contains a two-theme menu website for Lavison Clinics and Lavison Center. The menu is available in English and Arabic, and the top menu opens a small admin area.



The reference menu labels its prices in **EGP** (ج.م). The English Clinics and Center wordmarks and theme colors are taken from the Lavison brand guide.

## Local updates and rollback

Double-click **Open menu.command** to run the local preview with ZIP upload support. In the admin area, open **Update batches**, choose a full website ZIP, then select **Upload and activate**. The updater checks the ZIP, stages it as a separate version, and switches the preview to it. Existing files and saved versions stay in place.

Use **Undo / restore** beside a saved version to switch back. The active preview keeps serving its current version until the upload is ready, so the switch does not require stopping the local server.

To prepare a new full-site ZIP from the current files, double-click **Make update batch.command**. The resulting file is saved in **update-batches**.

This upload and rollback service runs on this computer only. A live website needs the same release-switch service configured by its host.

## Edit the menu in a spreadsheet

In **Admin access → Menu items**, choose **Download full menu CSV** to open the menu in Excel or another spreadsheet app. Keep the columns `id`, `name_en`, `name_ar`, `category`, `price`, and `available`. Category values can be `Hot drinks`, `Turkish Coffee`, `Espresso-Based Hot Drinks`, `Iced Coffee & Frappe`, or `Fresh Juices & Smoothies`. Leave `id` blank for a new drink.

Choose **Upload edited CSV** to apply the sheet to the local menu. Import replaces the whole menu, so keep all rows you want to keep. Existing drink photos stay attached when their IDs remain the same; add a new drink's photo from its **Edit** form.



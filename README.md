# Zel Auto Rescue — Website

Website for **Zel Auto Rescue**, a roadside assistance business serving the Dallas–Fort Worth (DFW) area.

**Live site:** https://zelautorescue.com

## What the site has

- Truck photo in the background at the top of the page, with a **ZOWZOW** Texas license plate
- **ZEL** logo colors: Z in green, E in yellow, L in red
- Clickable phone number: **(972) 800-5093** (call and text)
- WhatsApp buttons that open a chat with the business
- Services: jump start, tire change, car unlock, fuel delivery, winch out, and more
- Service area: DFW and surrounding cities
- **Request Service form** with:
  - **Share My Location** button (adds a Google Maps link to the customer's exact spot)
  - Automatic confirmation message with a reference number (example: `ZEL-123456`)
  - Buttons that send the full request to the business by **WhatsApp** or **text**
- **$60 flat rate** for any service: a **$20 deposit** before dispatch (non-refundable if the customer cancels after dispatch), then **$40** when the job is done
- **Pay for Your Service** section with Square payment buttons: deposit, remaining balance, and full price (for customers who called without paying a deposit)
- **Privacy Policy** page (`privacy.html`), linked in the footer and under the form
- **Google Ads tracking** for Call taps, WhatsApp taps and sent requests, with a cookie notice (turned off until a Google Ads ID is added)
- Layout that works on phones and computers

## Files

| File | What it is |
|---|---|
| `index.html` | The whole website (text, styles and form logic) |
| `privacy.html` | Privacy Policy page |
| `CNAME` | Tells GitHub Pages to serve the site at zelautorescue.com (don't delete it) |
| `images/f150.jpg` | Background truck photo |
| `README.md` | This file |

## How to make changes

1. Edit `index.html` (for example, to change text, prices or services).
2. Commit and push to the `main` branch.
3. The live site updates automatically in about 1 minute. Refresh the page to see it, or press Ctrl+Shift+R.

To change prices, open `index.html` and edit the settings near the top of the `<script>` section:
- `SERVICE_PRICE`: the flat rate (now `60`)
- `DEPOSIT`: paid before dispatch (now `20`). The remaining balance is calculated automatically.
- `DEPOSIT_PAY_LINK`, `BALANCE_PAY_LINK`, `FULL_PAY_LINK`: the Square payment links. Each Square link has a fixed amount, so if you change a price, make a new link in Square for the new amount and paste it here. A Pay button stays hidden while its link is empty (`""`).

To change the phone number, search `index.html` **and** `privacy.html` for `9728005093` and `(972) 800-5093` and replace every match.

## Next steps to configure

### 1. Test everything on a phone (do first)
- [ ] Tap **Call** and confirm it rings the business phone
- [ ] Tap **WhatsApp** and confirm it opens a chat with the business
- [ ] Fill out the request form, tap **Share My Location**, then **Send via WhatsApp** and **Send via Text**, and confirm the message arrives with the map link
- [ ] Check that the truck and the license plate look right at the top of the page

### 2. Use a real photo of his truck (recommended)
The current background is a free stock photo, not his truck.
- Take a wide photo of his F-150 in good daylight, with the front of the truck on the right side of the picture
- Replace `images/f150.jpg` with the new photo (keep the same file name)

> The current stock photo's license (CC BY-SA 4.0) asks for a photographer credit on the site. That credit was removed from the page, so replacing the photo with his own is the cleanest fix.

### 3. Custom domain ✅ (done)
The site is live at **zelautorescue.com** with **Enforce HTTPS** on. To keep it safe:
- Verify the domain on GitHub: profile **Settings → Pages → Add a domain**, then add the TXT record GitHub shows at the registrar. This stops anyone else from claiming the domain on GitHub.
- The `www` DNS record should be a `CNAME` pointing to `tajebeg.github.io` (or to the GitHub account that owns the repo).
- Keep the `CNAME` file in the repo.

### 4. Get form requests by email (optional)
Right now, requests only reach the business when the customer taps **Send via WhatsApp** or **Send via Text** after filling out the form.
To also receive every request by email automatically:
1. Create a free account at https://formspree.io with the business email
2. Create a form and copy its endpoint (looks like `https://formspree.io/f/xxxxxxx`)
3. Connect it to the form in `index.html` (ask whoever maintains the site to add it)

### 5. Turn on Google Ads tracking (when ads start)
1. In Google Ads, go to **Goals → Conversions → New conversion action → Website** and create up to three actions: **Call tap**, **WhatsApp tap** and **Request form sent**. Choose to set them up manually with the Google tag.
2. Google shows a code snippet for each one. Copy the ID (`AW-123456789`) and each conversion label (the part after the `/` in `send_to`).
3. In `index.html`, find **GOOGLE ADS TRACKING** in the `<script>` section and paste them into `GOOGLE_ADS_ID`, `CONVERSION_CALL`, `CONVERSION_WHATSAPP` and `CONVERSION_REQUEST`.
4. Commit and push. The cookie notice starts showing automatically. Visitors who tap **Decline** are not tracked.
5. Optional: in Google Ads, also set up **calls from ads** to count calls made straight from the ad.

### 6. Get found on Google (recommended)
- Create a free **Google Business Profile** at https://business.google.com
- Add the business name, phone, service area (DFW), hours, photos and the website link
- Ask happy customers to leave Google reviews

### 7. Ownership of this repo
- **Now:** the repo is owned by `tajebeg`. The business owner can be added as a collaborator so he can edit the site; this gives access to **this repo only**.
- **Later:** transfer the repo to the business owner's own GitHub account (**Settings → General → Transfer ownership**). After transferring, he must turn GitHub Pages back on (**Settings → Pages → Deploy from branch → `main` / root**). The `github.io` address will change to his username, which doesn't matter once a custom domain is connected.
- Never share GitHub passwords. Each person uses their own account.
- The repo is public, which GitHub Pages needs on a free account. Never commit passwords, Square access tokens, API keys or customer information to it.

## Credits

Background photo: [Alexander-93](https://commons.wikimedia.org/wiki/File:Ford_F-150_(thirteenth_generation)_IMG_0504.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0). The license plate was edited.

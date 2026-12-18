# Update my personal developer portfolio for job applications

Work in my existing personal portfolio repository. Inspect its project data, components, routes, and styling, then implement the update. Keep my name, visual style, résumé, contact links, existing project URLs, and unrelated work intact. Merge duplicates. Make changes locally and show me the result before deploying.

## Audience and voice

Write for hiring managers and engineering teams assessing me for full-stack developer roles. Use first person and concrete verbs. Lead with the user problem and explain the part of the software that solves it. Use phrasing such as “I worked on…” where individual responsibilities are unclear. Keep client and product names as listed below. Omit my agency name, logo, website, business links, service pitches, and sales calls to action everywhere, including metadata and image alt text.

Keep project features separate from verified technologies. Only name frameworks or tools where supplied below or confirmed by source code for that project. Never invent performance gains, user counts, revenue, GitHub URLs, sole ownership, or client testimonials. Present examples as illustrations.

## Presentation

Feature Pasudhaa Dairy POS, Attendify, and Arafa Restaurant POS first. Follow with the remaining six projects. Adapt the existing design to show a title, one strong sentence, relevant skill tags, and a “View details” action for each project. Use the existing detail pattern to show the challenge, my contribution, and a concrete workflow. Keep it easy to scan on a phone. Add “View live project” only for the six URLs supplied below. Preserve exact domains, paths, and hash fragments. The dairy app may open at sign-in. Do not publish credentials or suggest a fully open demo.

If the accompanying images folder is available, copy its WebP files into the portfolio's local assets. Use the first image listed for each project as its cover and the others as accessible gallery images. Keep redactions intact. Use concise alt text, responsive sizing, keyboard controls, and visible focus. Do not capture live employee or customer records. If images are unavailable, use a compact text layout or an explicitly labelled workflow diagram. Avoid fabricated screenshots, broken image references, and inactive buttons.

## Project data

### 1. Pasudhaa Dairy POS — Full-stack billing and inventory
https://pasudhaadairy.gminedev.org/stock-summary

I worked on a dairy billing system that helps staff reconcile what came in, what sold, and what was lost through leakage. The React billing screens connect to a Node.js and Express API. Cashiers can check stock, apply GST, and separate the current bill from earlier balances and payments. The purchase workflow records incoming stock and supplier payments.

Show how the stock report accounts for damaged packets. For example, 40 opening packets plus 20 received, minus 45 sold and 2 leaking, leaves 13 sellable packets. The two damaged packets reduce inventory without adding revenue. Include daily reports, A4 PDF invoices, 80 mm thermal receipts, GST e-invoice QR codes, and GSTR-1 Excel exports.

Confirmed tools include React 19, React Router, Vite, Node.js, Express, jsPDF, html2canvas, qrcode, and SheetJS (xlsx).
Images in order — pasudhaa-sales.webp, pasudhaa-stock.webp, pasudhaa-purchase.webp

### 2. Attendify — Biometric attendance monitoring
https://attendify.gminedev.org/

I worked on a dashboard that helps managers investigate missing clock-ins. A terminal can be online even when an earlier upload failed. Managers can compare its last heartbeat with the timestamps, processing status, and record counts of previous sync batches. They can then check an individual attendance record or investigate the device. Include the daily overview and reporting views.

Images in order — attendify.webp, attendify-overview.webp

### 3. Arafa Restaurant POS — Offline Android application

I worked on an Android billing application installed at a restaurant counter. Staff can select dishes and portions, hold an unfinished order, take the next customer's payment, then resume the saved bill. SQLite stores bills locally so checkout and receipt printing can continue during an internet outage. Include split payments, receipt previews, 80 mm printing, reprints, and local backup and restore for records and menu images.

Confirmed platform and storage — Android and SQLite.
No public URL or unbranded image supplied. Show the order workflow.

### 4. Sree Krishna Textiles — E-commerce storefront
https://sreekrishnasilks.com/#/

I worked on a textile storefront that supports shoppers who start with an occasion, a specific weave, or a budget. Shoppers can browse wedding collections, filter by fabric, colour, and price, and use Quick View to compare sarees without losing their place. They can save a shortlist in a wishlist and move a chosen design to the cart.

Images in order — sree-krishna-textiles.webp, sree-krishna-wedding.webp

### 5. NextGen Toys — Product discovery
https://nextgentoys.in/

I worked on two ways to browse a toy catalogue. A gift buyer who knows only a child's age can start with illustrated age groups. Someone who already wants a ride-on bike can open that collection directly and filter by price and availability. Featured offers pair product photographs with prices and links to the relevant collection.

Images in order — nextgen-toys.webp, nextgen-bikes.webp

### 6. Retail POS — Bilingual billing and inventory

I worked on a retail point-of-sale application with English and Tamil counter screens. Cashiers can record sales, issue bills, and send WhatsApp receipts where enabled. At closing time, the owner can compare recorded sales with stock on hand to decide what to reorder.

No public URL or image supplied. Show the sale, receipt, and stock review workflow.

### 7. KMS Vision — CCTV quotations and stock management

I worked on software that helps a CCTV retailer check equipment availability before preparing a quotation. Staff can build an equipment list from a catalogue and check cameras, recorders, and accessories separately. For example, a shop with all four requested cameras can still flag a missing recorder before promising the installation.

No public URL or image supplied. Show the equipment selection, availability check, and quotation workflow.

### 8. Rani Sarees & Boutique — Catalogue and WhatsApp enquiries
https://ranisareesandbotique.com/

I worked on a clothing catalogue that connects a shopper's WhatsApp enquiry to a specific garment. Customers can browse collections, compare photos and descriptions, and ask about size or availability directly from an item. Staff can identify the garment even when several pieces have similar colours and patterns.

Images in order — rani-collections.webp, rani-sarees.webp

### 9. VELNIRAI — Saree storefront
https://velnirai.com/

I worked on a photography-led storefront for a family-owned saree collection. Large product images show embroidery and fabric details. Shoppers can move from a featured design to the full collection, search by colour or weave, narrow results by price and availability, and save favourites.

Images in order — velnirai.webp, velnirai-catalogue.webp

## Final checks

Run the repository's build, lint, and relevant tests. Verify all nine entries, six external links, screenshot loading, keyboard navigation, and mobile layouts. Preserve existing SEO metadata and routes. Summarize changed files and any details that still need my confirmation. Leave publishing to me.

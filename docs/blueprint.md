# **App Name**: RiSoCa Store

## Core Features:

- Product Browsing: A comprehensive product discovery system where users can explore available items with category filters, keyword search, pagination or infinite scroll, real-time stock visibility, and clear product cards.
- Shopping Cart System: Two-tier cart behavior depending on user type: LocalStorage for guest users and synced cart for logged-in users, supporting Favorites / Wishlist functionality.
- QR Code Order Generation: Generates QR codes for orders containing a secure link to the order details page, displayed to the customer for in-store scanning, including order summary, total amount, and expiry timestamp.
- Admin QR Scanner: A browser-based scanner allowing store owners to instantly view order details using the device camera, scanning QR codes and redirecting automatically to Admin Order Review.
- Order Management System: Admins can view and manage orders with filters, open detailed order summaries, mark orders as Paid, and Cancel orders. System automatically handles expiry and status transitions with AI-assisted business rule validation.
- Inventory Management: Stock is reduced only when an order is marked as Paid, preventing stock inconsistencies. AI tool validates admin actions by checking current stock levels, comparing order quantities, and applying business rules.
- User Authentication: Email-based login using NextAuth.js with passwordless login (Magic Link), profile including order history, favorites, saved QR codes, and device-synced cart.

## Style Guidelines:

- Primary: Deep Indigo #3F51B5. Conveys reliability, stability, and trust.
- Background: Light Lavender #F5F6FA. Bright, clean, modern base that highlights product cards.
- Accent: Vibrant Orange #FF9800. For call-to-action elements: “Add to Cart”, “Checkout”, “Scan QR”. Creates visual urgency in key flows.
- Body & Headline Font: Inter, sans-serif. Clean, modern, widely supported. Great readability on mobile.
- Code / Technical Font: Source Code Pro. Used for QR payloads, order codes, IDs. Provides a clear visual distinction for technical values.
- Utilize Material Design Icons for Product categories, Cart, Search, Admin dashboard, and QR scanning. Icons should be lightweight, monoline or duotone style, with consistent padding and sizing.
- Use subtle, tasteful animations: Fade-in for product cards, loading skeletons, slide-in cart drawer, soft scale animation when adding an item to the cart, and transition page changes to avoid abrupt jumps. Animations must not affect performance, work smoothly on low-end phones, and be disabled in “reduced-motion mode”.
- Layout must be mobile-first, since most sari-sari store customers use their phones. Buttons must be large enough for quick taps and highly visible with orange accent. Use clear spacing and card shadows to separate content. Keep admin UI simple: focus on speed and readability
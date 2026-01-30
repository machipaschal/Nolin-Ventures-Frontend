# Nolin Ventures Limited

A website made for **Nolin Ventures Limited** – a trusted Nigerian retailer specializing in premium electronics, home appliances, and furniture.

## 📖 Overview

Nolin Ventures Limited is a registered physical retail business in Onitsha, Anambra State, Nigeria. This repository contains the source code for our modern, responsive e-commerce website built with vanilla JavaScript, Tailwind CSS, and integrated with WhatsApp for seamless customer communication.

**Website Features:**
- 🛍️ **Product Catalog** – Browse electronics, appliances, furniture, and office supplies
- 🛒 **Shopping Cart** – Add items and review your order before checkout
- 📱 **Mobile-First Design** – Fully responsive on all devices
- 🔍 **Search & Filter** – Easily find products by category or price
- 💬 **WhatsApp Integration** – Direct messaging for inquiries and orders
- 📍 **Store Locator** – Visit our physical showroom with embedded Google Maps
- ⚡ **Fast Performance** – Optimized loading and smooth animations

## 🏗️ Project Structure

```
Nolin Ventures/
├── index.html          # Main HTML file with all sections
├── style.css           # Custom CSS for styling and animations
├── app.js              # JavaScript logic for functionality
└── README.md           # This file
```

### File Descriptions

**index.html**
- Complete semantic HTML5 markup
- Tailwind CSS integration via CDN
- Lucide icons for visual elements
- Responsive header with mobile navigation drawer
- Hero section with rotating product carousel
- Product grid with filtering and sorting
- About section highlighting business values
- Contact form and store location section
- Footer with social links

**style.css**
- CSS custom properties (variables) for theming
- Color palette (primary red, secondary gray)
- Custom animations for hero image transitions
- Responsive map embedding
- Typography and spacing configuration
- Smooth transitions and hover effects

**app.js**
- Complete product database with details and images
- Shopping cart management
- Product filtering by category
- Price sorting (ascending/descending)
- Hero carousel rotation (auto-rotating every 3.2 seconds)
- Mobile menu drawer functionality
- Cart sheet slide-in panel
- Quick view modal for products
- Search functionality
- Toast notifications
- WhatsApp integration for orders
- Contact form handling

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- An internet connection (for CDN resources and external images)

### Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd "Nolin Ventures"
   ```

2. **Open in a browser**
   - Simply open `index.html` in your preferred web browser
   - Or use a local server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (with http-server installed)
     npx http-server
     ```

3. **Access locally**
   - Open `http://localhost:8000` in your browser

## 🛠️ Key Features Explained

### Hero Carousel
The hero section features an auto-rotating carousel of featured products:
- Automatically cycles through 4 featured items every 3.2 seconds
- Smooth fade-in/fade-out transitions
- Respects user's motion preferences (prefers-reduced-motion)
- Pauses rotation when browser tab is hidden
- "View in shop" button filters to the product category

### Product Filtering
- **By Category:** Electronics, Home Appliances, Furniture, Office
- **By Price:** Sort low-to-high or high-to-low
- **Search:** Real-time product search by name or description
- **Reset:** Clear all filters with one click

### Shopping Cart
- Add/remove products with instant updates
- Real-time cart total calculation
- Cart badge shows item count
- Slide-out cart panel for easy review
- "Order via WhatsApp" checkout links to WhatsApp conversation

### Mobile Navigation
- Hamburger menu for small screens
- Smooth slide-in drawer with full navigation
- Touch-friendly tap targets
- Mobile search toggle with hidden search bar

### Contact & Messaging
- Contact form for inquiries
- Direct WhatsApp links throughout the site
- Store location with embedded Google Maps
- Phone number and full address display

## 📦 Product Database

The website includes a curated selection of products across categories:

**Electronics**
- Smart TVs (43", 55" variants)
- Audio systems and speakers
- Home entertainment systems

**Home Appliances**
- Refrigerators
- Washing machines
- Microwave ovens
- Air conditioning units
- Fans and coolers
- Gas cookers and blenders

**Furniture**
- Sofa sets and sectionals
- Dining sets
- Office chairs
- Coffee tables and shelving

**Office**
- Executive desks
- Ergonomic chairs
- Filing cabinets
- Workspace essentials

Each product includes:
- High-quality product image (from Unsplash)
- Detailed description
- Price in Nigerian Naira (₦)
- Category classification
- Stock status

## 🎨 Customization

### Colors
Edit the CSS variables in `style.css`:
```css
:root {
  --primary: 0 72.2% 50.6%;        /* Red - main brand color */
  --secondary: 240 4.8% 95.9%;     /* Light gray */
  --background: 0 0% 100%;          /* White */
  /* ... more variables ... */
}
```

### Business Information
Update the following in `index.html`:
- Store address (line 410)
- Phone number (line 415)
- Google Maps embed URL (line 403)
- WhatsApp number (search for `wa.me/2340000000000` and replace)

### Product Inventory
Add or modify products in `app.js` in the `products` array:
```javascript
const products = [
  {
    id: 1,
    name: "Product Name",
    category: "Electronics",
    price: 100000,
    image: "https://image-url.com/image.jpg",
    desc: "Product description here"
  },
  // ... more products
];
```

## 📱 Responsive Design

The website is optimized for:
- **Mobile** (320px and up)
- **Tablet** (768px and up)
- **Desktop** (1024px and up)
- **Large screens** (1400px and up)

Key responsive features:
- Flexible grid layouts
- Touch-friendly buttons and inputs
- Optimized font sizes for readability
- Adaptive navigation (drawer on mobile, horizontal on desktop)
- Responsive images and embedded maps

## 🔗 Integration Points

### WhatsApp
- All WhatsApp links use the format: `https://wa.me/234XXXXXXXXXX`
- Replace the phone number with your actual WhatsApp number
- Customers can send pre-formatted messages when ordering

### Google Maps
- Embedded map shows store location
- Update the embed URL in the `<iframe>` tag to point to your store
- Currently configured for Onitsha, Anambra State

### External Resources
- **Tailwind CSS:** Via CDN (https://cdn.tailwindcss.com)
- **Lucide Icons:** Via CDN (https://unpkg.com/lucide@latest)
- **Google Fonts:** Inter font family for typography
- **Product Images:** From Unsplash (placeholder URLs)

## ⚙️ JavaScript Functions Reference

### Core Functions
- `renderProducts()` – Display all products in the grid
- `filterCategory(category)` – Filter products by category
- `sortProducts(sortType)` – Sort by price or default order
- `resetFilters()` – Clear all active filters
- `addToCart(productId)` – Add item to shopping cart
- `removeFromCart(cartIndex)` – Remove item from cart
- `updateCartUI()` – Refresh cart display
- `showQuickView(productId)` – Open product detail modal
- `setupHeroRotator()` – Initialize hero carousel

### Event Listeners
The app automatically handles:
- Mobile menu open/close
- Cart open/close
- Quick view modal
- Search input (real-time filtering)
- Sort dropdown
- Contact form submission
- Window resize (responsive behavior)

## 🚨 Browser Compatibility

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE 11 (not supported – modern ES6+ features used)

## 📊 Performance

- **No build process required** – Vanilla JavaScript runs directly
- **CDN-based assets** – Fast loading of Tailwind and icons
- **Optimized images** – Unsplash images with compression
- **Lazy loading** – Images load on demand
- **Minimal JavaScript** – ~820 lines of efficient vanilla JS
- **CSS animations** – Hardware-accelerated transitions

## 🔐 Security Considerations

- All external links open in new tabs with `rel="noopener noreferrer"`
- No sensitive data stored in browser (localStorage empty by default)
- WhatsApp links are safe – no direct calls to APIs
- Google Maps embed is sandboxed
- Contact form should be backend-validated before processing

## 📝 Content Updates

### Adding New Products
1. Open `app.js`
2. Find the `products` array
3. Add a new product object with all required fields
4. Save and refresh the page

### Updating Business Info
1. Store address: Search for "No. 55, Iweka Road" in `index.html`
2. Phone number: Search for "+234 803 321 7222"
3. WhatsApp number: Search for "wa.me/" links
4. Update all occurrences and save

### Changing Colors/Theme
1. Open `style.css`
2. Modify the `:root` CSS variables
3. Colors use HSL format for easy adjustment
4. Save and refresh to see changes immediately

## 🤝 Contributing

To improve this website:
1. Test changes locally first
2. Ensure responsive design works on all device sizes
3. Validate HTML with W3C validator
4. Test WhatsApp links with actual phone numbers
5. Check image URLs are working

## 📞 Support & Contact

- **Physical Store:** No. 55, Iweka Road, City Centre, Onitsha, 431108, Anambra, Nigeria
- **Phone:** +234 803 321 7222
- **WhatsApp:** Direct messaging available on the website
- **Email:** Contact form available on the website

## 📄 License

This website is proprietary to Nolin Ventures Limited. Unauthorized reproduction or distribution is prohibited.

## 🙏 Acknowledgments

- **Tailwind CSS** – Utility-first CSS framework
- **Lucide Icons** – Beautiful, consistent icon library
- **Unsplash** – Free stock product images
- **Google Maps** – Embedded location services
- **Inter Font** – Modern, readable typography

---

**Last Updated:** January 30, 2026  
**Version:** 1.0.0

For the latest updates and support, visit our physical store or contact us via WhatsApp!

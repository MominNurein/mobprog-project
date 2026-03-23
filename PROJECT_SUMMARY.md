# ElectroShop App - Technical Overview & Feature Summary

This document serves as a comprehensive overview of the ElectroShop mobile application. It is structured to provide all necessary details regarding the app's architecture, user interface, features, and functionality for reporting purposes.

## Core Application Details
* **App Name**: ElectroShop
* **Platform**: Cross-platform Mobile Application (iOS / Android / Web)
* **Framework**: React Native with Expo
* **Routing Strategy**: Expo Router (File-based routing with integrated Tabs and Stacks)
* **Styling Paradigm**: Functional Flat Design with Modern Glassmorphic enhancements
* **Color Palette**: 
  * Primary: Deep Teal (`#008080`)
  * Secondary / Backgrounds: High-contrast Whites, Surface Whites, Off-whites
  * Accents & Borders: Clean geometric grays outlining UI surfaces

## Architectural & Technical Stack
The app does not use Redux; rather, it fully leverages **React Context API** to maintain a lightweight, highly decoupled, and performant state.
1. `AuthContext.tsx`: Manages user authentication state, handles the login validation, and persists basic session properties.
2. `CartContext.tsx`: Manages the global shopping cart state (adding items, editing quantities, tracking subtotals) AND tracks the global `orders` array for persistent order history throughout the session.

## Data Models & Catalog
The product catalog features a strictly typed array of 20 modern electronic devices. 
* **Categories Included**: Phones, Laptops, Audio, Wearables, Gaming, Cameras, Tablets, Smart Home.
* **Product Properties**: Uses properties such as `image` (dynamic Unsplash placeholders), `price`, `description`, `isNew` (for dynamic UI badging), `rating`, and `reviews`.

## App Features & Screen Breakdown

### 1. Authentication Layer (`app/login.tsx`)
* **Security & Redirects**: Every screen requires the user to be authenticated. Unauthenticated users are intercepted by `expo-router`'s `<Redirect />` component and forced to the Login Screen.
* **Login Interface**: Features a premium `LinearGradient` background, a central glass-like card with subtle drop shadows, and text inputs injected with helpful `Ionicons`.
* **Flow**: Hardcoded credentials (`admin` / `password`). Includes a "Demo Credentials" auto-fill button. Successfully authenticating drops the user into the main tab layout.

### 2. Main Tab Navigation (`app/(tabs)/_layout.tsx`)
A custom, floating bottom-tab navigation bar with elevated shadows. It holds 4 main hubs: Home, Categories, Discover, and Cart.

#### A. Home Tab
* **Header**: Floating, absolute-positioned `BlurView`/`LinearGradient` header containing the app title and an avatar placeholder linking to the user's Orders.
* **Parallax Promotional Carousel**: A horizontal, paging `FlatList` that displays large advertising banners (e.g., "Summer Tech Sale"). Features animated, functional "indicator dots" mapping to the active slide.
* **Horizontal Product Rows**: Displays miniature product cards configured specifically for "Featured Gadgets" and "New Arrivals".

#### B. Categories Tab
* **Aesthetic**: Utilizes large banner-style cards stretching horizontally. 
* **Imagery**: Includes high-quality Unsplash image backgrounds darkened by a semi-transparent black overlay for striking white text contrast.
* **Navigation Logic**: Tapping any Category card navigates directly into the Discover Tab and auto-filters the product list.

#### C. Discover / Products Tab
* **Layout**: A traditional 2-column e-commerce Grid built using `FlatList`.
* **Sticky Filter Bar**: At the top sits a horizontal row of interactive `<CategoryPill>` components. Tapping a pill instantly refines the grid below.
* **Product Cards**: Custom `<ProductCard>` components equipped with a "New" badge flag, price formatting, truncated titles, and a quick "Add to Cart" (+) button. Features friendly confirmation dialogs specifically when an item is added.

#### D. Product Details Screen (`app/product/[id].tsx`)
* **Details Layout**: Clean stack layout replacing the main header. Features a massive edge-to-edge product layout image, comprehensive descriptions, star ratings, and review counts.
* **Sticky Action Bar**: A floating bottom view containing the Total Price and a persistent, high-contrast "Add to Cart" button. Additions trigger a warm dialog allowing users to "Keep Shopping" or "Go to Cart".

#### E. Cart & Checkout Flow
* **Cart Features**: Allows adjusting item quantities, deleting items, and displays an ever-updating order subtotal calculation.
* **Checkout Screen (`app/checkout.tsx`)**: Recreates a full realistic checkout. It captures Delivery Address details, and captures **secure Payment Details** (Card Number mock inputs, MM/YY, CVV).
* **Order Engine**: Hitting "Place Order" validates the fields, clears the live cart, and transforms the contents into a final `Order` object mapped to the exact time of checkout, committing it to the Cart Context.

#### F. Orders Tab & Logout
* **History Log**: The final tab fetches past orders from the Context, listing out Invoice IDs, Timestamps, the specific quantities purchased per item, and the grand totals.
* **Logout Functionality**: Features a persistent Logout button in its header. Tapping it resets Auth state, which immediately fires the `<Redirect />` hook, securing the app.

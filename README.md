# Spike Solution - Single-Page, Single-Modal, Single-Card Architecture

A working prototype demonstrating a configuration-driven architecture where:

- **One universal Page component** dynamically renders different screen contents
- **One universal Modal component** dynamically loads different modal types
- **One universal Card component** dynamically displays different card variations

All driven by JSON configuration files.

## Features

### Single Page Component
- Dynamically renders different page layouts based on JSON configuration
- Supports multiple section types (HeroBanner, ListSection)
- Easy to extend with new section types

### Single Modal Component
- Renders different modal types (EnquiryModal, ContactModal) from configuration
- Dynamically generates form fields based on JSON schema
- Supports text, email, tel, textarea, and select field types

### Single Card Component
- Renders different card variants (property, product) from configuration
- Each variant has its own layout and styling
- Supports dynamic actions per card

## Project Structure

```
src/
├── components/
│   ├── Card.tsx          # Universal card component
│   ├── Modal.tsx         # Universal modal component
│   ├── Page.tsx          # Universal page component
│   └── sections/         # Section components
│       ├── HeroBanner.tsx
│       └── ListSection.tsx
├── config/
│   ├── page-config.json  # Page configurations
│   └── modal-config.json # Modal configurations
├── types/
│   └── index.ts          # TypeScript type definitions
├── App.tsx               # Main application
└── main.tsx              # Entry point
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown in the terminal (typically http://localhost:5173)

## Usage

### Switching Pages
Use the navigation buttons at the top to switch between:
- **Property Listings** - Shows property cards with enquiry functionality
- **Product Catalog** - Shows product cards with add-to-cart functionality

### Interacting with Cards
- Click "View Details" or "Quick View" buttons to see actions
- Click "Make Enquiry" or "Add to Cart" to open modals

### Modals
- **Enquiry Modal** - Opens when clicking "Make Enquiry" on property cards
- **Contact Modal** - Opens when clicking "Quick View" on product cards

## Configuration-Driven Development

All content is driven by JSON configuration files:

- `src/config/page-config.json` - Defines page layouts and sections
- `src/config/modal-config.json` - Defines modal types and form fields

To add new pages, modals, or card variants, simply update the JSON files - no code changes needed!

## Technology Stack

- React 18
- TypeScript
- Vite
- CSS Modules (via CSS files)


One base page → dynamic sections
-src/components/Page.tsx renders the page title and iterates config.sections, delegating to section components based on section.component (HeroBanner, ListSection).
-Page definitions live in src/config/page-config.json (e.g., propertyListings, productCatalog), so switching the page config changes the rendered screen.

One universal modal → dynamic modal content
-src/components/Modal.tsx receives a ModalConfig and builds the form fields/actions from config (supports text/email/tel/textarea/select).
-Modal types are defined in src/config/modal-config.json (enquiryModal, contactModal).
-src/App.tsx decides which modal to show via handleCardAction/openModal, wiring card actions or the “Contact Us” nav button to the right modal config.

One universal card component → dynamic card variants
-src/components/Card.tsx takes a CardConfig and renders different layouts depending on variant (property vs product), while actions are driven by the actions array.
-Card data is provided through src/config/page-config.json under each page’s sections; changing the card config switches the rendered variant without code changes.




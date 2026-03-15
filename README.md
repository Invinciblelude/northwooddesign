# Northwood Design Partners – Demo

A prototype of what Northwood wants: refreshed design + members-only product catalog.

## What's Included

| Page | Purpose |
|------|---------|
| **Home** | Hero, advantage, gallery preview, partner CTA |
| **Portfolio** | Featured projects (Google, Facebook, etc.) |
| **Contact** | Address, phone, email |
| **Partner Login** | Members area gate (demo password: `partner`) |
| **Product Catalog** | Browse desks, chairs, millwork with pricing |
| **Request Quote** | Form for quote requests |

## Run Locally

```bash
cd northwood-demo
python3 -m http.server 3000
```

Open http://localhost:3000

**Demo login:** Password `partner` (any email)

## For Northwood Application

Use this as a portfolio piece when applying. In production, this would be:

- **WordPress** with a theme (e.g. custom or Astra)
- **Membership plugin** (MemberPress, Restrict Content Pro) for the partner area
- **Product catalog** via WooCommerce or custom post types
- **Quote form** via Contact Form 7 or Gravity Forms

This demo shows the UX, structure, and flow.

---
name: react-asset-organization
description: Organize project assets under the root assets directory using component- or page-based ownership. Store images, icons, illustrations, and other visual resources in folders named after their owning component or page, avoiding generic asset directories and colocated image files.
---

## Asset rules

All visual assets belong inside `src/assets/`.

Every asset folder must use the exact name of the owning component or page.

Correct:

```txt
src/assets/
  DashboardHero/
    dashboard-hero-illustration.png

  FocusCard/
    focus-card-background.svg

  DashboardHeader/
    company-logo.png
```

For a page-level asset that does not belong to one component:

```txt
src/assets/
  DashboardPage/
    dashboard-background.png
```

Rules:

- Do not place image files directly beside `.jsx` files.
- Do not create empty asset folders.
- Do not put all images into one large generic `assets/images/` folder.
- Keep the asset name connected to its owner component.

---
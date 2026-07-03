---
name: react-styling-conventions
description: Apply project styling using Tailwind CSS and approved UI libraries from package.json. Avoid creating CSS modules or standalone CSS files unless explicitly requested, and follow the project's existing styling conventions.
---

## Styling rules

Use Tailwind CSS for styling.

```jsx
export default function FocusCard() {
  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      {/* content */}
    </section>
  );
}
```

Do not create CSS module files or regular CSS files unless the user explicitly asks for them.

Do not add a CSS file by default.

---

## Related specialized skills

Consult `react-asset-organization` before adding, moving, importing, or naming visual assets used by styled components, including images, icons, illustrations, and backgrounds.

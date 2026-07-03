---
name: react-utility-organization
description: Organize pure utility functions into domain-based modules under the root utils directory. Keep reusable, side-effect-free helper functions separate from components, hooks, services, and application state.
---

### Utils

Put pure helper functions here:

```txt
src/utils/
  dashboard/
    dashboard.utils.js
```

Examples:

```txt
- formatRevenue()
- calculateOrderTrend()
- mapOrderStatus()
```

Do not create a local `hooks/`, `services/`, `utils/`, or `constants/` folder inside each page folder.

---
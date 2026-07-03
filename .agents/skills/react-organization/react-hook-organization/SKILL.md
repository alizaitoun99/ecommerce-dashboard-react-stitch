---
name: react-hook-organization
description: Organize reusable React hooks by domain in the root hooks directory, keeping business logic separate from UI components and grouping related hooks under domain-specific folders.
---

### Hooks

Put reusable page/domain logic in root hooks folders grouped by domain.

```txt
src/hooks/
  dashboard/
    useDashboardData.js
    useDashboardFilters.js
```

Example:

```js
export function useDashboardData() {
  // Fetching state, loading state, transformations, callbacks.
}
```

---

## Related specialized skills

Consult `react-service-organization` before placing API calls, endpoint interactions, or server-related operations directly inside a hook.

Consult `react-data-organization` before placing reusable static arrays or objects directly inside a hook.

Consult `react-utility-organization` before keeping pure formatting, mapping, calculation, or transformation helpers inside a hook.

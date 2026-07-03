---
name: react-service-organization
description: Organize API communication into domain-based service modules under the root services directory. Keep network requests, endpoint interactions, and server-related business operations separate from components, hooks, and presentation logic.
---

### Services

Put API communication in root services folders grouped by domain.

```txt
src/services/
  dashboard/
    dashboard.service.js
```

Example responsibilities:

```txt
dashboard.service.js
- getDashboardSummary()
- getRecentOrders()
- getRevenueStats()
```

---

## Related specialized skills

Consult `react-data-organization` before using local static or mock datasets as service inputs or temporary service replacements.

Consult `react-utility-organization` before placing pure formatting, mapping, normalization, or calculation helpers inside a service module.

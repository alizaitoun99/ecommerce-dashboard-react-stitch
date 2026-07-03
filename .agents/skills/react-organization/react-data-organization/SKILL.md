---
name: react-data-organization
description: Organize static data in React projects using the active project architecture and common community conventions.
---

# React Data Organization

Use this skill whenever creating or modifying static data files, every type of data should put in separated files.

## Rules

### 1. Keep data outside React components

Never place large static arrays or objects directly inside React components.

Instead, move them into dedicated data files.

---

### 2. Owner-specific data

If the project already uses feature folders and the data belongs to a single feature, place it inside that feature.

Example:

features/dashboard/
    data/
        metrics.js

features/customers/
    data/
        customers.js

features/orders/
    data/
        orders.js

When this skill is consulted from `react-component-architecture`, do not introduce `features/` only to place data. Use the existing project structure and the primary skill's ownership decision.

---
### 3. Shared data

If multiple owners use the same data, place it under:

src/data/

Examples:

- countries.js
- currencies.js
- languages.js
- roles.js

---
### 4. File naming

Use descriptive names.

Good:

- customers.js
- products.js
- orders.js
- inventory.js
- metrics.js

Avoid:

- data.js
- list.js
- temp.js

---
### 5. Export style

Prefer named exports.

Example:

export const dashboardMetrics = [...]
export const customers = [...]

---

### 6. Components

Components should import data instead of defining it.

Avoid:

const customers = [...]

Prefer:

import { customers } from "../data/customers";

---

## Related specialized skills

Consult `react-utility-organization` when static data starts to include derived values, formatting logic, mapping functions, or calculations. Keep data files focused on data and move pure helper logic into utilities.

---

name: react-component-architecture
description: Entry point for organizing, creating, or refactoring scalable React pages using page-owned component folders, parent-owned child components, and intentionally shared UI. Delegates data, utilities, services, hooks, assets, and styling to specialized React organization skills. Use when building or restructuring Dashboard, Orders, Inventory, Customers, page headers, sidebars, heroes, cards, tables, charts, or React folder structures. Do not use for choosing state-management libraries, API architecture, testing strategy, or feature-based architecture unless explicitly requested.

---

# React Page Organization

Organize this React project by **ownership**.

A component belongs to the closest page or parent component that owns it. Do not move a component to a global folder merely because it might be reused later or is currently used more than once.

Use the existing project conventions when they do not conflict with this skill.

## Core principle

```txt
Page owns page components
Parent component owns child components
Root folders own global logic and intentionally shared UI
```

A component name does not decide its location. Its scope decides its location.

For example:

- `DashboardHeader` used only on Dashboard → local to `DashboardPage`
- `DashboardSidebar` used only on Dashboard → local to `DashboardPage`
- `DashboardHero` used only on Dashboard → local to `DashboardPage`
- `FocusCard` used only on Dashboard → local to `DashboardPage`

Do not put these in `layout/`, `navigation/`, or `sections/` unless the user explicitly says they are application-wide shared components.

---

## Entry point and specialized skill delegation

Use this skill as the entry point for React page and component ownership decisions. This skill decides where pages, page-owned components, parent-owned child components, and intentionally shared UI should live.

When the work includes a responsibility owned by a specialized skill, consult that specialized skill before continuing. Do not copy specialized rules into this skill.

### Specialized skills

| Skill | Responsibility | Consult when | Do not consult when |
| --- | --- | --- | --- |
| `react-organization/react-data-organization` | Static data files and exports | Moving arrays/objects out of components, adding mock/static datasets, deciding feature-specific versus shared data | The work only changes JSX composition, component placement, API calls, or styling |
| `react-organization/react-utility-organization` | Pure helper functions under root `utils/` | Extracting formatters, calculators, mappers, or side-effect-free helpers from components, hooks, or services | The logic is React state/effects, API communication, or one-off inline presentation |
| `react-organization/react-service-organization` | API communication under root `services/` | Creating or moving network requests, endpoint calls, or server-related operations | The work only touches static data, UI-only components, or pure local helpers |
| `react-organization/react-hook-organization` | Reusable React hooks under root `hooks/` | Extracting page/domain state, effects, callbacks, data loading orchestration, or reusable component logic | The logic is a pure helper, direct API module, static data file, or simple local component state that should remain local |
| `react-organization/react-asset-organization` | Visual asset folders under root `assets/` | Adding, moving, importing, or naming images, icons, illustrations, backgrounds, or other visual resources | The work only changes component structure, data, services, hooks, utilities, or class names without asset files |
| `react-organization/react-styling-conventions` | Tailwind and approved UI-library styling | Adding or changing component styling, deciding whether CSS files are appropriate, or using UI libraries from `package.json` | The work only reorganizes folders, data, services, hooks, utilities, or assets without styling changes |

### Consultation order

1. Use this skill first to identify page/component ownership and the target file tree.
2. Consult `react-data-organization` for static data before placing data in components, hooks, or services.
3. Consult `react-utility-organization` for pure transformations before embedding helpers in components, hooks, or services.
4. Consult `react-service-organization` for API communication before wiring network work into hooks or components.
5. Consult `react-hook-organization` for reusable React logic after data, utilities, and services are separated.
6. Consult `react-asset-organization` before adding or moving visual assets.
7. Consult `react-styling-conventions` when applying the final component styling.

If a specialized skill contains a cross reference to another specialized skill, follow that dependency before returning to this primary workflow.

---

## Canonical project structure

Only create folders that are actually needed. Do not create empty folders. this is example how to create a project structure for a react project.

```txt
src/
  pages/
    DashboardPage/
      DashboardPage.jsx
      DashboardHeader/
        DashboardHeader.jsx
        HeaderSearch/
          HeaderSearch.jsx
        HeaderActions/
          HeaderActions.jsx

      DashboardSidebar/
        DashboardSidebar.jsx

      DashboardHero/
        DashboardHero.jsx

      FocusCard/
        FocusCard.jsx

    OrdersPage/
      OrdersPage.jsx
      components/

    InventoryPage/
      InventoryPage.jsx
      components/

    CustomersPage/
      CustomersPage.jsx
      components/

  components/
  layout/
  sections/
  ui/
  forms/
  charts/
  tables/
  dialogs/
  navigation/

  hooks/
    dashboard/
      useDashboardData.js
      useDashboardFilters.js

  services/
    dashboard/
      dashboard.service.js

  utils/
    dashboard/
      dashboard.utils.js

  constants/
    dashboard/
      dashboard.constants.js

  types/

  assets/
    DashboardHeader/
    DashboardSidebar/
    DashboardHero/
    FocusCard/
```

---

## Page rules

Every complete route or screen gets its own folder inside `src/pages/`.

```txt
src/pages/DashboardPage/
  DashboardPage.jsx
```

The page file is the coordinator.

It should:

- Import page-owned components.
- Call page-related hooks.
- Pass data and callbacks down through props.
- Compose the full page layout.
- Avoid containing large UI blocks directly when they deserve their own component.

Example:

```jsx
import DashboardHeader from "./DashboardHeader/DashboardHeader";
import DashboardSidebar from "./DashboardSidebar/DashboardSidebar";
import DashboardHero from "./DashboardHero/DashboardHero";
import FocusCard from "./FocusCard/FocusCard";
import { useDashboardData } from "../../hooks/dashboard/useDashboardData";

export default function DashboardPage() {
  const { summary, isLoading } = useDashboardData();

  return (
    <>
      <DashboardHeader />
      <DashboardSidebar />

      <main>
        <DashboardHero summary={summary} isLoading={isLoading} />
        <FocusCard summary={summary} />
      </main>
    </>
  );
}
```

---

## Component rules

Every React component gets its own folder, even when it currently has only one file.

Correct:

```txt
DashboardHero/
  DashboardHero.jsx
```

Incorrect:

```txt
components/
  DashboardHero.jsx
  DashboardHeader.jsx
  FocusCard.jsx
```

When a component gets child components, place them inside the parent component folder.

Example: Search belongs only to `DashboardHeader`.

```txt
DashboardHeader/
  DashboardHeader.jsx
  HeaderSearch/
    HeaderSearch.jsx
```

Do not place `HeaderSearch` directly beside unrelated Dashboard components.

Correct ownership tree:

```txt
DashboardPage
└── DashboardHeader
    └── HeaderSearch
```

---

## Global folder rules

Use root folders only for components or logic that are intentionally global.

### `src/components/`

Use for composed shared components that do not belong to one specific page and do not fit a more specific root folder.

Examples:

```txt
components/
  EmptyState/
    EmptyState.jsx
  PageTitle/
    PageTitle.jsx
```

Do not use this as a dumping ground.

### `src/layout/`

Use only for application-wide layout structures.

Examples:

```txt
layout/
  AppShell/
    AppShell.jsx
  MainLayout/
    MainLayout.jsx
```

Do not put Dashboard-only headers or sidebars here.

### `src/ui/`

Use for intentionally reusable UI primitives.

Examples:

```txt
ui/
  Button/
    Button.jsx
  Input/
    Input.jsx
  Card/
    Card.jsx
  Badge/
    Badge.jsx
  Spinner/
    Spinner.jsx
```

Do not move a page-specific card into `ui/` unless the user explicitly wants it designed and maintained as a generic primitive.

### `src/forms/`

Use for intentionally shared form components or form compositions.

```txt
forms/
  SearchInput/
    SearchInput.jsx
  DateRangePicker/
    DateRangePicker.jsx
```

### `src/charts/`, `src/tables/`, `src/dialogs/`, `src/navigation/`, `src/sections/`

Use these only when the component is intentionally global.

Examples:

```txt
charts/
  RevenueChart/
    RevenueChart.jsx

tables/
  DataTable/
    DataTable.jsx

dialogs/
  ConfirmDialog/
    ConfirmDialog.jsx

navigation/
  Breadcrumb/
    Breadcrumb.jsx
```

A Dashboard-only chart, table, hero, or sidebar stays inside `DashboardPage/components/`.

---

## No automatic promotion rule

Do not move a component into a global folder automatically because:

- It is used twice.
- It might be reused in the future.
- Its name sounds generic.
- It looks similar to another component.

Keep the component in its current owner folder unless the user explicitly asks to make it shared or a clear existing project convention requires it.


---

## Separate logic from UI

Keep UI rendering separate from page logic.

### UI components

Components inside `pages/<Page>/` should mainly:

- Render UI.
- Receive data through props.
- Emit user events through callbacks.
- Follow `react-organization/react-styling-conventions` for Tailwind and UI-library usage.
- Avoid direct API calls.
- Avoid containing large data-transformation logic.








---

## Workflow

When asked to build, organize, or refactor a page:

1. Inspect the current `src/` structure and existing naming conventions.
2. Identify the page that owns the requested UI.
3. Identify the parent component that owns each child component.
4. Keep page-specific components inside that page folder.
5. Keep child components inside their parent component folder.
6. Delegate static data, utilities, services, hooks, assets, and styling to the appropriate specialized skill.
7. Keep only component ownership and composition decisions in this primary workflow.
8. Return to this skill after specialized guidance to verify the final ownership tree.
9. Do not introduce `features/`, aliases, barrel files, CSS modules, or tests unless explicitly requested.
10. Before a large refactor, show the proposed file tree.
11. Run the repository's existing lint, build, or type-check command when available.

---

## Dashboard example

```txt
src/
  pages/
    DashboardPage/
      DashboardPage.jsx
      DashboardHeader/
        DashboardHeader.jsx
        components/
          HeaderSearch/
            HeaderSearch.jsx
          HeaderActions/
            HeaderActions.jsx

      DashboardSidebar/
        DashboardSidebar.jsx
        components/
          SidebarNavItem/
            SidebarNavItem.jsx

      DashboardHero/
        DashboardHero.jsx

      FocusCard/
        FocusCard.jsx

  hooks/
    dashboard/
      useDashboardData.js

  services/
    dashboard/
      dashboard.service.js

  constants/
    dashboard/
      dashboard.constants.js

  utils/
    dashboard/
      dashboard.utils.js

  assets/
    DashboardHeader/
      dashboard-logo.png

    DashboardHero/
      dashboard-hero-illustration.png

    FocusCard/
      focus-card-background.svg
```

---

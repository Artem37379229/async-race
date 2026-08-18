# AI Agent Instructions for Async Race Project

## Project Overview
**Async Race** is a TypeScript-based web application for an asynchronous car racing game. The application manages a garage of cars, orchestrates races, and tracks winners.

- **Tech Stack**: TypeScript 6.0.2, Vite 8.1.1, Vitest, SCSS, ESLint
- **Commands**: 
  - `npm run dev` - Start development server
  - `npm run build` - TypeScript compilation + Vite build
  - `npm run test` - Run Vitest test suite
  - `npm run preview` - Preview production build

## Architecture

### Core Design Pattern: MVC with Pub/Sub State Management

The application follows a modified MVC pattern with centralized state management:

```
App (entry point)
├── Router (handles client-side navigation)
└── Controller(s)
    ├── View(s) (renders UI)
    └── Store (centralized state, pub/sub pattern)
```

### Key Files & Responsibilities

| File/Directory | Purpose |
|---|---|
| `src/core/` | Abstract base classes: `App`, `Controller`, `View`, `Subscribe` |
| `src/state/app-state.ts` | Centralized `Store` using Subscribe pattern |
| `src/router/router.ts` | Client-side routing (history + click handling) |
| `src/api/` | Backend API classes (`GarageApi`, `EngineApi`, `WinnersApi`) |
| `src/views/garage/` | Garage page with car management, pagination, forms |
| `src/views/winners/` | Winners page listing race results |
| `src/components/header/` | Header navigation component |
| `src/helpers/` | Utility functions |
| `src/ui/html-builder.ts` | DOM manipulation utilities |

### State Management

The `Store` class (extends `Subscribe<IState>`):
- Centralized state held in `app-state.ts`
- Uses the **Subscribe/Publish pattern** for reactive updates
- Components subscribe to state changes via `store.subscribe(callback)`
- Update state via `store.setState()` or specialized methods (`setCars()`, `setCurrentPage()`)

**Initial State**:
```typescript
{ cars: [], currentPage: 1, limit: 10 }
```

### Component Structure Pattern

Each major view follows this pattern:
```
views/<page>/
├── <page>.ts          // Main orchestrator class
├── <page>-controller.ts // Handles user interactions
├── <page>-view.ts      // Renders UI
├── <page>.scss         // Styles
└── components/         // Child components
    ├── <component>-controller.ts
    ├── <component>-view.ts
    └── <component>.scss
```

**Lifecycle**:
1. Router creates page instance → calls `initAll()`
2. Page orchestrator initializes sub-components
3. Components subscribe to store for reactive updates
4. Router calls `destroy()` when navigating away

### API Integration

API classes (`garage.ts`, `engine.ts`, `winners.ts`) wrap HTTP calls to the backend:
- Base URL: stored in each API class
- Uses modern `fetch()` API with signal support for cancellation
- Returns typed responses from `src/api/types.ts`

## Common Development Tasks

### Adding a New Component

1. Create folder: `src/views/<name>/` or `src/views/<parent>/components/<name>/`
2. Create three files:
   - `<name>-controller.ts` (extends `Controller`, handles logic)
   - `<name>-view.ts` (extends `View`, renders DOM)
   - `<name>.scss` (styles)
3. Controller should:
   - Initialize view and pass root element
   - Subscribe to store changes for reactive updates
   - Implement `destroy()` for cleanup if needed
4. View should:
   - Implement `render()` to build DOM
   - Implement `clear()` to reset display

### Modifying State

✅ Always use store methods or `setState()`:
```typescript
store.setCars(carList);
store.setCurrentPage(2);
store.setState({ cars: [], limit: 20 });
```

❌ Never mutate state directly.

### Routing

Routes defined in `src/router/routes.ts`. To add a route:
1. Create page class with `initAll()` method
2. Add to `routes` array with `path` and `page` properties
3. Router handles navigation via history API and click events

### Testing

- Tests in `test/` directory
- Run with `npm run test`
- Use Vitest framework and syntax

## Code Quality Standards

- **TypeScript**: Strict mode enabled (`noImplicitAny`, `strictNullChecks`, etc.)
- **Linting**: ESLint with TypeScript plugin and Unicorn rules
  - Run checks before committing
  - Avoid `any` types; use proper type annotations
- **Naming**: PascalCase for classes, camelCase for functions/variables
- **Imports**: Use TypeScript path imports where configured

## Common Pitfalls

1. **Forgetting cleanup**: Always implement `destroy()` to prevent memory leaks
2. **Direct state mutation**: Use store methods, never mutate state object
3. **Missing type annotations**: TypeScript strict mode requires explicit types
4. **Not unsubscribing**: Store subscriptions can accumulate; track in controller
5. **Hardcoded base URLs**: Update API class constants instead

## Related Documentation

- Backend API: See `async-race-api/README.md` for endpoint specifications
- ESLint Config: `eslint.config.js`
- TypeScript Config: `tsconfig.json`

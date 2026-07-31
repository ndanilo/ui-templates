# React engineering — reference

Concrete patterns for maintainable React + TypeScript apps inside a single template.

## Language habits

### Prefer `const`, block scope

```ts
// ❌ Function-scoped bag + var/let by habit
function total(items: Item[]) {
  var sum = 0;
  let i;
  for (i = 0; i < items.length; i++) {
    sum += items[i].price;
  }
  return sum;
}

// ✅ const + narrow blocks + early logic
function total(items: Item[]) {
  const sum = items.reduce((acc, item) => acc + item.price, 0);
  return sum;
}
```

- Use `let` only when the binding must be reassigned (rare with array methods / early returns).
- Declare inside `if` / `for` / short blocks so lifetimes stay obvious.
- Prefer `const` for React components, handlers, and derived values.

### Immutability

```ts
// ❌
state.items.push(next);
object.nested.flag = true;

// ✅
setItems((items) => [...items, next]);
setObject((prev) => ({ ...prev, nested: { ...prev.nested, flag: true } }));
```

### Control flow

- Guard clauses / early `return` over `else` pyramids.
- Prefer exhaustive `switch` on discriminated unions with a `never` check in `default` when useful.

---

## Reuse before create

Decision order when you need UI:

1. **Reuse** an existing component as-is.
2. **Extend** it (variant prop, `children`, optional slot) if the difference is parametric.
3. **Compose** small pieces into a section component.
4. **Extract new** only when naming is clear and it removes duplication or complexity.

```tsx
// ❌ Near-duplicate
export function PrimaryButton(...) { /* copy of Button with different class */ }
export function SecondaryButton(...) { /* another copy */ }

// ✅ One component, variants
type ButtonProps = {
  variant?: "primary" | "ghost";
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
};
```

Don’t extract “just in case.” Three similar JSX blobs with a stable name → extract; one-off markup → leave inline or keep in the parent section.

---

## Modular architecture

### Dependency direction

```text
App / pages / routes
        ↓
 features / sections
        ↓
 shared components / hooks
        ↓
 utils / types / assets
```

- Lower layers must not import from pages/features above them.
- Avoid circular imports (`A → B → A`). If needed, extract shared types/utils.

### Colocation

```text
components/Button/
  Button.tsx
  Button.module.css
features/Checkout/
  CheckoutPage.tsx
  useCheckout.ts
  checkout.css
```

Keep a hook next to the only consumer until a second feature needs it — then move to `src/hooks/`.

### What goes where

| Kind | Place |
|---|---|
| Reusable primitives (Button, Icon) | `components/` |
| Page/section specific UI | `features/<name>/` or next to the page |
| Shared React hooks | `hooks/` |
| Pure functions | `utils/` (no JSX) |
| Cross-cutting types | `types/` or exported from the owning module |
| Global tokens / reset | `styles/` |

### Module size signals (split when)

- File owns multiple unrelated UI regions
- Hard to name without “And”
- Reviewers need to scroll past unrelated logic to change one behavior
- Tests (if any) can’t target a clear unit

---

## TypeScript

- `strict` stays on; don’t weaken the template tsconfig for convenience.
- Props as `type` aliases (or match template convention); export types used by consumers.
- Discriminated unions for variants/results:

```ts
type LoadState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: Order };
```

- Prefer `unknown` + narrowing over `any` at boundaries (JSON, external data).
- Avoid sprawling `React.HTMLAttributes<...>` spreads on high-level components; wrap primitives carefully if needed.

---

## React patterns

### Derive vs store

```tsx
// ❌ Same data in two places
const [items, setItems] = useState<Item[]>([]);
const [count, setCount] = useState(0); // mirrors items.length

// ✅
const count = items.length;
```

### Effects

- Sync with external systems (DOM APIs, network, subscriptions) — not to “compute then setState” that could be derived.
- Always return cleanup for listeners/timers.
- List dependencies correctly; don’t disable exhaustive-deps without a documented reason.

### Event handlers

```tsx
const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  // ...
};
```

Prefer `const handleX = ...` over `function` nested deeply unless the template style prefers function declarations.

### Lists

- `key={item.id}` (stable). Avoid index keys when order changes or items are inserted/removed.
- Extract `ItemRow` when the row has state/effects of its own.

### Async UI

Every async surface should consider:

| State | UI |
|---|---|
| Loading | Skeleton/spinner near content |
| Error | Message + recovery action |
| Empty | Helpful empty state |
| Success | Data view |

### Performance

- Default: write clear code; trust the compiler / browser.
- Add memoization only when measuring a real problem or matching existing template patterns.
- Prefer `startTransition` for non-urgent updates when the template already uses it.
- Don’t prematurely split bundles unless a route is clearly heavy.

### Context

Use context for true cross-tree concerns (theme, auth, locale). Don’t use it to avoid passing 2–3 props. Keep context value stable (prefer splitting or careful construction) when updates are frequent.

---

## Naming

| Thing | Convention |
|---|---|
| Component | `PascalCase`, file `Button.tsx` |
| Hook | `useSomething` |
| Util | `camelCase` verb/noun (`formatDate`) |
| CSS module | `Button.module.css`, camelCase classes or match template |
| Constant | `UPPER_SNAKE` only for true constants; prefer `const config = ...` objects |
| Boolean props | affirmative (`disabled`, `open`) |

---

## Error handling & boundaries

- Handle expected failures at the call site (user-visible message).
- Route-level or feature-level error UI for render failures when the template has a pattern for it.
- Never swallow errors empty (`catch (e) {}`) without logging or user feedback in UI apps.

---

## Styling engineering

- Follow the template’s approach (CSS Modules vs tokens vs Tailwind).
- Design tokens on `:root`; avoid scattered magic hex/px in JSX.
- Prefer composition of class names via small helpers already in the template — don’t invent a second CSS-in-JS stack.
- Keep style files colocated with the component that owns them.

---

## Testing & change safety (lightweight)

This repo may not require tests per template; when touching critical logic:

- Prefer pure utils for logic that benefits from unit tests.
- After structural changes: `typecheck`, `lint`, `build` for the workspace.
- For UI regressions, use `validate-visual-changes`.

---

## Refactor playbook

1. Characterize current behavior (don’t “improve” blindly).
2. Add/adjust types at boundaries first when clarifying data.
3. Extract util → hook → presentational component as needed.
4. Keep PR/diff focused; one concern per change set when possible.
5. Delete the old path once callers are migrated — no dual systems.

---

## Anti-patterns

| Anti-pattern | Prefer |
|---|---|
| Duplicate Button/Card copies | Variants + composition |
| God `App.tsx` with all sections inline forever | Section components + clear folder |
| Prop drilling 6 levels | Composition or limited context |
| `useEffect` to mirror props into state | Use props directly / derive |
| `any`, `as unknown as X` everywhere | Narrowing, Zod/parsers only if already used |
| Cross-template import | Copy pattern intentionally or ask for a shared package |
| Mega abstraction for one screen | Local clarity first |
| Commented-out code “for later” | Delete; git keeps history |

---

## Severity (reviews)

| Level | Examples |
|---|---|
| Blocking | `var`/`any` abuse, state mutation, cross-template import, broken async error path, circular architecture mess |
| Major | Duplicated components, oversized modules, effect misuse, unclear boundaries |
| Polish | Naming nits, minor colocation tweaks, small derived-state cleanups |

---

## Related verify commands

```bash
npm run typecheck -w <name>
npm run lint -w <name>
npm run build -w <name>
```

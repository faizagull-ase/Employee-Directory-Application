# EmployeeApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Lifecycle hooks (Employee card)

The employee card component (`EmployeeListItem`) logs `ngOnChanges`, `ngOnInit` and `ngOnDestroy` to the browser console, each with the employee's name.

**Order of messages:** First `ngOnChanges` ran, then `ngOnInit` ran, for each card when the page loaded. Then when I hide the list with the Hide button, `ngOnDestroy` ran for each card.


**Purpose of each hook:**
- `ngOnChanges`: runs when an input value is set or changes, and tells us the old and new values.
- `ngOnInit`: runs once after the first inputs are set, and is used for one-time setup.
- `ngOnDestroy`: runs just before the component is removed, and is used for cleanup.

## View encapsulation (Employee card)

I set the card's `encapsulation` to each mode in turn and added `h3 { color: red; }` to the card's CSS.

- **Emulated (Angular's default):** Only the h3 inside the card turned red. 
- **None:** The style went into the `<head>` as a plain `h3 { color: red }`, with no attributes added. It turns every `h3` on the whole page red, not just the cards, so the style leaked out of the component.
- **ShadowDom:** Only the card's h3 turned red.

**Left on: Emulated.** The card's styles stay scoped to the card, so they don't leak out, and global styles (such as a shared `styles.css`) still apply inside it. It's Angular's default, works in every browser, and the card doesn't need the strict isolation of ShadowDom.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Mock API

Start the mock API (json-server + fake `POST /login`) on port 3000 with one command:

```bash
npm run api
```

Then run the app with `ng serve`. Login with any email and password `password123`.

## Notes for review

### Task 2: error vs complete
`error` ends the stream with a failure and `complete` ends it successfully. Each can fire only once and either one is final, so an observable cannot emit after either. With `catchError` returning `of(fallback)`, the failed stream is replaced by a new one, so the subscriber gets the fallback and then `complete`.

### Task 5: BehaviorSubject for selection, Subject for toasts
Selection is state: someone who subscribes later (a side panel opened after a card was clicked) still needs the current value, and a `BehaviorSubject` always holds one and replays it immediately. A toast is an event at one moment: a plain `Subject` delivers it only to current subscribers, so "Employee deleted" is not shown again to a component created later.

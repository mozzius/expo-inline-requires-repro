# Default and namespace imports are never inlined with `inlineRequires`

Blank `create-expo-app` (SDK 58.1) plus `metro.config.js` turning on
`experimentalImportSupport` and `inlineRequires`, and four files in `src/`.

`src/entry.js` imports a default export, a namespace and a named export, and
only uses them inside `useAll()`, which is never called. With inline requires,
none of the three modules should be evaluated when `entry.js` is.

## At runtime

```sh
npx expo export --platform web
npx serve dist
```

The screen lists the modules that ran their top-level code:

- expected: `(none)`
- actual: `heavy (default import)` and `utils (namespace import)`

The Android and iOS bundles get the same transform (below).

## In the bundle

```sh
npx expo export --platform android --no-minify --no-bytecode
grep -n "function useAll" -B3 -A3 dist/_expo/static/js/android/*.js
```

```js
exports.useAll = useAll;
var heavy = _interopDefault(require(_dependencyMap[0]));
var utils = _interopNamespace(require(_dependencyMap[1]));
function useAll() {
  return [(0, heavy.default)(), utils.format(), require(_dependencyMap[2]).named];
}
```

The named import is inlined into `useAll`. The default and namespace imports
stay at module scope, so `./heavy` and `./utils` are evaluated eagerly.

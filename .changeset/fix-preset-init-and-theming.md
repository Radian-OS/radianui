---
"radianui": patch
---

- Fix `updateCssWithPreset` double-prefixing `--color-` variables when updating existing CSS files
- Prioritize detected project layout (`framework`, `useSrcDir`) over preset defaults when re-initializing an existing project
- Update `components.json` (`style`, `iconLibrary`, `presetId`) and `theme-provider.tsx` (`defaultTheme`) across all theme transitions during preset re-init
- Respect `--skipPrompts` when updating existing components during preset init
- Ensure `utility.css` is created if missing during preset CSS setup

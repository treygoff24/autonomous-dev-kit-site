# Zoxide Shell Integration Bug Fix

## The Bug

Every shell command produced this error:
```
z:1: command not found: __zoxide_z
```

## Root Cause

Conflicting zoxide configuration in `~/.zshrc`:

```zsh
# Line 46 - Manual alias defined EARLY
alias cd="z"

# Line 110 - Zoxide initialized LATE (without --cmd cd)
eval "$(zoxide init zsh)"
```

**The problem:** When `zoxide init zsh` runs, it creates:
```zsh
function __zoxide_z() { ... }
function z() { __zoxide_z "$@" }
```

But shell hooks (direnv, starship) run BEFORE line 110 completes. When they trigger a directory change, the `cd` alias calls `z`, which calls `__zoxide_z`—but that function doesn't exist yet.

## The Fix

1. **Removed** the manual alias on line 46
2. **Changed** line 110 from:
   ```zsh
   eval "$(zoxide init zsh)"
   ```
   to:
   ```zsh
   eval "$(zoxide init zsh --cmd cd)"
   ```

The `--cmd cd` flag makes zoxide natively replace `cd` with its smart version, defining all functions atomically in the correct order.

## Result

Shell commands now work without errors. The fix takes effect in new shell sessions.

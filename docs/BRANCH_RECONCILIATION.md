# Branch Reconciliation

Last inspected: 2026-12-18 (after historical observatory implementation)

## Canonical policy

The permanent branch set is exactly:
- `development` — active source of truth.
- `master` — owner-approved published/release baseline.

The repository currently has an administrative bootstrap exception and does not yet match that target. The owner performs branch rename/deletion and default-branch administration.

## Observed branches

| Branch | Observed head | Role / disposition |
|---|---|---|
| `development` | Current head is tracked by GitHub; do not pin a stale SHA in this living inventory. | Active source; contains the historical observatory domain, profile schema/catalog, visitor atlas, validation, and coordination updates. |
| `main` | `bd1236d9d682d0d23454cac86532661c909d029c` | Default-branch bootstrap exception; current tree contains only README.md. Preserve until owner resolves default-branch and rename constraints. |

## Reconciliation findings

- The `main` README explicitly points contributors to `development` and documents the intended `development` + `master` policy.
- The full consumer experience, domain documentation, validation scripts, CI, Sith reporting, and Pages workflow are on `development`.
- During the historical atlas work, two development files were briefly committed to `main`; both were immediately removed. The current `main` tree has only README.md. The commits remain in main's history, but no active implementation files remain there.
- No evidence in this inspection supports treating `main` as a second active implementation stream.
- The previous issue #1 records that the connected GitHub capability did not expose branch rename/delete or default-branch administration. Recheck current repository administration capability before action; do not assume the old limitation remains unchanged.
- Do not create `master` until the bootstrap `main` exception can be reconciled without temporarily expanding the branch set or losing the intended published baseline.

## Disposition

- `development`: retain.
- `main`: owner action required to reconcile bootstrap/default-branch exception. No deletion recommendation is made from name or divergence alone.
- `master`: not present at this checkpoint; create/establish only as part of the owner's deliberate branch-policy transition.

## Required follow-up

1. Compare `main` and `development` histories and contents before any administrative change.
2. Confirm GitHub's current default branch and branch administration controls.
3. Preserve the bootstrap explanation or integrate its useful content into the canonical development documentation before retiring the exception.
4. Have the owner perform the rename/default-branch transition and verify exactly `development` and `master` remain.
5. Re-run Sith Policy and record the resulting evidence.

No branch was created, renamed, force-updated, or deleted during this inspection. The two temporary files on `main` were removed; no source implementation remains on that branch.

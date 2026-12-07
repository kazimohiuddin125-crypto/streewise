# Project memory

## Product intent & audience

- Web application deployed via npm-based build pipeline (Node.js environment); exact product purpose not yet inferred.

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- Not yet established.

## Decisions, constraints & rationale

- Project root must be `/home/project` for the deployment pipeline; npm requires `package.json` at that root.
- App source had been nested one level deep in a `project/` subfolder; files were moved to the repository root and the stray/incorrect lockfile replaced with the real one to fix ENOENT deployment failure.
- Build verified locally after restructuring; deployment retried by user.

## Open questions & assumptions

- Assumption: no tooling or scripts depended on the nested `project/` path; confirmed only by successful build so far.
- Product type, stack details beyond Node/npm, and design direction remain unknown until further context.
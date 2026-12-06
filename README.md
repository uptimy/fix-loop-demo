# fix-loop-demo

A tiny static store (Acme) used to film Uptimy's production feedback loop for
agent-built software: a deploy breaks production, Uptimy opens an incident
linked to that deploy and hands it to a coding agent as a GitHub issue, the
agent opens a pull request with the fix, a reviewer agent approves it, and
the deploy after the merge resolves it.

- `build.mjs` builds the storefront and the prices API into `dist/`, served
  by GitHub Pages at https://uptimy.github.io/fix-loop-demo/.
- `.github/workflows/deploy.yml` tests, builds and deploys every push to
  `main`, records the deploy in Uptimy (`uptimyctl deploy`) and verifies it
  from every region (`uptimyctl verify`).
- `.github/workflows/agent-fix.yml` runs Claude Code when Uptimy labels an
  issue `ai-fix`. It opens a pull request and turns on auto-merge.
- CodeRabbit (`.coderabbit.yaml`) reviews every pull request and approves it
  when it finds nothing blocking. `main` requires that approval and the
  `test` check (`.github/workflows/test.yml`), so GitHub merges the agent's
  pull request once both are in.
- `uptimy.yaml` holds the monitors and the fix workflow
  (`uptimyctl apply -f uptimy.yaml`).

Guide: https://www.upti.my/docs/guides/software-factory

The store is a demo for Uptimy videos; it sells nothing.

# Task Protocol

Four-step lifecycle for every Geothermal Reactor change.

```mermaid
flowchart LR
  P1["1 · Plan<br/>Card on Board #70 or bounded Issue"] --> P2["2 · Build<br/>Branch off main + commit -s"]
  P2 --> P3["3 · Verify<br/>voice_lint · integrity · CI · SHA review"]
  P3 --> P4["4 · Ship<br/>Squash merge + update tasks.md / Board"]
```

| Phase | Required actions |
| --- | --- |
| **1 · Plan** | Feature or improvement mini-plans go on [Project Board #70](https://github.com/orgs/Colorado-Startups/projects/70) (`Ideas`, `Next`, `Doing`, `Done` + `P0..P3`) with outcome, scope/non-goals, dependencies, and acceptance checks. Bugs, fact verifications, and quick fixes go to GitHub Issues off-board. |
| **2 · Build** | Branch off `origin/main`. Keep heavy `build123d`/`CoolProp`/`GEOPHIRES-X`/`OpenGeoSys`/Blender builds in `.github/cloud-test.json` (`python: "3.12"`) rather than local laptops. Sign off every commit (`git commit -s`). |
| **3 · Verify** | Run `voice_lint.py`, `check_repo_integrity.py`, and hook self-tests. Confirm Three-Clock separation, `#001970` navy floor, zero external CDNs, required 2-line footer, and tribal sovereignty guardrails. Pass required CI checks (`ci / ci-ok`, `voice-check`, `secret scan`, `DCO`) plus 1 fresh independent AI review at pinned head SHA. |
| **4 · Ship** | Squash merge with `--match-head-commit <sha>`. Move Project Board #70 cards or close Issues, and add a dated row to [`tasks.md`](tasks.md). |
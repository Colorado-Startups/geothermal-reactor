# Geothermal Reactor: Agent Instructions

Canonical guide for AI coding agents and automated contributors working in `Colorado-Startups/geothermal-reactor`. [`CLAUDE.md`](CLAUDE.md) points here.

## Precedence

| Rule | Winner |
| --- | --- |
| House rules | Writing, gates, delegation, keys, and compute spend |
| Repo truth | `01_vision/three_clock_roadmap.md`, `00_project_system/MASTER_PLAN.md`, and `LICENSING.md` |
| Voice | Zero em dashes and zero spaced en dashes everywhere |

## Core rules

1. **No em dashes or spaced en dashes, ever.** Use commas, semicolons, periods, or parentheses.
2. **Never invent a figure, institution, status, or quote.** Cite a verified `https` source with read date or label the number a goal or horizon target. Write `NLR (formerly NREL)` on first reference.
3. **Keep the three clocks apart.** Clock 1 (operating today, 2026), Clock 2 (piloting or standing up, 2026 to 2028), and Clock 3 (5 to 20 year horizon, 2031 to 2046) never blur. Separate real geology/thermodynamics from science fiction.
4. **Brand Prism palette and `#001970` navy floor.** Use official Colorado Startups Brand tokens (`#001970` navy floor, `#75E07C` meadow glow fill only, `#03791F` meadow ink, `#E8F9E7` meadow mist, `#9A4901` alpenglow ink, `#FF9B5A` alpenglow glow, `#786101` aspen-gold ink, `#FFD100` aspen-gold glow). Never use `#000`, `#000000`, `#000f`, `rgb(0,0,0)`, `black`, or `#131A33`.
5. **Required footer lines.** Every public landing surface (`README.md`, `viewer/index.html`, `wiki/Home.md`) ends with `"a Colorado Startups project"` followed by `"A joint effort with Colorado Compute"`.
6. **Cloud-first compute and `$0` spend.** Keep heavy `build123d`, `CoolProp`, `GEOPHIRES-X`, `OpenGeoSys`, and Blender jobs off local laptops; wire them into `.github/cloud-test.json` (`python: "3.12"`). Spend `$0` across all lanes (Meshy deferred per Brand ToS 2.6).

## Project-specific guardrails

- **Geological honesty.** Southwest Colorado relies on deep crustal heat, Florida Mesa hydrothermal aquifers, and Pagosa Springs moderate-temperature geothermal heat (`~140 F`), NOT an active shallow volcano under Durango.
- **Tribal sovereignty.** Respectfully acknowledge the sovereign Southern Ute Indian Tribe (Ignacio) and Ute Mountain Ute Tribe. Tribal lands and mineral estates are governed solely by sovereign tribal nations; never claim partnership, endorsement, or resource rights.
- **Saline brine nuance.** Pure water's critical point is `373.946 C / 22.064 MPa` (`>374 C` shorthand); saline geothermal brines shift it higher.
- **Zero drinking-water waste.** Dry closed-loop cooling targets `0` gallons of potable water consumed.

## Work tracking split

| Item | Where it lives | Content rule |
| --- | --- | --- |
| **Features and improvements** | [Project Board #70](https://github.com/orgs/Colorado-Startups/projects/70) (`Ideas`, `Next`, `Doing`, `Done` + `P0..P3`) | Session-sized mini-plans: outcome, scope and non-goals, dependencies, acceptance checks |
| **Bugs, errors, quick fixes** | [GitHub Issues](https://github.com/Colorado-Startups/geothermal-reactor/issues) (off-board) | Bounded reproduction or evidence, expected vs actual, acceptance |
| **Open vision and showcases** | [GitHub Discussions](https://github.com/Colorado-Startups/geothermal-reactor/discussions) | Announcements, Ideas, Q&A, Show and tell |

## Git and pull requests

- Work on a dedicated branch off `origin/main` and sign off every commit (`git commit -s`, DCO).
- Enable local hooks once per clone: `git config core.hooksPath .githooks`.
- Never push directly to `main`, force-push, use `--no-verify`, or commit secrets.
- Every pull request passes `ci / ci-ok`, `voice-check`, `secret scan`, and `DCO`, plus 1 fresh independent AI review at pinned head SHA before squash merge (`--match-head-commit <sha>`).

## Commands

| Task | Command |
| --- | --- |
| Voice lint self-test | `python3 04_tools/voice_lint.py --self-test` |
| Integrity, ink-floor, zero-CDN & footer check | `python3 04_tools/check_repo_integrity.py --self-test && python3 04_tools/check_repo_integrity.py` |
| Voice hook self-test | `bash .claude/hooks/pm-check-voice.sh --self-test` |
| Bypass guard self-test | `bash .claude/hooks/pm-guard-bypass.sh --self-test` |
| Pre-commit self-test | `bash .githooks/pre-commit --self-test` |
| Cloud jobs (`python: "3.12"`) | `gh workflow run cloud-test.yml --ref <branch> -f script=<name>` |
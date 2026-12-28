# Contributing and Gates

- **Features and improvements** live as session-sized mini-plan cards on [Project Board #70](https://github.com/orgs/Colorado-Startups/projects/70) (`Ideas`, `Next`, `Doing`, `Done` + `P0..P3`).
- **Bugs, fact verifications, and quick fixes** live in [GitHub Issues](https://github.com/Colorado-Startups/geothermal-reactor/issues) (off-board).
- **Open debate, research watch, and showcases** live in [GitHub Discussions](https://github.com/Colorado-Startups/geothermal-reactor/discussions).

## Required checks on `main` (Ruleset `#30667285`)

| Check | Purpose |
| --- | --- |
| `ci / ci-ok` | Bastion `ci-standard.yml` (`v7.2.0`): `voice_lint.py`, `check_repo_integrity.py`, hook & pre-commit self-tests |
| `voice-check` | Blocks em dashes and spaced en dashes on changed prose |
| `secret scan` | Pinned Gitleaks `8.30.1` binary scanning full commit history |
| `DCO` | Requires `git commit -s` sign-off (org members with verified commits exempted via `.github/dco.yml`) |

## Local setup

```bash
git config core.hooksPath .githooks
python3 04_tools/check_repo_integrity.py --self-test && python3 04_tools/check_repo_integrity.py
bash .claude/hooks/pm-check-voice.sh --self-test
```

Keep heavy `build123d`, `CoolProp`, `GEOPHIRES-X`, `OpenGeoSys`, and Blender jobs inside `.github/cloud-test.json` (`python: "3.12"`).

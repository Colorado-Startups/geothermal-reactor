# Contributing to Geothermal Reactor

Thank you for helping build an open, honest, community-designed **Geothermal Reactor**. Everyone follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Work tracking

- **Feature or improvement mini-plans:** track on the [Geothermal Reactor Project Board](https://github.com/orgs/Colorado-Startups/projects/70).
- **Bugs, fact corrections, and quick fixes:** open a [GitHub Issue](https://github.com/Colorado-Startups/geothermal-reactor/issues).
- **Research ideas, physics debate, and 3D showcases:** post in [Discussions](https://github.com/Colorado-Startups/geothermal-reactor/discussions).

## Submitting a pull request

1. Fork and branch from `main`.
2. Enable local hooks once per clone: `git config core.hooksPath .githooks`.
3. Run fast checks:
   ```bash
   python3 04_tools/voice_lint.py --self-test
   bash .claude/hooks/pm-check-voice.sh --self-test
   bash .claude/hooks/pm-guard-bypass.sh --self-test
   bash .githooks/pre-commit --self-test
   ```
4. Sign off every commit (`git commit -s`) to certify the Developer Certificate of Origin.
5. Open a pull request. Complete honest verification notes and keep zero em dashes and zero spaced en dashes.

## Honesty rules

- Geological honesty: Southwest Colorado relies on deep crustal/mantle heat and Florida Mesa hydrothermal aquifers, NOT an active shallow volcano under Durango.
- Respect Southern Ute Indian Tribe sovereignty and consultation around Ignacio and all regional subsurface resources.
- Keep shallow geo-exchange (Clock 1), deep EGS pilots (Clock 2), and supercritical 400+ C power systems (Clock 3) strictly apart.

## Licensing

Contributions enter under **CC0 1.0** for docs, specs, CAD, and 3D, and **CC0 1.0 OR 0BSD** for code. See [LICENSING.md](LICENSING.md).

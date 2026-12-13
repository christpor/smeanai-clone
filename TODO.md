# TODO - smeanai-clone

- [ ] T1: Scaffold Next.js 15 static export + deps | file: package.json,next.config.ts | verify: `bun run build`
- [ ] T1b: Toolchain smoke (capture + verify scripts) | file: .clone-use/ | verify: `clone_site.py --stage key`
- [ ] T2: Capture EN+KM routes + motion ledger | file: .clone-use/ | verify: coverage.json written
- [ ] T3: Fonts, tokens, images, keyframes | file: public/assets/**,src/styles/tokens.json | verify: woff2 present + jq
- [ ] T4: Architecture, Lenis, Navbar/Drawer, locales | file: src/** | verify: `bun run build`
- [ ] T5: Home sections + signature motion | file: src/features/home/**,src/app/page.tsx | verify: build + visual
- [ ] T6: Products, Pricing, Business, Solutions | file: src/app/** | verify: build
- [ ] T7: Tutorials, Contact, Help, Docs, Legal | file: src/app/** | verify: build
- [ ] T8: KM mirror | file: src/app/km/** | verify: build + route parity
- [ ] T9: Auth/app shells | file: src/app/{login,signup,home,playground} | verify: build
- [ ] T10: Motion parity vs video | file: features | verify: paired shots
- [ ] T11: Full verify gate | all | verify: build+typecheck+lint+coverage
- [ ] T12: Public repo + README | repo | verify: `gh repo view --json visibility`

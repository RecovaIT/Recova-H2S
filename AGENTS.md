# Recova Platform Engineering Rules & Standards (AGENTS.md)

<!-- recova-design:start (from recova-packages, do not edit here) -->
## Recova design system: follow this for anything a person will see

This covers every screen, component, colour, word, email, chart and animation, on web, mobile or anywhere else. It applies
even when the request does not mention design. Do not ask the user what something should look like: the answer is in these
files.

1. **Read first:** [`DESIGN.md`](./DESIGN.md) for the rules, then [`docs/design/SCREENS.md`](./docs/design/SCREENS.md) for the kind of
   screen you are making.
2. **Use the named parts.** Web: `import { RecovaButton, RecovaList, RecovaDock } from "@/components/recova"`. Other platforms: the
   same names in `design/recova/`. What each is for, with every size, is in [`docs/design/COMPONENTS.md`](./docs/design/COMPONENTS.md).
   When someone says “add a Recova button”, they mean `RecovaButton`.
3. **Use the named values.** Every colour, size, space, corner, shadow and speed is in
   [`docs/design/VALUES.md`](./docs/design/VALUES.md). Never write a hex colour or make up a number.
4. **Nothing fits?** Follow [`docs/design/NEW.md`](./docs/design/NEW.md) before making anything new.
   On a phone app, read [`docs/design/MOBILE.md`](./docs/design/MOBILE.md) too.
5. **Never** use the browser's or phone's own dropdowns, date pickers, alerts or spinners, pill shapes, capitals, text under 12,
   colour names for risk, made-up data, or zero for something that failed.
6. **Before you finish:** run `node scripts/recova-design.mjs`, then look at the screen at 320, 375 and 1366 wide, in light and
   dark, and work through “Before you call it done” in `DESIGN.md`.

### Where it comes from: `recova-packages`

[`RecovaIT/recova-packages`](https://github.com/RecovaIT/recova-packages) is the design system. What you need from it is already in
this repository, so there is nothing to install.

```tsx
// Do this
import { RecovaButton, RecovaCard, RecovaInput } from "@/components/recova";

<RecovaCard title="Your details">
  <RecovaInput label="Full name" value={name} onChange={(event) => setName(event.target.value)} />
  <RecovaButton onClick={save}>Save</RecovaButton>
</RecovaCard>

// Not this: <button className="rounded-full bg-[#004263] …">, <div className="rounded-2xl border bg-white …">,
// or anything from components/ui, @recova/ui, shadcn, Material or Cupertino
```

- **Changing or adding a part:** do it in `recova-packages`, run `node design/build.mjs`, then `node kit/sync.mjs ../<app>` for each app.
  `DESIGN.md`, `docs/design/`, `components/recova/`, `components/recova-ui/` and `app/recova-*.css` are copies. An edit made here
  is lost at the next copy.
- **Touching an older screen:** move the piece you are working on to the named parts, then run
  `node scripts/recova-design.mjs --settle` so it cannot slip back.
- **The check runs on every pull request** and fails when new work brings its own buttons, fields, pop-ups or colours.

### Checks: nothing is merged without them

This is for people and for AI agents alike. There are no exceptions for small changes.

1. **Before you say you are done**, run `node scripts/recova-ready.mjs`. It runs what GitHub runs: the rules, the design, types, lint,
   tests, the build, and opening the real pages. In a repository without that file, run `node scripts/recova-rules.mjs` and its tests.
2. **Open a pull request.** Never push to `main`. Fill in every part of the template, with only what you really did and saw.
3. **Merge only when “Ready to merge” and “Explained” are green.** Pending is not green. If one is red, read it, fix the cause and push again.
4. **Never** make a check pass by weakening it: no switched-off tests, no `@ts-ignore`, no `continue-on-error`, no edited copies of the
   check files, no lower standard in `allowed.json`. If a check is wrong, say so and change it in `recova-packages`.
5. If one line truly has to break a rule, end it with `recova-allow: why`, and mention it in the pull request.
<!-- recova-design:end -->

> **MANDATORY POLICY FOR ALL AGENTS AND DEVELOPERS**  
> These rules govern the entire Recova-H2S codebase. They must be followed strictly on every file edit, component creation, endpoint implementation, and architectural decision.

---

## 1. Zero Mock & Zero Static Data Policy (Strict End-to-End)

* **No Hardcoded Arrays or Fallback Objects:**  
  Components, tables, dropdowns, cards, and charts must **NEVER** use mock fallback datasets, hardcoded dummy arrays, or simulated sample objects.
* **100% End-to-End Live Connectivity:**  
  Every piece of data displayed in the UI must originate from the live FastAPI backend (`/api/v1/*`), backed by PostgreSQL 16. Every user action (check-in, cognitive trial, readiness rating, referral approval, organization creation) must persist to the database.
* **Honest Empty States over Fake Data:**  
  When an endpoint returns no records (`items.length === 0`), components must render an explicit, clear `<EmptyState />` or loading skeleton with actionable instructions on how to generate real data. Never fall back to fake "demo" records.
* **No Hardcoded Demo Credentials:**  
  Forms must never pre-fill fake test credentials or hide real authentication requirements.

---

## 2. DECIDE-AI Governance & Deterministic/AI Separation

* **Strict Visual & Architectural Separation:**  
  Deterministic mathematical computations (Agent 4) must be displayed in a completely separate visual box from generative LLM synthesis (Agent 5).
  * **Box 1 (Agent 4):** Deterministic Signal Matrix (baseline $\mu$, standard deviation $\sigma$, standard error $\text{SE}$, longitudinal Z-scores, NOAA heat index equations, practice-effect regressions).
  * **Box 2 (Agent 5):** AI Clinical Synthesis draft with bilingual English/Arabic toggles.
* **Zero AI Fabrication (Honest Provider Status):**  
  If the LLM provider is not configured (`LLM_PROVIDER=none` or empty API key), the system must display an honest notice:  
  `"AI Clinical Synthesis Provider Not Configured... Recova never fabricates synthetic AI text"`.  
  Never simulate fake generative clinical summaries.

---

## 3. Clinical Safety & Emergency Gate 2 Bypass

* **Immediate Deterministic Escalation:**  
  Safety-critical inputs (crisis phrases, self-harm signals, severe acute withdrawal, heat illness with core temperature $> 38.5^\circ\text{C}$ or dizziness) must trigger the deterministic **Gate 2 Emergency Bypass**.
* **Zero Latency & Unskippable Alerting:**  
  Emergency events bypass routine asynchronous review queues and immediately surface red emergency alert banners to attending clinicians.

---

## 4. Cryptographic Non-Repudiation & Audit Trail

* **Immutable Decision Signing:**  
  Every clinical governance action (Approve Referral, Modify Plan, Request Lab or Toxicology Screen) must record:
  1. Reviewer's Medical License Number
  2. Institutional Clinical Role
  3. ISO 8601 UTC Timestamp
  4. SHA-256 Cryptographic Signature Hash computed over the decision payload
* **Audit Event Persistence:**  
  All governance events, role switches, and patient data accesses must generate an immutable record in the `audit_events` table.

---

## 5. UAE Data Sovereignty, Privacy & Field-Level Encryption

* **Regulatory Compliance:**  
  Compliant with UAE Federal Health Data Law, DoH Abu Dhabi, and MoHAP regulations.
* **Application-Layer Fernet Encryption at Rest:**  
  All Personally Identifiable Information (PII) including Emirates National ID, Medical Record Number (MRN), phone number, email, and emergency contact details must be encrypted using Fernet (AES-128-CBC) before being written to PostgreSQL.
* **Zero Plaintext Logging:**  
  Decrypted patient PII must never be written to terminal outputs, system logs, or unauthenticated API endpoints.
* **$k$-Anonymity in Workforce Health (WorkSafe):**  
  Supervisors must never see individual worker biometric scores. Departments with fewer than $k$ workers ($k \ge 5$) must be suppressed to prevent identity disclosure.

---

## 6. Bilingual & Directional Integrity (Arabic RTL & English LTR)

* **Native Arabic Support:**  
  All clinical syntheses, check-in instructions, and patient-facing workflows must support Arabic natively.
* **Strict RTL Container Attributes:**  
  Any Arabic text must be wrapped inside a container with `dir="rtl"` and semantic right alignment (`text-right font-sans`).
* **Zero Fragmented JSX Templates:**  
  Arabic text must never be interleaved with broken inline JSX template expressions that scramble punctuation or word order.

---

## 7. Multi-Tenancy & Strict RBAC Enforcement

* **Tenant Isolation:**  
  Every API route, database query, and state update must be scoped to the authenticated user's `organization_id`. Cross-tenant data leakage is strictly prohibited.
* **Role-Based Access Control:**  
  Permissions (`patients:read`, `reviews:sign`, `pipeline:run`, `workforce:manage`, etc.) must be verified on both frontend navigation guards and backend route dependencies.

---

## 8. Code Quality, Testing & Zero Regressions

* **TypeScript Strictness:**  
  Zero TypeScript compiler errors (`npm run typecheck` must pass with 0 errors).
* **Automated Verification Suites:**  
  Every change must maintain 100% pass rates across Vitest frontend unit tests and Pytest backend integration suites.

## 9. Ecosystem SEO, Crawl Boundaries & IndexNow

* **Canonical SEO Domain:** `https://recovahq.com` (served by `RecovaHQ`) is the sole canonical public marketing and SEO site, owning `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/feed.xml`, Google Search Console verification (`googlebb0d87880cbdc1e4.html`), Bing Webmaster Tools (`msvalidate.01`), and IndexNow (`2937262d3db3374a32e855dece33aa87.txt`).
* **Strict Non-Indexing for H2S:** `h2s.recovahq.com` MUST never compete with or outrank `https://recovahq.com`. Keep `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex` in `frontend/next.config.ts`, `noindex, nofollow` metadata in `frontend/src/app/layout.tsx` and `page.tsx`, and crawl-allowing `frontend/src/app/robots.ts` so search engines process de-indexing.
* **IndexNow Workflow:** After deploying new or updated public marketing/guide pages in `RecovaHQ`, run `npm run seo:indexnow` from `RecovaHQ` to notify Bing, Copilot, ChatGPT Search, DuckDuckGo, and Yandex. Never submit `h2s.recovahq.com` to sitemaps or IndexNow.
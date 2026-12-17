# Manual QA Test Plan

**Project:** FlavorCraft Labs — Smart Recipe Discovery Web Application  
**Related issue:** #49  
**Owner:** QA Lead (shared testing responsibility)  
**Version:** 0.1 — Draft for team review

## 1. Testing objectives and scope

Verify that the application meets the client brief, approved designs and feature acceptance criteria. Focus on reliable recipe discovery, accurate API data, intuitive search and filtering, responsive layouts and accessible interactions.

Sprint 1 covers the core recipe feed and discovery functionality. Sprints 2 and 3 extend coverage to recipe details, favourites, SEO, analytics, usability refinements and final regression testing. This plan records manual functional and exploratory testing; automated tests and formal accessibility certification are outside its current scope.

References:
- Client brief, sections 2, 4 and 7.1.
- GitHub issue #49 and related feature acceptance criteria.
- [Recipe API research](./api-research.md).
- Team-approved Figma designs (link to be added when confirmed).
- [Noroff recipes endpoint](https://v2.api.noroff.dev/recipe-book/recipes).

## 2. Testing environments

| Area | Proposed coverage |
| --- | --- |
| Local development | Feature branch running locally; follow repository setup instructions. |
| Preview / deployed application | Test PR previews when available and the deployed application before sprint reviews. |
| Desktop browsers | Current Chrome, Edge, Firefox and Safari where available. |
| Mobile browsers | Safari on iOS and Chrome on Android where available. |
| Devices / viewport widths | Desktop (1440 px), tablet (768 px), mobile (375 px); also check intermediate widths. These are sample test widths, not required design breakpoints. |
| Tools | Browser DevTools, responsive mode, network throttling/request blocking, Postman and Lighthouse. |
| Test data | Live Noroff API data; controlled fixtures or response overrides for edge cases when necessary. |

Prioritise real mobile/tablet devices when available. Record emulation explicitly; do not report untested browser/device combinations as passed. Record the build/commit, environment, browser version and device/viewport for each execution.

## 3. Test conventions and reporting

Use `S1-001`, `S2-001`, `S3-001` for sprint-specific test cases. Keep IDs stable when updating cases. Use descriptive feature names and repeatable steps. Run applicable tests against feature acceptance criteria before QA sign-off.

| Status | Meaning |
| --- | --- |
| Pass | All expected results are met. |
| Fail | At least one expected result is not met. |
| Blocked | Execution cannot be completed due to an external dependency, unavailable feature, environment or test data. Record the reason. |
| Not tested | The test has not yet been executed. |

Record actual observations, not just the status. Use a separate execution record per build/browser/device when repeating a test; preserve previous results in Git history or linked QA records. A test with unconfirmed acceptance criteria must not be marked Pass based on assumptions.

## 4. Sprint 1 — Manual test cases

All cases below are initially Not tested. Unless specified otherwise, use a running application with the relevant feature implemented and a reachable API. Confirm test data against the current API response before execution. Search matching rules, card fields, filter options, reset behaviour and pagination controls must be aligned with approved feature criteria. Ingredient search is included because it supports the client persona; its exact matching rules require team confirmation.

### S1-001 — Application loading

| Field | Details |
| --- | --- |
| Preconditions | Application is running. |
| Steps to reproduce | 1. Open the application URL.<br>2. refresh the page. |
| Expected result | The application renders without a crash or unexpected blank page. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-002 — Navigation

| Field | Details |
| --- | --- |
| Preconditions | Sprint 1 navigation is implemented. |
| Steps to reproduce | 1. Use each available navigation control.<br>2. use browser Back and Forward where applicable. |
| Expected result | Implemented destinations and controls work as specified; no broken links or unintended navigation. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-003 — Recipe API integration

| Field | Details |
| --- | --- |
| Preconditions | API is reachable; DevTools Network is open. |
| Steps to reproduce | 1. Load the feed.<br>2. inspect the recipe request and response.<br>3. compare sample recipe IDs and fields with the rendered feed. |
| Expected result | Recipe data originates from the Noroff recipes endpoint and is rendered accurately. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-004 — Dynamic recipe feed

| Field | Details |
| --- | --- |
| Preconditions | API returns multiple recipes. |
| Steps to reproduce | 1. Open the feed.<br>2. compare several displayed recipes against the response.<br>3. reload. |
| Expected result | The feed displays dynamic API data without unintended duplicate IDs or hard-coded recipe content. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-005 — Recipe card information

| Field | Details |
| --- | --- |
| Preconditions | Approved card design and a recipe with complete data are available. |
| Steps to reproduce | 1. Inspect a recipe card.<br>2. compare title, image, time, servings and dietary information where specified against the API. |
| Expected result | Required card fields match the approved design and source data; labels are clear and values are accurate. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-006 — Real-time text search

| Field | Details |
| --- | --- |
| Preconditions | Feed contains a known recipe title and description. |
| Steps to reproduce | 1. Type a matching title gradually.<br>2. clear it.<br>3. search for a known description term.<br>4. change the query quickly. |
| Expected result | Relevant results update without a full page reload; the final query determines the results; matching follows agreed rules. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-007 — Search normalisation

| Field | Details |
| --- | --- |
| Preconditions | Known matching recipe exists. |
| Steps to reproduce | 1. Search using lowercase, uppercase and leading/trailing spaces. |
| Expected result | Equivalent queries return consistent results according to the agreed normalisation rules. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-008 — Ingredient-based search

| Field | Details |
| --- | --- |
| Preconditions | Ingredient search is implemented; identify a recipe with an ingredient absent from title and description. |
| Steps to reproduce | 1. Search for that ingredient (for example icing sugar if still present in current data). |
| Expected result | The matching recipe is discoverable under the agreed ingredient matching rules, even if native API text search does not return it. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-009 — Category filtering

| Field | Details |
| --- | --- |
| Preconditions | At least two supported categories or dietary tags exist. |
| Steps to reproduce | 1. Select a category.<br>2. inspect results.<br>3. switch to another category. |
| Expected result | Displayed recipes match the active category according to the agreed mapping; selected state is visible. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-010 — Combined search and filtering

| Field | Details |
| --- | --- |
| Preconditions | Known recipes match search only, category only and both. |
| Steps to reproduce | 1. Enter a query.<br>2. select a category.<br>3. inspect results.<br>4. change the query while the filter remains active. |
| Expected result | Results satisfy both active criteria; changing one does not silently discard the other. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-011 — Search and filter reset

| Field | Details |
| --- | --- |
| Preconditions | A search and category filter are active. |
| Steps to reproduce | 1. Clear the search.<br>2. clear the category.<br>3. use reset-all if implemented. |
| Expected result | Controls and results reflect remaining criteria; clearing all criteria restores the unfiltered feed and initial pagination state. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-012 — Pagination

| Field | Details |
| --- | --- |
| Preconditions | Enough recipes exist for multiple pages or a controlled multi-page dataset is available. |
| Steps to reproduce | 1. Navigate to or load the next page.<br>2. inspect recipe IDs.<br>3. continue to the final page. |
| Expected result | Additional recipes appear according to the approved pagination design; no unintended duplicates or omissions; end-of-results is handled correctly. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-013 — Pagination with search and filters

| Field | Details |
| --- | --- |
| Preconditions | Multiple pages exist and a matching recipe is outside the initial page. |
| Steps to reproduce | 1. Move beyond the first page.<br>2. apply a query or filter.<br>3. search for the recipe outside the initial page. |
| Expected result | Pagination resets when criteria change; matching considers the full relevant collection, not only previously visible recipes. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-014 — Loading state

| Field | Details |
| --- | --- |
| Preconditions | Network throttling is available. |
| Steps to reproduce | 1. Throttle the connection.<br>2. reload the feed.<br>3. wait for the response. |
| Expected result | A clear loading state appears while data is pending and is replaced by results when loading completes. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-015 — API error state

| Field | Details |
| --- | --- |
| Preconditions | Request blocking or a controlled failing response is available. |
| Steps to reproduce | 1. Block the recipe request.<br>2. reload.<br>3. observe the error.<br>4. restore the connection and retry or reload. |
| Expected result | A clear error state appears without a crash; the feed can recover when the API becomes available. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-016 — Empty search results

| Field | Details |
| --- | --- |
| Preconditions | Feed has loaded successfully. |
| Steps to reproduce | 1. Enter a query with no matches.<br>2. optionally combine with a category.<br>3. clear the criteria. |
| Expected result | A clear no-results message is shown, distinct from an API error; clearing criteria restores results. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-017 — Empty API response

| Field | Details |
| --- | --- |
| Preconditions | A controlled successful response containing an empty recipe collection is available. |
| Steps to reproduce | 1. Load the feed with the empty response. |
| Expected result | An appropriate empty-feed state appears without a crash or indefinite loading. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-018 — Missing or broken recipe image

| Field | Details |
| --- | --- |
| Preconditions | Recipe with null image or controlled broken image URL is available. |
| Steps to reproduce | 1. Load the affected recipe card.<br>2. inspect its layout. |
| Expected result | A suitable fallback is displayed according to the approved design; the card remains readable and usable. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-019 — Missing recipe metadata

| Field | Details |
| --- | --- |
| Preconditions | Recipe with missing time, servings, tags or other optional displayed fields is available, or use controlled data. |
| Steps to reproduce | 1. Load the affected card.<br>2. inspect missing fields and surrounding layout. |
| Expected result | Missing values are handled gracefully without misleading values, undefined/null text or layout breakage. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-020 — Responsive layout

| Field | Details |
| --- | --- |
| Preconditions | Approved designs and viewport tools are available. |
| Steps to reproduce | 1. Inspect feed, navigation, search and filters at mobile, tablet and desktop widths.<br>2. rotate a mobile device where possible. |
| Expected result | Content remains readable and usable; no unintended horizontal scrolling, overlap or clipped controls; layout follows approved designs. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-021 — Keyboard navigation

| Field | Details |
| --- | --- |
| Preconditions | Desktop browser and keyboard are available. |
| Steps to reproduce | 1. Navigate using Tab and Shift+Tab.<br>2. activate controls with Enter or Space as appropriate.<br>3. use search and filters without a mouse. |
| Expected result | Interactive controls are reachable and operable in a logical order, focus is visible and no keyboard trap occurs. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

### S1-022 — Basic accessibility

| Field | Details |
| --- | --- |
| Preconditions | Rendered feed and accessibility inspection tools are available. |
| Steps to reproduce | 1. Inspect headings, input labels, accessible control names, image alternatives and text contrast.<br>2. check touch controls on mobile. |
| Expected result | Meaningful structure and accessible names are present; images have appropriate alternatives; text is readable and controls are usable. Record any issues for the Sprint 2 audit. |
| Actual result | — |
| Status | Not tested |
| Tester / test date | — |
| Build / environment / browser / device | — |
| Related bug / GitHub issue | — |

## 5. Future sprint test coverage

Expand these planned areas into individual test cases using the same format when feature acceptance criteria are confirmed.

| Sprint | Feature | Planned checks |
| --- | --- | --- |
| 2 | Recipe detail pages | Open correct recipe from feed; direct URL and refresh; accurate instructions, prep times, ingredients and tags; missing recipe and API error handling. |
| 2 | Favourites / localStorage | Add and remove recipes; avoid duplicates; persist across refresh and browser restart in the same browser profile; empty favourites state; graceful handling of unavailable or invalid stored data. |
| 2 | Dynamic SEO | Verify recipe-specific title, meta description, Open Graph title/image and Schema.org/Recipe JSON-LD; compare markup with visible recipe data; validate structured data. |
| 2 | Analytics | Verify selected analytics tool loads in the intended environment and captures clicks/scrolls or recordings as configured; confirm data appears in the dashboard and privacy/consent requirements are respected. |
| 2 | Responsive and accessibility audit | Extend Sprint 1 checks across available browsers/devices; audit detail and favourites views, contrast, semantics and keyboard interaction. |
| 3 | Data-driven refinements | Verify agreed usability changes against Sprint 2 heatmap/session recording findings and retest affected user journeys. |
| 3 | Lighthouse audits | Run against representative deployed pages; record URL, device mode, date, build and scores. Client target: at least 90 in each of Performance, Accessibility and SEO. Retest after fixes. |
| 3 | Final bug sweep and regression | Re-run Sprint 1 and Sprint 2 core cases, previously failed cases and affected workflows across desktop and mobile; verify fixes and document outstanding risks before QA sign-off. |

Regression testing also takes place throughout development whenever a change affects previously tested functionality. Prioritise API integration, search/filter combinations, navigation and saved recipes once available.

## 6. Bug reporting and retesting

Create a GitHub issue for reproducible failures using the team's issue conventions. Include:

- Descriptive title and related test case ID / feature issue.
- Build, environment, browser and device.
- Preconditions and exact reproduction steps.
- Expected and actual results.
- Severity and user impact; agree priority with the team.
- Supporting screenshots, console or network evidence where relevant (without sensitive data).

Link the bug issue to the test case. Retest after a fix and record the new result. Do not mark a failed case Pass until the expected behaviour is verified.

## 7. Team collaboration and maintenance

- Share this plan through a documentation PR and the team communication channel.
- Review coverage with the team against the client brief, approved designs and feature acceptance criteria.
- Confirm open implementation details and available test environments/devices before execution.
- Incorporate feedback and update cases as features are implemented; developers and QA share responsibility for testing.
- Use relevant test case IDs in PR reviews and QA sign-off. Report failed, blocked and untested cases explicitly.
- Before each sprint review, summarise executed cases, results, outstanding bugs and coverage gaps. Final QA sign-off requires documented results and team agreement on any unresolved risks.

### Open items for team confirmation

- Approved designs, exact card fields and category/tag mapping.
- Search matching rules (including ingredients), debounce expectations, reset behaviour and pagination design.
- Preview/deployment URLs and available physical devices/browser versions.
- Analytics tool and test configuration for Sprint 2.

This is a draft test plan, not evidence of completed testing or team approval.

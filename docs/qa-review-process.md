# QA Review & Bug Reporting Process

## 1. Purpose & Scope

This document establishes a consistent quality assurance process for FlavourCraft Labs to ensure that changes are reviewed, tested and approved before being merged into `main`.

The process applies throughout all project sprints and covers:

- Pull request reviews and QA approval.
- Project board workflow.
- Bug reporting, prioritisation and tracking.
- Bug verification and regression testing.
- Post-merge verification.
- Shared QA responsibilities.

This document should be used alongside the [Manual QA Test Plan](manual-qa-test-plan.md).

## 2. Roles & Responsibilities

### Developer

- Implement changes according to the related issue and acceptance criteria.
- Test changes locally before requesting a review.
- Complete the pull request template.
- Address feedback and resolve identified issues.
- Notify reviewers when changes are ready for another review.

### Peer Reviewer

- Review code quality, maintainability and readability.
- Verify that changes follow the agreed application architecture and coding conventions.
- Identify potential technical issues and unnecessary code duplication.
- Provide constructive feedback and approve changes when appropriate.

### QA Lead / QA Reviewer

- Verify changes against the related issue and acceptance criteria.
- Perform relevant manual and functional testing.
- Document test results and identified issues.
- Verify bug fixes and perform relevant regression testing.
- Provide QA approval when the applicable requirements are met.

### Shared QA Responsibilities

Quality assurance is a shared team responsibility.

When the QA Lead is unavailable or reviewing their own development work, another team member should perform the QA review.

Developers should not provide the final QA approval for their own pull requests.

## 3. Pull Request Review Process

### 3.1 Before Requesting a Review

The developer should:

- Reference the related GitHub issue in the pull request.
- Provide a clear description of the changes.
- Select the appropriate type of change.
- Verify the implementation against the acceptance criteria.
- Run `npm run lint` and `npm run build` where applicable.
- Test relevant functionality locally.
- Complete the applicable sections of the existing pull request template.
- Request peer review and QA review.

Use `Closes #<issue-number>` when the pull request fully resolves the related issue.

### 3.2 QA Review Checklist

The QA reviewer should verify the following where applicable:

- [ ] The pull request references the correct GitHub issue.
- [ ] Changes are within the scope of the issue.
- [ ] Acceptance criteria are met.
- [ ] Changes follow the agreed project standards.
- [ ] Dependency installation succeeds if dependencies have changed.
- [ ] ESLint checks pass.
- [ ] Production build and TypeScript checks pass.
- [ ] Relevant functionality works as expected.
- [ ] Loading, empty and error states are handled appropriately.
- [ ] Relevant responsive and accessibility requirements are met.
- [ ] Existing functionality remains unaffected.
- [ ] Identified issues and test results are documented.

Testing should be adapted to the scope and impact of each pull request. Relevant test cases from the Manual QA Test Plan should be used where appropriate.

For documentation-only changes, functional testing, linting and production builds may be marked as not applicable, with a brief explanation.

### 3.3 Review Outcomes

| Outcome           | Description                                                                |
| ----------------- | -------------------------------------------------------------------------- |
| Approved          | Applicable requirements are met and no blocking issues remain.             |
| Comment           | Feedback, questions or clarification are provided without formal approval. |
| Changes requested | Issues must be resolved before approval and merging.                       |

Minor, non-blocking observations may be documented without preventing approval, provided they do not leave mandatory acceptance criteria unmet.

When changes are requested, the developer should address the feedback and request another review.

### 3.4 Approval & Merge Requirements

The repository has the following branch protection requirements for `main`:

- All changes must go through a pull request. Direct pushes to `main` are not permitted.
- At least two approving reviews are required before merging.
- No automated CI checks are currently configured as merge requirements.

To comply with the team QA process, the following requirements must also be met before merging:

- At least one peer review must be completed and approved.
- QA testing and approval must be completed by a separate reviewer.
- All mandatory acceptance criteria must be met.
- Blocking issues must be resolved.
- Applicable lint and production build checks must pass locally.

As automated CI checks are not currently required, developers and QA reviewers are responsible for verifying `npm run lint` and `npm run build` locally where applicable.

The pull request template should reflect the completed peer review and QA sign-off before merging into `main`.

## 4. Project Board Workflow

The QA process follows the existing GitHub Projects board.

| Status       | Description                                                                                                 |
| ------------ | ----------------------------------------------------------------------------------------------------------- |
| Backlog      | Work has been identified but has not started.                                                               |
| In progress  | A team member is actively working on the issue or addressing review feedback.                               |
| In review/QA | Work is ready for peer review and quality assurance.                                                        |
| Done         | Work has been reviewed, approved and merged where applicable, and relevant verification has been completed. |

### Moving to In review/QA

An issue can move to In review/QA when:

- The implementation or deliverable is ready for review.
- The developer has completed relevant local testing.
- A related pull request has been created where applicable.
- The necessary reviewers have been requested.

### Unsuccessful QA Review

If QA identifies blocking issues or unmet acceptance criteria:

1. Document the findings in the pull request or related GitHub issue.
2. Return the issue to In progress.
3. The developer addresses the identified issues.
4. Move the issue back to In review/QA when it is ready for retesting.
5. Repeat the relevant review and testing activities.

### Moving to Done

An issue can move to Done when:

- All mandatory acceptance criteria are met.
- Peer review and QA approval are complete where applicable.
- The related pull request has been merged into `main`.
- Relevant post-merge verification has been completed.

For tasks that do not require code changes or a pull request, completion should be verified against the issue's acceptance criteria.

## 5. Bug Reporting

Bugs should be reported using the reusable GitHub bug report template.

Each report should include:

- A clear and descriptive title.
- A description of the issue.
- Severity and priority.
- Steps to reproduce.
- Expected behaviour.
- Actual behaviour.
- Browser, device and screen size.
- Screenshots, recordings or supporting evidence where appropriate.
- Related GitHub issues, pull requests or test case IDs.

Before creating a bug report, check whether the issue has already been reported.

### 5.1 Severity Levels

Severity describes the impact of a bug on the application and its users.

| Severity | Description                                                                            | Example                                    |
| -------- | -------------------------------------------------------------------------------------- | ------------------------------------------ |
| Critical | The application or a core system is unusable.                                          | The application fails to load.             |
| Major    | Important functionality is broken or unavailable.                                      | Recipe search does not work.               |
| Minor    | Functionality is partially affected, but a workaround exists or the impact is limited. | A filter returns some incorrect results.   |
| Cosmetic | A visual issue with no significant functional impact.                                  | Inconsistent spacing between recipe cards. |

### 5.2 Priority Levels

Priority describes how urgently a bug should be resolved.

| Priority      | Description                                                                |
| ------------- | -------------------------------------------------------------------------- |
| P0 – Critical | Requires immediate attention and may block further development or release. |
| P1 – High     | Should be resolved as soon as possible.                                    |
| P2 – Medium   | Should be scheduled according to sprint priorities.                        |
| P3 – Low      | Can be addressed when time and resources allow.                            |

Severity and priority should be assessed separately. A minor issue may receive a high priority if it affects an upcoming delivery or demonstration.

Priority levels should align with the existing GitHub Projects configuration and may be adjusted by the team.

### 5.3 Reporting Issues During PR Reviews

Issues identified during a pull request review should normally be documented directly in the pull request.

A separate bug report should be created when an issue:

- Affects existing functionality.
- Requires separate tracking or investigation.
- Falls outside the scope of the current pull request.
- Is agreed by the team to be addressed separately.

Mandatory acceptance criteria should not be bypassed by moving unresolved issues into separate bug reports.

## 6. Bug Tracking & Verification

All reported bugs should be added to the GitHub Projects board.

### Bug Lifecycle

1. Create a GitHub issue using the bug report template.
2. Add the issue to the project board.
3. Assess severity and assign a priority.
4. Assign a team member to investigate and resolve the bug.
5. Move the issue to In progress when work begins.
6. Create a pull request referencing the bug issue.
7. Move the issue to In review/QA when the fix is ready.
8. Retest the original reproduction steps.
9. Perform relevant regression testing.
10. Document the test results and provide QA approval.
11. Merge the approved fix and complete relevant post-merge verification.
12. Confirm that the bug issue is closed and moved to Done.

If the bug is still reproducible, return the issue to In progress and document the unsuccessful test result.

### Bug Verification

When verifying a bug fix, the QA reviewer should document:

- The related bug issue and pull request.
- The test environment.
- The original reproduction steps.
- The actual test result.
- Relevant regression testing.
- Tester name and date.
- Final QA outcome.

A bug should not be considered resolved until the fix has been successfully verified.

## 7. Post-Merge Verification

After merging a pull request, the team member responsible for the merge should perform relevant verification on the updated `main` branch.

The scope of verification should reflect the type and impact of the changes.

| Change Type                   | Recommended Verification                                      |
| ----------------------------- | ------------------------------------------------------------- |
| Documentation                 | Verify that the updated documentation is available on `main`. |
| Styling                       | Visually verify the affected areas.                           |
| New functionality             | Run lint, build and relevant functional tests.                |
| Bug fix                       | Verify the resolved bug and affected functionality.           |
| API integration               | Verify API integration and relevant application behaviour.    |
| Architecture or configuration | Run lint, build and general application smoke tests.          |

If a problem is identified after merging, notify the team and create or reopen a relevant issue for investigation.

Post-merge verification complements, but does not replace, pre-merge peer review and QA approval.

## 8. Team Collaboration & Maintenance

The QA process should be shared with all team members to ensure a consistent understanding of review, testing and approval expectations.

Team members are encouraged to:

- Communicate technical concerns and blockers early.
- Provide clear and constructive review feedback.
- Support each other with testing and bug investigation.
- Share QA responsibilities when necessary.
- Suggest improvements to the QA process.

The QA Lead is responsible for coordinating and maintaining the QA documentation, with input from the entire team.

This process should be reviewed and refined throughout the project as requirements, functionality and team workflows evolve.

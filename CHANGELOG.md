# Changelog

All notable technical changes to Iris will be documented in this file.
Note: Formal version logging began after the v1.0.0 release; earlier iterative updates between initial deployment (Oct 10, 2026) and v1.0.0 are summarized together below.

# v1.2.5 - 2026-12-29
### Fixed
- Fixed the alt text of the image on the story page. 
- Fixed header/footer screen-reader attributes and HTML heading/tag structure on legal pages.

### Changed 
- Updated the story on the story page. 
- Updated Terms of Service and Privacy Policy (added FERPA/regulated-data notice, breach notification language, and standard hosting-log note).

# v1.2.4 - 2026-12-28
### Added
- Added "guest mode" to the "What's Next" section on the homepage.

### Fixed 
- Fixed minor wording and typos across the website. 

### Changed 
- Changed the cursor to `cursor: pointer;` on news summaries so expandable items look clickable. 

# v1.2.3 - 2026-12-24
### Added 
- Added a feedback form separate from the contact form that is linked in the view / download pdf page as well as the contact page. 
- Added a thank you page for the feedback and contact forms instead of Web3Forms' default.

### Changed
- Changed one of the forms for download on the dashboard to a rental application so that the "moderate" form is actually longer than the "simple" one. 

## v1.2.2 - 2026-12-23
### Added
- Added a place on the dashboard to download sample forms to test Iris with. 

## v1.2.1 - 2026-12-09
### Fixed
- Changed `.form-group input {border: 2px solid var(--iris-purple);}` to `.form-group input {border: 2px solid var(--text-header);}` so that the contrast is higher and easier to see. 

### Changed
- Made the projects grid on the dashboard scroll horizontally rather than the entire page. 
- Changed sign off to something simpler. 

## v1.2.0 - 2026-11-29 
### Added
- Implemented autosave to the form workspace.
- Included a manual save button alongside saving on field blur (`focusout`) and checkbox changes (`change`).
- Incorporated color-coded status text for "Unsaved", "Saving...", "Saved", and "Error saving".
- Wrote new article for `/news` announcing the release of v1.2.0. 

### Fixed
- Fixed styling on dropdowns because the font size was too small. 
- Fixed `img` sizes of Iris's logo and user's profile picture in accounts to match Iris's logo size in the public webpage. 

## v1.1.1 - 2026-11-26
### Added
- Added current version status on news page. 
- Added `<hr>` lines between articles on news page. 

### Fixed
- Adjusted text sizing of `send message` button in the contact form and set `width` to `100%`. 

### Changed
- Changed title of contact page from `Contact Us & Support | Iris` to `Contact Us & Frequently Asked Questions | Iris`.
- Rephrased answer to "Are my uploaded PDFs secure?" to include the link to `CHANGELOG.md`. 

## v1.1.0 - 2026-11-24
### Added
- Created `CHANGELOG.md` to track technical updates across versions.
- Created `/news` route for the user-facing updates feed. 
- Added "Source Code" link to the footer pointing to the public GitHub repository.
- Added "News" link to the footer pointing to the user-facing updates feed (`/news`). 

### Fixed
- Switched footer navigation to CSS Grid (3x2 desktop, 2x3 mobile) with `justify-content: space-evenly` on mobile.
- Added a try statement to the `extract_acroform_fields` function in case Gemini doesn't work to generate field names.
- Cleaned up media queries for smaller screens. 

### Changed
- Changed header tagline size to better accommodate different sized screens. 
- Changed links to stand out clearly against plain text. 

---

## v1.0.0 - 2026-10-10 
### Added
- Initial public release of Iris (`irisforms.org`) for the Congressional App Challenge.
- User authentication system (sign up, log in, password reset) with 13+ age verification.
- PDF upload and AI-powered field extraction using `PyMuPDF` and the Google Gemini API.
- One-question-at-a-time accessible form interface with built-in text-to-speech (`Listen`) and voice-to-text support.
- Read-only answer review screen and completed PDF generation/download.
- Encrypted database storage for user profiles and uploaded files.
- High-contrast, low-glare UI using `Atkinson Hyperlegible` and responsive `clamp()` typography.
- Terms of Service, Privacy Policy, Our Story, and Contact & FAQs pages.

---

## [Pre-release] - 2026-06-20
### Pre-Release Prototype (Streamlit)
#### Changed
- Web UI Spike: Migrated early dashboard prototype from Tkinter to Streamlit to explore browser-based accessibility.
- Architectural Pivot: Deprecated Streamlit approach due to limited control over custom CSS layouts, multi-page routing, and granular accessibility styling—leading to the decision on June 27, 2026 to rebuild in Flask.

### Initial Proof of Concept (Tkinter)
#### Added
- Initial Concept Spike: Built an early desktop proof of concept exploring a broad, five-widget accessible hub (time, weather, reminders, email, and document/form previews) with text-to-speech output.
- Scope Refinement: Narrowed product focus from an all-in-one personal dashboard to a dedicated, accessible digital PDF form assistant (Iris).
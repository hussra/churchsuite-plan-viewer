# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

## [v1.6.0]

### Added

- Change the way the app logs into ChurchSuite, using "authorisation code grant"
- macOS support

### Changed

- Add logging in development (and optionally in packaged builds) to help in diagnosing issues for other users
- Use ChurchSuite native sorting where available
- Minor tweaks to out-of-the-box layouts
- Ensure drag handle for resizing left pane appears *between* the two panes
- Dependency updates

## [v1.5.2] - 2026-10-28

### Changed

- Dependency updates, including Electron and Node

## [v1.5.1] - 2026-07-17

### Changed

- Fix songs and lyrics not appearing if account does not contain an item type named "hidden" [#22](https://github.com/hussra/churchsuite-plan-viewer/issues/22)

## [v1.5.0] - 2026-07-16

### Added

- If your ChurchSuite account contains a plan item category named "hidden", hide items
  of that category
- Links within layouts will open in the default browser
- Layout CSS can now use contrast-color() to provide a colour contrasting with your
  ChurchSuite default brand colour

### Changed

- Simplify the subset of account properties made available to layout templates
- Fix LiquidJS virtual file system
- Fix broken migration script that would prevent the program working for new users of 1.4.0
  (as opposed to those upgrading from an earlier version)
- Fix order of plan items following change in ChurchSuite API behaviour
- Avoid line breaks in song titles in Song Lyrics layout
- Dependency updates


## [v1.4.0] - 2026-03-25

### Added

- Renamed templates to layouts
- Ability to view and print plan templates, not just dated plans
- A5 page size
- Made main window sidebar width adjustable
- Made a subset of account properties available to layout templates
- Remember window size and location

### Changed

- Fix for bug involving multiple stanzas with the same name in a song
- In song sheet template, show song name rather than arrangement name
- In song sheet template, adjust font and image sizes to fit long service names better
- In song lyrics, ignore empty stanzas of type "Outro"
- Avoid page break after header in songsheet template
- Simplify CSS for layouts
- Dependencies updated

## [v1.3.1] - 2026-02-11

### Added

- Handle stanzas named "Ending"

### Changed

- When including draft plans, show all plans in date order, rather than published plans coming first
- Reduce HTTP requests to ChurchSuite by simplifying app startup and introducing a cache

## [v1.3.0] - 2026-02-09

### Added

- New "Song Lyrics" template
- Add option for showing song lyrics in full service order template
- New settings for base font size, including song lyrics, and showing page numbers
- New settings for showing timings in outline and full service order templates, and 
  preferred time format
- If plan includes a notes category named "People", supplied templates now show those
  notes alongside the people for each item
- Add ability for a template to hide irrelevant settings in the main window

### Changed

- Split settings into global settings, template settings, and authentication settings
- Many settings are now configurable per template, rather than being global
- Change "Show draft plans" to "Include draft plans"
- Dependencies updated

## [v1.2.0] - 2025-10-31

### Added

- Menu item for docs
- Make plan item types available to templates as `types`, keyed by name, so item type can
  be checked by name rather than needing to check by ID directly. Updated supplied templates
  to match.
- Make default brand available to templates as `brand` rather than `plan.brand`
- Output PDFs now have a suitable title
- Show plan time and name in "Select a plan" drop-down, not just date
- Include plan time in suggested filename, not just date
- Make each plan item's start time available to templates

### Changed

- Fix functionality of refresh button
- Remove superfluous logging

## [v1.1.0] - 2025-10-03

### Added

- Automatically select first plan in drop-down
- Implement About dialog including dependency licences
- Highlight video items in plan
- Make main window resizeable
- Encrypt API key in config file
- Multiple, selectable, templates, each with their own CSS
- When printing a multi-page document two-up, print two of the same page on each sheet
- Add "Full" template, which renders markdown in liturgy and prayer items
- Option to change how names are shown against plan items - first name, first name and initial, or full name
- Context menu in plan view with Select All and Copy options
- Show default brand logo in plan header
- Use default brand color in headings
- Include song keys
- Template editor, including duplicate, delete, export, import functions

### Changed

- Proper first-time initialisation of settings
- Cosmetic tweaks to program name and icon
- Hide Inspect menu except in develoment mode
- When showing past plans, sort in reverse date order (most recent first)
- Improved date formatting
- Fix issue when API access token expires
- Much refactoring
- Dependencies updated

## [v1.0.0] - 2025-07-29

### Added

- Initial version of Companion Plan Viewer for the needs of Elmdon Church

[Unreleased]: https://github.com/hussra/churchsuite-plan-viewer/compare/v1.6.0...HEAD
[v1.6.0]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.6.0
[v1.5.2]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.5.2
[v1.5.1]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.5.1
[v1.5.0]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.5.0
[v1.4.0]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.4.0
[v1.3.1]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.3.1
[v1.3.0]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.3.0
[v1.2.0]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.2.0
[v1.1.0]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.1.0
[v1.0.0]: https://github.com/hussra/churchsuite-plan-viewer/releases/tag/v1.0.0
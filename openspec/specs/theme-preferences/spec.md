# Theme Preferences

## Purpose
Let users choose a light or dark appearance while supporting the operating system preference by default.

## Requirements

### Follow system theme by default
When there is no valid saved theme choice, the page SHALL follow the operating system color preference through CSS. The theme control SHALL show an icon, accessible name, and tooltip for the mode read from storage, using system when there is no valid readable choice.

#### Scenario: No saved preference
- WHEN no valid theme preference is stored
- THEN the page follows the operating system preference and identifies the mode as system

### Cycle and persist theme choice
When local storage can be read and written, activating the theme control SHALL cycle system → light → dark → system. Explicit light or dark choices SHALL be saved in local storage and applied to the document; returning to system SHALL remove the saved override. A stored valid preference SHALL be applied before the first page paint when possible.

#### Scenario: Cycle themes
- WHEN the user activates the theme control
- THEN the mode advances through system, light, and dark in that order

### Handle storage failure
If writing the choice fails, the page SHALL still apply the appearance for that click. The control and subsequent clicks SHALL continue to use the stored choice, with system as the fallback when the choice cannot be read.

#### Scenario: Storage unavailable
- WHEN local storage is unreadable and the user activates the control
- THEN the page applies light mode
- AND the control continues to identify the mode as system, so subsequent activations apply light again

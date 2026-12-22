# Page Metadata and Last Updated

## Purpose
Provide the calculator's identifying information, supporting links, and an optional repository update timestamp.

## Requirements

### Provide page information and references
The page SHALL identify itself as the USAF BTZ Calculator, provide author, responsive viewport, description, and color-scheme metadata, load the site stylesheet and favicon, and explain the calculator purpose. It SHALL include links for project/source context, contact and issue reporting, AFI 36-2502, relevant supplements, LinkedIn, and the site's closing reference.

#### Scenario: Open the calculator page
- WHEN the page is rendered
- THEN the page title, description, calculator heading, and informational footer links are available

### Run as a static page
The calculator and roster tools SHALL work when `index.html` is opened directly in a supported browser with its local assets, without a build step or an application server.

#### Scenario: Open a local copy
- WHEN the user opens the page directly from disk
- THEN the calculator and roster tools are available even if the footer timestamp request fails

### Adapt layout to screen size
The page SHALL use a centered content column capped at 820px, show the calculator input and result cards side by side at viewport widths of at least 640px, and stack them at narrower widths. Bulk controls and footer content SHALL wrap or stack for narrow screens, and wide result tables SHALL allow horizontal scrolling. Date inputs SHALL fit within the form card’s content width, with equal left and right insets, and retain native date selection.

#### Scenario: Narrow viewport
- WHEN the viewport is narrower than 640px
- THEN calculator panels and footer columns stack for readability
- AND both date inputs fit between the form card’s padded content edges without horizontal overflow

#### Scenario: Wide roster output
- WHEN a results table is wider than its available area
- THEN its container allows horizontal scrolling

### Preserve basic accessibility
Date inputs SHALL be paired with labels, validation errors SHALL use an alert role, the theme control SHALL have an accessible name, and interactive controls SHALL expose visible keyboard focus where implemented.

#### Scenario: Validation feedback
- WHEN date validation fails
- THEN the error is exposed through the page's alert region

### Show repository update time when available
After the document is ready, the page SHALL attempt to retrieve the latest repository commit timestamp from the GitHub API. If the response contains a valid committer timestamp, it SHALL display it in the footer as “Last updated” followed by an en-US date and 24-hour time in UTC. Network errors, rate limits, unsupported fetch, or invalid responses SHALL fail silently without affecting calculator behavior.

#### Scenario: Valid repository timestamp
- WHEN the API returns a valid latest commit timestamp
- THEN the footer displays the timestamp in UTC

#### Scenario: Timestamp unavailable
- WHEN the API request fails or returns unusable data
- THEN no update timestamp is rendered and other page behavior continues

# Promotion Projections

## Purpose
Calculate projected Senior Airman (SrA), Below-the-Zone (BTZ), and BTZ board dates from an Airman's enlistment date and A1C date of rank.

## Requirements

### Validate and interpret dates
The calculator SHALL accept valid local calendar dates supplied as `YYYY-MM-DD` values, with years of at least four digits. It SHALL reject missing, malformed, or impossible dates, and SHALL reject an A1C date earlier than the enlistment date. Date arithmetic SHALL use local calendar components and SHALL clamp month additions to the last valid day of the destination month, including when subtracting months. Displayed dates SHALL use the fixed en-US locale.

#### Scenario: Valid ordered dates
- WHEN valid enlistment and A1C dates are supplied with A1C on or after enlistment
- THEN the calculator computes projected dates

#### Scenario: Month arithmetic reaches a shorter month
- WHEN a projected date falls in a destination month with fewer days
- THEN its day is clamped to that month's final valid day

#### Scenario: Invalid or missing date
- WHEN either date is absent or invalid
- THEN the calculator reports that valid enlistment and A1C dates are required
- AND it clears all projected date outputs

#### Scenario: A1C precedes enlistment
- WHEN the A1C date is earlier than the enlistment date
- THEN the calculator reports that A1C cannot precede enlistment
- AND it clears all projected date outputs

### Compute SrA and BTZ dates
The fully qualified SrA sew-on date SHALL be the earlier of two dates: 28 months after A1C date of rank (TIG-28), and the date on which both 36 months after enlistment (TIS-36) and 20 months after A1C date of rank (TIG-20) have been reached. BTZ sew-on SHALL be six calendar months before the resulting SrA sew-on date.

#### Scenario: TIG-28 is on or before TIS-36
- WHEN TIG-28 is on or before TIS-36
- THEN SrA sew-on is TIG-28

#### Scenario: TIS-36 is between TIG-20 and TIG-28
- WHEN TIG-20 is on or before TIS-36 and TIS-36 is before TIG-28
- THEN SrA sew-on is TIS-36

#### Scenario: TIG-20 is after TIS-36
- WHEN TIS-36 is before TIG-20
- THEN SrA sew-on is TIG-20

### Compute BTZ board date
The board date SHALL be the first day of the month associated with the quarter containing the BTZ sew-on date: December of the previous year for January–March; March for April–June; June for July–September; and September for October–December.

#### Scenario: BTZ sew-on falls in each calendar quarter
- WHEN the BTZ sew-on date falls in Q1, Q2, Q3, or Q4
- THEN the board date is respectively December of the prior year, March, June, or September

### Present projections
The page SHALL provide date inputs for enlistment and A1C date of rank, explain where a user can find the A1C date of rank, and recalculate when either input changes. On page load, the calculator SHALL restore previously entered single-airman dates from local browser storage where available; each field without a usable saved value SHALL default to the local calendar date one year before today. Changes SHALL persist the two input values locally, including intentionally cleared fields. Storage failures SHALL NOT prevent calculation. The date values SHALL NOT be sent to a server or applied to bulk roster data. Successful results SHALL display the board month and year, and BTZ and regular SrA sew-on dates in en-US long-date format.

#### Scenario: First visit
- WHEN the page loads without saved date values
- THEN both date inputs default to one year ago
- AND projections are calculated from those values

#### Scenario: Input changes
- WHEN either date input changes
- THEN the page recalculates and displays the updated results or validation error

#### Scenario: Return visit
- WHEN the user changes either date and later revisits the page in the same browser with local storage available
- THEN both previously entered values are restored, including an intentionally cleared date
- AND projections or validation errors are calculated from those values

#### Scenario: Unavailable or invalid saved data
- WHEN local storage is unavailable, or a saved value is missing or malformed
- THEN the affected fields use the usual one-year-ago default
- AND calculating and editing dates remain available

# Bulk Roster Calculation

## Purpose
Allow a user to calculate BTZ projections for multiple Airmen from a CSV file locally in the browser.

## Requirements

### Load and parse CSV files
The page SHALL accept CSV files through file selection with a picker filter for `.csv` and `text/csv`, or through drag and drop. CSV parsing SHALL support quoted fields, embedded commas and newlines, escaped double quotes, LF and CRLF line endings, and removal of wholly blank rows. A final row without a trailing newline SHALL be parsed. An empty file SHALL produce an empty-file status; read failures SHALL be reported. The file is read and processed locally in the browser.

#### Scenario: Load roster
- WHEN a CSV file is selected or dropped
- THEN its rows are parsed in the browser and the filename is shown

#### Scenario: Empty or unreadable file
- WHEN the file contains no nonblank rows or cannot be read
- THEN the page reports the corresponding error and does not show results

#### Scenario: Final row has no trailing newline
- WHEN the CSV ends after a nonempty final field without a line ending
- THEN that final row is included in parsing

### Resolve date columns
The first nonblank row SHALL be treated as headers. The interface SHALL allow the user to select the enlistment and A1C date columns. Header matching SHALL recognize the substrings `enlist`, `join`, and `tafmsd` for enlistment, and the substrings `a1c` and `date of rank` or the whole word `dor` for A1C, case-insensitively. A field SHALL be preselected only when exactly one header matches; no match or multiple matches SHALL require explicit user selection and explain why.

#### Scenario: Unique header matches
- WHEN exactly one header matches each date field
- THEN those columns are preselected and results are calculated

#### Scenario: Missing or ambiguous header
- WHEN either date field has zero or multiple matching headers
- THEN that field remains unresolved and the user is prompted to choose a column
- AND results are withheld until both fields are resolved

#### Scenario: Change an existing mapping
- WHEN either mapped column changes and both selections are resolved
- THEN the page recalculates the table and updates the downloadable results

### Calculate roster results
CSV dates SHALL accept valid ISO `YYYY-MM-DD` and `M/D/YYYY` or `MM/DD/YYYY` values. Each data row SHALL be calculated independently using Promotion Projections rules. Invalid dates and A1C dates before enlistment SHALL produce row-level errors without preventing other rows from being calculated.

#### Scenario: Mixed valid and invalid rows
- WHEN a roster contains both valid and invalid records
- THEN each row receives either projected dates or its own error
- AND successful rows remain available

### Display roster results
The results table SHALL preserve every original row and header, append SrA Sew-On, BTZ Sew-On, Board Date, and Error columns, and visually mark rows with errors. Original headers and cells SHALL render as text. The table SHALL display en-US long sew-on dates and board month and year, and leave projected dates blank for failed rows.

#### Scenario: Display results
- WHEN both columns are resolved and rows are processed
- THEN the page reports the processed row count and includes the error count when there are errors
- AND shows original columns followed by the four result columns

### Download template and results
The user SHALL be able to download a template CSV named `btz-template.csv` with Enlistment Date and A1C Date columns and a sample row. After at least one data row is processed, the user SHALL be able to download `btz-results.csv` preserving original columns and appending the four result columns. Exported calculated dates SHALL use ISO format, fields containing commas, quotes, or newlines SHALL be escaped per CSV quoting rules, and output SHALL use CRLF line endings with a final CRLF.

#### Scenario: Download template
- WHEN the template download control is activated
- THEN a starter CSV is downloaded

#### Scenario: Download processed results
- WHEN results exist and the results download control is activated
- THEN a CSV containing every original row and calculated output or row error is downloaded

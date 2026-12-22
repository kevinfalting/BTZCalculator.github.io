// DOM glue for the BTZ calculator. Loaded as a classic <script> after btz.js,
// so the btz.js functions are available as globals (no imports). This keeps the
// page working when opened directly via file://.

function calculate() {
  const error = document.getElementById('error');
  const btzBoardDate = document.getElementById('btzBoardDate');
  const sraBTZSewOnDate = document.getElementById('sraBTZSewOnDate');
  const sraSewOnDate = document.getElementById('sraSewOnDate');

  const enlistmentDate = document.getElementById('enlistmentDate').value;
  const a1cDate = document.getElementById('a1cDate').value;

  error.innerHTML = '';

  const result = computeBTZDates(enlistmentDate, a1cDate);
  if (result.error) {
    error.innerHTML = result.error;
    btzBoardDate.innerHTML = '';
    sraBTZSewOnDate.innerHTML = '';
    sraSewOnDate.innerHTML = '';
    return;
  }

  sraSewOnDate.innerHTML = formatLong(result.sraSewOn);
  sraBTZSewOnDate.innerHTML = formatLong(result.btzSewOn);
  btzBoardDate.innerHTML = formatMonthYear(result.boardDate);
}

// Remember only the two single-airman input values, never roster data.
const BTZ_DATES_KEY = 'btz.dates';

function readSavedDates(defaultDate) {
  const fallback = { enlistmentDate: defaultDate, a1cDate: defaultDate };
  try {
    const saved = JSON.parse(localStorage.getItem(BTZ_DATES_KEY));
    if (!saved || typeof saved !== 'object') return fallback;
    for (const key of Object.keys(fallback)) {
      const value = saved[key];
      // Preserve an intentionally cleared field; reject corrupt stored dates.
      if (typeof value === 'string' && (value === '' || parseLocalDate(value))) {
        fallback[key] = value;
      }
    }
  } catch (e) {
    // Storage may be disabled, inaccessible, or contain malformed JSON.
  }
  return fallback;
}

document.addEventListener('DOMContentLoaded', function () {
  const oneYearAgo = toISODate(addMonths(new Date(), -12));
  const enlistment = document.getElementById('enlistmentDate');
  const a1c = document.getElementById('a1cDate');
  const saved = readSavedDates(oneYearAgo);
  enlistment.value = saved.enlistmentDate;
  a1c.value = saved.a1cDate;

  function saveAndCalculate() {
    try {
      localStorage.setItem(BTZ_DATES_KEY, JSON.stringify({
        enlistmentDate: enlistment.value,
        a1cDate: a1c.value
      }));
    } catch (e) {
      // Persistence is optional; the calculator must still work.
    }
    calculate();
  }

  enlistment.addEventListener('change', saveAndCalculate);
  a1c.addEventListener('change', saveAndCalculate);

  setupThemeToggle();
  calculate();
});

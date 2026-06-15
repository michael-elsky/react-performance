# React Performance Report

## Environment

* React DevTools Profiler
* Development build
* Browser: Chrome

---

## Notes

The current version of React DevTools Profiler does not expose the legacy Commit Duration metric directly.

For this report, Layout Effects Duration was used as the closest available commit-phase measurement because it represents synchronous work performed during the commit phase before the browser paints.

---

# Phase 1: Initial Profiling (Baseline)

## 1. Sorting Countries

### Sorting by name and population

### Metrics

* Render Duration: 420.1 ms
* Commit Phase (Layout Effects): <0.1 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting Before](./screenshots/sorting-name-before.png)

### Findings

* Update was triggered by App
* App re-rendered
* YearSelector re-rendered
* CountryList re-rendered
* Large number of country rows rendered



### Sorting by order

### Metrics

* Render Duration: 493.5 ms
* Commit Phase (Layout Effects): <0.1 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting Before](./screenshots/sorting-order-before.png)

### Findings

* Update was triggered by App
* App re-rendered
* YearSelector re-rendered
* CountryList re-rendered
* Large number of country rows rendered

---

## 2. Searching Countries

### Metrics

* Render Duration: 122.3 ms
* Commit Phase (Layout Effects): <0.1 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting Before](./screenshots/search-before.png)

### Findings

* Update was triggered by App
* App re-rendered
* YearSelector re-rendered
* CountryList re-rendered
* Large number of country rows rendered

---

## 3. Year Selection

### Metrics

* Render Duration: 435.4 ms
* Commit Phase (Layout Effects): <0.1 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting Before](./screenshots/year-before.png)

### Findings

* Update was triggered by App
* App re-rendered
* YearSelector re-rendered
* CountryList re-rendered
* Large number of country rows rendered

---

## 4. Column Toggle

### Metrics

* Render Duration: 386.9 ms
* Commit Phase (Layout Effects): <0.1 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting Before](./screenshots/columns-before.png)

### Findings

* Update was triggered by App
* App re-rendered
* YearSelector re-rendered
* CountryList re-rendered
* Large number of country rows rendered

---

# Phase 2: Optimizations Applied

## Implemented Optimizations

### 1. List Virtualization

- Added react-window
- Render only visible rows
- Fixed list height to enable virtualization

### 2. Memoization

- Wrapped CountryList with React.memo
- Wrapped CountryCard with React.memo
- Wrapped DataTable with React.memo

### 3. Derived Data Memoization

- Split filtering and sorting into separate useMemo calls
- Precomputed population values used during sorting

### 4. Stable Event Handlers

- Converted state updates to functional updates
- Removed unnecessary callback recreations

---

# Phase 3: Profiling After Optimization

## 1. Sorting Countries

### Sorting by name and population

### Metrics

* Render Duration: 17.4 ms
* Commit Phase (Layout Effects): 1.4 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting After](./screenshots/sorting-name-after.png)



### Sorting by order

### Metrics

* Render Duration: 16.5 ms
* Commit Phase (Layout Effects): 1.4 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting After](./screenshots/sorting-order-after.png)

---

## 2. Searching Countries

### Metrics

* Render Duration: 3.6 ms
* Commit Phase (Layout Effects): 0.3 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting After](./screenshots/search-after.png)

---

## 3. Year Selection

### Metrics

* Render Duration: 39.7 ms
* Commit Phase (Layout Effects): 1 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting After](./screenshots/year-after.png)

---

## 4. Column Toggle

### Metrics

* Render Duration: 7.8 ms
* Commit Phase (Layout Effects): <0.1 ms
* Flame Chart: screenshot attached

### Screenshot

![Sorting After](./screenshots/columns-after.png)

---

# Performance Comparison Summary

| Interaction | Before (ms) | After (ms) | Improvement |
|------------|------------:|-----------:|------------:|
| Sort by field | 420.1 | 17.4 | 95.9% |
| Sort order | 493.5 | 16.5 | 96.7% |
| Search | 122.3 | 3.6 | 97.1% |
| Year selection | 435.4 | 39.7 | 90.9% |
| Column toggle | 386.9 | 7.8 | 98.0% |

## Conclusion

The largest improvement came from implementing list virtualization with react-window.
Previously the application rendered the entire country list on every interaction.
After optimization only visible rows are rendered, dramatically reducing render time.

Additional improvements were achieved through React.memo, useMemo, and useCallback, reducing unnecessary component re-renders and expensive calculations.
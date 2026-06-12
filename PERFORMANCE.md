# React Performance Report

## Environment

* React DevTools Profiler
* Development build
* Browser: Chrome

---

# Phase 1: Initial Profiling (Baseline)

## 1. Sorting Countries

### Sorting by name and population

### Metrics

* Render Duration: 420.1 ms
* Commit: Flame graph capture attached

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
* Commit: Flame graph capture attached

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
* Commit: Flame graph capture attached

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
* Commit: Flame graph capture attached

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
* Commit: Flame graph capture attached

### Screenshot

![Sorting Before](./screenshots/columns-before.png)

### Findings

* Update was triggered by App
* App re-rendered
* YearSelector re-rendered
* CountryList re-rendered
* Large number of country rows rendered

---
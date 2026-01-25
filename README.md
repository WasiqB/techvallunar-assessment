# techvallunar-assessment
Playwright with Typescript, API with Python + PyTest

## Playwright Test scenario

### Prerequisites

- Node.js v22 LTS or above
- PNPM (latest)

### Install dependencies

```shell
pnpm install
```

### Run tests

```shell
pnpm test:ui
```

### Show Report

```shell
pnpm report
```

## PyTest Test scenario

### Prerequisites

- Python 3.x latest
- pip (latest)

### Install dependencies

```shell
pip install
```

### Run tests

```shell
pytest src/tests/booking_test.py --html=test-reports/report.html --junitxml=test-reports/test_results.xml
```

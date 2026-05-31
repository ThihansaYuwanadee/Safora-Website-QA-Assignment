# Safora QA Engineering Intern Assignment

## Overview

This repository contains the automation solution developed for the QA Engineering Intern Assignment. The objective of this task is to automate the **Contact Us** form available on the Safora website using Playwright and verify its behavior through both positive and negative test scenarios.

Website Under Test: https://safora.se/en/

---

## Project Objective

Automate the Contact Us form and validate the following scenarios:

### Positive Scenario
- User enters valid data into all required fields.
- User submits the form successfully.

### Negative Scenario
- User attempts to submit the form with required fields left blank.
- Appropriate validation behavior is verified.

---

## Technology Stack

- Playwright
- JavaScript
- Node.js

---

## Project Structure

```text
safora-qa-assignment/
│
├── tests/
│   └── contact-form.spec.js
│
├── playwright.config.js
│
├── package.json
│
├── README.md
│
└── .gitignore
```

---

## Prerequisites

Before running the project, ensure the following are installed:

- Node.js (v18 or later recommended)
- npm

Verify installation:

```bash
node -v
npm -v
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/ThihansaYuwanadee/Safora-Website-QA-Assignment.git
```

Navigate to the project folder:

```bash
cd safora-qa-assignment
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running the Tests

### Execute all tests

```bash
npx playwright test
```

### Execute tests in headed mode

```bash
npx playwright test --headed
```

### Execute a specific test file

```bash
npx playwright test tests/contact-form.spec.js
```

---

## Viewing Test Reports

Generate and open the Playwright HTML report:

```bash
npx playwright show-report
```
---

## Assignment Deliverables

### Part 1 – Exploratory Manual Testing
- Test Case Document covering:
  - Homepage
  - About Us
  - Features
  - Blog
  - Contact Us
  - Chatbot Widget

### Part 2 – UI Automation
- Playwright automation script for the Contact Us form.
- Test execution instructions.
- Source code repository.

---

## Notes

The selectors used in the automation script may require minor updates if the website structure changes. The tests were designed based on the website structure available during the assignment period.

---
## Author

**Thihansa Yuwanadee**

BTech (Hons) in Information & Communication Technology  
General Sir John Kotelawala Defence University (KDU)

---

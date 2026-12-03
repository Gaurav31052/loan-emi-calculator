# Loan EMI Calculator

A responsive React application that calculates monthly loan EMI, total interest, and total repayment from the principal, annual interest rate, and loan tenure.

## Features

- Live EMI calculation as inputs change
- Supports tenure in months or years
- Input validation with clear error messages
- Handles 0% interest without division-by-zero errors
- Principal vs. interest repayment visualization
- Responsive layout for mobile and desktop
- INR currency formatting using the Indian numbering system

## Tech stack

- React 18
- Vite
- Lucide React icons
- CSS

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## EMI formula

For a reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` = principal loan amount
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = total number of monthly instalments

When the interest rate is 0%, EMI is calculated as `P / n`.

Total repayment = EMI × number of months  
Total interest = Total repayment − principal

## Validation

- Loan amount must be greater than zero.
- Annual interest rate must be between 0% and 100%.
- Tenure must be a positive whole number.
- Maximum supported tenure is 600 months (50 years).

## Notes

This calculator provides an estimate for planning purposes. Actual lender calculations may differ due to fees, rounding, compounding conventions, and loan-specific terms.

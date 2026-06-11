# Express.js Investor Deal Management Platform

## Overview

This project is a backend system built using Express.js and MongoDB that manages investment deals, matches investors with suitable opportunities, tracks investor activity, and provides analytics.

The system focuses on scalability, clean architecture, efficient querying, and secure API design.

---

# Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* Express Validator
* Express Rate Limit

---

# Features

## Authentication & Authorization

* JWT Authentication
* Secure Password Hashing using bcrypt
* Role Based Access Control

Roles:

* Investor
* Corporate
* Admin

---

## Deal Management

Corporate users can:

* Create Deals
* Update Deals
* Soft Delete Deals

Deal Fields:

* Company Name
* Industry
* Investment Required
* Expected ROI
* Risk Level
* Status
* Description
* Min Investment
* Max Investment
* Target Amount
* Current Raised Amount
* Closing Date
* Tags
* Risk Score

---

## Automatic Deal Status Updates

Status is automatically updated based on:

### Open

```text
currentRaisedAmount = 0
```

### Partially Filled

```text
currentRaisedAmount > 0
and
currentRaisedAmount < targetAmount
```

### Closed

```text
currentRaisedAmount >= targetAmount

OR

current date > closingDate
```

---

## Investor Profiling

Each investor can define:

* Risk Appetite
* Preferred Industries
* Minimum Budget
* Maximum Budget

These preferences are used for personalized recommendations.

---

## Smart Deal Recommendation Engine

Endpoint:

```http
GET /api/deals/recommended
```

Deals are scored using a weighted matching algorithm.

### Scoring Factors

| Factor               | Weight |
| -------------------- | ------ |
| Risk Match           | 30%    |
| Industry Match       | 25%    |
| Budget Compatibility | 20%    |
| ROI Attractiveness   | 15%    |
| Popularity           | 10%    |

### Match Score Formula

```text
Match Score =
Risk Score +
Industry Score +
Budget Score +
ROI Score +
Popularity Score
```

Deals are sorted in descending order of match score.

---

## Interest & Investment Engine

Investors can:

### Express Interest

```http
POST /api/investments/interest
```

### Invest

```http
POST /api/investments/invest
```

Investment validations:

* Minimum Investment Check
* Maximum Investment Check
* Target Amount Validation

---

## Concurrency Handling

MongoDB Transactions are used to prevent race conditions.

### Problem

Two investors may invest simultaneously.

Example:

```text
Current Raised = 950000
Target = 1000000
```

Investor A invests:

```text
50000
```

Investor B invests:

```text
50000
```

Without transactions:

```text
Raised = 1050000
```

Incorrect.

### Solution

MongoDB Session Transactions ensure:

* Atomic Updates
* Consistent Raised Amount
* No Over Investment

---

## Analytics

### Overview API

```http
GET /api/analytics/overview
```

Provides:

* Total Interested Investors
* Total Investors
* Total Raised Amount
* Conversion Rate

### Trends API

```http
GET /api/analytics/trends
```

Provides:

* Monthly Investment Trends
* Monthly Transaction Counts

---

## Filtering & Search

Supported Filters:

```http
GET /api/deals
```

Examples:

```http
?industry=Fintech
```

```http
?riskLevel=Medium
```

```http
?minROI=15
```

```http
?maxROI=30
```

```http
?minInvestment=10000
```

```http
?maxInvestment=100000
```

Filtering is performed directly in MongoDB queries.

No in-memory filtering is used.

---

## Sorting

Supported Sorting:

```http
?sortBy=roi
```

```http
?sortBy=popularity
```

```http
?sortBy=closingDate
```

---

## Pagination

Cursor-based pagination is supported.

Example:

```http
GET /api/deals?cursor=<lastDealId>
```

Benefits:

* Faster than skip/limit on large datasets
* Better scalability
* Consistent results

---

# Database Schema

## User

```javascript
{
  name,
  email,
  password,
  role
}
```

---

## InvestorPreference

```javascript
{
  investor,
  riskAppetite,
  preferredIndustries,
  minBudget,
  maxBudget
}
```

---

## Deal

```javascript
{
  companyName,
  industry,
  investmentRequired,
  expectedROI,
  riskLevel,
  status,
  description,
  minInvestment,
  maxInvestment,
  targetAmount,
  currentRaisedAmount,
  closingDate,
  tags,
  riskScore,
  popularity,
  createdBy,
  isDeleted
}
```

---

## Interest

```javascript
{
  investor,
  deal,
  amount
}
```

---

## Investment

```javascript
{
  investor,
  deal,
  amount,
  roiAtInvestment,
  status
}
```

---

# Architecture

The project follows a layered architecture.

```text
Routes
  ↓
Controllers
  ↓
Models
  ↓
MongoDB
```

Responsibilities:

### Routes

* API Definitions
* Middleware Registration

### Controllers

* Request Handling
* Business Logic Execution
* Response Formatting

### Models

* Database Schema
* Validation Rules
* Index Definitions

---

# Security

Implemented Security Features:

### Password Hashing

```text
bcryptjs
```

### JWT Authentication

```text
Bearer Token Authentication
```

### Role Based Access Control

```text
Investor
Corporate
Admin
```

### Rate Limiting

Prevents API abuse.

---

# Performance Optimizations

### Database Indexing

Indexes added on:

* Industry
* Risk Level
* Expected ROI
* Closing Date
* Investor
* Deal

Benefits:

* Faster Search
* Faster Filtering
* Faster Sorting

---

### MongoDB Aggregation

Used for:

* Analytics
* Monthly Trends
* Raised Amount Calculation

---

### Cursor Pagination

Reduces database workload for large datasets.

---

### Soft Delete

Deals are never permanently removed.

Benefits:

* Auditability
* Data Recovery
* Historical Analytics

---

# API Endpoints

## Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

---

## Deals

```http
POST /api/deals
GET /api/deals
GET /api/deals/:id
PUT /api/deals/:id
DELETE /api/deals/:id
GET /api/deals/recommended
```

---

## Preferences

```http
POST /api/preferences
```

---

## Investments

```http
POST /api/investments/interest
POST /api/investments/invest
```

---

## Analytics

```http
GET /api/analytics/overview
GET /api/analytics/trends
```

---

# Future Improvements

* Refresh Token Authentication
* Redis Caching Layer
* Service Layer Architecture
* Event Driven Notifications
* Recommendation Model Improvements
* Admin Dashboard

---

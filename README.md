# API Automation Test using Mocha

This project contains API automation testing using **Mocha** and **Node.js** for learning purposes.

## Tech Stack
- Node.js
- Mocha (Test Framework)
- Native Assert (Node.js)

## Project Structure


## Tested Endpoints

### 1. POST /api/add-user
**Positive Case**
- Successfully add new user

**Negative Cases**
- Missing username
- Missing age
- Invalid age (less than 0)

### 2. GET /api/users
**Positive Case**
- Successfully retrieve list of users

## How to Run Test
1. Install dependencies:
```bash
npm install
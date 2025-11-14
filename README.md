# PLU2 Registration Project - Rishita

## Overview
This project implements a user registration flow that:
- Validates inputs (email format, password strength)
- Hashes passwords using bcrypt
- Stores users in-memory (demo)
- Generates JWT token containing id, email, role
- Sets HTTP-only cookie `authToken` with 24-hour expiry

## Setup
1. Install dependencies:
```bash
npm install
```
2. Start server:
```bash
node server.js
```
3. Register user (POST):
`http://localhost:3000/api/register`
Body (JSON):
```json
{
  "email":"user@example.com",
  "password":"P@ssw0rd!",
  "firstName":"Rishu",
  "lastName":"K",
  "role":"user"
}
```
## Notes
- Uses in-memory storage for demo; replace with DB in production.
- Set `secure: true` for cookies when deploying under HTTPS.

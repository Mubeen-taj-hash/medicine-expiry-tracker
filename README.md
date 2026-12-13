# Medicine Expiry Tracker

A MERN app that records medicines at home and shows which have expired or will expire soon.

## Problem
People often don't notice that medicines at home have expired. This app sorts them by expiry date and highlights the status.

## Features
- Add, view, edit and delete medicines
- Automatic status: Expired, Expiring Soon (within 30 days), Safe
- Summary count for each status
- Search by name
- Validation and error handling

## Technologies
MongoDB Atlas, Express.js, React (Vite), Node.js, Mongoose

## Architecture
React (client) -> Express REST API (server) -> MongoDB Atlas

| Method | Route | Action |
|---|---|---|
| GET | /api/medicines | List medicines |
| POST | /api/medicines | Add a medicine |
| PUT | /api/medicines/:id | Update a medicine |
| DELETE | /api/medicines/:id | Delete a medicine |

## Setup and Run
Requires Node.js (tested on v24) and a MongoDB Atlas cluster.

1. Clone the repository
2. Create `server/.env` containing `MONGO_URI=your_connection_string`
3. Start the backend: `cd server`, `npm install`, `node index.js`
4. In a second terminal: `cd client`, `npm install`, `npm run dev`
5. Open http://localhost:5173

## Screenshots
![App](screenshots/app.png)

## Testing (manual)
| Test | Result |
|---|---|
| Add medicines and see the correct status | Passed |
| Edit a quantity | Passed |
| API rejects a decimal quantity (1.5) | Passed |

## AI Development Experience
I used CodeZero (with GitHub Copilot) for the tasks below. I also used Claude for step-by-step guidance and much of the initial code.

### 1. Understanding the backend
- **Help:** explained how index.js connects to the medicine routes
- **Verified:** compared the explanation with the four routes in my code
- **Outcome:** understood the request flow

### 2. Improving validation
- **Help:** suggested a `Number.isInteger` validator for quantity
- **Verified:** added it and sent 1.5 to the API
- **Outcome:** the first tests still saved 1.5 because an old server was running. After restarting, it was rejected

![CodeZero 1](screenshots/codezero-1.png)
![Validation test](screenshots/codezero-2-test.png)

### 3. Debugging the validation
- **Help:** explained why the API still saved 1.5 after the code was changed
- **Verified:** restarted the server and sent 1.5 again, which was rejected
- **Outcome:** learned to restart the server after backend changes

![CodeZero 3](screenshots/codezero-3.png)

## Known Limitations
- No login, so all users share one list
- No expiry reminders or notifications
- The API address is fixed to localhost
- No automated tests
- The server uses public DNS servers to work around a local DNS error
- It only tracks dates entered by the user and gives no medical advice

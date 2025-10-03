# SportBiz Manager

SportBiz Manager is a comprehensive application designed for gym management and sports field rental. This project utilizes the MERN stack (MongoDB, Express, React, Node.js) to provide a seamless experience for both administrators and users.

## Features

### 1. Authentication and Role-based Access
- **Admin**: Manage data and view reports.
- **User**: Book fields and register as gym members.
- **Optional**: Cashier/front-desk role for handling transactions.

### 2. Field Rental Management
- Choose date, time, and type of field (e.g., Badminton, Futsal).
- Real-time availability checking.
- Booking system with notifications.
- Payment on-site.

### 3. Gym Member Management
- Member registration and login.
- Monthly payment processing.
- Active member status tracking.
- Visit history with barcode scanning for attendance.

### 4. Admin Dashboard
- Booking statistics.
- Total active members.
- Monthly revenue graphs.
- Transaction history.

### 5. Transaction and Payment Management
- Add monthly gym packages.
- Set rental rates for fields.
- Cash payment method only.

## Project Structure

```
sportbiz-manager
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   ├── middleware
│   │   └── app.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── hooks
│   │   ├── utils
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
├── .gitignore
└── README.md
```

## Setup Instructions

### Backend
1. Navigate to the `backend` directory.
2. Install dependencies: `npm install`.
3. Start the server: `npm start`.

### Frontend
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`.
3. Start the React application: `npm start`.

## Usage Guidelines

- Access the application through the frontend URL after starting both the backend and frontend servers.
- Admins can log in to manage the gym and field rentals.
- Users can register, book fields, and manage their memberships.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.
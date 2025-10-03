# SportBiz Manager - Backend Documentation

## Overview
SportBiz Manager is a web application designed for gym management and field rental services. This backend documentation provides an overview of the backend structure, setup instructions, and API usage.

## Project Structure
```
backend
├── src
│   ├── controllers      # Business logic for routes
│   ├── models           # Mongoose models for database
│   ├── routes           # API endpoints
│   ├── middleware       # Authentication and authorization middleware
│   └── app.js           # Entry point for the application
├── package.json         # Backend dependencies and scripts
```

## Setup Instructions

1. **Clone the repository**
   ```
   git clone <repository-url>
   cd sportbiz-manager/backend
   ```

2. **Install dependencies**
   ```
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the `backend` directory and add the necessary environment variables, such as:
   ```
   MONGODB_URI=<your_mongodb_connection_string>
   PORT=5000
   ```

4. **Run the application**
   ```
   npm start
   ```

## API Usage

### Authentication
- **POST /api/auth/login**
  - Description: Login for users and admins.
  - Request Body: `{ "username": "string", "password": "string" }`

### Booking Management
- **POST /api/bookings**
  - Description: Create a new booking.
  - Request Body: `{ "date": "YYYY-MM-DD", "time": "HH:MM", "courtType": "string" }`

### Member Management
- **POST /api/members**
  - Description: Register a new gym member.
  - Request Body: `{ "name": "string", "email": "string", "membershipType": "string" }`

## License
This project is licensed under the MIT License. See the LICENSE file for more details.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.
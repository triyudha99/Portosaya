# SportBiz Manager - Frontend Documentation

## Overview
SportBiz Manager is a web application designed for gym management and field rental services. This frontend application is built using React and provides a user-friendly interface for both gym members and administrators.

## Features
- **User Authentication**: Secure login and registration for gym members.
- **Field Booking**: Real-time availability checking and booking for various sports fields.
- **Member Management**: Admin dashboard for managing gym members and their statuses.
- **Transaction Management**: Overview of transactions and payments for gym memberships and field rentals.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/sportbiz-manager.git
   ```
2. Navigate to the frontend directory:
   ```
   cd sportbiz-manager/frontend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm start
```
The application will be available at `http://localhost:3000`.

### Building for Production
To create a production build, run:
```
npm run build
```
This will generate a `build` directory with optimized files for deployment.

## Folder Structure
- **public/**: Contains static assets and the main HTML file.
- **src/**: Contains the main application code.
  - **components/**: Reusable components.
  - **pages/**: Different views of the application.
  - **hooks/**: Custom hooks for state management.
  - **utils/**: Utility functions for various tasks.
  - **App.js**: Main application component.
  - **index.js**: Entry point for the React application.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.
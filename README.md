# MedIntel Lab System

A comprehensive, modern web application for managing laboratory tests. This project features a dual-portal system built on the MERN stack (MongoDB, Express, React, Node.js), complete with an Admin dashboard to manage lab test availability and a Patient portal to view and book tests.

## 🚀 Features

- **Admin Portal**: 
  - Manage the daily availability of lab tests.
  - Add custom tests to the system on the fly.
  - View comprehensive test data.
- **Patient Portal**:
  - Browse available tests dynamically (only tests marked as available today are shown).
  - Book lab tests and view results directly.
  - Clean, responsive UI for patients to interact with.
- **Staff Portal**:
  - Manage daily test operations and bookings.
  - Input test results and update patient statuses efficiently.
- **Automated Database Seeding**: Starts up with standard tests already pre-configured.

##  Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB (Atlas compatible)

## How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your computer.

### 1. Setup the Database (Backend)
1. Open a terminal and navigate to the `lab-system/backend` folder:
   ```bash
   cd lab-system/backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder (if not present) and add your MongoDB connection string:
   ```env
   MONGO_URI=your_mongodb_atlas_connection_string
   PORT=5000
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   *The server will start on http://localhost:5000.*

### 2. Setup the Website (Frontend)
1. Open a **new** terminal window and navigate to the `lab-system/frontend` folder:
   ```bash
   cd lab-system/frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the website:
   ```bash
   npm run dev
   ```
4. Open your browser and go to `http://localhost:5173`.

## Repository Structure
- `/lab-system/backend`: Contains all server, database, and API logic.
- `/lab-system/frontend`: Contains the React web application and UI.

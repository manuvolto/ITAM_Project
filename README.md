# ITAM Project

A full-stack web application built with a React frontend (using Vite and Tailwind CSS for styling) and a C# backend, connected to an SQL database. This project allows users to manage employees and assets, assign and unassign them".

## Features
- Frontend: Interactive React components with Vite for fast development.
- Backend: C# API for data handling.
- Database: SQL Server for local data storage.

## Prerequisites
Before setting up, ensure you have the following installed:
- [.NET SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/)
- [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)
- Git
- A code editor like Visual Studio Code (optional, for editing).

## Setup and Installation

1. **Clone the Repository:**
   - Open a terminal (Command Prompt or PowerShell).
   - Run: `git clone https://github.com/manuel/ITAM-project`
   - Navigate into the folder: `cd your-repo-name`.

2. **Set Up the Database (Do This First):**
   - Install and start SQL Server (or LocalDB) on your machine.
   - Locate the `database_setup_script.sql` file in the project root (or `database_setup/` subfolder).
   - Open SQL Server Management Studio (SSMS) and connect to your local SQL instance (e.g., `(localdb)\MSSQLLocalDB` or `.\SQLEXPRESS`).
   - Run the `database_setup.sql` script: Open it in SSMS, then click "Execute" to create the database, tables, and any sample data.
   - **Important:** This step must be done before running the app, as the C# backend relies on the database. If you encounter errors, ensure your SQL instance is running and update connection strings in the next step.

3. **Configure Connection Strings:**
   - In `ITAM_System/appsettings.json` (or equivalent config file), update the database connection string to point to your local SQL instance, e.g.:
     ```
     "ConnectionStrings": {
       "DefaultConnection": "Server=(localdb)\\MSSQLLocalDB;Database=ITAMDB;Trusted_Connection=True;"
     }
     ```
   - Use environment variables for security if needed (e.g., via a `.env` file in `ITAM_System`—do not commit it).

4. **Install Dependencies:**
   - **Frontend (ITAM_Frontend):** Run `cd ITAM_Frontend` then `npm install` (installs React, Vite, Tailwind, and other dependencies from `package.json`).
   - **Backend (ITAM_System):** Run `cd ../ITAM_System` then `dotnet restore` (restores C# packages).

5. **Run the Application:**
   - **Start the Backend:** In `ITAM_System`, run `dotnet run`. The C# server will start on `http://localhost:5000` or `https://localhost:5001` (check your console output or `launchSettings.json` for the exact port). This handles API requests and database interactions.
   - **Start the Frontend:** Open your console, go to `ITAM_Frontend` path using "cd" command, run `npm run dev` after. The React server (powered by Vite) will start on `http://localhost:5173` by default (check your console for the exact URL—it may auto-open in your browser).
   - Open your browser and go to `http://localhost:5173` to access the app. The frontend will communicate with the backend via API calls (ensure CORS is configured in your C# code if you see connection errors).
   - **Note:** Both servers must be running simultaneously. If ports conflict (e.g., 5173 is in use), Vite will suggest an alternative port in the console.

## Usage
- Once you are in the website you can add/delete/modify employees and assets with the respective buttons.
- For development: Use `npm run lint` in `ITAM_Frontend` to check code quality.

## Project Structure
- `ITAM_Frontend/`: React app with Vite, Tailwind CSS, and components.
- `ITAM_System/`: C# backend code, including API controllers and database logic.
- `database_setup.sql`: SQL script to set up the local database.
- `README.md`: This file.

## Troubleshooting
- **Database Issues:** If the script fails, check your SQL permissions or instance name. Ensure no other apps are using the DB.
- **Port Conflicts:** Change ports in `vite.config.js` (frontend) or `launchSettings.json` (backend) if needed.
- **CORS Errors:** Add CORS policy in your C# `Program.cs` or `Startup.cs`, e.g., `builder.Services.AddCors(options => options.AddPolicy("AllowAll", policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()));`.
- **Other Problems:** Check the console for errors. Open an issue on GitHub or ensure all prerequisites are met.
- If you can't run locally, verify Node.js and .NET versions.

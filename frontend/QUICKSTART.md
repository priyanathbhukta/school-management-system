# Steps to Run the React Frontend

Follow these steps to complete the setup and run the application:

## Step 1: Enable PowerShell Script Execution

Open PowerShell **as Administrator** and run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Step 2: Install Dependencies

```bash
cd d:\SMS\frontend
npm install
```

Wait for all packages to install (this may take a few minutes).

## Step 3: Start Backend Server

Make sure your Spring Boot backend is running on port 9090:

```bash
cd d:\SMS
mvn spring-boot:run
```

Verify at: http://localhost:9090

## Step 4: Start Frontend Dev Server

```bash
cd d:\SMS\frontend
npm run dev
```

The frontend will be available at: http://localhost:5173

## Step 5: Login and Test

Open http://localhost:5173 in your browser.

**Test Credentials:**
- Admin: admin@school.com / Admin@123
- Teacher: john.smith@school.com / Admin@123
- Student: alice.brown@student.com / Admin@123

## Troubleshooting

**If npm install fails:**
- Try using Command Prompt (cmd) instead of PowerShell
- Or run: `npm install --legacy-peer-deps`

**If Vite dev server won't start:**
- Check if port 5173 is available
- Try: `npm run dev -- --port 3000`

**If API calls fail:**
- Verify backend is running on port 9090
- Check browser console for CORS errors
- Ensure backend SecurityConfig allows http://localhost:5173

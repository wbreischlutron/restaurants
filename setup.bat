@echo off
echo Restaurant Guide Setup
echo =======================
echo.

REM Check versions
echo Node version:
node --version
echo npm version:
npm --version
echo.

REM Install root dependencies
echo Installing root dependencies...
call npm install
echo.

REM Install backend dependencies
echo Installing backend dependencies...
cd backend
call npm install
cd ..
echo.

REM Install frontend dependencies
echo Installing frontend dependencies...
cd frontend
call npm install
cd ..
echo.

REM Setup backend .env if not exists
if not exist backend\.env (
    echo Creating backend\.env from .env.example...
    copy backend\.env.example backend\.env
    echo.
)

echo Setup complete!
echo.
echo Next steps:
echo   1. Configure your office location in backend\.env (optional^)
echo   2. Initialize the database: cd backend ^&^& npm run db:init ^&^& npm run db:seed ^&^& cd ..
echo   3. Start the app: npm run dev:manual
echo.
pause

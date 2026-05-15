@echo off
echo ===================================================
echo   Starting Decentralized Anti-Fake News Platform
echo ===================================================

echo [1/4] Starting Local Blockchain Node...
start "Hardhat Node" cmd /k "npx hardhat node"

echo Waiting 5 seconds for the blockchain to spin up...
timeout /t 5 /nobreak >nul

echo [2/4] Deploying Smart Contracts...
start "Contract Deployment" cmd /c "npx hardhat run scripts\deploy.js --network localhost && echo Contracts Deployed! && timeout /t 5"

echo [3/4] Starting Backend (IPFS Mock)...
start "Backend Server" cmd /k "cd server && node index.js"

echo [4/4] Starting Frontend UI...
start "Frontend UI" cmd /k "cd client && npm run dev"

echo.
echo All services have been launched!
echo A new browser window should open shortly at http://localhost:5173
echo ===================================================
pause

@echo off
echo Creating .env.local file...
echo NEXT_PUBLIC_API_URL=http://localhost:8000 > .env.local
echo NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws >> .env.local
echo.
echo ✅ Environment variables created successfully!
echo.
echo File content:
type .env.local
echo.
echo Now you can run: pnpm dev
pause




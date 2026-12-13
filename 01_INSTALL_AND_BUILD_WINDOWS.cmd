@echo off
cd /d "%~dp0"
echo =============================================
echo FOLIO - Install + TypeScript + Production build
 echo =============================================
where node >nul 2>&1 || (echo ERROR: Node.js LTS is not installed. & pause & exit /b 1)
call npm install || (echo ERROR: npm install failed. Check internet. & pause & exit /b 1)
call npm run typecheck || (echo ERROR: TypeScript check failed. & pause & exit /b 1)
call npm run build || (echo ERROR: Next.js production build failed. & pause & exit /b 1)
echo SUCCESS. Please now use the start script.
pause

# PowerShell Setup Script for ZK Credential Verification System
# Run this script to set up the development environment

Write-Host "🚀 Setting up ZK Credential Verification System..." -ForegroundColor Cyan
Write-Host ""

# Check Node.js installation
Write-Host "📋 Checking prerequisites..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($nodeVersion) {
    Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js not found. Please install Node.js v18 or higher." -ForegroundColor Red
    exit 1
}

# Check MongoDB
Write-Host "Checking MongoDB..." -ForegroundColor Yellow
$mongoRunning = Get-Process mongod -ErrorAction SilentlyContinue
if ($mongoRunning) {
    Write-Host "✅ MongoDB is running" -ForegroundColor Green
} else {
    Write-Host "⚠️  MongoDB not detected. Make sure it's installed and running." -ForegroundColor Yellow
    Write-Host "   You can also use MongoDB Atlas (cloud) by updating MONGODB_URI in .env" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
Write-Host "This may take a few minutes..." -ForegroundColor Gray
Write-Host ""

# Save current proxy settings
$currentProxy = npm config get proxy
$currentHttpsProxy = npm config get https-proxy

# Temporarily clear proxy for installation
npm config delete proxy
npm config delete https-proxy

try {
    # Install root dependencies
    Write-Host "Installing root dependencies..." -ForegroundColor Yellow
    npm install --legacy-peer-deps
    
    # Install backend dependencies
    Write-Host "`nInstalling backend dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install --legacy-peer-deps
    Set-Location ..
    
    # Install student wallet dependencies
    Write-Host "`nInstalling student-wallet dependencies..." -ForegroundColor Yellow
    Set-Location frontend\student-wallet
    npm install --legacy-peer-deps
    Set-Location ..\..
    
    # Install issuer portal dependencies
    Write-Host "`nInstalling issuer-portal dependencies..." -ForegroundColor Yellow
    Set-Location frontend\issuer-portal
    npm install --legacy-peer-deps
    Set-Location ..\..
    
    # Install verifier portal dependencies
    Write-Host "`nInstalling verifier-portal dependencies..." -ForegroundColor Yellow
    Set-Location frontend\verifier-portal
    npm install --legacy-peer-deps
    Set-Location ..\..
    
    # Install contracts dependencies
    Write-Host "`nInstalling contract dependencies..." -ForegroundColor Yellow
    Set-Location contracts
    npm install --legacy-peer-deps
    Set-Location ..
    
    Write-Host ""
    Write-Host "✅ All dependencies installed successfully!" -ForegroundColor Green
    
} catch {
    Write-Host "❌ Error during installation: $_" -ForegroundColor Red
} finally {
    # Restore proxy settings
    if ($currentProxy -ne "null" -and $currentProxy -ne "") {
        npm config set proxy $currentProxy
    }
    if ($currentHttpsProxy -ne "null" -and $currentHttpsProxy -ne "") {
        npm config set https-proxy $currentHttpsProxy
    }
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "✨ Setup Complete!" -ForegroundColor Green
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "📚 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Make sure MongoDB is running" -ForegroundColor White
Write-Host "2. Review and update .env file if needed" -ForegroundColor White
Write-Host "3. Start development servers:" -ForegroundColor White
Write-Host "   npm run dev  (starts backend + student wallet)" -ForegroundColor Gray
Write-Host ""
Write-Host "🌐 Application URLs:" -ForegroundColor Yellow
Write-Host "   Backend API:      http://localhost:5000" -ForegroundColor Gray
Write-Host "   Student Wallet:   http://localhost:3000" -ForegroundColor Gray
Write-Host "   Issuer Portal:    http://localhost:3001" -ForegroundColor Gray
Write-Host "   Verifier Portal:  http://localhost:3002" -ForegroundColor Gray
Write-Host ""
Write-Host "📖 For detailed instructions, see QUICKSTART.md" -ForegroundColor Cyan
Write-Host ""

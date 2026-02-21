# PowerShell script to upload Feetflow project to GitHub

Write-Host "Starting upload process to GitHub..." -ForegroundColor Cyan

# 1. Initialize Git if not already done
if (!(Test-Path .git)) {
    Write-Host "Initializing Git repository..."
    git init
    git remote add origin https://github.com/JV5689/Feetflow.git
    git branch -M main
}

# 2. Add all files
Write-Host "Staging files..."
git add .

# 3. Commit changes
$status = git status --porcelain
if ($status) {
    Write-Host "Committing changes..."
    git commit -m "Upload project to Feetflow repository"
} else {
    Write-Host "No changes to commit."
}

# 4. Push to GitHub
Write-Host "Pushing to GitHub (main branch)..."
Write-Host "A login window may appear. Please log in to your GitHub account." -ForegroundColor Yellow
# Using --force because the remote repository likely has a README or history that doesn't match local.
git push -u origin main --force

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nSuccess! Project uploaded to: https://github.com/JV5689/Feetflow.git" -ForegroundColor Green
} else {
    Write-Host "`nError: Push failed. Please check your GitHub permissions or credentials." -ForegroundColor Red
}

Write-Host "`nPress any key to close..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

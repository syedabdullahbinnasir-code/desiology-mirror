# Run in PowerShell from project root to init git, add desiology remote, create crescent branch, and push
Set-Location $PSScriptRoot

if (Test-Path .git) {
    Write-Host "Git already initialized."
} else {
    git init
    Write-Host "Git initialized."
}

$remote = git remote get-url origin 2>$null
if (-not $remote) {
    git remote add origin https://github.com/hamzabbasi0/desiology.git
    Write-Host "Remote 'origin' added."
} else {
    git remote set-url origin https://github.com/hamzabbasi0/desiology.git
    Write-Host "Remote 'origin' set to desiology."
}

git checkout -b crescent 2>$null
if ($LASTEXITCODE -ne 0) { git checkout crescent }
git add .
git status
Write-Host "`nReview above. To commit and push, run:"
Write-Host "  git commit -m `"Crescent Enterprises homepage`""
Write-Host "  git push -u origin crescent"

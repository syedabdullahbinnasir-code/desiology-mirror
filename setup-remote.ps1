# Run in PowerShell from project root to init git, set user, add desiology remote, create crescent branch, and push
Set-Location $PSScriptRoot

if (Test-Path .git) {
    Write-Host "Git already initialized."
} else {
    git init
    Write-Host "Git initialized."
}

# Set username and email for this project only (if not already set)
$currentName = git config user.name 2>$null
$currentEmail = git config user.email 2>$null
if (-not $currentName -or -not $currentEmail) {
    Write-Host "`nSet Git user for this project (used for commits):"
    if (-not $currentName) {
        $name = Read-Host "Your name"
        if ($name) { git config user.name $name; Write-Host "user.name set." }
    }
    if (-not $currentEmail) {
        $email = Read-Host "Your email"
        if ($email) { git config user.email $email; Write-Host "user.email set." }
    }
} else {
    Write-Host "Git user: $currentName <$currentEmail>"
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

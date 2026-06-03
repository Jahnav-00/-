param(
  [string]$RepoUrl = "https://github.com/Jahnav-00/Jahnav-00.github.io.git"
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "git is not installed."
  exit 1
}

$gitName = git config --global user.name
$gitEmail = git config --global user.email

if (-not $gitName -or -not $gitEmail) {
  Write-Output "Git user.name or user.email is not configured."
  Write-Output "Run these first, then rerun this script:"
  Write-Output 'git config --global user.name "Jahnav-00"'
  Write-Output 'git config --global user.email "your-email@example.com"'
  exit 1
}

if (-not (Test-Path ".git")) {
  git init
}

$currentBranch = ""
try {
  $currentBranch = git branch --show-current
} catch {
}

if (-not $currentBranch) {
  git checkout -b main 2>$null
  if ($LASTEXITCODE -ne 0) {
    git branch -M main
  }
} elseif ($currentBranch -ne "main") {
  git branch -M main
}

$remoteExists = $false
try {
  git remote get-url origin | Out-Null
  $remoteExists = $true
} catch {
  $remoteExists = $false
}

if ($remoteExists) {
  git remote set-url origin $RepoUrl
} else {
  git remote add origin $RepoUrl
}

git add .

$status = git status --short
if ($status) {
  git commit -m "Initial GitHub Pages site"
} else {
  Write-Output "No new changes to commit."
}

git push -u origin main

Write-Output ""
Write-Output "If the repository name is Jahnav-00.github.io, your site URL will be:"
Write-Output "https://jahnav-00.github.io/"

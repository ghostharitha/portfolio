$ErrorActionPreference = 'Stop'
function Invoke-Git {
    & git @args
    if ($LASTEXITCODE -ne 0) { throw "Git failed: $($args[0])" }
}

$checkout = Join-Path $env:TEMP ("portfolio-push-" + [guid]::NewGuid().ToString('N'))
Invoke-Git clone https://github.com/ghostharitha/portfolio.git $checkout

$files = @(
    'src/main.jsx'
    'src/coast.css'
    'src/NightScene.jsx'
)
foreach ($file in $files) {
    $destination = Join-Path $checkout $file
    New-Item -ItemType Directory -Force -Path (Split-Path $destination) | Out-Null
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot $file) -Destination $destination
}
Invoke-Git -C $checkout add -- $files
$changes = Invoke-Git -C $checkout diff --cached --name-only
if ($changes) {
    Invoke-Git -C $checkout commit -m "Redesign developer portfolio"
}
Invoke-Git -C $checkout push

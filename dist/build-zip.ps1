# 生成 Chrome Web Store 发布包（zip 内部使用正斜杠路径）
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path $PSScriptRoot -Parent
$pkg  = Join-Path $PSScriptRoot 'package'
$ver  = (Get-Content (Join-Path $root 'manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json).version
$zip  = Join-Path $PSScriptRoot ("lhm-mdeditor-v$ver.zip")

# 从源码同步打包快照（仅包含扩展运行所需文件）
if (Test-Path $pkg) { Remove-Item $pkg -Recurse -Force }
New-Item -ItemType Directory -Force "$pkg\icons" | Out-Null
$files = @('manifest.json','background.js','content.js','viewer-core.js','viewer.html','viewer.js','popup.html','popup.js')
foreach ($f in $files) { Copy-Item (Join-Path $root $f) $pkg }
Copy-Item (Join-Path $root 'lib') $pkg -Recurse
Copy-Item (Join-Path $root '_locales') $pkg -Recurse
foreach ($i in @('icon16.png','icon48.png','icon128.png')) { Copy-Item (Join-Path $root "icons\$i") "$pkg\icons" }
Get-ChildItem $pkg -Recurse -Filter '.DS_Store' | Remove-Item -Force

if (Test-Path $zip) { Remove-Item $zip }
$fs = [System.IO.File]::Open($zip, 'Create')
$za = New-Object System.IO.Compression.ZipArchive($fs, 'Create')
try {
    Get-ChildItem $pkg -Recurse -File | ForEach-Object {
        $rel = $_.FullName.Substring($pkg.Length + 1).Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($za, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
} finally {
    $za.Dispose()
    $fs.Dispose()
}
Write-Host "OK: $zip"
Get-Item $zip | Select-Object Name, Length
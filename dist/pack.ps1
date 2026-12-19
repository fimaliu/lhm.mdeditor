$ErrorActionPreference = 'Stop'
$root = 'd:\github\lhm.mdeditor'
$stage = Join-Path $root 'dist\.stage'
$zip = Join-Path $root 'dist\lhm-mdeditor-v1.4.0.zip'

if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
New-Item -ItemType Directory -Path $stage | Out-Null
New-Item -ItemType Directory -Path (Join-Path $stage 'icons') | Out-Null

$files = @('manifest.json','background.js','content.js','viewer-core.js','viewer.html','viewer.js','popup.html','popup.js')
foreach ($f in $files) { Copy-Item (Join-Path $root $f) $stage }
Copy-Item (Join-Path $root 'lib') $stage -Recurse
Copy-Item (Join-Path $root '_locales') $stage -Recurse
foreach ($i in @('icon16.png','icon48.png','icon128.png')) { Copy-Item (Join-Path $root "icons\$i") (Join-Path $stage 'icons') }
Get-ChildItem $stage -Recurse -Filter '.DS_Store' | Remove-Item -Force

if (Test-Path $zip) { Remove-Item $zip -Force }
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [System.IO.Compression.ZipFile]::Open($zip, 'Create')
Get-ChildItem $stage -Recurse -File | ForEach-Object {
  $rel = $_.FullName.Substring($stage.Length + 1).Replace('\', '/')
  [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
}
$archive.Dispose()
Remove-Item $stage -Recurse -Force

$archive = [System.IO.Compression.ZipFile]::OpenRead($zip)
$archive.Entries | ForEach-Object { '{0,10}  {1}' -f $_.Length, $_.FullName }
$archive.Dispose()
'---'
'ZIP: {0}  ({1:N0} bytes)' -f $zip, (Get-Item $zip).Length
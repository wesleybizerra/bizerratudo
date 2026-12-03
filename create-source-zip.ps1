# Create source code zip excluding node_modules, dist, .git, and zip files
$sourcePath = "D:\BizerraTudo"
$zipPath = "D:\BizerraTudo\BizerraTudo-CODIGO-FONTE.zip"

# Remove existing zip
if (Test-Path $zipPath) {
    Remove-Item $zipPath
}

Add-Type -AssemblyName System.IO.Compression.FileSystem

$zip = [IO.Compression.ZipFile]::Open($zipPath, 'Create')

$files = Get-ChildItem -Path $sourcePath -Recurse -File | Where-Object {
    $_.FullName -notmatch 'node_modules' -and
    $_.FullName -notmatch '\\dist\\' -and
    $_.FullName -notmatch '\\.git' -and
    $_.Extension -ne '.zip'
}

foreach ($f in $files) {
    $rel = $f.FullName.Substring($sourcePath.Length + 1)
    [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $f.FullName, $rel)
}

$zip.Dispose()
Write-Host "Source zip created successfully"
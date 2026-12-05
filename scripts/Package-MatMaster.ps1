#requires -Version 5.1
[CmdletBinding()]
param(
    [string]$SourceRoot,
    [string]$BuildOutput,
    [string]$OutputDirectory
)

$ErrorActionPreference = 'Stop'
if (-not $SourceRoot) {
    $SourceRoot = Join-Path $PSScriptRoot '..\..\MatMaster'
}
if (-not $OutputDirectory) {
    $OutputDirectory = Join-Path $PSScriptRoot '..\artifacts'
}
$source = (Resolve-Path -LiteralPath $SourceRoot).Path
if (-not $BuildOutput) {
    $BuildOutput = Join-Path $source 'build\Release'
}
$release = Join-Path $source 'release'
$version = [IO.File]::ReadAllText((Join-Path $source 'VERSION')).Trim()
if ($version -notmatch '^\d+\.\d+\.\d+$') {
    throw "Invalid MatMaster VERSION: $version"
}

# Package only files intended for distribution. The release folder may also hold running or old builds.
$entries = [ordered]@{}
foreach ($name in 'MatMaster.exe', 'MatMasterMcp.exe') {
    $file = Get-Item -LiteralPath (Join-Path $release $name)
    if ($file.VersionInfo.ProductVersion -ne $version -or $file.VersionInfo.OriginalFilename -ne $name) {
        throw "Unexpected executable or product version: $($file.FullName) (expected $name $version)."
    }
    $built = Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path $BuildOutput $name)
    $copy = Get-FileHash -Algorithm SHA256 -LiteralPath $file.FullName
    if ($built.Hash -ne $copy.Hash) {
        throw "$name does not match the Release build in $BuildOutput."
    }
    $entries[$name] = $file.FullName
}
foreach ($name in 'fonts/SourceHanSansSC-Regular.otf', 'fonts/SourceHanSansSC-Medium.otf', 'fonts/LICENSE.txt') {
    $entries[$name] = (Get-Item -LiteralPath (Join-Path $release $name)).FullName
}
$entries['LICENSE.txt'] = (Get-Item -LiteralPath (Join-Path $source 'LICENSE')).FullName

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$output = [IO.Directory]::CreateDirectory($ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($OutputDirectory))
$zipPath = Join-Path $output.FullName "MatMaster-v$version-windows-x64.zip"
$tempPath = Join-Path $output.FullName ([IO.Path]::GetRandomFileName())
try {
    $archive = [IO.Compression.ZipFile]::Open($tempPath, [IO.Compression.ZipArchiveMode]::Create)
    try {
        foreach ($entry in $entries.GetEnumerator()) {
            [IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                $archive, $entry.Value, $entry.Key, [IO.Compression.CompressionLevel]::Optimal
            ) | Out-Null
        }
    } finally {
        $archive.Dispose()
    }

    if ([IO.File]::Exists($zipPath)) {
        [IO.File]::Replace($tempPath, $zipPath, [Management.Automation.Language.NullString]::Value)
    } else {
        [IO.File]::Move($tempPath, $zipPath)
    }
    Get-Item -LiteralPath $zipPath
} finally {
    if ([IO.File]::Exists($tempPath)) {
        [IO.File]::Delete($tempPath)
    }
}

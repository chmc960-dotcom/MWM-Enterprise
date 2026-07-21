$desktop = [Environment]::GetFolderPath('Desktop')
$target = Join-Path $PSScriptRoot 'Launch_MWM_Desktop.bat'
$icon = Join-Path $PSScriptRoot 'MWM.ico'
$shortcut = Join-Path $desktop 'MWM - Microbiology Workflow Monitor.lnk'
$wsh = New-Object -ComObject WScript.Shell
$link = $wsh.CreateShortcut($shortcut)
$link.TargetPath = $target
$link.WorkingDirectory = $PSScriptRoot
if (Test-Path $icon) { $link.IconLocation = $icon }
$link.Save()
Write-Host "Shortcut created: $shortcut"

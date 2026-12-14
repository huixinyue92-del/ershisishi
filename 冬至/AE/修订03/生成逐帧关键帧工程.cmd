@echo off
chcp 65001 >nul
setlocal
set "ae=D:\AE\Jewel\Adobe After Effects 2026\Support Files\AfterFX.exe"
if not exist "%ae%" (
 echo 找不到 AE 2026，请用 AE 的文件菜单运行同目录的 JSX。
 pause
 exit /b 1
)
if exist "%~dp0冬至_修订03_逐帧关键帧.aep" (
 start "" "%ae%" -m "%~dp0冬至_修订03_逐帧关键帧.aep"
 exit /b
)
start "" "%ae%" -m -r "%~dp0生成冬至逐帧关键帧.jsx"


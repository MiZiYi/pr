@echo off
echo ========================================
echo    个人名片项目启动脚本
echo ========================================
echo.
echo 正在启动本地服务器...
echo.
echo 项目将在浏览器中打开
echo 如果没有自动打开，请手动访问: http://localhost:8000
echo.
echo 按 Ctrl+C 停止服务器
echo.

REM 检查Python是否安装
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到Python，请先安装Python
    echo 下载地址: https://www.python.org/downloads/
    pause
    exit /b 1
)

REM 启动HTTP服务器
echo 启动服务器...
python -m http.server 8000

pause




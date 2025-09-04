# 个人名片项目启动脚本 (PowerShell)
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    个人名片项目启动脚本" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查Python是否安装
try {
    $pythonVersion = python --version 2>&1
    Write-Host "检测到Python: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "错误: 未找到Python，请先安装Python" -ForegroundColor Red
    Write-Host "下载地址: https://www.python.org/downloads/" -ForegroundColor Yellow
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "正在启动本地服务器..." -ForegroundColor Yellow
Write-Host ""
Write-Host "项目将在浏览器中打开" -ForegroundColor Green
Write-Host "如果没有自动打开，请手动访问: http://localhost:8000" -ForegroundColor Green
Write-Host ""
Write-Host "按 Ctrl+C 停止服务器" -ForegroundColor Yellow
Write-Host ""

# 尝试打开浏览器
try {
    Start-Process "http://localhost:8000"
    Write-Host "已自动打开浏览器" -ForegroundColor Green
} catch {
    Write-Host "无法自动打开浏览器，请手动访问" -ForegroundColor Yellow
}

# 启动HTTP服务器
Write-Host "启动服务器..." -ForegroundColor Green
python -m http.server 8000




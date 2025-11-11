@echo off
chcp 65001 >nul
echo ========================================
echo    我的冒险 - 文字冒险游戏
echo ========================================
echo.
echo 正在启动游戏...
echo.

REM 检查 node_modules 是否存在
if not exist "node_modules" (
    echo 首次运行，正在安装依赖...
    echo 这可能需要几分钟，请耐心等待...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo 安装失败！请确保已安装 Node.js
        echo 下载地址: https://nodejs.org/
        pause
        exit /b 1
    )
    echo.
    echo 安装完成！
    echo.
)

echo 启动开发服务器...
echo.
echo 游戏将在浏览器中自动打开
echo 地址: http://localhost:5173
echo.
echo 按 Ctrl+C 可以停止服务器
echo ========================================
echo.

call npm run dev

pause

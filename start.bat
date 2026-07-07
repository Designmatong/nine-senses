@echo off
echo 🌙 九感 - Nine Senses
echo ========================================
echo.
echo 启动本地服务器...
echo.

:: 尝试使用Python启动
python -m http.server 8080 2>nul
if %errorlevel% equ 0 (
    echo ✅ 服务器已启动
    echo.
    echo 请在浏览器中访问: http://localhost:8080
    echo.
    echo 按任意键退出...
    pause >nul
    exit /b
)

:: 尝试使用Node.js启动
node -e "const http=require('http'),fs=require('fs'),path=require('path');const s=http.createServer((req,res)=>{let f=path.join(__dirname,req.url==='/'?'index.html':req.url);fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end('Not Found');}else{res.writeHead(200);res.end(d);}});}).listen(8080,()=>console.log('Server running at http://localhost:8080/'));"
if %errorlevel% equ 0 (
    echo ✅ 服务器已启动
    echo.
    echo 请在浏览器中访问: http://localhost:8080
    echo.
    echo 按 Ctrl+C 停止服务器
    pause >nul
    exit /b
)

:: 如果都没有，直接打开HTML文件
echo ⚠️ 未找到Python或Node.js，直接打开HTML文件...
start index.html

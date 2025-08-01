#!/bin/bash

echo "🚀 启动稳定币利率追踪器..."
echo "📁 项目目录: $(pwd)"
echo "🌐 服务器将在 http://localhost:8000 启动"
echo ""

# 检查Python版本
if command -v python3 &> /dev/null; then
    echo "✅ 使用 Python3 启动服务器..."
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ 使用 Python 启动服务器..."
    python -m http.server 8000
else
    echo "❌ 未找到Python，请安装Python或使用其他HTTP服务器"
    echo ""
    echo "其他启动方式："
    echo "  - Node.js: npx http-server"
    echo "  - PHP: php -S localhost:8000"
    echo "  - 直接在浏览器中打开 index.html"
    exit 1
fi 
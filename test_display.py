#!/usr/bin/env python3
import http.server
import socketserver
import webbrowser
import time
import os

# 创建一个简单的HTTP服务器来测试HTML显示
PORT = 8080

class TestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # 添加正确的Content-Type头
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        super().end_headers()

# 切换到项目目录
os.chdir('/Users/Weslie/Develop/temp')

# 启动服务器
with socketserver.TCPServer(("", PORT), TestHandler) as httpd:
    print(f"测试服务器启动在 http://localhost:{PORT}")
    print("正在打开浏览器...")
    
    # 打开浏览器
    webbrowser.open(f'http://localhost:{PORT}/index-fixed.html')
    
    # 运行服务器10秒
    httpd.timeout = 10
    httpd.handle_request()

print("测试完成")
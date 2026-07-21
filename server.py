import http.server
import socketserver
import socket
import webbrowser
from pathlib import Path

PORT = 8080
class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        super().end_headers()

def local_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('8.8.8.8', 80))
        ip = s.getsockname()[0]
    except Exception:
        ip = '127.0.0.1'
    finally:
        s.close()
    return ip

if __name__ == '__main__':
    ip = local_ip()
    print('MWM Web App 已啟動')
    print(f'電腦開啟: http://localhost:{PORT}/MWM.html')
    print(f'手機同 Wi-Fi 開啟: http://{ip}:{PORT}/MWM.html')
    webbrowser.open(f'http://localhost:{PORT}/MWM.html')
    with socketserver.TCPServer(('', PORT), Handler) as httpd:
        httpd.serve_forever()

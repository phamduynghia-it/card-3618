const http = require('node:http');
const path = require('node:path');
const { readFile } = require('node:fs/promises');
const { spawn } = require('node:child_process');

const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.mp3': 'audio/mpeg',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
};

const server = http.createServer(async (request, response) => {
    const pathname = request.url.split('?')[0];
    const file = pathname === '/' ? '/index.html' : pathname;
    const type = types[path.extname(file)];
    if (!type || !/^\/(?:(?:build\/assets|font|fonts)\/)?[\w-]+(?:\.[\w-]+)+$/.test(file)) {
        response.writeHead(404).end();
        return;
    }
    try {
        const data = await readFile(path.join(__dirname, file));
        response.writeHead(200, {
            'Content-Type': type,
            'Content-Length': data.length,
            'Cache-Control': 'no-cache',
        }).end(data);
    } catch (error) {
        response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
    }
});

server.listen(0, '127.0.0.1', () => {
    const url = 'http://127.0.0.1:' + server.address().port + '/';
    console.log(url);
    console.log('Giữ cửa sổ này mở khi xem thiệp. Nhấn Ctrl+C để dừng.');
    if (process.argv.includes('--open')) {
        const browser = spawn('powershell.exe', [
            '-NoProfile', '-Command', "Start-Process chrome.exe '" + url + "'",
        ], { stdio: 'inherit' });
        browser.on('error', () => console.log('Mở địa chỉ trên trong Chrome.'));
    }
});

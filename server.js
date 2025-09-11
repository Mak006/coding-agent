#!/usr/bin/env node

import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import http from 'http';
import { spawn } from 'child_process';

// ES module setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuration
const PORT = 4111;
const MASTRA_PORT = 4112; // Run Mastra on a different port
const PUBLIC_DIR = join(__dirname, 'public');

// Start Mastra server in the background
let mastraProcess;

function startMastraServer() {
  console.log('🚀 Starting Mastra server on port', MASTRA_PORT);
  
  mastraProcess = spawn('npm', ['run', 'dev', '--', '--port', MASTRA_PORT.toString()], {
    stdio: 'inherit',
    env: { ...process.env, PORT: MASTRA_PORT.toString() }
  });
  
  mastraProcess.on('error', (err) => {
    console.error('Failed to start Mastra server:', err);
  });
}

// Proxy function to forward requests to Mastra
async function proxyToMastra(req, res) {
  const options = {
    hostname: 'localhost',
    port: MASTRA_PORT,
    path: req.url,
    method: req.method,
    headers: req.headers,
  };

  const proxy = http.request(options, (mastraRes) => {
    res.writeHead(mastraRes.statusCode, mastraRes.headers);
    mastraRes.pipe(res);
  });

  proxy.on('error', (err) => {
    console.error('Proxy error:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Proxy Error');
  });

  req.pipe(proxy);
}

// Serve static files
function serveStaticFile(filePath, contentType, res) {
  try {
    if (existsSync(filePath)) {
      const content = readFileSync(filePath, 'utf-8');
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
      return true;
    }
  } catch (error) {
    console.error('Error serving static file:', error);
  }
  return false;
}

// Create the main server
const server = http.createServer((req, res) => {
  const url = req.url || '/';
  
  console.log(`${req.method} ${url}`);
  
  // Handle root path - serve splash page
  if (url === '/') {
    const htmlPath = join(PUBLIC_DIR, 'index.html');
    if (serveStaticFile(htmlPath, 'text/html', res)) {
      return;
    }
  }
  
  // Handle CSS
  if (url === '/styles.css') {
    const cssPath = join(PUBLIC_DIR, 'styles.css');
    if (serveStaticFile(cssPath, 'text/css', res)) {
      return;
    }
  }
  
  // Handle JavaScript
  if (url === '/script.js') {
    const jsPath = join(PUBLIC_DIR, 'script.js');
    if (serveStaticFile(jsPath, 'application/javascript', res)) {
      return;
    }
  }
  
  // For all other paths, proxy to Mastra
  proxyToMastra(req, res);
});

// Start servers
function startServer() {
  // Start Mastra first
  startMastraServer();
  
  // Wait a moment for Mastra to start, then start the proxy server
  setTimeout(() => {
    server.listen(PORT, () => {
      console.log('🌟 Coding Agent with Splash Page ready!');
      console.log(`📱 Splash Page:   http://localhost:${PORT}/`);
      console.log(`🎮 Playground:    http://localhost:${PORT}/agents`);
      console.log(`🔧 API:          http://localhost:${PORT}/api`);
      console.log('');
      console.log('💡 The splash page will be served at the root,');
      console.log('   while all Mastra functionality remains available.');
    });
  }, 3000);
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...');
  server.close();
  if (mastraProcess) {
    mastraProcess.kill();
  }
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down servers...');
  server.close();
  if (mastraProcess) {
    mastraProcess.kill();
  }
  process.exit(0);
});

startServer();
const http = require('http');
const { spawn } = require('child_process');

// Function to check if server is running
const checkServer = () => {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: 'localhost',
      port: 5000,
      path: '/health',
      method: 'GET',
      timeout: 2000
    }, (res) => {
      resolve(true); // Server is running
    });

    req.on('error', () => {
      resolve(false); // Server is not running
    });

    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });

    req.end();
  });
};

// Function to start server
const startServer = () => {
  console.log('🚀 Starting Sports Talent Assessment Backend...');
  
  const serverProcess = spawn('node', ['server.js'], {
    stdio: 'inherit',
    cwd: __dirname
  });

  serverProcess.on('error', (error) => {
    console.error('❌ Failed to start server:', error.message);
  });

  serverProcess.on('exit', (code) => {
    if (code !== 0) {
      console.error(`❌ Server exited with code ${code}`);
    }
  });

  // Handle Ctrl+C gracefully
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    serverProcess.kill('SIGINT');
    process.exit(0);
  });

  return serverProcess;
};

// Main function
const main = async () => {
  console.log('🔍 Checking if server is already running...');
  
  const isRunning = await checkServer();
  
  if (isRunning) {
    console.log('✅ Server is already running on http://localhost:5000');
    console.log('🌐 Health check: http://localhost:5000/health');
    console.log('📡 API Base: http://localhost:5000/api');
    console.log('\n💡 Server is ready to use!');
    process.exit(0);
  } else {
    console.log('🔄 Server not running, starting new instance...');
    startServer();
  }
};

main().catch(console.error);

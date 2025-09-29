const http = require('http');
const { spawn, exec } = require('child_process');
const path = require('path');

class ServerManager {
  constructor() {
    this.serverProcess = null;
    this.isShuttingDown = false;
  }

  // Check if port 5000 is in use
  async checkPort() {
    return new Promise((resolve) => {
      const server = http.createServer();
      server.listen(5000, () => {
        server.close(() => resolve(false)); // Port is free
      });
      server.on('error', () => resolve(true)); // Port is in use
    });
  }

  // Kill any existing Node processes on port 5000
  async killExistingProcesses() {
    return new Promise((resolve) => {
      exec('taskkill /F /IM node.exe', (error) => {
        // Ignore errors, just continue
        setTimeout(resolve, 2000); // Wait 2 seconds for cleanup
      });
    });
  }

  // Check if server is responding
  async checkServerHealth() {
    return new Promise((resolve) => {
      const req = http.request({
        hostname: 'localhost',
        port: 5000,
        path: '/health',
        method: 'GET',
        timeout: 3000
      }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const health = JSON.parse(data);
            resolve(health.status === 'OK');
          } catch {
            resolve(false);
          }
        });
      });

      req.on('error', () => resolve(false));
      req.on('timeout', () => {
        req.destroy();
        resolve(false);
      });
      req.end();
    });
  }

  // Start the server
  async startServer() {
    console.log('🚀 Starting Sports Talent Assessment Backend...');
    
    return new Promise((resolve, reject) => {
      this.serverProcess = spawn('node', ['server-original.js'], {
        stdio: ['inherit', 'pipe', 'pipe'],
        cwd: __dirname
      });

      let startupOutput = '';
      let hasStarted = false;

      this.serverProcess.stdout.on('data', (data) => {
        const output = data.toString();
        process.stdout.write(output);
        startupOutput += output;

        // Check for successful startup
        if (output.includes('SERVER STARTED SUCCESSFULLY') && !hasStarted) {
          hasStarted = true;
          resolve();
        }
      });

      this.serverProcess.stderr.on('data', (data) => {
        const output = data.toString();
        process.stderr.write(output);
        startupOutput += output;

        // Check for port in use error
        if (output.includes('EADDRINUSE') && !hasStarted) {
          reject(new Error('Port already in use'));
        }
      });

      this.serverProcess.on('error', (error) => {
        if (!hasStarted) {
          reject(error);
        }
      });

      this.serverProcess.on('exit', (code) => {
        if (!hasStarted && code !== 0) {
          reject(new Error(`Server exited with code ${code}`));
        }
      });

      // Timeout after 15 seconds
      setTimeout(() => {
        if (!hasStarted) {
          reject(new Error('Server startup timeout'));
        }
      }, 15000);
    });
  }

  // Main function to ensure server is running
  async ensureServerRunning() {
    console.log('🔍 Checking server status...');

    // First check if server is responding
    const isHealthy = await this.checkServerHealth();
    if (isHealthy) {
      console.log('✅ Server is already running and healthy!');
      console.log('🌐 Backend URL: http://localhost:5000');
      console.log('📊 Health Check: http://localhost:5000/health');
      console.log('📡 API Base: http://localhost:5000/api');
      return;
    }

    // Check if port is in use but server not responding
    const portInUse = await this.checkPort();
    if (portInUse) {
      console.log('⚠️  Port 5000 is in use but server not responding. Cleaning up...');
      await this.killExistingProcesses();
    }

    // Wait a bit more for port to be free
    console.log('⏳ Waiting for port to be available...');
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Start the server
    try {
      await this.startServer();
      console.log('\n🎉 Server started successfully!');
      console.log('🌐 Backend URL: http://localhost:5000');
      console.log('📊 Health Check: http://localhost:5000/health');
      console.log('📡 API Base: http://localhost:5000/api');
      console.log('\n💡 Server is ready for your Sports Talent Assessment Platform!');
    } catch (error) {
      console.error('❌ Failed to start server:', error.message);
      process.exit(1);
    }
  }

  // Graceful shutdown
  setupGracefulShutdown() {
    const shutdown = (signal) => {
      if (this.isShuttingDown) return;
      this.isShuttingDown = true;
      
      console.log(`\n🛑 Received ${signal}, shutting down gracefully...`);
      
      if (this.serverProcess) {
        this.serverProcess.kill('SIGTERM');
        setTimeout(() => {
          if (this.serverProcess) {
            this.serverProcess.kill('SIGKILL');
          }
        }, 5000);
      }
      
      process.exit(0);
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  }
}

// Run the server manager
const manager = new ServerManager();
manager.setupGracefulShutdown();
manager.ensureServerRunning().catch(console.error);

require('dotenv').config();
const path = require('path');
const { fork } = require('child_process');

const dashboardPort = process.env.PORT || process.env.DASHBOARD_PORT || 3000;
console.log('🚀 Starting Discord Server Moderator (bot + dashboard)...\n');

function startProcess(name, entryPath, cwd) {
    const child = fork(entryPath, [], {
        cwd,
        env: { ...process.env }
    });

    child.on('error', (err) => {
        console.error(`❌ ${name} error:`, err);
    });

    child.on('exit', (code, signal) => {
        if (code !== 0 && signal !== 'SIGTERM') {
            console.error(`❌ ${name} exited unexpectedly (code=${code}, signal=${signal})`);
        }
    });

    console.log(`▶️  ${name} started (PID: ${child.pid})`);
    return child;
}

const dashboard = startProcess(
    'Moderator Dashboard',
    path.join(__dirname, 'dashboard', 'server.js'),
    path.join(__dirname, 'dashboard')
);

const bot = startProcess(
    'Moderator Bot',
    path.join(__dirname, 'src', 'bot.js'),
    __dirname
);

console.log(`🌐 Dashboard & /health on port ${dashboardPort}\n`);

function shutdown(signal) {
    console.log(`\n🛑 Received ${signal}, shutting down...`);
    bot.kill('SIGTERM');
    dashboard.kill('SIGTERM');
    setTimeout(() => process.exit(0), 1000);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

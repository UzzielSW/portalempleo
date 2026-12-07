const path = require('node:path');

module.exports = {
    apps: [{
        name: 'PortalEmpleoUP',
        script: './bin/www',
        cwd: __dirname,
        instances: 1,
        exec_mode: 'cluster',
        watch: true,
        ignore_watch: ['[/\\]./', 'node_modules', 'sessions'],
        max_memory_restart: '1G',

        env_development: {
            NODE_ENV: 'development'
        },

        env_production: {
            NODE_ENV: 'production'
        },

        combine_logs: false,
        merge_logs: true,
        log_date_format: 'YYYY-MM-DD HH:mm Z',
        error_file: path.resolve(__dirname, '../pm2-logs/PortalEmpleoUP-err.log'),
        out_file: path.resolve(__dirname, '../pm2-logs/PortalEmpleoUP-out.log'),
        pid_file: path.resolve(__dirname, '../pm2-logs/PortalEmpleoUP-pm_id.pid'),
        min_uptime: '60s',
        max_restarts: 10,
        listen_timeout: 8000,
        kill_timeout: 1600,
        shutdown_with_message: true,
        restart_delay: 50000,
        autorestart: true,
        vizion: true,
        force: false
    }]
};
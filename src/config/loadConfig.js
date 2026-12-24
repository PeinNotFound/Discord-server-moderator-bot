const ENV_KEYS = [
    'DISCORD_TOKEN',
    'CLIENT_ID',
    'DASHBOARD_URL',
    'MODERATOR_ROLES',
    'ADMIN_ROLES',
    'VOICE_MODERATOR_ROLES',
    'RANK_ADMIN_ROLES',
    'WARN_ROLE_ID',
    'JAIL_ROLE_ID',
    'MUTED_ROLE_ID',
    'TRIAL_STAFF_ROLE_ID',
    'STAFF_ROLE_ID',
    'MODERATOR_ROLE_ID',
    'HEAD_MODERATOR_ROLE_ID',
    'MANAGER_ROLE_ID',
    'HEAD_MANAGER_ROLE_ID',
    'ADMINISTRATOR_ROLE_ID',
    'TEMP_ROOMS_CATEGORY_ID',
    'PREFIX',
    'JAIL_LOG_CHANNEL_ID',
    'WARN_LOG_CHANNEL_ID',
    'MUTE_LOG_CHANNEL_ID',
    'BAN_LOG_CHANNEL_ID',
    'KICK_LOG_CHANNEL_ID',
    'UNBAN_LOG_CHANNEL_ID',
    'NICKNAME_LOG_CHANNEL_ID',
    'VOICE_MOD_LOG_CHANNEL_ID',
    'MOVE_LOG_CHANNEL_ID',
    'MEMBER_LEAVE_LOG_CHANNEL_ID',
    'RANK_LOG_CHANNEL_ID'
];

function loadConfig() {
    let fileConfig = {};
    try {
        fileConfig = require('./config.js');
    } catch (error) {
        if (error.code !== 'MODULE_NOT_FOUND') {
            throw error;
        }
    }

    const merged = { ...fileConfig };
    for (const key of ENV_KEYS) {
        if (process.env[key] !== undefined && process.env[key] !== '') {
            merged[key] = process.env[key];
        }
    }

    return merged;
}

module.exports = { loadConfig, ENV_KEYS };

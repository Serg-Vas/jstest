fx_version 'cerulean'
game 'gta5'

-- shared_script 'config.js'

client_script 'client/main.js'
server_script {
    -- '@oxmysql/lib/MySQL.lua',
    'server/main.js',
    -- 'server/utils.js',
}

-- shared_script 'server/utils.js'
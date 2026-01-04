fx_version 'cerulean'
game 'gta5'

-- shared_script 'config.js'

-- shared_script 'utils.js'

client_script 'client/main.js'

server_script {
    -- '@oxmysql/lib/MySQL.lua',
    'server/utils.js',
    'server/main.js',
}

lua54 'yes'
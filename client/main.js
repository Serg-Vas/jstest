console.log("hello jstest from client");

// RegisterCommand('testclient', (source, args, rawCommand) => {
//     const message = 'Hello from client!';
//     console.log(`Notifying server with message: ${message}`);
//     emitNet('eventName', message);
// });

// RegisterCommand('hello', (source, args, rawCommand) => {
//     console.log('Test client command executed by source:', source);
//     emitNet('example:helloServer', 'UUID command was called')
// }, false);

// onNet('example:helloClient', (msg) => {
//     console.log('Received UUID event from server with message:', msg);
// });

// Register client command
RegisterCommand('hello', () => {
    emitNet('example:helloServer');
}, false);

// Listen for server response
onNet('example:helloClient', (message) => {
    console.log(message);

    // In-game notification
    SetNotificationTextEntry('STRING');
    AddTextComponentString(message);
    DrawNotification(false, false);
});

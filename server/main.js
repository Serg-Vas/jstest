// import { greet } from './utils.js';
console.log("hello jstest from server");
// console.log(greet("Utils"));

// onNet('eventName', (eventParam1, eventParam2) => {
//     console.log('Notification from client:', {eventParam1, eventParam2});
// })

// onNet('example:helloServer', (source, args, rawCommand) => {
//     console.log('Test server command executed by source:', source);
//     emitNet('example:helloClient', 'UUID command was called')
// });

// Server-side event
onNet('example:helloServer', () => {
    const src = global.source;
    console.log(`Player ${src} triggered server event`);

    // Send response back to the same player
    emitNet('example:helloClient', src, 'Hello JS client from server!');
});
console.log(Utils.greet('jstest with globalthis'));

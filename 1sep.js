//Create a EventEmitter
// 1sep.js
const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}

const emitter = new MyEmitter();

// Listener for 'greet'
emitter.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});

// Listener for 'exit' (runs once, then exits)
emitter.once('exit', (code = 0) => {
  console.log(`Exiting with code ${code}`);
  // If you actually want to terminate the process:
  // process.exit(code);
});

// Example emits
emitter.emit('greet', 'shreyansh');
emitter.emit('greet', 'vaibhav');

// Emit exit after a short delay so previous logs appear
setTimeout(() => {
  emitter.emit('exit', 0);
}, 500);
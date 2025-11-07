const os = require("os");
console.log(`Hello, ${os.userInfo().username}!`);       
console.log("Welcome to the Node.js world.");
console.log(`Your system has ${os.cpus().length} CPU cores.`);
console.log(`You are running on ${os.platform()} platform.`);
console.log(`Your home directory is located at: ${os.homedir()}`);
console.log(`Current system uptime is ${os.uptime()} seconds.`);
console.log("Enjoy coding with Node.js!");

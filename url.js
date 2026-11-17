
const { URL } = require("url");

const myUrl = new URL(
    "https://www.example.com:8080/products/mobile?brand=apple&price=50000#reviews"
);

console.log("Protocol:", myUrl.protocol);
console.log("Hostname:", myUrl.hostname);
console.log("Port:", myUrl.port);
console.log("Pathname:", myUrl.pathname);
console.log("Search:", myUrl.search);
console.log("Hash:", myUrl.hash);
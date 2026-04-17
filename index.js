// index.js
const siyuan = require("siyuan");

module.exports = class ExamplePlugin extends siyuan.Plugin {
    onload() {
        console.log("Hello World");
    }
};
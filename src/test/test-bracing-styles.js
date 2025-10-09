"use strict";
// Test file for bracing style extension
// This file will be used to test the different bracing styles
Object.defineProperty(exports, "__esModule", { value: true });
function testIfStatement() {
    if (true) {
        console.log("This is a test");
    }
    else {
        console.log("This is the else part");
    }
}
function testForLoop() {
    for (let i = 0; i < 10; i++) {
        console.log(i);
    }
}
function testWhileLoop() {
    while (true) {
        console.log("In a while loop");
        break;
    }
}
function testTryCatch() {
    try {
        throw new Error("Test error");
    }
    catch (e) {
        console.log(e);
    }
}
class TestClass {
    constructor() {
        console.log("Constructor called");
    }
    testMethod() {
        if (this) {
            console.log("Method called");
        }
    }
}
//# sourceMappingURL=test-bracing-styles.js.map
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const assert = __importStar(require("assert"));
const selectStyle_1 = require("../selectStyle");
// Mock the VSCode API for testing
suite('Bracing Style Extension Tests', () => {
    test('should return correct coding style enum values', () => {
        assert.strictEqual(selectStyle_1.CodingStyle.KnR, 'K&R (Kernighan & Ritchie style)');
        assert.strictEqual(selectStyle_1.CodingStyle.Allman, 'Allman style');
        assert.strictEqual(selectStyle_1.CodingStyle.Horstmann, 'Horstmann style');
        assert.strictEqual(selectStyle_1.CodingStyle.GNU, 'GNU style');
        assert.strictEqual(selectStyle_1.CodingStyle.Haskell, 'Haskell style');
        assert.strictEqual(selectStyle_1.CodingStyle.Lisp, 'Lisp style');
    });
    // Note: The selectCodingStyle function involves UI interaction and would require
    // VSCode extension host environment to properly test
    test('should have selectCodingStyle function', () => {
        assert.ok(typeof selectStyle_1.selectCodingStyle === 'function');
    });
});
//# sourceMappingURL=test-select-style.js.map
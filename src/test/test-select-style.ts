import * as assert from 'assert';
import { selectCodingStyle, CodingStyle } from '../selectStyle';

// Mock the VSCode API for testing
suite('Bracing Style Extension Tests', () => {
    test('should return correct coding style enum values', () => {
        assert.strictEqual(CodingStyle.KnR, 'K&R (Kernighan & Ritchie style)');
        assert.strictEqual(CodingStyle.Allman, 'Allman style');
        assert.strictEqual(CodingStyle.Horstmann, 'Horstmann style');
        assert.strictEqual(CodingStyle.GNU, 'GNU style');
        assert.strictEqual(CodingStyle.Haskell, 'Haskell style');
        assert.strictEqual(CodingStyle.Lisp, 'Lisp style');
    });

    // Note: The selectCodingStyle function involves UI interaction and would require
    // VSCode extension host environment to properly test
    test('should have selectCodingStyle function', () => {
        assert.ok(typeof selectCodingStyle === 'function');
    });
});
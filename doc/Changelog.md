# Changelog

## Version 1.1.0

### New Features

- Added support for multiple bracing styles (K&R, Allman, Horstmann, GNU, Haskell, Lisp)
- Implemented command to select bracing style (`get-the-brackets-out-of-here.selectStyle`)
- Created individual formatters for each bracing style
- Added bracing style handler to apply selected styles to documents
- Enhanced user interface with style selection quick pick

## Version 0.0.1

### Initial Release

- Initial release of the "Get-the-brackets-out-of-here" extension
- Basic functionality to add clear, inline labels to closing braces
- Support for identifying which opening brace corresponds to a closing brace
- Visual aid for deeply nested code structures
- Help for users to always know which block they're closing
- Support for various programming languages that use braces (JavaScript, TypeScript, C++, Java, etc.)
- Command to select bracing style
- Support for different bracing styles commonly used in programming

describe('index.js', () => {
  test('should log "Hello, world!" to console', () => {
    // Spy on console.log
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    
    // Require the module to execute it
    require('./index.js');
    
    // Assert that console.log was called with the expected message
    expect(consoleSpy).toHaveBeenCalledWith('Hello, world!');
    
    // Restore the original console.log
    consoleSpy.mockRestore();
  });
});
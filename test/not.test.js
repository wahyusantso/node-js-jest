test('string not', () => { 
    const value = "Wahyu Santoso";
    expect(value).not.toBe("Anto");
    expect(value).not.toEqual("Anto");
    expect(value).not.toMatch(/Anto/);//regex
 })

 test('number not', () => { 
    const value = 5 + 5;

    expect(value).not.toBe(8);
    expect(value).not.toBeGreaterThan(12);
    expect(value).not.toBeLessThan(5);
  })
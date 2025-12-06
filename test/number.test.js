test('Numbers test', () => { 
    const value = 4 + 4;

    expect(value).toBeGreaterThan(7); //nilai value lebih besar dari ekspektasi.
    expect(value).toBeGreaterThanOrEqual(7); //nilai value lebih besar atau sama dengan ekspektasi.

    expect(value).toBeLessThan(10); //nilai value lebih kecil dari ekspektasi.
    expect(value).toBeLessThanOrEqual(9); //nilai value lebih kecil atau sama dengan ekspektasi.

    expect(value).toBe(8);
 });
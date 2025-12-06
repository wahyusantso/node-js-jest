test('String test', () => { 
    const value = "Wahyu Santoso";

    expect(value).toBe("Wahyu Santoso");
    expect(value).toMatch(/anto/); //menambahkan regex, untuk memastikan terdapat kalimat ekspektasi pada value.
 });
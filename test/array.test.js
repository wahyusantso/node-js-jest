test('Array test', () => { 
    const names = ["Gita", "Hendra", "Rudi"];

    expect(names).toEqual(["Gita", "Hendra", "Rudi"]); //memastikan semua nilai sama dengan yang ada di array
    expect(names).toContain("Hendra"); //memastikan nilai expektasi terdapat pada array
 });

 test('Array object test', () => { 
    const person = [
        {
            name: "Farhan"
        },
        {
            name: "Stephen"
        }
    ];

    expect(person).toContainEqual({name: "Farhan"}); //memastikan terdapat salah satu object diarray
  });
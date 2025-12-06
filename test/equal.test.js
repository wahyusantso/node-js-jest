test('test toBe', () => { 
    const name = 'Fuad';
    const say = `Morning ${name}`;

    expect(say).toBe('Morning Fuad');
 });

 //toEqual banyak digunakan untuk test data objek
 test('test toEqual', () => { 
    let person = {id: 1};
    Object.assign(person, {name: "Wahyu"}); //tambah data ke object dengan assign.

    expect(person).toEqual({id: 1, name: 'Wahyu'});
  })
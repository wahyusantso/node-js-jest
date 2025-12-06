import { sayHelloAsync } from "../src/async";

test('test Async function', async () => {  //gunakan async pada closure agar expect mengetahui jika ada fungsi async
    const result = await sayHelloAsync('Rudi');
    expect(result).toBe('Hello Rudi');
 })

 test('test Async Matchers', async() => { 
    await expect(sayHelloAsync('Rudi')).resolves.toBe('Hello Rudi'); //memastikan hasil promise sesuai dengan expektasi
    await expect(sayHelloAsync()).rejects.toBe('Name is empty');
  })
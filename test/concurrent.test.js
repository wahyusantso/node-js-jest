import {sayHelloAsync} from '../src/async';

//gunakan concurrent pada test agar masih2 test berjalan secara async
test.concurrent('concurrent 1', async () => {
    await expect(sayHelloAsync('Eko')).resolves.toBe('Hello Eko');
});

test.concurrent('concurrent 2', async () => {
    await expect(sayHelloAsync('Eko')).resolves.toBe('Hello Eko');
});

test.concurrent('concurrent 3', async () => {
    await expect(sayHelloAsync('Eko')).resolves.toBe('Hello Eko');
});
import { sayHello } from "../src/sayHello"

test('sayHello success', () => {
    expect(sayHello('Ricard')).toBe('Hello Ricard');
});

//gunakan failing untuk membuat skenario test gagal
test.failing('sayHello Error', () => {
    sayHello(null);
})

//skenario dengan matcher
test('sayHello Error', () => {
    expect(() => sayHello(null)).toThrow();
})
import { sum } from "../src/sum";

//Gunakan beforeEach atau afterEeach jika ingin code di jalankan sebelum dan sesudah test.
//Gunakan beforeAll atau afterAll jika ingin code dijalankan hanya sekali dalam pengujian.

beforeAll(() => {
    console.info('Before all..');
})

afterAll(() => {
    console.info('After all..');
})

beforeEach(() => {
    console.info('code in before each, running before test...');
})

afterEach(() => {
    console.info('code in after each, running after test');
})

test('First Test', () => { 
    expect(sum(20, 20)).toBe(40);
    console.info('First test running...');
})

 test('Second Test', () => { 
    expect(sum(5, 5)).toBe(10);
    console.info('Second test running...');
  })
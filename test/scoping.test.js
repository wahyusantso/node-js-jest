beforeAll(() => console.info('Before All Outer'));
afterAll(() => console.info('After All Outer'));
beforeEach(() => console.info('Before Each Outer'));
afterEach(() => console.info('After Each Outer'));

test('Test Outer', () => { 
    console.info('Test Outer');
 });

//kode yang di dalam scope tidak akan dijalankan di luar scope.
//kode di luar scope bisa digunakan atau dijalankan di dalam scope 
describe('Inner', () => { //grouping test
    beforeEach(() => console.info('Before Each Inner'));
    afterEach(() => console.info('After Each Inner'));

    test('Test Inner', () => console.info('Test Inner'))
});
import { sumAll } from '../src/sum';


//gunakan object jika parameter yang digunakan sangat banyak, agar tidak bingung.
const table = [
    {
        numbers: [20, 20, 20],
        expected: 60
    },
    {
        numbers: [20, 20, 10],
        expected: 50
    },
    {
        numbers: [20, 20, 20, 20],
        expected: 80
    }
];

//gunakan each function jika unit test yang dibuat terdapat persamaan kode test namun hanya berbeda data dan hasil expected.
//destructuring object untuk diparameter
test.each(table)("test sumAll($numbers) should result $expected", ({numbers, expected}) => {
    expect(sumAll(numbers)).toBe(expected);
});
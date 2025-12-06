import { sumAll } from '../src/sum';

const table = [
    [
        [20, 20, 10], 50
    ],
    [
        [20, 20, 10, 20], 70
    ],
    [
        [20, 20, 10, 30], 80
    ],
];

//gunakan each function jika unit test yang dibuat terdapat persamaan kode test namun hanya berbeda data dan hasil expected.
test.each(table)("test sumAll (%s) should result %i", (numbers, expected) => {
    expect(sumAll(numbers)).toBe(expected);
});
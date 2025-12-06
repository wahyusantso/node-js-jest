import { sum, sumAll } from "../src/sum"

test('sum function 1', () => { 
    const result = sum(5, 1);
    expect(result).toBe(6);
 });

 test('sum function 2', () => { 
    const result = sum(1, 1);
    expect(result).toBe(2);
 });

 test('sum function 3', () => { 
    const result = sum(4, 1);
    expect(result).toBe(5);
 });

test('Test sum All', () => { 
   expect(sumAll([2, 1, 3, 5])).toBe(11);
 })
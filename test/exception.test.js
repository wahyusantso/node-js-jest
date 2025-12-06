import { callMe, MyException } from "../src/exception";

test('Test Exception Matcher', () => {
    //untuk pengujian harus menggunakan callback agar exception tidak langsung terpanggil. 
    expect(() => callMe('Wahyu')).toThrow(); //memastikan exception terpanggil.
    expect(() => callMe('Wahyu')).toThrow(MyException); //memastikan exception yang dipanggil 'MyException'.
    expect(() => callMe('Wahyu')).toThrow('Ups Whats happens'); //memastikan pesan exception sesuai.
});

test('Test not matcher', () => { 
    expect(callMe("Eko")).toBe("Ok")
 })
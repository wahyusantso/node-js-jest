import { calculate, calculateAndReturn } from "../src/sum";

test('Test calculate', () => {
    const callback = jest.fn(); //function tiruan

    calculate([20, 20, 20], callback);
    calculate([20, 20, 50], callback);

    console.info(callback.mock.calls); //melihat data yang ada di function tiruan (mock function)
    expect(callback.mock.calls.length).toBe(2); //ekspektasi kalau fungsi mock di panggil sebanyak 2x
    expect(callback.mock.calls[0][0]).toBe(60); //ekspektasi kalau hasil data yang dipanggil pertama bernilai 60
    expect(callback.mock.calls[1][0]).toBe(90); //ekspektasi kalau hasil data yang dipanggil kedua bernilai 90
});

test('Test calculate without mock function', () => {
    /*
    jika kita menjalankan test calculate tanpa mock function, kita tidak akan tahu jika ada error di fungsi calculate.
    fungsi loging tetap akan success jika di test, walaupun fungsi callback yang didalam calculate tidak dijalankan
     */
    const logging = (total) => {
        console.info(total);
    }

    calculate([10, 10, 10], logging);
});

test('Test mock return value', () => {
    const callback = jest.fn();

    //berapapun nilai yang kita kirim ke fungsi calculate. nilai mock function tetap berdasarkan nilai mockReturnValueOnce
    callback.mockReturnValueOnce(40);
    callback.mockReturnValueOnce(80);

    console.info(callback.mock.calls);

    expect(calculateAndReturn([10, 10, 10], callback)).toBe(40);
    expect(calculateAndReturn([10, 10, 10], callback)).toBe(80);

    expect(callback.mock.results[0].value).toBe(40);
    expect(callback.mock.results[1].value).toBe(80);

    console.info(callback.mock.calls);

});

test('Test mock implementation', () => {
    const callback = jest.fn();

    //mementukan atau memanipulasi return value mock function
    callback.mockImplementation((total) => {
        return total * 2;
    });

    expect(calculateAndReturn([10, 10, 10], callback)).toBe(60);
    expect(calculateAndReturn([10, 10, 10, 10, 10], callback)).toBe(100);

    expect(callback.mock.results[0].value).toBe(60);
    expect(callback.mock.results[1].value).toBe(100);
});
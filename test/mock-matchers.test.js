import { calculate } from '../src/sum';

test('Test mock matchers', () => {
    const callback = jest.fn();

    calculate([10, 10, 10, 10], callback);
    calculate([10, 10, 10, 10, 20], callback);

    expect(callback).toHaveBeenCalled(); //memastikan mock pernah di panggil
    expect(callback).toHaveBeenCalledTimes(2); // mock pernah dipanggil sebanyak 2x
    expect(callback).toHaveBeenCalledWith(40); // mock pernah dipanggil dengan parameter 40
    expect(callback).toHaveBeenCalledWith(60); // mock pernah dipanggil dengan parameter 60
});
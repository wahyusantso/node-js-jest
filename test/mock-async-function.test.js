import { getBalance } from "../src/async";

test('Mock async function', async () => {
    const form = jest.fn();
    form.mockResolvedValueOnce(1000); //promise
    await expect(getBalance('Ricard', form)).resolves.toEqual({
        name: 'Ricard',
        balance: 1000
    });

    expect(form.mock.calls.length).toBe(1);
    await expect(form.mock.results[0].value).resolves.toBe(1000); //menggunakan resolves karena return berupa promise
});

//skenario error
test.failing('Mock async function rejected', async () => {
    const form = jest.fn();
    form.mockRejectedValueOnce(new Error('Ups error.'));
    await expect(getBalance('Ricard', form));
});
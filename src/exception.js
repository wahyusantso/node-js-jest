export class MyException extends Error {

}

export const callMe = (name) => {
    if (name === 'Wahyu') {
        throw new MyException('Ups Whats happens');
    } else {
        return 'Ok';
    }
};
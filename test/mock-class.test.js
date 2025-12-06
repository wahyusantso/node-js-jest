import { UserRepository } from "../src/user-repository";
import { UserService } from "../src/user-service";

jest.mock('../src/user-repository.js');

const repository = new UserRepository(); //class ini sudah di mock
const service = new UserService(repository);

test('Test mock user save', () => {
    const user = {
        id: 1,
        name: 'Ricard'
    }

    service.save(user); //save user
    expect(repository.save).toHaveBeenCalled(); //memastikan fungsi save di class reposioty di panggil
    expect(repository.save).toHaveBeenCalledWith(user);
});

test('Test mock findById', () => {
    const user = {
        id: 1,
        name: 'Ricard'
    }

    repository.findById.mockReturnValueOnce(user);

    expect(service.findById(1)).toEqual(user);
    expect(repository.findById).toHaveBeenCalled();
    expect(repository.findById).toHaveBeenCalledWith(1);
});

test('Test mock findAll', () => {
    const users = [
        {
            id: 1,
            name: 'Ricard'
        },
        {
            id: 2,
            name: 'Esaf'
        },
    ];

    repository.findAll.mockReturnValueOnce(users);

    expect(service.findAll()).toEqual(users);
    expect(repository.findAll).toHaveBeenCalled();
});
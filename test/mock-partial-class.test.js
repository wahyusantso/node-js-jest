import { UserRepository } from "../src/user-repository";
import { UserService } from "../src/user-service";

const repository = new UserRepository;
const service = new UserService(repository)

test('Test mock partial class findById', () => {
    const user = {
        id: 1,
        name: 'Helio'
    };

    const findIdMock = jest.spyOn(repository, 'findById'); //partial mock, hanya fungsi findById yang di mock
    findIdMock.mockReturnValueOnce(user);

    expect(service.findById(1)).toEqual(user);
    expect(repository.findById).toHaveBeenCalled();
    expect(repository.findById).toHaveBeenCalledWith(1);
});

//memastikan fungsi findAll tidak ter mock, karena yang di mock hanya class findById
test.failing('Test mock class findAll', () => {
    service.findAll();
});
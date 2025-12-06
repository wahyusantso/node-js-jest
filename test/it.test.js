import { sumAll} from '../src/sum';

describe('when call sumAll()', () => { 
    it('should get 60 with parameter [20, 20, 20]', () => { //alias function test()
        expect(sumAll([20, 20, 20])).toBe(60)
    });
});
import { getAllProducts, getProductById } from "../src/database";
import { ProductService } from "../src/product-services";

//melakukan mock sebagian module(partial). menentukan function mana yang akan di mock.
jest.mock('../src/database.js', () => {
    const originalModule = jest.requireActual('../src/database.js');

    return {
        __esModule: true,  //dapat digunakan di javascript module
        ...originalModule,
        getAllProducts: jest.fn() // function yang dimock
    }
});

//Test error dengan failing, karene getProductById tidak di mock
test.failing('Test mock modules getProductById', () => {
    ProductService.findById(1);
});

test('Test mock modules getAllProduct', () => {
    const products = [
        {
            id: 1,
            name: 'Product 1'   
        },
        {
            id: 2,
            name: 'Product 2'   
        }
    ];

    getAllProducts.mockImplementation(() => {
        return products;
    });

    expect(ProductService.findAll()).toEqual(products);
});
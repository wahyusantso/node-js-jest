import { getAllProducts, getProductById } from "../src/database";
import { ProductService } from "../src/product-services";

jest.mock('../src/database.js'); //sebelum membuat test, wajib medeklarasikan mock module

test('Test mock modules getProductById', () => {
    getProductById.mockImplementation((id) => { //membuat asumsi return data dari database
        return {
            id: id,
            name: 'This data mock'
        }
    });

    const product = ProductService.findById(1);

    expect(product).toEqual({
        id: 1,
        name: 'This data mock'
    });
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
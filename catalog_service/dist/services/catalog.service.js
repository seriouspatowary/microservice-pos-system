export class CatalogService {
    constructor(repository) {
        this._repository = repository;
    }
    async createProduct(input) {
        return {
            id: 1,
            name: 'Sample Product',
            description: 'This is a sample product',
            price: 100,
            stock: 10
        };
    }
    updateProduct(input) {
    }
    getProducts(limit, offset) {
    }
    getProduct(id) {
    }
    deleteProduct(id) {
    }
}

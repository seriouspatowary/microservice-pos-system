export class MockCatalogRepository {
    create(data) {
        const mockProduct = {
            id: 123,
            ...data,
        };
        return Promise.resolve(mockProduct);
    }
    update(data) {
        return Promise.resolve(data);
    }
    delete(id) {
        return Promise.resolve(id);
    }
    find() {
        return Promise.resolve([]);
    }
    findOne(id) {
        return Promise.resolve({ id });
    }
}

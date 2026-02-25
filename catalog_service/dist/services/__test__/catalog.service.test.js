/// <reference types="jest" />
import { MockCatalogRepository } from "../../repository/mockCatalog.repository.js";
import { CatalogService } from "../catalog.service.js";
describe("catalogService", () => {
    let repository;
    beforeEach(() => {
        repository = new MockCatalogRepository();
    });
    afterEach(() => {
        repository = {};
    });
    describe("createProduct", () => {
        test("should create a product", async () => {
            const service = new CatalogService(repository);
            const result = await service.createProduct({});
            expect(result).toMatchObject({
                id: expect.any(Number),
                name: expect.any(String),
                description: expect.any(String),
                price: expect.any(Number),
                stock: expect.any(Number)
            });
        });
        test("should throw error with product already exists", async () => {
        });
    });
});

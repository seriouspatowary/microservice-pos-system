import type { Product } from "../models/product.model.js";
export interface ICatalogRepository {
    create(data: Product): Promise<Product>;
    update(data: Product): Promise<Product>;
    delete(id: any): Promise<void>;
    find(): Promise<Product[]>;
    findOne(id: number): Promise<Product>;
}
//# sourceMappingURL=catalogRepository.d.ts.map
import type { ICatalogRepository } from "../interface/catalogRepository.js";
import type { Product } from "../models/product.model.js";
export declare class CatalogRepository implements ICatalogRepository {
    create(data: Product): Promise<Product>;
    update(data: Product): Promise<Product>;
    delete(id: any): Promise<void>;
    find(): Promise<Product[]>;
    findOne(id: number): Promise<Product>;
}
//# sourceMappingURL=catalog.repository.d.ts.map
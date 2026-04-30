import { randomUUID } from "node:crypto";
export class DatabaseMemory{
    #products = new Map();

    list(product){
        this.#products.values();
    }

    create(product){
        const id = crypto.randomUUID();
        this.#products.set(id, product);
    }

    update(id, product){
        this.#products.push(product);
    }
}
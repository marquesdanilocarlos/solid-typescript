import Cliente from "../entities/Cliente";
import ClienteRepository from "./ClienteRepository";

export default class InMemoryRepository implements ClienteRepository{
    private db: Cliente[];

    constructor() {
        this.db = [];
    }

    adicionaCliente(cliente: Cliente) {
        this.db.push(cliente);
    }
    listaClientes() {
        return this.db;
    }
}

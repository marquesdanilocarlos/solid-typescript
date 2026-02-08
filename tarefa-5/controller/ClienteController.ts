import Cliente from "../entities/Cliente";
import ClienteRepository from "../repositories/ClienteRepository";

export default class ClienteController {
    constructor(private repository: ClienteRepository) {}

    adicionaCliente(cliente: Cliente) {
        this.repository.adicionaCliente(cliente);
    }
    listaClientes() {
        return this.repository.listaClientes();
    }
}
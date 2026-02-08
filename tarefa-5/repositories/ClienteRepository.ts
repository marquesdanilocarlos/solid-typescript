import Cliente from "../entities/Cliente";

export default interface ClienteRepository {
    adicionaCliente(cliente: Cliente): void;
    listaClientes(): Cliente[];
}
import Colaborador from "./Colaborador";
import CalculaSalario from "./CalculaSalario";

export default class Pagamento {

    constructor(private calculaSalario: CalculaSalario) {}

    pagar(colaborador: Colaborador) {
        colaborador.saldo = this.calculaSalario.calcular(colaborador.cargo);
    }
}
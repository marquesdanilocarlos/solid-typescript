import Colaborador from "./Colaborador";
import CalculaSalario from "./CalculaSalario";

export default class GerarRelatorio {

    constructor(
        private _colaboradores: Colaborador[] = [],
        private _calculaSalario: CalculaSalario
    ) {}

    gerarJSON() {
        let relatorio = this._colaboradores.map((colaborador) => {
            return ({
                nome: colaborador.nome,
                cargo: colaborador.cargo,
                salario: this._calculaSalario.calcular(colaborador.cargo),
            })
        })
        return JSON.stringify(relatorio)
    };
}
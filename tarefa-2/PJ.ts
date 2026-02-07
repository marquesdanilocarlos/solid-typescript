import Contrato from "./Contrato";

export default class PJ extends Contrato {
    constructor(_ganhoPorHora: number = 30, _cargaHorariaDiaria: number = 6) {
        super(_ganhoPorHora, _cargaHorariaDiaria)
        this._titulo = 'PJ'
    }

    calcularSalarioMensal(): number {
        return this.ganhoPorHora * this.cargaHorariaDiaria
    }
}
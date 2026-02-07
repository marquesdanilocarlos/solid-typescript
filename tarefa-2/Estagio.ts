import Contrato from "./Contrato";

export default class Estagio extends Contrato {
    constructor(_ganhoPorHora: number = 16, _cargaHorariaDiaria: number = 4) {
        super(_ganhoPorHora, _cargaHorariaDiaria)
        this._titulo = 'Estagiário'
    }

    calcularSalarioMensal(): number {
        return this.ganhoPorHora * this.cargaHorariaDiaria
    }
}
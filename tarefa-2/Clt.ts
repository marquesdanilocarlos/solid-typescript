import Contrato from "./Contrato";

export default class Clt extends Contrato{

    constructor(_ganhoPorHora: number = 24, _cargaHorariaDiaria: number = 8) {
        super(_ganhoPorHora, _cargaHorariaDiaria)
        this._titulo = 'CLT'
    }

    calcularSalarioMensal(): number {
        return this.ganhoPorHora * this.cargaHorariaDiaria
    }

}
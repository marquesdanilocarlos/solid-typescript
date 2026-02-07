import Contrato from "./Contrato";

export default class Clt implements Contrato{
    private readonly _titulo = 'CLT';

    constructor(private _ganhoPorHora: number = 24, private _cargaHorariaDiaria: number = 8) {
    }

    get ganhoPorHora(): number {
        return this._ganhoPorHora;
    }

    get cargaHorariaDiaria(): number {
        return this._cargaHorariaDiaria;
    }


    get titulo(): string {
        return this._titulo;
    }

    calcularSalarioMensal(): number {
        return this._ganhoPorHora * this._cargaHorariaDiaria
    }

}
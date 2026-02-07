import Contrato from "./Contrato";

export default class PJ implements Contrato {
    private readonly _titulo = 'PJ';

    constructor(private _ganhoPorHora: number = 26, private _cargaHorariaDiaria: number = 6) {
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
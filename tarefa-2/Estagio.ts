import Contrato from "./Contrato";

export default class Estagio implements Contrato{
    private readonly _titulo = 'Estágio';

    constructor(private _ganhoPorHora: number = 14, private _cargaHorariaDiaria: number = 4) {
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
export default abstract class Contrato {
    protected _titulo: string
    private _ganhoPorHora: number
    private _cargaHorariaDiaria: number

    constructor(_ganhoPorHora: number, _cargaHorariaDiaria: number) {
        this._ganhoPorHora = _ganhoPorHora
        this._cargaHorariaDiaria = _cargaHorariaDiaria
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

    abstract calcularSalarioMensal(): number;
}
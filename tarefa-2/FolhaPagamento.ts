import Contrato from "./Contrato";

export default class FolhaDePagamento {
        private readonly _mesComercial = 20;

        constructor(private readonly _contrato: Contrato) {
        }

        calcularSalarioMensal(): number {
            return this._contrato.calcularSalarioMensal() * this._mesComercial
        }

        private _getMesComercial(): number {
            return this._mesComercial;
        }
    }
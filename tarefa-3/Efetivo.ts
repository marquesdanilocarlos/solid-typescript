import Funcionario from "./Funcionario";

export default interface Efetivo extends Funcionario {
    salario: number;

    calculaSalarioLiquido(): number;
    calculaParticipacaoDeLucros(lucro: number): number;
}
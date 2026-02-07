import Efetivo from "./Efetivo";
import Voluntario from "./Voluntario";

class FuncionarioEfetivo implements Efetivo {


    constructor(public nome: string, public cargaHoraria: number, public salario: number) {
        this.nome = nome;
        this.cargaHoraria = cargaHoraria;
        this.salario = salario;
    }

    trabalha(): void {
        console.log(`Me chamo ${this.nome} e eu trabalho ${this.cargaHoraria} horas por semana`);
    }

    calculaSalarioLiquido(): number {
        const TAXA_DESCONTO = 0.2;
        const desconto = this.salario * TAXA_DESCONTO;
        return this.salario - desconto;
    }
    calculaParticipacaoDeLucros(lucro: number): number {
        return lucro * this.salario;
    }
}

class FuncionarioVoluntario implements Voluntario {

    constructor(public nome: string, public cargaHoraria: number, public orientador: Efetivo) {

    }

    escreveRelatorio(): void {
        console.log(`Me chamo ${this.nome} e eu escrevo relatórios para o meu orientador ${this.orientador.nome}`);
    }

    trabalha(): void {
        console.log(`Me chamo ${this.nome} e eu pesquiso ${this.cargaHoraria} horas por semana para cumprir na minha graduação`);
    }

    calculaParticipacaoDeLucros(lucro: number): number {
        throw new Error("Funcionário voluntário não tem participação de lucros");
    }

    calculaSalarioLiquido(): number {
        throw new Error("Funcionário voluntário não tem salário");
    }
}

//Efetivo
const funcionarioEfetivo: Efetivo = new FuncionarioEfetivo("João", 40, 2400);
funcionarioEfetivo.trabalha()
console.log("nome:", funcionarioEfetivo.nome);
console.log("salário bruto:", funcionarioEfetivo.salario);
console.log("salário líquido:", funcionarioEfetivo.calculaSalarioLiquido());
console.log("salário com PL:", funcionarioEfetivo.calculaParticipacaoDeLucros(2.5), "\n");

//Voluntário
const funcionarioVoluntario: Voluntario = new FuncionarioVoluntario("Enzo", 20, funcionarioEfetivo);
funcionarioVoluntario.trabalha()
funcionarioVoluntario.escreveRelatorio()
console.log("nome:", funcionarioVoluntario.nome);
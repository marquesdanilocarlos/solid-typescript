import Clt from "./Clt"
import Estagio from "./Estagio"
import FolhaDePagamento from "./FolhaPagamento"
import PJ from "./PJ";

const funcionarioClt = new Clt()
const funcionarioEstagiario = new Estagio()
const funcionarioPJ = new PJ()

const folhaPagamentoClt = new FolhaDePagamento(funcionarioClt)
const salarioMensalClt = folhaPagamentoClt.calcularSalarioMensal()

const folhaPagamentoEstagiario = new FolhaDePagamento(funcionarioEstagiario)
const salarioMensalEstagiario = folhaPagamentoEstagiario.calcularSalarioMensal()

const folhaPagamentoPJ = new FolhaDePagamento(funcionarioPJ)
const salarioMensalPJ = folhaPagamentoPJ.calcularSalarioMensal()

console.log(`Sou ${funcionarioClt.titulo} e meu salário líquido mensal é R$ ${(salarioMensalClt)}`)
console.log(`Sou ${funcionarioEstagiario.titulo} e meu salário líquido mensal é R$ ${(salarioMensalEstagiario)}`)
console.log(`Sou ${funcionarioPJ.titulo} e meu salário líquido mensal é R$ ${(salarioMensalPJ)}`)
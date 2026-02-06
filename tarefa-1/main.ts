import Colaborador from "./Colaborador";
import QuadroColaboradores from "./QuadroColaboradores";
import { Cargos } from "./enum/cargos";
import GerarRelatorio from "./GerarRelarorio";
import CalculaSalario from "./CalculaSalario";
import Pagamento from "./Pagamento";

const quadroColaboradores = new QuadroColaboradores();


const colaborador1 = new Colaborador("José", Cargos.Estagiario);
const colaborador2 = new Colaborador("Maria", Cargos.Junior);
const colaborador3 = new Colaborador("João", Cargos.Pleno);

quadroColaboradores.contratarColaborador(colaborador1);
quadroColaboradores.contratarColaborador(colaborador2);
quadroColaboradores.contratarColaborador(colaborador3);

const calculadoraSalario = new CalculaSalario();
const geradorRelatorio = new GerarRelatorio(quadroColaboradores.colaboradores, calculadoraSalario);
console.log(geradorRelatorio.gerarJSON());

console.log(colaborador1);
const pagamento = new Pagamento(calculadoraSalario)
pagamento.pagar(colaborador1);
console.log(colaborador1);
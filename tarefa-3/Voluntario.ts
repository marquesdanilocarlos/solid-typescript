import Funcionario from "./Funcionario";

export default interface Voluntario extends Funcionario {
    escreveRelatorio(): void;
}
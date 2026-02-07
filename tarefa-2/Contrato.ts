export default interface Contrato {
 ganhoPorHora: number;
 cargaHorariaDiaria: number;
 titulo: string;

 calcularSalarioMensal(): number;
}
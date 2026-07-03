import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from "typeorm";
import { Constelacao } from "../../../constelacoes/typeorm/entities/Constelacao";

@Entity("estrelas")
export class Estrela {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 100 })
  nome!: string;

  @Column({ type: "varchar", length: 50 })
  cor!: string;

  @Column({ name: "magnitude_aparente", type: "double precision" })
  magnitudeAparente!: number;

  @Column({ name: "distancia_anos_luz", type: "double precision" })
  distanciaAnosLuz!: number;

  @Column({ name: "tipo_espectral", type: "varchar", length: 30 })
  tipoEspectral!: string;

  @Column({ name: "brilho_relativo", type: "double precision" })
  brilhoRelativo!: number;

  @CreateDateColumn({ name: "created_at", type: "timestamp with time zone" })
  created_at!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamp with time zone" })
  updated_at!: Date;

  @Column({ name: "constelacao_id", type: "uuid" })
  constelacao_id!: string;

  @ManyToOne(() => Constelacao, (constelacao) => constelacao.estrelas, {
    onDelete: "RESTRICT"
  })
  @JoinColumn({ name: "constelacao_id" })
  constelacao!: Constelacao;
}

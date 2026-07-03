import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Estrela } from "../../../estrelas/typeorm/entities/Estrela";

@Entity("constelacoes")
export class Constelacao {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 100 })
  nome!: string;

  @Column({ type: "varchar", length: 10 })
  abreviacao!: string;

  @Column({ type: "varchar", length: 30 })
  hemisferio!: string;

  @Column({ type: "double precision" })
  area!: number;

  @Column({ type: "text" })
  significado!: string;

  @Column({ name: "visivel_no_brasil", type: "boolean" })
  visivelNoBrasil!: boolean;

  @Column({ name: "melhor_epoca_visibilidade", type: "varchar", length: 50 })
  melhorEpocaVisibilidade!: string;

  @CreateDateColumn({ name: "created_at", type: "timestamp with time zone" })
  created_at!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamp with time zone" })
  updated_at!: Date;

  @OneToMany(() => Estrela, (estrela) => estrela.constelacao)
  estrelas!: Estrela[];
}

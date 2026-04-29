import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateConstelacoesAndEstrelas1745123400000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "constelacoes",
        columns: [
          {
            name: "id",
            type: "serial",
            isPrimary: true
          },
          {
            name: "nome",
            type: "varchar",
            length: "100",
            isNullable: false
          },
          {
            name: "abreviacao",
            type: "varchar",
            length: "10",
            isNullable: false
          },
          {
            name: "hemisferio",
            type: "varchar",
            length: "30",
            isNullable: false
          },
          {
            name: "area",
            type: "double precision",
            isNullable: false
          },
          {
            name: "significado",
            type: "text",
            isNullable: false
          },
          {
            name: "visivel_no_brasil",
            type: "boolean",
            isNullable: false
          },
          {
            name: "melhor_epoca_visibilidade",
            type: "varchar",
            length: "50",
            isNullable: false
          },
          {
            name: "created_at",
            type: "timestamp with time zone",
            default: "now()",
            isNullable: false
          },
          {
            name: "updated_at",
            type: "timestamp with time zone",
            default: "now()",
            isNullable: false
          }
        ]
      }),
      true
    );

    await queryRunner.createTable(
      new Table({
        name: "estrelas",
        columns: [
          {
            name: "id",
            type: "serial",
            isPrimary: true
          },
          {
            name: "nome",
            type: "varchar",
            length: "100",
            isNullable: false
          },
          {
            name: "cor",
            type: "varchar",
            length: "50",
            isNullable: false
          },
          {
            name: "magnitude_aparente",
            type: "double precision",
            isNullable: false
          },
          {
            name: "distancia_anos_luz",
            type: "double precision",
            isNullable: false
          },
          {
            name: "tipo_espectral",
            type: "varchar",
            length: "30",
            isNullable: false
          },
          {
            name: "brilho_relativo",
            type: "double precision",
            isNullable: false
          },
          {
            name: "created_at",
            type: "timestamp with time zone",
            default: "now()",
            isNullable: false
          },
          {
            name: "updated_at",
            type: "timestamp with time zone",
            default: "now()",
            isNullable: false
          },
          {
            name: "constelacao_id",
            type: "integer",
            isNullable: false
          }
        ]
      }),
      true
    );

    await queryRunner.createForeignKey(
      "estrelas",
      new TableForeignKey({
        columnNames: ["constelacao_id"],
        referencedTableName: "constelacoes",
        referencedColumnNames: ["id"],
        onDelete: "RESTRICT",
        onUpdate: "CASCADE"
      })
    );

    await queryRunner.query(`
      COMMENT ON TABLE constelacoes IS 'Armazena as constelações astronômicas cadastradas no sistema, representando o lado 1 da relação com estrelas.';
      COMMENT ON COLUMN constelacoes.id IS 'Identificador numérico único de cada constelação cadastrada.';
      COMMENT ON COLUMN constelacoes.nome IS 'Nome da constelação astronômica.';
      COMMENT ON COLUMN constelacoes.abreviacao IS 'Abreviação oficial ou sigla usada para identificar a constelação.';
      COMMENT ON COLUMN constelacoes.hemisferio IS 'Hemisfério celeste em que a constelação é mais associada ou observada.';
      COMMENT ON COLUMN constelacoes.area IS 'Área aproximada da constelação no céu, em graus quadrados.';
      COMMENT ON COLUMN constelacoes.significado IS 'Descrição resumida do significado histórico, cultural ou mitológico da constelação.';
      COMMENT ON COLUMN constelacoes.visivel_no_brasil IS 'Indica se a constelação pode ser observada a partir do território brasileiro em alguma época do ano.';
      COMMENT ON COLUMN constelacoes.melhor_epoca_visibilidade IS 'Período ou época do ano em que a constelação apresenta melhor visibilidade.';
      COMMENT ON COLUMN constelacoes.created_at IS 'Data e hora de criação do registro da constelação.';
      COMMENT ON COLUMN constelacoes.updated_at IS 'Data e hora da última atualização do registro da constelação.';
    `);

    await queryRunner.query(`
      COMMENT ON TABLE estrelas IS 'Armazena as estrelas cadastradas no sistema, cada uma vinculada a uma única constelação.';
      COMMENT ON COLUMN estrelas.id IS 'Identificador numérico único de cada estrela cadastrada.';
      COMMENT ON COLUMN estrelas.nome IS 'Nome da estrela.';
      COMMENT ON COLUMN estrelas.cor IS 'Cor predominante observada da estrela.';
      COMMENT ON COLUMN estrelas.magnitude_aparente IS 'Valor da magnitude aparente da estrela, usado para representar seu brilho visto da Terra.';
      COMMENT ON COLUMN estrelas.distancia_anos_luz IS 'Distância aproximada da estrela em anos-luz.';
      COMMENT ON COLUMN estrelas.tipo_espectral IS 'Classificação espectral da estrela.';
      COMMENT ON COLUMN estrelas.brilho_relativo IS 'Valor numérico de brilho relativo usado para comparação entre estrelas cadastradas.';
      COMMENT ON COLUMN estrelas.created_at IS 'Data e hora de criação do registro da estrela.';
      COMMENT ON COLUMN estrelas.updated_at IS 'Data e hora da última atualização do registro da estrela.';
      COMMENT ON COLUMN estrelas.constelacao_id IS 'Identificador da constelação à qual a estrela pertence.';
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable("estrelas");
    const foreignKey = table?.foreignKeys.find((item) => item.columnNames.includes("constelacao_id"));

    if (foreignKey) {
      await queryRunner.dropForeignKey("estrelas", foreignKey);
    }

    await queryRunner.dropTable("estrelas");
    await queryRunner.dropTable("constelacoes");
  }
}

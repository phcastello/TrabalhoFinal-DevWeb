import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateConstelacoesAndEstrelas1745123400000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto"`);

    await queryRunner.createTable(
      new Table({
        name: "constelacoes",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            default: "gen_random_uuid()"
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
            type: "uuid",
            isPrimary: true,
            default: "gen_random_uuid()"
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
            type: "uuid",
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

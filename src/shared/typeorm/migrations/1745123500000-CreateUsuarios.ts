import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateUsuarios1745123500000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto"`);

    await queryRunner.createTable(
      new Table({
        name: "usuarios",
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
            name: "email",
            type: "varchar",
            length: "150",
            isNullable: false,
            isUnique: true
          },
          {
            name: "senha",
            type: "varchar",
            length: "120",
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
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("usuarios");
  }
}

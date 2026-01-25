import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateBranchTable1700000000002 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'branches',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'company_id',
            type: 'int',
          },
          {
            name: 'branch_code',
            type: 'varchar',
            length: '50',
          },
          {
            name: 'branch_name',
            type: 'varchar',
            length: '255',
          },
          {
            name: 'muni_city',
            type: 'varchar',
            length: '100',
            isNullable: true,
          },
          {
            name: 'province',
            type: 'varchar',
            length: '100',
            isNullable: true,
          },
          {
            name: 'zipcode',
            type: 'varchar',
            length: '10',
            isNullable: true,
          },
          {
            name: 'email_add',
            type: 'varchar',
            length: '255',
            isNullable: true,
          },
          {
            name: 'telephone',
            type: 'varchar',
            length: '20',
            isNullable: true,
          },
          {
            name: 'cellphone',
            type: 'varchar',
            length: '20',
            isNullable: true,
          },
          {
            name: 'date_establishment',
            type: 'date',
            isNullable: true,
          },
          {
            name: 'is_main',
            type: 'boolean',
            default: false,
          },
          {
            name: 'status',
            type: 'enum',
            enum: ['Active', 'Inactive'], // raw enum values
            default: "'Active'",
          },
          {
            name: 'created_by',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_by',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            isNullable: true,
            onUpdate: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'deleted_by',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'deleted_at',
            type: 'timestamp',
            isNullable: true,
          },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'branches',
      new TableForeignKey({
        columnNames: ['company_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'companies',
        onDelete: 'CASCADE',
        name: 'FK_BRANCHES_COMPANY',
      }),
    );

    await queryRunner.createIndex(
      'branches',
      new TableIndex({
        name: 'IDX_BRANCHES_COMPANY_ID',
        columnNames: ['company_id'],
      }),
    );

    await queryRunner.createIndex(
      'branches',
      new TableIndex({
        name: 'IDX_BRANCHES_CODE',
        columnNames: ['branch_code'],
        isUnique: true,
      }),
    );

    await queryRunner.createIndex(
      'branches',
      new TableIndex({
        name: 'IDX_BRANCHES_IS_MAIN',
        columnNames: ['is_main'],
      }),
    );

    await queryRunner.createIndex(
      'branches',
      new TableIndex({
        name: 'IDX_BRANCHES_DELETED_AT',
        columnNames: ['deleted_at'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('branches');
  }
}

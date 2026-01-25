import { MigrationInterface, QueryRunner, TableForeignKey } from 'typeorm';

export class AddAuditForeignKeys1700000000004 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add foreign keys for audit fields referencing users table

    // Companies audit FKs
    await queryRunner.createForeignKey(
      'companies',
      new TableForeignKey({
        columnNames: ['created_by'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'SET NULL',
        name: 'FK_COMPANIES_CREATED_BY',
      }),
    );

    await queryRunner.createForeignKey(
      'companies',
      new TableForeignKey({
        columnNames: ['updated_by'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'SET NULL',
        name: 'FK_COMPANIES_UPDATED_BY',
      }),
    );

    await queryRunner.createForeignKey(
      'companies',
      new TableForeignKey({
        columnNames: ['deleted_by'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'SET NULL',
        name: 'FK_COMPANIES_DELETED_BY',
      }),
    );

    // Branches audit FKs
    await queryRunner.createForeignKey(
      'branches',
      new TableForeignKey({
        columnNames: ['created_by'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'SET NULL',
        name: 'FK_BRANCHES_CREATED_BY',
      }),
    );

    await queryRunner.createForeignKey(
      'branches',
      new TableForeignKey({
        columnNames: ['updated_by'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'SET NULL',
        name: 'FK_BRANCHES_UPDATED_BY',
      }),
    );

    await queryRunner.createForeignKey(
      'branches',
      new TableForeignKey({
        columnNames: ['deleted_by'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'SET NULL',
        name: 'FK_BRANCHES_DELETED_BY',
      }),
    );

    // Users audit FKs (self-referencing)
    await queryRunner.createForeignKey(
      'users',
      new TableForeignKey({
        columnNames: ['created_by'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'SET NULL',
        name: 'FK_USERS_CREATED_BY',
      }),
    );

    await queryRunner.createForeignKey(
      'users',
      new TableForeignKey({
        columnNames: ['updated_by'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'SET NULL',
        name: 'FK_USERS_UPDATED_BY',
      }),
    );

    await queryRunner.createForeignKey(
      'users',
      new TableForeignKey({
        columnNames: ['deleted_by'],
        referencedColumnNames: ['id'],
        referencedTableName: 'users',
        onDelete: 'SET NULL',
        name: 'FK_USERS_DELETED_BY',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign keys in reverse order
    await queryRunner.dropForeignKey('users', 'FK_USERS_DELETED_BY');
    await queryRunner.dropForeignKey('users', 'FK_USERS_UPDATED_BY');
    await queryRunner.dropForeignKey('users', 'FK_USERS_CREATED_BY');

    await queryRunner.dropForeignKey('branches', 'FK_BRANCHES_DELETED_BY');
    await queryRunner.dropForeignKey('branches', 'FK_BRANCHES_UPDATED_BY');
    await queryRunner.dropForeignKey('branches', 'FK_BRANCHES_CREATED_BY');

    await queryRunner.dropForeignKey('companies', 'FK_COMPANIES_DELETED_BY');
    await queryRunner.dropForeignKey('companies', 'FK_COMPANIES_UPDATED_BY');
    await queryRunner.dropForeignKey('companies', 'FK_COMPANIES_CREATED_BY');
  }
}

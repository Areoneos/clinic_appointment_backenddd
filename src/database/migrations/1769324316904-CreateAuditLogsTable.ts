import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAuditLogsTable1769324316904 implements MigrationInterface {
  name = 'CreateAuditLogsTable1769324316904';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`audit_logs\` (\`id\` int NOT NULL AUTO_INCREMENT, \`entity_name\` varchar(255) NOT NULL, \`entity_id\` int NOT NULL, \`action\` varchar(255) NOT NULL, \`before\` json NULL, \`after\` json NULL, \`user_id\` int NULL, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`audit_logs\``);
  }
}

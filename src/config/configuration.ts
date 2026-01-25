export default () => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT ?? '3306', 10),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'erpdb_appointment',
  },
  swagger: {
    title: 'Clinic Appointment Backend API',
    version: '1.0',
    path: 'api/docs',
  },
});

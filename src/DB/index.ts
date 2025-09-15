
import { Sequelize } from 'sequelize';
import { initModels } from './models';

class Database {
  public sequelize: Sequelize;

  constructor() {
    const env = process.env.NODE_ENV || 'development';
    // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
    const config = require('../config/database')[env];

    this.sequelize = new Sequelize({ ...config });
  }

  public async connect(): Promise<void> {
    try {
      await this.sequelize.authenticate();
      initModels(this.sequelize);
      console.log('Connection has been established successfully.');
    } catch (error) {
      console.error('Unable to connect to the database:', error);
    }
  }

  public async disconnect(): Promise<void> {
    try {
      await this.sequelize.close();
      console.log('Connection has been closed successfully.');
    } catch (error) {
      console.error('Unable to close the database connection:', error);
    }
  }
}

export default new Database();

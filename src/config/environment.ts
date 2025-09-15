
import dotenv from 'dotenv';
import { singleton } from 'tsyringe';

dotenv.config();

@singleton()
export class Environment {
  public get(key: string): string {
    return process.env[key] || '';
  }
}

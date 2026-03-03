
import dotenv from 'dotenv';
import { singleton } from 'tsyringe';

dotenv.config();

@singleton()
export class Environment {
  public get(key: string, fallback = ''): string {
    return process.env[key] || fallback;
  }

  public getNumber(key: string, fallback: number): number {
    const value = this.get(key);
    const parsed = Number(value);

    return Number.isFinite(parsed) ? parsed : fallback;
  }

  public getList(key: string): string[] {
    const value = this.get(key);
    if (!value) {
      return [];
    }

    return value
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean);
  }
}

export interface IRepository<TEntity, TCreate = Partial<TEntity>, TUpdate = Partial<TEntity>> {
  findById(id: number): Promise<TEntity | null>;
  findAll(): Promise<TEntity[]>;
  create(data: TCreate): Promise<TEntity>;
  update(id: number, data: TUpdate): Promise<TEntity | null>;
  delete(id: number): Promise<boolean>;
}

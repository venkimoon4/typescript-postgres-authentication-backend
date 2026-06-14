import {
  CreateOptions,
  CreationAttributes,
  DestroyOptions,
  FindOptions,
  IncrementDecrementOptions,
  Model,
  ModelStatic,
  UpdateOptions,
} from "sequelize";

class CrudServices<T extends Model> {
  protected model: ModelStatic<T>;

  constructor(model: ModelStatic<T>) {
    this.model = model;
  }

  async findOne(options: FindOptions) {
    return await this.model.findOne(options);
  }

  async findByPk(id: string, options: FindOptions = {}) {
    return await this.model.findByPk(id, options);
  }

  async findAll(options: FindOptions) {
    return await this.model.findAll(options);
  }

  async findAndCountAll(options: FindOptions) {
    return await this.model.findAndCountAll(options);
  }

  async create(data: CreationAttributes<T>, options: CreateOptions = {}) {
    return await this.model.create(data, options);
  }

  async update(data: Partial<CreationAttributes<T>>, query: UpdateOptions) {
    return await this.model.update(data, query);
  }

  async destroy(query: DestroyOptions) {
    return await this.model.destroy(query);
  }

  async increment(fields: any, query: IncrementDecrementOptions) {
    return await this.model.increment(fields, query);
  }

  async decrement(fields: any, query: IncrementDecrementOptions) {
    return await this.model.decrement(fields, query);
  }
}

export default CrudServices;

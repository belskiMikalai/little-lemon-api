import { Injectable, NotFoundException } from '@nestjs/common';
import { Table, TableDocument } from './entities/table.entities';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateTableDto } from './dto/create-table.dto';
import { UpdateTableDto } from './dto/update-table.dto';

@Injectable()
export class TableService {
  constructor(@InjectModel(Table.name) private tableModel: Model<Table>) {}

  async findAll(): Promise<Table[]> {
    return this.tableModel.find().exec();
  }

  async findOne(id: string): Promise<Table> {
    const table = await this.tableModel.findOne({ _id: id }).exec();

    if (!table) {
      throw new NotFoundException(`Table with _id ${id} is not found`);
    }

    return table;
  }

  async create(createTableDto: CreateTableDto): Promise<Table> {
    const createdTable = new this.tableModel(createTableDto);
    return createdTable.save();
  }

  async update(
    updateTableDto: UpdateTableDto & { id: string },
  ): Promise<TableDocument> {
    const table = await this.tableModel
      .findOne({
        _id: updateTableDto.id,
      })
      .exec();

    if (!table) {
      throw new NotFoundException(
        `Table with _id ${updateTableDto.id} is not found`,
      );
    }

    Object.assign(table, updateTableDto);
    await table.save();

    return table;
  }

  async delete(id: string): Promise<boolean> {
    const { deletedCount } = await this.tableModel
      .deleteOne({ _id: id })
      .exec();

    if (deletedCount === 0) {
      throw new NotFoundException(`Table with _id ${id} is not found`);
    }

    return true;
  }
}

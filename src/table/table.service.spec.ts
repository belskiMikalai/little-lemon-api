import { Test } from '@nestjs/testing';
import { TableService } from './table.service';
import { getModelToken } from '@nestjs/mongoose';
import { Table } from './entities/table.entities';
import { CreateTableDto } from './dto/create-table.dto';
import { UpdateTableDto } from './dto/update-table.dto';
import { NotFoundException } from '@nestjs/common';

interface TableMockModel {
  find: jest.Mock;
  findOne: jest.Mock;
  deleteOne: jest.Mock;
}
describe('TableService', () => {
  let tableService: TableService;
  let execMock: jest.Mock;
  let saveMock: jest.Mock;
  let tableMockModel: TableMockModel;

  beforeEach(async () => {
    execMock = jest.fn();
    saveMock = jest.fn();
    tableMockModel = jest.fn().mockImplementation((dto: CreateTableDto) => ({
      ...dto,
      save: saveMock,
    })) as unknown as TableMockModel;
    Object.assign(tableMockModel, {
      find: jest.fn().mockReturnValue({ exec: execMock }),
      findOne: jest.fn().mockReturnValue({ exec: execMock }),
      deleteOne: jest.fn().mockReturnValue({ exec: execMock }),
    });

    const moduleRef = await Test.createTestingModule({
      providers: [
        TableService,
        {
          provide: getModelToken(Table.name),
          useValue: tableMockModel,
        },
      ],
    }).compile();
    tableService = moduleRef.get(TableService);
  });

  it('should be defined', () => {
    expect(tableService).toBeDefined();
  });

  it('should retrieve tables via find().exec()', async () => {
    const tables = [{ name: 'Table 1', seats: 4 }] as Table[];
    execMock.mockResolvedValueOnce(tables);

    const result = await tableService.findAll();

    expect(tableMockModel.find).toHaveBeenCalledWith();
    expect(execMock).toHaveBeenCalled();
    expect(result).toEqual(tables);
  });

  it('should retrieve table by _id via findOne().exec()', async () => {
    const _id = '123';
    const table = { name: 'Test table' } as Table;
    execMock.mockResolvedValueOnce(table);

    const result = await tableService.findOne(_id);

    expect(tableMockModel.findOne).toHaveBeenCalledWith({ _id });
    expect(execMock).toHaveBeenCalled();
    expect(result).toEqual(table);

    execMock.mockResolvedValueOnce(null);
    await expect(tableService.findOne(_id)).rejects.toThrow(NotFoundException);
  });

  it('should create table via new & save()', async () => {
    const tableDto = { name: 'Test table', seats: 2 } as CreateTableDto;
    const createdTable = { ...tableDto };
    saveMock.mockResolvedValueOnce(createdTable);

    const result = await tableService.createTable(tableDto);

    expect(tableMockModel).toHaveBeenCalledWith(tableDto);
    expect(saveMock).toHaveBeenCalled();
    expect(result).toEqual(createdTable);
  });

  it('should update table via findOne & save()', async () => {
    const id = '123';
    const table = { name: 'test', seats: 4 } as Table;
    const updateTable = { seats: 5 } as UpdateTableDto;
    const expectedTable = { ...table, ...updateTable, save: saveMock, id: id };
    execMock.mockResolvedValueOnce({ ...table, save: saveMock });
    saveMock.mockResolvedValueOnce(updateTable);

    const result = await tableService.updateTable({ ...updateTable, id: id });

    expect(tableMockModel.findOne).toHaveBeenCalledWith({ id: id });
    expect(execMock).toHaveBeenCalled();
    expect(saveMock).toHaveBeenCalled();
    expect(result).toEqual(expectedTable);

    execMock.mockResolvedValueOnce(null);
    await expect(
      tableService.updateTable({ ...updateTable, id: id }),
    ).rejects.toThrow(NotFoundException);
  });

  it('should delete table', async () => {
    const id = '123';
    const table = { name: 'test' } as Table;
    execMock.mockResolvedValue(table);

    const result = await tableService.deleteTable(id);

    expect(tableMockModel.deleteOne).toHaveBeenCalledWith({ id: id });
    expect(execMock).toHaveBeenCalled();
    expect(result).toBe(true);

    execMock.mockResolvedValueOnce({ deletedCount: 0 });
    await expect(tableService.deleteTable(id)).rejects.toThrow(
      NotFoundException,
    );
  });
});

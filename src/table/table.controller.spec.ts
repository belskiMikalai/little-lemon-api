import { Test } from '@nestjs/testing';
import { TableController } from './table.controller';
import { TableService } from './table.service';
import { Table } from './entities/table.entities';
import { CreateTableDto } from './dto/create-table.dto';
import { UpdateTableDto } from './dto/update-table.dto';

describe('TableController', () => {
  const tableServiceMock = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    createTable: jest.fn(),
    updateTable: jest.fn(),
    deleteTable: jest.fn(),
  };
  let tableController: TableController;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [TableController],
      providers: [
        {
          provide: TableService,
          useValue: tableServiceMock,
        },
      ],
    }).compile();

    tableController = moduleRef.get(TableController);
  });

  it('should get all tables', async () => {
    const tables: Table[] = [];
    tableServiceMock.findAll.mockResolvedValue(tables);

    const result = await tableController.getTables();

    expect(tableServiceMock.findAll).toHaveBeenCalled();
    expect(result).toEqual(tables);
  });

  it('should get table by id', async () => {
    const id = '123';
    const table: Table = { name: 'test table', seats: 2 };
    tableServiceMock.findOne.mockResolvedValueOnce(table);

    const result = await tableController.getTableById(id);

    expect(tableServiceMock.findOne).toHaveBeenCalledWith(id);
    expect(result).toEqual(table);
  });

  it('should create table', async () => {
    const createTableDto: CreateTableDto = {
      name: 'testing table',
      seats: 4,
    };
    const createdTable = {
      ...createTableDto,
      _id: 'new-id',
    } as Table;
    tableServiceMock.createTable.mockResolvedValue(createdTable);

    const result = await tableController.createTable(createTableDto);

    expect(tableServiceMock.createTable).toHaveBeenCalledWith(createTableDto);
    expect(result).toEqual(createdTable);
  });

  it('should update table', async () => {
    const id = '123';
    const updateTableDto: UpdateTableDto = { name: 'updated table' };
    const updatedTable = {
      name: 'updated table',
      seats: 2,
      _id: id,
    } as Table;
    tableServiceMock.updateTable.mockResolvedValue(updatedTable);

    const result = await tableController.updateTable(updateTableDto, id);

    expect(tableServiceMock.updateTable).toHaveBeenCalledWith({
      ...updateTableDto,
      id,
    });
    expect(result).toEqual(updatedTable);
  });

  it('should delete table', async () => {
    const id = '123';
    tableServiceMock.deleteTable.mockResolvedValue(true);

    const result = await tableController.deleteTable(id);

    expect(tableServiceMock.deleteTable).toHaveBeenCalledWith(id);
    expect(result).toBe(true);
  });
});

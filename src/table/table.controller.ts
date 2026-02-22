import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { TableService } from './table.service';
import { Table } from './entities/table.entities';
import { CreateTableDto } from './dto/create-table.dto';
import { UpdateTableDto } from './dto/update-table.dto';

@Controller('tables')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class TableController {
  constructor(private readonly tableService: TableService) {}

  @Get('/')
  getTables(): Promise<Table[]> {
    return this.tableService.findAll();
  }

  @Get('/:id')
  getTableById(@Param('id') id: string): Promise<Table> {
    return this.tableService.findOne(id);
  }

  @Post('/')
  createTable(@Body() createTableDto: CreateTableDto): Promise<Table> {
    return this.tableService.createTable(createTableDto);
  }

  @Patch('/:id')
  updateTable(
    @Body() updateTableDto: UpdateTableDto,
    @Param('id') id: string,
  ): Promise<Table> {
    return this.tableService.updateTable({ ...updateTableDto, id: id });
  }

  @Delete('/:id')
  deleteTable(@Param('id') id: string): Promise<boolean> {
    return this.tableService.deleteTable(id);
  }
}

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
import { Auth } from 'src/common/decorators/auth.decorator';
import { UserRole } from 'src/user/entities/user.entities';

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
  @Auth(UserRole.admin)
  createTable(@Body() createTableDto: CreateTableDto): Promise<Table> {
    return this.tableService.create(createTableDto);
  }

  @Patch('/:id')
  @Auth(UserRole.admin)
  updateTable(
    @Body() updateTableDto: UpdateTableDto,
    @Param('id') id: string,
  ): Promise<Table> {
    return this.tableService.update({ ...updateTableDto, id: id });
  }

  @Delete('/:id')
  @Auth(UserRole.admin)
  deleteTable(@Param('id') id: string): Promise<boolean> {
    return this.tableService.delete(id);
  }
}

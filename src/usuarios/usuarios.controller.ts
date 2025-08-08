import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  create(@Body() createUsuarioDto: CreateUsuarioDto) {
    return `Aquí se crearan nuevos usuarios`;
  }

  @Get()
  findAll() {
    return `Aquí se consultaran a todos los usuarios`;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `Aquí se va a consultar el usuario con el ID: ${id}`;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUsuarioDto: UpdateUsuarioDto) {
    return `Aquí se van a actualizar los datos del usuario con ID: ${id}`;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return `Aquí se va a eliminar un registro de un usuario con ID: ${id}`;
  }

  @Get()
  findAllName(){
    return `Aquí se consultaran los nombres de los usuarios`;
  }
}
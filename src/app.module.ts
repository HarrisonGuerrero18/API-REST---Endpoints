import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CarsModule } from './cars/cars.module';
import { UsuariosModule } from './usuarios/usuarios.module';

@Module({
  imports: [CarsModule, UsuariosModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}

import { Controller, 
  Get, 
  Post, 
  Patch,
  Delete
} 
from '@nestjs/common';

@Controller()
export class AppController {
  /*
    Endpoint: 
    Un método de una clase que recibe una "request" y puede enviar una "response".
  */

  @Get()
  read(): string {
    return "Aquí se van a consultar datos";
  }

  @Post()
    /*
      Después de los 2 puntos va el tipo de dato de retorno
      Lo que va a devolver la función
      con el return
    */ 
  create(): string {
    return "Aquí se van a registrar datos";  
  }

  @Patch()

  update(): string {
    return "Aquí se van a actualizar datos";
  }

  @Delete()

  delete(): string{
    return "Aquí se van a eliminar datos";
  }
}
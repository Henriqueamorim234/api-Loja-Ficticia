import { Module } from '@nestjs/common';
import { UsuarioModule } from './usuario/usuario.module.js';
import { ProdutosModule } from './produtos/produtos.module.js';

@Module({
  imports: [UsuarioModule, ProdutosModule],
})
export class AppModule {}

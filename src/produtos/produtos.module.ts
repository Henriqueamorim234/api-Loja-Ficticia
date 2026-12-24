import { Module } from '@nestjs/common';
import { ProdutosRepository } from './produtos.repository.js';
import { ProdutosController } from './produtos.controller.js';

@Module({
  controllers: [ProdutosController],
  providers: [ProdutosRepository],
})
export class ProdutosModule {}

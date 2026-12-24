import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProdutosRepository } from './produtos.repository.js';
import { CriaProdutoDTO } from './dto/criaProdutos.dto.js';

@Controller('/produtos')
export class ProdutosController {
  constructor(private produtosRepository: ProdutosRepository) {}

  @Post()
  async criarNovoProduto(@Body() dados: CriaProdutoDTO) {
    return await this.produtosRepository.criarNovoProduto(dados);
  }

  @Get()
  async listarProdutos() {
    return await this.produtosRepository.listarProdutos();
  }
}

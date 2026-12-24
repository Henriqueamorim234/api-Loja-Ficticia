import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { ProdutosRepository } from './produtos.repository.js';
import { ProdutoEntity } from './produto.entity.js';
import { CriaProdutoDTO } from './dto/criaProdutos.dto.js';
import { AtualizaProdutoDTO } from './dto/atualizaProduto.dto.js';

@Controller('/produtos')
export class ProdutosController {
  constructor(private produtosRepository: ProdutosRepository) {}

  @Post()
  async criarNovoProduto(@Body() dados: CriaProdutoDTO) {
    const produto = new ProdutoEntity();
    produto.id = uuid();
    produto.usuarioId = dados.usuarioId;
    produto.nome = dados.nome;
    produto.valor = dados.valor;
    produto.quantidade = dados.quantidade;
    produto.descricao = dados.descricao;
    produto.caracteristicas = dados.caracteristicas;
    produto.imagens = dados.imagens;
    produto.categoria = dados.categoria;

    return await this.produtosRepository.criarNovoProduto(produto);
  }

  @Get()
  async listarProdutos() {
    return await this.produtosRepository.listarProdutos();
  }

  @Put('/:id')
  async atualiza(
    @Param('id') id: string,
    @Body() dadosAtualizados: AtualizaProdutoDTO,
  ) {
    const produto = await this.produtosRepository.atualiza(
      id,
      dadosAtualizados,
    );
    return {
      message: 'produto atualizado com sucesso',
      produto,
    };
  }

  @Delete('/:id')
  async remove(@Param('id') id: string) {
    const produto = await this.produtosRepository.remove(id);
    return {
      message: 'produto removido com sucesso',
      produto,
    };
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { ProdutoEntity } from './produto.entity.js';

@Injectable()
export class ProdutosRepository {
  private produtos: ProdutoEntity[] = [];

  async criarNovoProduto(produto: ProdutoEntity): Promise<ProdutoEntity> {
    this.produtos.push(produto);
    return produto;
  }

  async listarProdutos(): Promise<ProdutoEntity[]> {
    return this.produtos;
  }

  async atualiza(
    id: string,
    dadosAtualizados: Partial<ProdutoEntity>,
  ): Promise<ProdutoEntity> {
    const produto = this.buscaPorId(id);

    Object.entries(dadosAtualizados).forEach(([chave, valor]) => {
      if (chave === 'id' || chave === 'usuarioId') {
        return;
      }
      // campos opcionais não enviados não devem apagar o valor atual
      if (valor === undefined || valor === null) {
        return;
      }
      Object.assign(produto, { [chave]: valor });
    });

    return produto;
  }

  async remove(id: string): Promise<ProdutoEntity> {
    const produto = this.buscaPorId(id);
    this.produtos = this.produtos.filter((p) => p.id !== id);
    return produto;
  }

  private buscaPorId(id: string): ProdutoEntity {
    const produto = this.produtos.find((p) => p.id === id);
    if (!produto) {
      throw new NotFoundException('Produto não encontrado');
    }
    return produto;
  }
}

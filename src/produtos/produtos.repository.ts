import { Injectable } from '@nestjs/common';

@Injectable()
export class ProdutosRepository {
  private produtos: any[] = [];

  async criarNovoProduto(dados: any) {
    this.produtos.push(dados);
    return dados;
  }

  async listarProdutos() {
    return this.produtos;
  }
}

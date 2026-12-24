import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UsuarioRepository } from './usuario.repository.js';
import { CriaUsuarioDto } from './dto/criaUsuario.dto.js';
import { UsuarioEntity } from './usuario.entity.js';
import { v4 as uuid } from 'uuid';
import { ListaUsuarioDto } from './dto/listaUsuario.dto.js';
import { AtualizaUsuarioDto } from './dto/atualizaUsuario.dto.js';

@Controller('/usuarios')
export class UsuarioController {
  constructor(private usuarioRepository: UsuarioRepository) {}

  @Get()
  async listarUsuarios() {
    const listaUsuarios = await this.usuarioRepository.listarUsuarios();

    const listaDto = listaUsuarios.map((u) => {
      return new ListaUsuarioDto(u.id, u.nome);
    });
    return listaDto;
  }

  @Post()
  async CriaUsuario(@Body() dadosDoUsuario: CriaUsuarioDto) {
    const usuarioEntity = new UsuarioEntity();
    usuarioEntity.nome = dadosDoUsuario.nome;
    usuarioEntity.email = dadosDoUsuario.email;
    usuarioEntity.senha = dadosDoUsuario.senha;
    usuarioEntity.id = uuid();
    await this.usuarioRepository.salvarUsuario(usuarioEntity);
    return {
      message: 'usuario criado com sucesso',
      usuario: new ListaUsuarioDto(usuarioEntity.id, usuarioEntity.nome),
    };
  }

  @Put('/:id')
  async atualizaUsuario(
    @Param('id') id: string,
    @Body() dadosAtualizados: AtualizaUsuarioDto,
  ) {
    const usuarioAtualizado = await this.usuarioRepository.atualizarUsuario(
      id,
      dadosAtualizados,
    );
    return {
      message: 'usuario atualizado com sucesso',
      usuario: usuarioAtualizado,
    };
  }

  @Delete('/:id')
  async deletarUsuario(@Param('id') id: string) {
    const usuarioDeletado = await this.usuarioRepository.deletarUsuario(id);
    return {
      message: 'usuario deletado com sucesso',
      usuario: usuarioDeletado,
    };
  }
}

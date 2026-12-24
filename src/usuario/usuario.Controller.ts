import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsuarioRepository } from './usuario.repository.js';
import { CriaUsuarioDto } from './dto/criaUsuario.dto.js';
import { UsuarioEntity } from './usuario.entity.js';
import { v4 as uuid } from 'uuid';

@Controller('/usuarios')
export class UsuarioController {
  constructor(private usuarioRepository: UsuarioRepository) {}

  @Post()
  async CriaUsuario(@Body() dadosDoUsuario: CriaUsuarioDto) {
    const usuarioEntity = new UsuarioEntity();
    usuarioEntity.nome = dadosDoUsuario.nome;
    usuarioEntity.email = dadosDoUsuario.email;
    usuarioEntity.senha = dadosDoUsuario.senha;
    usuarioEntity.id = uuid();
    await this.usuarioRepository.salvarUsuario(usuarioEntity);
    return { message: 'usuario criado com sucesso', usuario: usuarioEntity };
  }

  @Get()
  async listarUsuarios() {
    return await this.usuarioRepository.listarUsuarios();
  }
}

import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsuarioRepository } from './usuario.repository.js';

@Controller('/usuarios')
export class UsuarioController {
  constructor(private usuarioRepository: UsuarioRepository) {}

  @Post()
  async CriaUsuario(@Body() dadosDoUsuario: any) {
    await this.usuarioRepository.salvarUsuario(dadosDoUsuario);
    return dadosDoUsuario;
  }

  @Get()
  async listarUsuarios() {
    return await this.usuarioRepository.listarUsuarios();
  }
}

import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsuarioRepository } from './usuario.repository.js';
import { CriaUsuarioDto } from './dto/criaUsuario.dto.js';

@Controller('/usuarios')
export class UsuarioController {
  constructor(private usuarioRepository: UsuarioRepository) {}

  @Post()
  async CriaUsuario(@Body() dadosDoUsuario: CriaUsuarioDto) {
    await this.usuarioRepository.salvarUsuario(dadosDoUsuario);
    return dadosDoUsuario;
  }

  @Get()
  async listarUsuarios() {
    return await this.usuarioRepository.listarUsuarios();
  }
}

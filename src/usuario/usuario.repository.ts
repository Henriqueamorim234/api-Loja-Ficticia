import { Injectable } from '@nestjs/common';
import { UsuarioEntity } from './usuario.entity.js';

@Injectable()
export class UsuarioRepository {
  private usuarios: UsuarioEntity[] = [];

  async salvarUsuario(usuario: UsuarioEntity) {
    this.usuarios.push(usuario);
  }

  async listarUsuarios() {
    return this.usuarios;
  }

  async buscarUsuarioPorEmail(email: string): Promise<Boolean> {
    const PossivelUsuario = this.usuarios.find(
      (usuario) => usuario.email === email,
    );
    return PossivelUsuario ? true : false;
  }
}

import { Injectable } from '@nestjs/common';

@Injectable()
export class UsuarioRepository {
  private usuarios: any[] = [];

  async salvarUsuario(usuario: any) {
    this.usuarios.push(usuario);
  }

  async listarUsuarios() {
    return this.usuarios;
  }
}

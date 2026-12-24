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

  async buscarUsuarioPorEmail(email: string): Promise<Boolean> {
    const PossivelUsuario = this.usuarios.find(
      (usuario) => usuario.email === email,
    );
    return PossivelUsuario ? true : false;
  }
}

import { Injectable } from '@nestjs/common';
import { UsuarioEntity } from './usuario.entity.js';

@Injectable()
export class UsuarioRepository {
  private usuarios: UsuarioEntity[] = [];

  async salvarUsuario(usuario: UsuarioEntity) {
    this.usuarios.push(usuario);
  }

  async listarUsuarios(): Promise<UsuarioEntity[]> {
    return this.usuarios;
  }

  async atualizarUsuario(
    id: string,
    dadosAtualizados: Partial<UsuarioEntity>,
  ): Promise<UsuarioEntity> {
    const usuarioEncontrado = this.usuarios.find((u) => u.id === id);
    if (!usuarioEncontrado) {
      throw new Error('Usuário não encontrado');
    }
    Object.entries(dadosAtualizados).forEach(([key, value]) => {
      if (key === 'id' || value === undefined) {
        return;
      }
      usuarioEncontrado[key as keyof UsuarioEntity] = value;
    });
    return usuarioEncontrado;
  }

  async deletarUsuario(id: string): Promise<UsuarioEntity> {
    const usuarioEncontrado = this.usuarios.find((u) => u.id === id);
    if (!usuarioEncontrado) {
      throw new Error('Usuário não encontrado');
    }
    this.usuarios = this.usuarios.filter((u) => u.id !== id);
    return usuarioEncontrado;
  }

  async buscarUsuarioPorEmail(email: string): Promise<Boolean> {
    const PossivelUsuario = this.usuarios.find(
      (usuario) => usuario.email === email,
    );
    return PossivelUsuario ? true : false;
  }
}

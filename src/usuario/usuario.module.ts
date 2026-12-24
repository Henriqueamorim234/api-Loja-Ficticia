import { Module } from '@nestjs/common';
import { UsuarioController } from './usuario.Controller.js';
import { UsuarioRepository } from './usuario.repository.js';
import { EmailUnicoValidator } from './validacao/email-Unico.validator.js';

@Module({
  controllers: [UsuarioController],
  providers: [UsuarioRepository, EmailUnicoValidator],
})
export class UsuarioModule {}

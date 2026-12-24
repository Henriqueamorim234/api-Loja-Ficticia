import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { EmailUnico } from '../validacao/email-Unico.validator.js';

export class CriaUsuarioDto {
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  nome: string;
  @IsEmail(undefined, { message: 'O email deve ser válido' })
  @EmailUnico({ message: 'O email já está em uso' })
  email: string;
  @MinLength(6, { message: 'A senha deve ter pelo menos 6 caracteres' })
  senha: string;
}

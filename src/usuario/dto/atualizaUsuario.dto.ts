import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { EmailUnico } from '../validacao/email-Unico.validator.js';

export class AtualizaUsuarioDto {
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @IsOptional()
  nome: string;

  @IsEmail(undefined, { message: 'O email deve ser válido' })
  @EmailUnico({ message: 'O email já está em uso' })
  @IsOptional()
  email: string;

  @MinLength(6, { message: 'A senha deve ter pelo menos 6 caracteres' })
  @IsOptional()
  senha: string;
}

import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  IsUUID,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

export class CaracteristicaProdutoDTO {
  @IsString({ message: 'O nome da característica deve ser um texto' })
  @IsNotEmpty({ message: 'O nome da característica não pode ser vazio' })
  nome: string;

  @IsString({ message: 'A descrição da característica deve ser um texto' })
  @IsNotEmpty({ message: 'A descrição da característica não pode ser vazia' })
  descricao: string;
}

export class ImagemProdutoDTO {
  @IsString({ message: 'A URL da imagem deve ser um texto' })
  url: string;

  @IsString({ message: 'A descrição da imagem deve ser um texto' })
  @IsNotEmpty({ message: 'A descrição da imagem não pode ser vazia' })
  descricao: string;
}

export class CriaProdutoDTO {
  @IsUUID(undefined, { message: 'O ID do usuário é inválido' })
  usuarioId: string;

  @IsString({ message: 'O nome do produto deve ser um texto' })
  @IsNotEmpty({ message: 'O nome do produto não pode ser vazio' })
  nome: string;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'O valor deve ser um número com até duas casas decimais' },
  )
  @IsPositive({ message: 'O valor deve ser maior que zero' })
  valor: number;

  @IsNumber({}, { message: 'A quantidade deve ser um número' })
  @Min(0, { message: 'A quantidade deve ser igual ou maior que zero' })
  quantidade: number;

  @IsString({ message: 'A descrição do produto deve ser um texto' })
  @IsNotEmpty({ message: 'A descrição do produto não pode ser vazia' })
  @MaxLength(1000, {
    message: 'A descrição não pode ter mais que 1000 caracteres',
  })
  descricao: string;

  @IsArray({ message: 'As características devem ser uma lista' })
  @ArrayMinSize(3, {
    message: 'O produto deve ter pelo menos 3 características',
  })
  @ValidateNested({ each: true })
  @Type(() => CaracteristicaProdutoDTO)
  caracteristicas: CaracteristicaProdutoDTO[];

  @IsArray({ message: 'As imagens devem ser uma lista' })
  @ArrayMinSize(1, { message: 'O produto deve ter pelo menos 1 imagem' })
  @ValidateNested({ each: true })
  @Type(() => ImagemProdutoDTO)
  imagens: ImagemProdutoDTO[];

  @IsString({ message: 'A categoria do produto deve ser um texto' })
  @IsNotEmpty({ message: 'A categoria do produto não pode ser vazia' })
  categoria: string;
}

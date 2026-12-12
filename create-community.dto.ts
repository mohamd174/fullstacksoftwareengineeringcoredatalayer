import { IsMongoId, IsString, MaxLength } from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  @MaxLength(120)
  name!: string;

  @IsString()
  @MaxLength(2000)
  description!: string;

  @IsString()
  @MaxLength(80)
  type!: string;

  // Temporary until authentication is added next week.
  @IsMongoId()
  userId!: string;
}

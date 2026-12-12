import { IsMongoId } from 'class-validator';

export class AddMemberDto {
  // Temporary acting user until authentication is added.
  @IsMongoId()
  userId!: string;
}

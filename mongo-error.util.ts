import { ConflictException } from '@nestjs/common';

/** Convert MongoDB duplicate-key errors (E11000 / code 11000) to HTTP 409. */
export function rethrowMongoError(error: unknown): never {
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: number }).code === 11000
  ) {
    throw new ConflictException('A record with one of these unique values already exists');
  }
  throw error;
}

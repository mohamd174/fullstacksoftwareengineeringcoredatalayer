import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type MembershipDocument = HydratedDocument<Membership>;

export enum MembershipRole {
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
  MEMBER = 'MEMBER',
}

@Schema({ timestamps: { createdAt: 'joinedAt', updatedAt: false } })
export class Membership {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Community', required: true })
  communityId!: Types.ObjectId;

  @Prop({ required: true, enum: Object.values(MembershipRole), default: MembershipRole.MEMBER })
  role!: MembershipRole;
}

export const MembershipSchema = SchemaFactory.createForClass(Membership);
MembershipSchema.index({ communityId: 1, userId: 1 }, { unique: true });

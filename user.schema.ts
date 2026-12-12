import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ _id: false })
export class UserProfile {
  @Prop({ trim: true, maxlength: 500 })
  bio?: string;

  @Prop({ trim: true, maxlength: 120 })
  location?: string;

  @Prop({ trim: true })
  avatarUrl?: string;
}

export const UserProfileSchema = SchemaFactory.createForClass(UserProfile);

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true, maxlength: 120 })
  name!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true, index: true })
  email!: string;

  @Prop({ type: UserProfileSchema, default: {} })
  profile!: UserProfile;

  @Prop({ type: [String], default: [] })
  skills!: string[];
}

export const UserSchema = SchemaFactory.createForClass(User);

# Weekly Assignment — The Core Data Layer

This package contains a NestJS + Mongoose implementation for Users, Communities, and Memberships.

## 1. Install dependencies

From your existing NestJS repository:

```bash
npm install @nestjs/mongoose mongoose
npm install class-validator class-transformer
```

Make sure your TypeScript configuration has decorator support (the standard NestJS setup does).

## 2. Configure MongoDB and validation

In your root `AppModule`, register Mongoose once and import both feature modules. Use an environment variable for the connection string.

```ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './core/users/users.module';
import { CommunitiesModule } from './core/communities/communities.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/community_core'),
    UsersModule,
    CommunitiesModule,
  ],
})
export class AppModule {}
```

Enable DTO validation in `main.ts`:

```ts
import { ValidationPipe } from '@nestjs/common';

app.useGlobalPipes(new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
}));
```

Set `MONGODB_URI` in your environment for your MongoDB deployment. Do not commit database credentials.

## 3. API examples

Assume the server is running at `http://localhost:3000`.

Create a user:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Amina Hassan",
    "email": "amina@example.com",
    "profile": {
      "bio": "Interested in education and technology",
      "location": "Dadaab"
    },
    "skills": ["Teaching", "Communication"]
  }'
```

Copy the returned `_id` and use it as `USER_ID`.

Get a user:

```bash
curl http://localhost:3000/api/users/USER_ID
```

Create a community (the creator is automatically added with the `ADMIN` role):

```bash
curl -X POST http://localhost:3000/api/communities \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Learners",
    "description": "A community for people learning technology",
    "type": "Education",
    "userId": "USER_ID"
  }'
```

Search communities:

```bash
curl "http://localhost:3000/api/communities?search=tech"
```

Add a member:

```bash
curl -X POST http://localhost:3000/api/communities/COMMUNITY_ID/members \
  -H "Content-Type: application/json" \
  -d '{"userId":"ANOTHER_USER_ID"}'
```

Try adding the same user to the same community twice. The second request should return `409 Conflict`.

## 4. Expected status codes

- `201 Created`: successful POST.
- `200 OK`: successful GET.
- `400 Bad Request`: invalid DTO or invalid ObjectId route parameter.
- `404 Not Found`: referenced user/community does not exist.
- `409 Conflict`: duplicate email, slug, or membership.

## 5. Important implementation notes

- No password field is defined in the User schema.
- `userId` is a temporary acting-user value and is validated as a MongoDB ObjectId.
- Community slugs are generated from names; the unique index prevents collisions.
- The Membership compound unique index prevents a user joining the same community more than once.
- The creator receives an `ADMIN` membership automatically.
- MongoDB duplicate-key errors (code `11000`) are converted to HTTP `409`.
- MongoDB indexes are created by Mongoose when index creation is enabled. For production deployments, manage index creation through a deliberate migration/deployment process.
- The implementation assumes the standard NestJS project structure and a running MongoDB instance.

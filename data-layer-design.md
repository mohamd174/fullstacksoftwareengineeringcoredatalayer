# Core Data Layer — Week 2 Design

## Overview

The core now persists users, communities, and memberships in MongoDB through Mongoose. Authentication is not implemented in this week. Until sign-in is added, the acting user's ID is supplied in request bodies as `userId`.

## Entities

### User
- `_id`: MongoDB ObjectId
- `name`: required display name
- `email`: required, unique, lowercase email
- `profile`: embedded profile (`bio`, `location`, `avatarUrl`)
- `skills`: array of strings
- `createdAt`, `updatedAt`: timestamps

No password field is included.

### Community
- `_id`: MongoDB ObjectId
- `name`: required community name
- `slug`: required, unique URL-friendly name generated from `name`
- `description`: required description
- `type`: required category/type
- `createdBy`: ObjectId reference to User
- `createdAt`, `updatedAt`: timestamps
- Indexes: unique slug and MongoDB text index on name/description.

### Membership
- `_id`: MongoDB ObjectId
- `userId`: ObjectId reference to User
- `communityId`: ObjectId reference to Community
- `role`: `ADMIN`, `MODERATOR`, or `MEMBER`
- `joinedAt`: timestamp
- Index: unique compound index on `{ communityId, userId }`, preventing duplicate membership.

## Week 2 API

| Method | Endpoint | Body / query | Purpose |
|---|---|---|---|
| POST | `/api/users` | name, email, optional profile, optional skills | Create a user |
| GET | `/api/users/:id` | — | Get a user by ID |
| GET | `/api/communities` | optional `?search=` | List/search communities |
| GET | `/api/communities/:id` | — | Get a community by ID |
| POST | `/api/communities` | name, description, type, userId | Create a community; creator becomes ADMIN |
| POST | `/api/communities/:id/members` | userId | Add the user as a MEMBER |

## Error handling

- Invalid MongoDB ObjectId in a route parameter: `400 Bad Request`.
- Missing user or community: `404 Not Found`.
- Duplicate email, slug, or community membership: `409 Conflict`.
- Request body validation errors: `400 Bad Request`.

## Authentication transition

`userId` is a temporary acting-user value. When authentication is introduced, remove it from request DTOs and obtain the actor from the authenticated request instead.

# API Documentation

## Auth
- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — login and receive JWT
- `POST /api/auth/forgot-password` — reset password email
- `GET /api/auth/profile` — get current user profile

## Items
- `GET /api/items` — list lost/found items with filters
- `GET /api/items/:type/:id` — fetch one lost/found item
- `POST /api/items/lost` — create lost item report
- `POST /api/items/found` — create found item report
- `PATCH /api/items/verify/:id` — admin verify lost item

## Chat
- `GET /api/chat` — get user chats
- `POST /api/chat/open/:participantId` — create/open chat thread
- `POST /api/chat/:chatId/message` — send a chat message

## Claims
- `POST /api/claims` — create a claim request
- `PATCH /api/claims/:requestId/respond` — owner responds to claim
- `GET /api/claims` — list requests for current user

## Admin
- `GET /api/admin/stats` — overview statistics
- `PATCH /api/admin/ban/:userId` — ban a user
- `DELETE /api/admin/report/:type/:itemId` — remove fake report
- `GET /api/admin/reports` — fetch all reports

## Notifications
- `GET /api/notifications` — list user notifications
- `PATCH /api/notifications/:notificationId/read` — mark as read

## Request headers
- `Authorization: Bearer <token>` for protected routes

## Sample request body
### Register
```json
{ "name": "Jane Doe", "email": "jane@campus.com", "password": "SecurePass123" }
```
### Lost item
```json
{
  "image": "<base64 image string>",
  "title": "Black backpack",
  "category": "Accessories",
  "description": "Laptop and notebooks inside",
  "location": "Library east wing",
  "dateLost": "2026-05-14",
  "contact": "+1234567890",
  "reward": "$20",
  "tags": ["black", "computer", "backpack"]
}
```

# Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ LOSTITEM : owns
    USER ||--o{ FOUNDITEM : owns
    USER ||--o{ CLAIMREQUEST : requests
    USER ||--o{ NOTIFICATION : receives
    LOSTITEM ||--o{ CLAIMREQUEST : related
    FOUNDITEM ||--o{ CLAIMREQUEST : related
    CHAT ||--o{ USER : participants
    CHAT ||--o{ MESSAGE : contains

    USER {
      ObjectId id
      String name
      String email
      String password
      String role
      String profileImage
    }
    LOSTITEM {
      ObjectId id
      ObjectId owner
      String title
      String description
      String category
      String location
      Date dateLost
      String status
      Boolean isVerified
    }
    FOUNDITEM {
      ObjectId id
      ObjectId owner
      String title
      String notes
      String category
      String location
      Date dateFound
      String status
    }
    CLAIMREQUEST {
      ObjectId id
      ObjectId lostItem
      ObjectId foundItem
      ObjectId requester
      ObjectId owner
      String status
    }
    NOTIFICATION {
      ObjectId id
      ObjectId recipient
      String type
      String title
      String message
      Boolean read
    }
    CHAT {
      ObjectId id
      String participants
      Date lastMessageAt
    }
    MESSAGE {
      ObjectId id
      ObjectId sender
      String text
      Boolean seen
    }
```

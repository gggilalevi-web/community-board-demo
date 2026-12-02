# Data model

Static data in `assets/data.js` (`window.BOARD_DATA = {...}`), no database. All records are fake except `EVENT.is_real` / `MEETING` (PRD R1, R2).

```mermaid
erDiagram
    FIELD ||--o{ MEMBER : "has"
    EVENT {
        string id PK
        date date "YYYY-MM-DD"
        string start_time "HH:MM, Asia/Jerusalem"
        string end_time "optional"
        string title
        string location "online or place"
        string description
        boolean is_real "true only for 2026-12-02 21:00"
    }
    MEMBER {
        string id PK
        string full_name
        string initials "avatar circle, no photos"
        string field_id FK
        string city
        string bio "one short sentence"
    }
    FIELD {
        string id PK
        string name "Hebrew label for the filter"
    }
    TIP {
        int index PK "tip of the day = day-of-year mod count"
        string text
    }
    MEETING {
        string title
        datetime starts_at "2026-12-07T21:00:00+02:00"
    }
```

Seed size: ~12 events across Nov–Jan, ~16 members over 5–6 fields, ~15 tips, 1 meeting.

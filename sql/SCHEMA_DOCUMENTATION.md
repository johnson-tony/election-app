# Election Management System - SQL Schema Documentation

## 📋 Database Overview

This schema supports a complete election management system for India with:
- Multiple elections (Lok Sabha & Assembly)
- Multiple constituencies per election
- Candidate management
- Voter registration & voting
- Vote counting & results
- Admin management & audit logs

---

## 🗂️ Table Structure

### 1. **parties** - Political Parties
```sql
Columns:
- id (PK)              : Unique party identifier
- name                 : Full party name (UNIQUE)
- symbol               : Party symbol/emoji
- abbreviation (UNIQUE): Short code (DMK, BJP, etc)
- created_at           : Creation timestamp
- updated_at           : Last update timestamp

Indexes:
- abbreviation         : For quick party lookup by abbreviation
- name                 : For party search

Purpose: Master table for all political parties
```

### 2. **elections** - Election Information
```sql
Columns:
- id (PK)              : Unique election identifier
- name                 : Election name
- state                : State/India for general elections
- year (YEAR)          : Election year
- type (ENUM)          : 'MP' (Lok Sabha) or 'MLA' (Assembly)
- status (ENUM)        : Scheduled | Live | Past
- start_date           : Election start datetime
- end_date             : Election end datetime
- description          : Election details
- created_at           : Creation timestamp
- updated_at           : Last update timestamp

Constraints:
- UNIQUE(state, year, type) : No duplicate elections

Indexes:
- state, year, type, status : For filtering elections

Purpose: Stores all election metadata
```

### 3. **constituencies** - Electoral Constituencies
```sql
Columns:
- id (PK)              : Unique constituency identifier
- name                 : Constituency name
- state                : State name
- district             : District name
- type (ENUM)          : 'Parliament' or 'Assembly'
- population           : Voter population (optional)
- created_at           : Creation timestamp
- updated_at           : Last update timestamp

Constraints:
- UNIQUE(name, state, type) : No duplicate constituencies

Indexes:
- state, district, type, name : For searching constituencies

Purpose: Master table for all constituencies
```

### 4. **election_constituencies** - Election-Constituency Link
```sql
Columns:
- id (PK)              : Link identifier
- election_id (FK)     : References elections(id)
- constituency_id (FK) : References constituencies(id)
- created_at           : Link creation timestamp

Constraints:
- UNIQUE(election_id, constituency_id) : Each constituency appears once per election
- ON DELETE CASCADE    : Remove links when election/constituency deleted

Purpose: Many-to-Many relationship between elections and constituencies
Important: A constituency can have multiple elections, and an election can have multiple constituencies
```

### 5. **candidates** - Electoral Candidates
```sql
Columns:
- id (PK)              : Unique candidate identifier
- name                 : Candidate full name
- party_id (FK)        : References parties(id)
- election_id (FK)     : References elections(id)
- constituency_id (FK) : References constituencies(id)
- image_url            : Profile photo URL
- age                  : Candidate age
- education            : Educational qualification
- background           : Background information (TEXT)
- status (ENUM)        : Active | Inactive | Disqualified
- created_at           : Creation timestamp
- updated_at           : Last update timestamp

Constraints:
- UNIQUE(election_id, constituency_id, party_id) : Only one candidate per party per constituency
- ON DELETE RESTRICT   : Prevent accidental party deletion

Purpose: Stores all candidate information
```

### 6. **voters** - Voter Information
```sql
Columns:
- id (PK)              : Unique voter identifier
- voter_id (UNIQUE)    : National Voter ID (NVID)
- name                 : Voter name
- age (CHECK)          : Must be 18-120 years
- email                : Contact email (optional)
- phone                : Contact phone (optional)
- address              : Physical address (optional)
- state                : State of residence
- constituency_id (FK) : References constituencies(id)
- created_at           : Registration timestamp
- updated_at           : Last update timestamp

Constraints:
- age >= 18 AND age <= 120

Indexes:
- voter_id, name, constituency_id, state

Purpose: Voter registration database
```

### 7. **votes** - Cast Votes
```sql
Columns:
- id (PK)              : Vote identifier
- voter_id (FK)        : References voters(id)
- candidate_id (FK)    : References candidates(id)
- election_id (FK)     : References elections(id)
- constituency_id (FK) : References constituencies(id)
- vote_timestamp       : When vote was cast
- created_at           : Record creation timestamp

Constraints:
- UNIQUE(voter_id, election_id) : Each voter votes once per election
- ON DELETE CASCADE    : Remove votes when records deleted

Purpose: Stores all individual votes cast
```

### 8. **election_results** - Aggregated Results (Cache Table)
```sql
Columns:
- id (PK)              : Result record ID
- election_id (FK)     : References elections(id)
- constituency_id (FK) : References constituencies(id)
- candidate_id (FK)    : References candidates(id)
- total_votes          : Total votes received
- percentage           : Vote percentage
- rank                 : Ranking (1st, 2nd, 3rd place)
- updated_at           : Last calculation timestamp

Constraints:
- UNIQUE(election_id, constituency_id, candidate_id) : One result per candidate per constituency

Purpose: Materialized view for faster result queries
Note: Should be updated by a TRIGGER after each vote insertion
```

### 9. **admin_users** - Administrator Accounts
```sql
Columns:
- id (PK)              : Admin identifier
- name                 : Admin name
- email (UNIQUE)       : Admin email
- password             : Hashed password (bcrypt)
- role (ENUM)          : super_admin | admin | moderator
- is_active            : Account status
- last_login           : Last login timestamp
- created_at           : Creation timestamp
- updated_at           : Last update timestamp

Purpose: Admin account management
```

### 10. **audit_logs** - Audit Trail
```sql
Columns:
- id (PK)              : Log entry ID
- admin_user_id (FK)   : Admin who performed action
- action               : Action type (CREATE, UPDATE, DELETE)
- table_name           : Affected table
- record_id            : Affected record ID
- old_values (JSON)    : Previous values
- new_values (JSON)    : New values
- ip_address           : IP address of admin
- created_at           : Timestamp

Purpose: Track all admin actions for audit compliance
```

---

## 🔑 Key Relationships

```
parties (1) ──→ (M) candidates
elections (1) ──→ (M) candidates
elections (M) ──→ (M) constituencies (via election_constituencies)
constituencies (1) ──→ (M) candidates
constituencies (1) ──→ (M) voters
voters (1) ──→ (M) votes
candidates (1) ──→ (M) votes
admin_users (1) ──→ (M) audit_logs
```

---

## ✅ Data Integrity Features

1. **Foreign Key Constraints**: Maintain referential integrity
2. **UNIQUE Constraints**: Prevent duplicate data
3. **CHECK Constraints**: Validate data values (age >= 18)
4. **CASCADE DELETE**: Clean removal of related records
5. **RESTRICT DELETE**: Prevent accidental deletion of critical data (parties)

---

## 📊 Performance Optimizations

### Indexes Created:
1. **parties**: abbreviation, name (for quick lookups)
2. **elections**: state, year, type, status (for filtering)
3. **constituencies**: state, district, type, name (for searching)
4. **candidates**: party_id, election_id, constituency_id, name
5. **voters**: voter_id, name, constituency_id, state
6. **votes**: voter_id, candidate_id, election_id, constituency_id, vote_timestamp
7. **election_results**: election_id, constituency_id, candidate_id
8. **admin_users**: email, role
9. **audit_logs**: admin_user_id, created_at, table_name

### Query Optimization Tips:
```sql
-- Use these for common queries:
1. Get votes by constituency:
   SELECT * FROM votes WHERE constituency_id = ?;
   
2. Get results for election:
   SELECT * FROM election_results 
   WHERE election_id = ? 
   ORDER BY constituency_id, rank;
   
3. Get voter voting status:
   SELECT * FROM votes 
   WHERE voter_id = ? AND election_id = ?;
```

---

## 🚀 Scalability Considerations

1. **Vote Storage**: Can handle millions of votes with proper indexing
2. **Archival**: Old elections can be moved to separate tables if needed
3. **Sharding**: votes table can be sharded by state/constituency
4. **Materialized Views**: election_results table caches aggregated counts
5. **Redis Cache**: Results can be cached for real-time updates

---

## 📝 Important Notes

1. **Voter ID**: Should be linked to national voter ID system (NVID)
2. **One Vote Per Election**: Enforced by UNIQUE(voter_id, election_id)
3. **Age Validation**: Database-level check (age >= 18 AND age <= 120)
4. **Results Cache**: Trigger should update election_results after each vote
5. **Audit Trail**: All admin changes logged for compliance

---

## 🔒 Security Best Practices

1. **Passwords**: Always hash with bcrypt (minimum 10 rounds)
2. **Access Control**: Implement role-based access control (RBAC)
3. **Audit Logs**: Log all admin actions
4. **IP Tracking**: Track admin login IPs
5. **Data Encryption**: Encrypt sensitive voter data at rest

---

## 📈 Future Enhancements

1. Add voter preferences/survey table
2. Add poll predictions table
3. Add media coverage tracking
4. Add voter demographics breakdown
5. Add candidate performance ratings
6. Add voter sentiment analysis (NLP)

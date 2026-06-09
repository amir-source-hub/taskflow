# 

Here are some notes, data, information, code that i need and may forget:

## to see the information of tables inside the container :

### 1. Quickest Way: Use psql from your terminal (Recommended)
#### Option A: Connect directly from your host machine
```Bash 
# Connect to the database
docker exec -it taskflow_postgres psql -U postgres -d taskflow
```

Once inside psql, run these useful commands:
```SQL 
-- List all tables
\d

-- List tables with more details
\dt

-- Show schema of a specific table (e.g. users)
\d users

-- Show all data in a table
SELECT * FROM users;

-- List all databases
\l

-- Exit psql
\q
```

#### Option B: Run one-off commands
```Bash 
# List all tables without entering psql
docker exec -it taskflow_postgres psql -U postgres -d taskflow -c "\dt"

# Show structure of users table
docker exec -it taskflow_postgres psql -U postgres -d taskflow -c "\d users"

docker exec -it taskflow_postgres psql -U postgres -c "\l"
```

### 2. Using Drizzle Studio (Visual & Modern)

Drizzle has a built-in web-based studio.
Run this command:
```Bash npx drizzle-kit studio```
Then open your browser at: **http://localhost:4983**
This gives you a nice GUI to browse tables, view data, and run queries.

### 3. Using pgAdmin (GUI Tool)
### 4. Useful Docker Commands
## 1. Architecture Design
```mermaid
flowchart TD
    A[Frontend React App] --> B[API Layer]
    B --> C[Python Execution Engine]
    B --> D[Supabase Database]
    C --> E[Test Case Validator]
    D --> F[User Progress]
    D --> G[Project Data]
```

## 2. Technology Description
- Frontend: React@18 + Tailwind CSS@3 + Vite
- Backend: Express.js + Node.js
- Database: Supabase (PostgreSQL)
- Code Editor: Monaco Editor (VS Code's editor)
- Python Execution: Pyodide (WebAssembly-based Python runtime)
- State Management: Zustand
- Routing: React Router

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with project list |
| /project/:id | Project detail page with code editor |
| /progress | User progress and statistics |
| /login | User login page |
| /register | User registration page |

## 4. API Definitions

### 4.1 Project API
- GET /api/projects: Get all projects
- GET /api/projects/:id: Get project details
- POST /api/projects/:id/submit: Submit code for validation

### 4.2 User API
- POST /api/auth/register: Register new user
- POST /api/auth/login: User login
- GET /api/user/progress: Get user progress
- PUT /api/user/progress: Update user progress

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    A[Client Request] --> B[Express Router]
    B --> C[Project Controller]
    B --> D[User Controller]
    C --> E[Project Service]
    D --> F[User Service]
    E --> G[Pyodide Execution]
    E --> H[Test Case Validation]
    F --> I[Supabase Database]
    G --> J[Code Execution Result]
    H --> K[Validation Result]
    J --> C
    K --> C
    I --> D
```

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
erDiagram
    USER ||--o{ PROGRESS : has
    PROJECT ||--o{ PROGRESS : relates_to
    PROJECT ||--o{ TEST_CASE : has

    USER {
        id UUID
        email String
        password_hash String
        created_at Timestamp
    }

    PROJECT {
        id Integer
        title String
        description Text
        difficulty String
        instructions Text
        solution_code Text
        created_at Timestamp
    }

    TEST_CASE {
        id Integer
        project_id Integer
        input String
        expected_output String
        created_at Timestamp
    }

    PROGRESS {
        id Integer
        user_id UUID
        project_id Integer
        completed Boolean
        attempts Integer
        last_submitted_at Timestamp
        created_at Timestamp
    }
```

### 6.2 Data Definition Language

#### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
```

#### Projects Table
```sql
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    difficulty VARCHAR(50) NOT NULL,
    instructions TEXT NOT NULL,
    solution_code TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON projects TO anon;
GRANT ALL PRIVILEGES ON projects TO authenticated;
```

#### Test Cases Table
```sql
CREATE TABLE test_cases (
    id SERIAL PRIMARY KEY,
    project_id INTEGER NOT NULL REFERENCES projects(id),
    input VARCHAR(255) NOT NULL,
    expected_output VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON test_cases TO anon;
GRANT ALL PRIVILEGES ON test_cases TO authenticated;
```

#### Progress Table
```sql
CREATE TABLE progress (
    id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id),
    project_id INTEGER NOT NULL REFERENCES projects(id),
    completed BOOLEAN DEFAULT FALSE,
    attempts INTEGER DEFAULT 0,
    last_submitted_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, project_id)
);

GRANT SELECT ON progress TO authenticated;
GRANT ALL PRIVILEGES ON progress TO authenticated;
```

### 6.3 Initial Project Data

Insert 10 Python practice projects with varying difficulty levels and test cases.
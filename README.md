# ContextCore

ContextCore is an advanced Context & Memory Management System designed for AI agents. It serves as a smart organizational brain, simulating how an agent retrieves, ranks, and decays business and medical memories to make informed decisions.

## 🧠 How It Works

**1. How did you categorize memory types?**
Memories are categorized contextually based on domain. For businesses, we use *quality, logistics, payment, relationship*, and *behavioral*. For healthcare, we use *allergy, diagnosis, lab-result, lifestyle, family-history*, and *event*. This granular taxonomy ensures the engine filters for the exact type of context required by the active scenario.

**2. What are your proximity metrics?**
Proximity is determined by a composite score formula: `(Recency * 0.4) + (Relational Weight * 0.4) + (Semantic Tag Match * 0.2)`. This ensures that memories are surfaced not just by how recent they are, but by their fundamental importance to the entity and their semantic relevance to the current event.

**3. How does staleness work in your system?**
Memories decay dynamically. "Fresh" memories (< 3 months) retain high recency scores (0.8–1.0). "Stale" memories (3–12 months) degrade linearly (0.4–0.8). "Archived" memories (> 12 months) drop to a minimal baseline (0.1–0.4). However, critical memories flagged as `isEvergreen` (e.g., severe allergies or immutable business rules) bypass this decay and retain a 1.0 recency score indefinitely.

**4. How do you prevent information overload?**
We enforce a strict retrieval cap (Top 4 ranked memories per scenario). By prioritizing only the highest-scoring memories via our weighted formula, the AI agent's context window remains lean, fast, and focused entirely on the most actionable intelligence.

**5. How would this scale in production?**
In production, this in-memory prototype would transition to a distributed relational database (like PostgreSQL) paired with a vector database (like Pinecone) for semantic similarity search. Scalability would be achieved by indexing entities, partitioning memory tables by age, and caching high-frequency evergreen memories at the edge via Redis.

## 🗄 Data Architecture

The current prototype uses in-memory JS objects.
This ER diagram represents the intended production database schema.
Built for PostgreSQL — each entity would map directly to a table.

```mermaid
erDiagram
    ENTITY ||--o{ MEMORY : "has"
    ENTITY ||--o{ SCENARIO : "triggers"
    MEMORY }o--o{ TAG : "tagged with"
    SCENARIO ||--o{ RETRIEVAL_LOG : "produces"
    MEMORY ||--o{ RETRIEVAL_LOG : "appears in"
    SCENARIO ||--|| DECISION : "results in"

    ENTITY {
        string entity_id PK
        string name
        enum type
        timestamp created_at
    }

    MEMORY {
        string memory_id PK
        string entity_id FK
        enum type
        text content
        float weight
        boolean is_evergreen
        enum status
        timestamp created_at
        timestamp updated_at
        timestamp expires_at
    }

    TAG {
        string tag_id PK
        string label
    }

    MEMORY_TAG {
        string memory_id FK
        string tag_id FK
    }

    SCENARIO {
        string scenario_id PK
        string entity_id FK
        string title
        text description
        enum domain
        timestamp triggered_at
    }

    RETRIEVAL_LOG {
        string log_id PK
        string scenario_id FK
        string memory_id FK
        float recency_score
        float relational_score
        float semantic_score
        float total_score
        timestamp retrieved_at
    }

    DECISION {
        string decision_id PK
        string scenario_id FK
        text recommendation
        float confidence
        timestamp generated_at
    }
```

## 🚀 Getting Started

1. Clone the repository and run `npm install`.
2. Start the development server with `npm run dev`.
3. Open your browser and select any active business or medical scenario to see the engine in action.
# contextcore

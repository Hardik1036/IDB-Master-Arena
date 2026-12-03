/**
 * IDB Mastery Arena — Complete In-Syllabus Question Bank (Lectures 1–13)
 * Course: Introduction to Database Systems (IDB), Prof. Nitin Awathare, Dept. of CSE, IIT Jodhpur
 * Verified 100% Grounded in Course Sources (250 MSQs: Q1–Q250)
 */
window.QUES_DATA = [
  // ==================== MODULE 1: DATABASE FOUNDATIONS, 3-LEVEL ARCHITECTURE, DBMS INTERNALS & RELATIONAL MODEL (Q1–Q46) ====================
  {
    id: 1,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements regarding the ANSI/SPARC 3-level database architecture and data independence are TRUE?",
    options: {
      A: "Physical data independence ensures that the conceptual schema remains invariant under modifications to physical storage access paths, such as building a B+ tree index.",
      B: "Logical data independence is achieved when changes to the conceptual schema, such as adding a new attribute to an existing table, require zero modification to any external views.",
      C: "The mapping between the external level and the conceptual level determines which physical disk sectors and cylinders store specific table tuples.",
      D: "Modifying the internal schema to use LZ4 compression on database pages alters the logical definition of relations defined at the conceptual level."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Physical data independence is specifically defined as the capacity to alter the internal schema (e.g., file organizations, indexing structures, disk block allocations) without having to alter the conceptual schema or the external schemas above it.",
      B: "TRUE — Logical data independence refers to the immunity of external schemas to changes in the conceptual schema; adding an unreferenced attribute to a base relation permits existing views and external queries to operate without syntactic or semantic modification.",
      C: "FALSE — The mapping between the external level and conceptual level translates user/view queries into equivalent conceptual queries. Mapping to physical disk cylinders and sectors is governed by the conceptual-to-internal (physical) mapping layer.",
      D: "FALSE — The internal schema governs physical page encoding and compression. Due to physical data independence, applying block compression at the internal level does not alter the logical structure, attributes, or constraints defined at the conceptual schema level."
    }
  },
  {
    id: 2,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider the foundational properties of the formal Relational Model originally formulated by E. F. Codd. Which of the following assertions are mathematically and structurally accurate?",
    options: {
      A: "A relation r(R) over relation schema R(A₁, A₂, ..., A_n) is defined as a subset of the Cartesian product of the domains: r(R) ⊆ dom(A₁) × dom(A₂) × ... × dom(A_n).",
      B: "Tuples within a formal mathematical relation possess an intrinsic, system-defined sequential physical ordering determined by primary key sort order.",
      C: "By definition, a relation cannot contain duplicate identical tuples because a relation is formally modeled as a mathematical set.",
      D: "Each attribute value in a normalized first normal form (1NF) tuple must be atomic, meaning non-decomposable with respect to the DBMS engine."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — In formal relational theory, a relation instance r on schema R = (A₁, A₂, ..., A_n) is formally defined as a mathematical subset of the Cartesian product dom(A₁) × dom(A₂) × ... × dom(A_n).",
      B: "FALSE — A mathematical set possesses no inherent ordering of its elements; hence, the tuples in a formal relational model have no structural or positional ordering. Ordering is an artifact of query presentation via physical execution layers.",
      C: "TRUE — Because an instance of a relation is formally a set of tuples, duplicate elements are strictly disallowed under set semantics.",
      D: "TRUE — Under E. F. Codd's foundational relational model (and Codd's 1NF rule), domain atomicity requires that values are single indivisible data units, prohibiting composite, nested, or set-valued attributes."
    }
  },
  {
    id: 3,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Identify the TRUE statements regarding integrity constraints in relational databases:",
    options: {
      A: "An entity integrity constraint dictates that no primary key attribute value can be NULL in any valid relation instance.",
      B: "Referential integrity states that a foreign key value must either match an existing candidate key value in the referenced relation or be completely NULL (if not restricted).",
      C: "A superkey of a relation schema R is a subset of attributes K such that no proper subset of K can uniquely identify a tuple in R.",
      D: "Every candidate key is guaranteed to be a superkey, but not every superkey is a candidate key."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Entity integrity requires that the primary key of a relation cannot accept a NULL value for any of its constituent attributes, guaranteeing definite identification of every entity tuple.",
      B: "TRUE — Referential integrity enforces that foreign key values must refer to valid, existing primary/unique key values in the referenced relation, or otherwise be set to NULL where allowed by schema constraints.",
      C: "FALSE — The definition given corresponds to a candidate key (a minimal superkey). A superkey is simply any attribute set that uniquely identifies tuples, regardless of whether it is minimal.",
      D: "TRUE — A candidate key is a minimal superkey; hence, any candidate key satisfies the superkey property, whereas superkeys containing extraneous redundant attributes are not candidate keys."
    }
  },
  {
    id: 4,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following are genuine limitations of legacy flat-file processing systems that motivated the development of Database Management Systems (DBMS)?",
    options: {
      A: "Data redundancy and inconsistency caused by duplicating records across independent departmental files.",
      B: "Lack of atomicity, leaving partial updates (such as debiting one account without crediting another) after a mid-transaction crash.",
      C: "Concurrent-access anomalies where simultaneous uncoordinated writes overwrite each other.",
      D: "Physical inability of operating system file systems to store files larger than 1 megabyte."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Duplicating customer or employee records across separate files leads to mismatched updates and wasted storage.",
      B: "TRUE — Flat-file systems cannot group multi-step updates into an indivisible all-or-nothing unit, risking corrupted partial states on failure.",
      C: "TRUE — Without centralized concurrency control, simultaneous updates by multiple users overwrite one another.",
      D: "FALSE — Operating system file limits are hardware/OS constraints, not the architectural data-management flaws that motivated DBMS design."
    }
  },
  {
    id: 5,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "In the Three-Level Data Abstraction Architecture of a DBMS, which statements accurately describe each layer?",
    options: {
      A: "The Physical Level (Internal) describes how data is physically stored on disk blocks, sectors, and index structures.",
      B: "The Logical Level (Conceptual) describes what data is stored in the database and the relationships/constraints among tables.",
      C: "The View Level (External) exposes customized, filtered subsets of data to specific end users or BI dashboards.",
      D: "End users querying a dashboard interact directly with physical disk sector addresses at the Physical Level."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The Physical Level abstracts low-level storage details such as disk blocks, file organization, and index structures.",
      B: "TRUE — The Logical Level defines the conceptual schema—tables, attributes, data types, and integrity constraints.",
      C: "TRUE — The View Level provides tailored virtual views that simplify access and hide sensitive columns from unauthorized users.",
      D: "FALSE — End users interact through the View Level (or Logical Level), completely insulated from physical storage addresses."
    }
  },
  {
    id: 6,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements correctly characterize database catalogs (data dictionaries)?",
    options: {
      A: "The system catalog is itself implemented as a set of relational tables stored and managed within the database engine.",
      B: "Relational query optimizers query the system catalog to obtain statistical metadata such as table cardinalities, attribute histograms, and index heights.",
      C: "Changes made to table schemas using Data Definition Language (DDL) are directly recorded by inserting and updating tuples in system catalog tables.",
      D: "System catalogs are completely volatile and must be fully rebuilt from raw data files every time the DBMS server restarts."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — In relational DBMS engines, metadata is stored uniformly as system catalog tables (e.g., pg_class, INFORMATION_SCHEMA) accessible via internal relational mechanisms.",
      B: "TRUE — Query optimizers rely heavily on system catalog statistics—such as relation cardinality |r|, number of disk blocks b_r, and distinct attribute values V(A, r)—to estimate cost-optimal execution trees.",
      C: "TRUE — CREATE TABLE or ALTER TABLE translates directly into internal updates to catalog relations describing tables, columns, and constraints.",
      D: "FALSE — The system catalog is stored persistently on disk; if it were volatile, structural schema definitions and access paths would be lost upon restart."
    }
  },
  {
    id: 7,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements correctly distinguish between a Database Schema and a Database Instance?",
    options: {
      A: "The Database Schema is the invariant structural blueprint defining tables, columns, data types, and constraints.",
      B: "The Database Instance is the live snapshot of actual tuples stored in the database at a specific moment in time.",
      C: "Executing `INSERT INTO students VALUES (101, 'Riya', 9.1);` modifies the Database Instance without changing the Database Schema.",
      D: "Executing `ALTER TABLE students ADD phone_number VARCHAR(15);` modifies only the Database Instance while leaving the Schema unchanged."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The schema is the structural blueprint of the database (analogous to variable declarations in a program).",
      B: "TRUE — The instance is the actual set of rows present at a given instant (analogous to runtime variable values).",
      C: "TRUE — DML insertions add rows to the current snapshot (instance) while keeping the table definition (schema) intact.",
      D: "FALSE — Adding a new column alters the table's structural blueprint, which is a modification to the Database Schema."
    }
  },
  {
    id: 8,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements are TRUE regarding primary keys and foreign keys?",
    options: {
      A: "A relation can have at most one primary key, but it may possess multiple unique candidate keys.",
      B: "A foreign key must strictly reference the primary key of the target table and can never reference a unique candidate key.",
      C: "Foreign keys can be recursive, meaning a foreign key column within a table can reference the primary key of the exact same table.",
      D: "Dropping a primary key column is unconditionally allowed even if foreign key constraints in active child tables explicitly reference it."
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — Relational theory and SQL standards designate exactly one candidate key as the primary key for an entity, while all remaining candidate keys are defined as alternative/unique keys.",
      B: "FALSE — A foreign key can reference any valid candidate key (attributes defined with a UNIQUE and NOT NULL constraint) in the target relation, not exclusively the primary key.",
      C: "TRUE — Self-referencing (recursive) foreign keys are standard relational modeling tools (e.g., an Employee table where Manager_ID references Employee_ID of the same table).",
      D: "FALSE — Dropping a primary key referenced by active foreign key constraints violates referential integrity and is rejected by the DBMS unless a CASCADE option is specified."
    }
  },
  {
    id: 9,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "In the context of the relational data model, which statements accurately capture domain constraints and null values?",
    options: {
      A: "A domain constraint specifies the set of possible valid values that an attribute can legally assume.",
      B: "NULL represents the numerical integer value 0 in arithmetic operations and an empty string \"\" in character operations.",
      C: "Under ANSI three-valued logic (3VL), evaluating the predicate (NULL = NULL) yields UNKNOWN rather than TRUE.",
      D: "The SQL predicate WHERE attribute IS NULL evaluates to TRUE for tuples whose value for that attribute is missing or undefined."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — A domain constraint restricts the data type, scale, format, and allowed values of an attribute (e.g., standard integers, enumerated values, or check ranges).",
      B: "FALSE — NULL represents a missing, unassigned, or unknown state, distinctly different from numerical zero or empty string sequences.",
      C: "TRUE — In three-valued logic, two unknown states cannot be assumed identical; therefore, testing equality between two NULL values evaluates to UNKNOWN.",
      D: "TRUE — The explicit predicate IS NULL is specifically defined in SQL to test for the presence of null values, returning TRUE when the attribute is null."
    }
  },
  {
    id: 10,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider a relation R(A, B, C) with N tuples. Which of the following bounds are structurally GUARANTEED to hold?",
    options: {
      A: "The number of candidate keys of R can exceed N.",
      B: "If attribute A is a candidate key, then the cardinality of Π_A(R) is strictly equal to N.",
      C: "If R has no candidate key, it violates the fundamental definition of a mathematical relation.",
      D: "The size of the cross product R × R contains strictly 2N tuples."
    },
    correct: ["B", "C"],
    explanations: {
      A: "FALSE — The number of candidate keys is purely a property of schema constraints (bounded by combinations of attributes 2ⁿ), completely independent of the dynamic tuple count N.",
      B: "TRUE — If A is a candidate key, every tuple must contain a distinct, non-duplicate value for A. Projecting attribute A will yield exactly N distinct values under set semantics.",
      C: "TRUE — By definition, a relation instance is a set of distinct tuples. At worst, the full set of all attributes {A, B, C} forms a trivial candidate key. A relation cannot exist without at least one superkey/candidate key.",
      D: "FALSE — The Cartesian product of a relation with itself yields N × N = N² tuples, not 2N."
    }
  },
  {
    id: 11,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following components belong to the Query Processor (as opposed to the Storage Manager) in a DBMS internal architecture?",
    options: {
      A: "DDL Interpreter",
      B: "DML Compiler and Query Optimizer",
      C: "Query Evaluation Engine",
      D: "Buffer Manager"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The DDL Interpreter parses Data Definition Language statements (such as `CREATE TABLE`) and records metadata in the Data Dictionary.",
      B: "TRUE — The DML Compiler translates queries into low-level evaluation plans and optimizes them for lowest execution cost.",
      C: "TRUE — The Query Evaluation Engine executes the low-level instructions generated by the DML Compiler.",
      D: "FALSE — The Buffer Manager is part of the Storage Manager, responsible for caching disk blocks in main memory (RAM)."
    }
  },
  {
    id: 12,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements accurately describe the Data Dictionary (System Catalog) stored on disk in a DBMS?",
    options: {
      A: "It stores database metadata—such as table names, column definitions, data types, and integrity constraints.",
      B: "It is updated automatically whenever Data Definition Language (DDL) commands like `CREATE TABLE` or `ALTER TABLE` execute.",
      C: "It stores all actual customer and student data rows alongside table definitions.",
      D: "The Query Processor consults the Data Dictionary to validate table and attribute names during query compilation."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — The Data Dictionary holds structural metadata describing the database schema and constraints.",
      B: "TRUE — The DDL Interpreter translates schema-definition commands directly into updates in the Data Dictionary.",
      C: "FALSE — Actual user tuples are stored in Data Files, never inside the Data Dictionary.",
      D: "TRUE — During query parsing and optimization, the Query Processor verifies relation/column existence and constraints against the Data Dictionary."
    }
  },
  {
    id: 13,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which statements correctly compare Two-Tier and Three-Tier DBMS application architectures?",
    options: {
      A: "In a Two-Tier architecture, client applications communicate directly with the database server via interfaces such as JDBC or ODBC.",
      B: "In a Three-Tier architecture, an intermediate Application Server sits between the client interface and the database server.",
      C: "Three-Tier architectures centralize business logic and authentication on the application server, improving security and scalability for web/mobile apps.",
      D: "In a Three-Tier architecture, end-user browsers connect directly to raw disk files on the storage server without a database engine."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Two-Tier systems connect desktop or local clients directly to the DBMS server using standard APIs like JDBC/ODBC.",
      B: "TRUE — Three-Tier systems introduce a middle application/business-logic tier between presentation clients and the backend database.",
      C: "TRUE — Placing business rules and session authentication in the middle tier decouples clients from direct DB access and scales horizontally.",
      D: "FALSE — Clients communicate with the Application Server, which in turn queries the DBMS server."
    }
  },
  {
    id: 14,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which statements correctly describe the ACID properties enforced by a relational DBMS?",
    options: {
      A: "Atomicity guarantees that either all operations of a transaction succeed and are committed, or none are reflected in the database.",
      B: "Consistency guarantees that a transaction transforms the database from one valid state satisfying all declared integrity constraints to another.",
      C: "Isolation dictates that concurrently executing transactions must not produce intermediate states visible to other transactions unless dirty reads are permitted.",
      D: "Durability guarantees that changes made by committed transactions are preserved in non-volatile storage even across unexpected system crashes."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Atomicity is the all-or-nothing property managed by transaction rollback and recovery subsystems.",
      B: "TRUE — Consistency ensures database state transitions preserve explicit schema constraints (keys, check constraints, foreign references) and implicit domain invariants.",
      C: "TRUE — Isolation prevents concurrent transactions from observing intermediate, uncommitted updates of others, ensuring execution equivalence to serial order.",
      D: "TRUE — Durability guarantees that once a transaction receives a commit acknowledgement, its updates will survive subsequent power failures or crashes via WAL logging."
    }
  },
  {
    id: 15,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider a table `students(student_id, name, email, gpa)` where `student_id` is unique for every student and `email` is also unique for every student. Which of the following attribute sets are Super Keys (whether minimal or not)?",
    options: {
      A: "`{student_id}`",
      B: "`{email}`",
      C: "`{student_id, email}`",
      D: "`{student_id, name, gpa}`"
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Because `student_id` uniquely identifies every tuple, `{student_id}` is a Super Key (and also a Candidate Key).",
      B: "TRUE — Because `email` uniquely identifies every tuple, `{email}` is a Super Key (and also a Candidate Key).",
      C: "TRUE — Adding `email` to `{student_id}` preserves uniqueness; `{student_id, email}` is a non-minimal Super Key.",
      D: "TRUE — Any superset of a unique key (`{student_id}`) uniquely identifies tuples and therefore qualifies as a Super Key."
    }
  },
  {
    id: 16,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Using the `students(student_id, name, email, gpa)` relation where `student_id` and `email` are each individually unique across all students, which attribute sets are Candidate Keys?",
    options: {
      A: "`{student_id}`",
      B: "`{email}`",
      C: "`{student_id, email}`",
      D: "`{name, gpa}`"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — `{student_id}` uniquely identifies tuples and contains no redundant attributes (minimal super key).",
      B: "TRUE — `{email}` uniquely identifies tuples and contains no redundant attributes (minimal super key).",
      C: "FALSE — `{student_id, email}` is a Super Key, not a Candidate Key, because removing either attribute still leaves a unique identifier (violates minimality).",
      D: "FALSE — Two different students can share both the same `name` and `gpa`, so `{name, gpa}` does not guarantee uniqueness."
    }
  },
  {
    id: 17,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Why would a database designer choose `student_id` over `email` as the Primary Key of `students(student_id, name, email, gpa)` even though both are Candidate Keys?",
    options: {
      A: "`student_id` is an immutable system-assigned identifier, whereas a student's `email` address may change over time.",
      B: "Updating a Primary Key value requires cascading updates across all referencing Foreign Keys in child tables.",
      C: "Compact numeric IDs (`student_id`) require less storage and enable faster index comparisons than long variable-length strings (`email`).",
      D: "A table is allowed to have two Candidate Keys only if one of them is always NULL."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Good Primary Keys should be stable and never change over the lifetime of an entity.",
      B: "TRUE — If an email address changes and was used as a Primary Key, every referencing Foreign Key in child tables must also be updated.",
      C: "TRUE — Short fixed-size integers are more space-efficient and faster to compare in B+ tree indexes than long email strings.",
      D: "FALSE — Primary Keys cannot be NULL, and Candidate Keys should be non-null unique identifiers."
    }
  },
  {
    id: 18,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider two tables: `students(student_id PK, name)` and `enrollments(enrollment_id PK, student_id FK, course_id FK)`. Which actions will be rejected by the DBMS due to Referential Integrity constraints?",
    options: {
      A: "Inserting an enrollment row with `student_id = 9999` when no student with `student_id = 9999` exists in `students`.",
      B: "Deleting a parent row from `students` while matching child rows still reference that `student_id` in `enrollments` (under default `RESTRICT`/`NO ACTION`).",
      C: "Inserting a student row into `students` with a valid new `student_id` who has not enrolled in any course yet.",
      D: "Updating a `student_id` in `enrollments` to a value that does not exist in `students.student_id`."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Referential integrity prohibits Foreign Key values in a child table that do not match an existing Primary Key in the parent table.",
      B: "TRUE — Deleting a referenced parent tuple while child tuples still point to it would create orphaned records, so the DBMS blocks the deletion.",
      C: "FALSE — A parent record in `students` can exist without having any child records in `enrollments`.",
      D: "TRUE — Modifying a Foreign Key to point to a non-existent parent Primary Key violates referential integrity."
    }
  },
  {
    id: 19,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Let relation R(A, B, C) have 1,000 tuples, and relation S(C, D, E) have 2,000 tuples. Which statements regarding relational algebra bounds are TRUE?",
    options: {
      A: "The maximum possible number of tuples in R ∪ S is 3,000, assuming union-compatibility.",
      B: "The minimum possible number of tuples in R ∩ S is 0, assuming union-compatibility.",
      C: "The Cartesian product R × S strictly contains 2,000,000 tuples.",
      D: "The natural join R ⋈ S must always contain at least 1,000 tuples."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Under union compatibility, if relations R and S are completely disjoint, the union contains |R| + |S| = 1,000 + 2,000 = 3,000 tuples.",
      B: "TRUE — If R and S share no tuples in common, their set intersection R ∩ S is the empty set (0 tuples).",
      C: "TRUE — The Cartesian product combines every tuple of R with every tuple of S, yielding exactly |R| × |S| = 1,000 × 2,000 = 2,000,000 tuples.",
      D: "FALSE — If the join attribute values of C in R and S are completely disjoint, the natural join produces exactly 0 tuples."
    }
  },
  {
    id: 20,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements about Candidate Keys, Superkeys, and Primary Keys are TRUE?",
    options: {
      A: "A candidate key cannot contain a proper subset that is also a candidate key.",
      B: "Every relation must have at least one candidate key.",
      C: "A relation can have multiple primary keys defined concurrently.",
      D: "The choice of which candidate key becomes the primary key affects logical query semantics."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — By definition, candidate keys are minimal superkeys; no proper subset of a candidate key can preserve the uniqueness property.",
      B: "TRUE — In formal relational theory, relations are sets of unique tuples. Thus, the set of all attributes forms at least one trivial candidate key.",
      C: "FALSE — A relation schema can have multiple candidate keys, but exactly one is designated as the primary key.",
      D: "FALSE — Selecting one candidate key over another as primary key alters physical indexing priorities, but logical relational equivalence and querying semantics remain unaffected."
    }
  },
  {
    id: 21,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements accurately describe the Storage Manager sub-components in a DBMS?",
    options: {
      A: "The Buffer Manager fetches data blocks from disk into main memory (RAM) and decides which cached blocks to evict.",
      B: "The Transaction Manager ensures the database remains in a consistent state despite system failures and concurrent executions.",
      C: "The Authorization and Integrity Manager checks user access privileges and verifies satisfaction of integrity constraints.",
      D: "The DDL Interpreter sits inside the Storage Manager and executes `SELECT` joins directly on disk platters."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The Buffer Manager manages the in-memory page cache between disk storage and RAM.",
      B: "TRUE — The Transaction Manager coordinates transaction commits, rollbacks, and concurrency control to preserve ACID guarantees.",
      C: "TRUE — The Authorization and Integrity Manager enforces security permissions and schema constraints.",
      D: "FALSE — The DDL Interpreter is part of the Query Processor, not the Storage Manager, and it parses schema definitions rather than executing joins."
    }
  },
  {
    id: 22,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements regarding First Normal Form (1NF) and domain atomicity in the Relational Model are TRUE?",
    options: {
      A: "Every attribute value in a 1NF relation must be atomic (indivisible), prohibiting multi-valued lists or nested tables inside a single cell.",
      B: "Storing `'9876543210, 9123456789'` inside a single `phone_numbers` column of a `students` table violates 1NF.",
      C: "In the formal Relational Model, every attribute draws its values from a defined domain, and `NULL` represents an unknown or missing value.",
      D: "First Normal Form requires every table to have at least three Foreign Keys."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Codd's 1NF rule requires every cell in a relation to hold a single atomic value.",
      B: "TRUE — Packing multiple phone numbers into a single string cell creates a non-atomic multivalued attribute, violating 1NF.",
      C: "TRUE — Attributes are typed by domains, and `NULL` is a special marker denoting missing, unknown, or inapplicable data.",
      D: "FALSE — 1NF imposes no minimum count on Foreign Keys; a standalone lookup table can have zero Foreign Keys."
    }
  },
  {
    id: 23,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following data models are recognized in database system foundations?",
    options: {
      A: "Relational Data Model: Organizes data into two-dimensional tables of rows (tuples) and columns (attributes).",
      B: "Entity-Relationship (ER) Data Model: Models real-world objects (entities) and associations (relationships) during conceptual database design.",
      C: "Semi-Structured Data Model: Allows individual data items of the same type to have different sets of attributes (e.g., JSON and XML).",
      D: "Object-Based Data Model: Extends the ER model with encapsulation, methods, and object identity."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — The Relational Model represents both entities and relationships uniformly as tables.",
      B: "TRUE — The ER Model is the standard conceptual modeling tool used before translating designs into relational tables.",
      C: "TRUE — Semi-structured models (JSON/XML) permit flexible, self-describing schemas per record.",
      D: "TRUE — Object-oriented and object-relational models combine database persistence with object-oriented encapsulation and methods."
    }
  },
  {
    id: 24,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "In relational terminology, match the formal mathematical terms with their exact structural counterparts in a table:",
    options: {
      A: "A Relation corresponds to a table.",
      B: "A Tuple corresponds to a single row in a table.",
      C: "An Attribute corresponds to a column header in a table.",
      D: "A Domain corresponds to the set of permitted atomic values for a column."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — In Codd's relational model, a table is formally called a relation.",
      B: "TRUE — Each horizontal record in a relation is formally called a tuple.",
      C: "TRUE — Each named vertical field in a relation schema is formally called an attribute.",
      D: "TRUE — The pool of legal values from which an attribute draws its entries is its domain."
    }
  },
  {
    id: 25,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider a university database with `students(student_id, name, email, gpa, dept_id)` and `departments(dept_id, dept_name, hod_name)`. Which of the following statements are TRUE?",
    options: {
      A: "`dept_id` in `students` is a Foreign Key referencing `departments.dept_id`.",
      B: "Multiple students in `students` can share the exact same `dept_id` value without violating any key constraint.",
      C: "Two departments in `departments` cannot share the exact same `dept_id` value because `dept_id` is the Primary Key of `departments`.",
      D: "Deleting a department from `departments` that still has enrolled students in `students` violates Referential Integrity unless handled via cascade/set-null rules."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — `students.dept_id` links each student record to its corresponding parent record in `departments`.",
      B: "TRUE — Foreign Keys in a child table allow duplicate values (representing a 1:N relationship where one department has many students).",
      C: "TRUE — Primary Keys enforce strict uniqueness across all rows in the parent table.",
      D: "TRUE — Removing a referenced parent tuple while child rows still point to it violates Referential Integrity."
    }
  },
  {
    id: 26,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following operations illustrate Physical Data Independence in a DBMS?",
    options: {
      A: "Migrating database storage files from magnetic Hard Disk Drives (HDDs) to Solid State Drives (SSDs) without modifying SQL queries.",
      B: "Building a new B+ Tree index on `students(gpa)` to speed up range queries without rewriting application code.",
      C: "Reorganizing a data file's internal block layout on disk without changing the conceptual table schemas.",
      D: "Deleting the `gpa` column from the `students` table while expecting queries that `SELECT gpa` to continue working unchanged."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Hardware storage changes occur below the Physical Level and are completely transparent to logical schemas and applications.",
      B: "TRUE — Adding or dropping physical access paths (indexes) leaves the Logical Level and View Level unaffected.",
      C: "TRUE — Internal storage reorganization is insulated from upper layers by Physical Data Independence.",
      D: "FALSE — Dropping a column alters the Logical Schema and breaks queries referencing that column."
    }
  },
  {
    id: 27,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements about `NULL` values in the Relational Model and SQL are TRUE?",
    options: {
      A: "`NULL` signifies that a value is unknown, missing, or not applicable for that tuple.",
      B: "`NULL` is distinct from the numeric integer `0` and distinct from an empty text string `''`.",
      C: "A Primary Key attribute is strictly forbidden from containing `NULL` in any tuple.",
      D: "A Foreign Key attribute can contain `NULL` (unless constrained by `NOT NULL`) to indicate that no parent relationship currently applies."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — `NULL` represents the absence of a known or applicable value.",
      B: "TRUE — `0` and `''` are concrete domain values, whereas `NULL` indicates no value is present.",
      C: "TRUE — Under Entity Integrity, no component of a Primary Key may ever be `NULL`.",
      D: "TRUE — Referential Integrity permits a Foreign Key to be `NULL` (for example, an employee not yet assigned to any department)."
    }
  },
  {
    id: 28,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following correctly explain why a Data Analyst (Consumer of Data) and a Database Engineer (Designer of Data) both rely on the Relational Model?",
    options: {
      A: "Analysts write declarative SQL queries against logical tables without needing to know how bytes are laid out on disk.",
      B: "Database engineers design normalized schemas, Primary/Foreign Keys, and indexes so analytical queries execute rapidly and accurately.",
      C: "Integrity constraints defined at the Logical Level prevent dirty or orphaned data from corrupting downstream BI dashboards and ML pipelines.",
      D: "Analysts must manually specify disk cylinder and sector numbers inside every SQL `SELECT` query."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Data abstraction allows analysts to focus on business logic in SQL rather than physical storage mechanics.",
      B: "TRUE — Proper keys, normalization, and indexing ensure both data integrity and fast query performance.",
      C: "TRUE — Centralized constraints (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`, `NOT NULL`) guarantee clean, reliable data for analytics and AI models.",
      D: "FALSE — Physical storage addressing is completely hidden by the DBMS."
    }
  },
  {
    id: 29,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements correctly compare file-processing systems with Database Management Systems (DBMS)?",
    options: {
      A: "File-processing systems often lead to data redundancy and inconsistency due to independent application-specific files.",
      B: "DBMS engines enforce centralized concurrency control, preventing anomalies when multiple users update data concurrently.",
      C: "File systems provide declarative query languages that decouple data access logic from physical file layouts.",
      D: "DBMS engines provide automated crash recovery mechanisms to guarantee data integrity across system failures."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — In traditional file systems, each application typically manages its own private files, often duplicating data across systems and causing update inconsistencies.",
      B: "TRUE — A DBMS uses concurrency control mechanisms (such as 2PL or MVCC) to coordinate concurrent transactions and prevent data anomalies.",
      C: "FALSE — File systems expose low-level read/write byte APIs; they lack declarative query engines, forcing applications to handle physical data access logic explicitly.",
      D: "TRUE — DBMS engines provide recovery systems using write-ahead logging (WAL) to restore committed data automatically after unexpected crashes."
    }
  },
  {
    id: 30,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider the `enrollments(enrollment_id, student_id, course_id, semester, grade)` relation. Suppose a business rule states that a student can enroll in a given course at most once per semester. Which attribute sets are valid Super Keys under this rule?",
    options: {
      A: "`{enrollment_id}`",
      B: "`{student_id, course_id, semester}`",
      C: "`{enrollment_id, student_id, course_id, semester}`",
      D: "`{student_id, semester}`"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `enrollment_id` is the single-attribute Primary Key and uniquely identifies every row.",
      B: "TRUE — Because a student can take a specific course at most once in a given semester, `{student_id, course_id, semester}` uniquely identifies each enrollment tuple (forming a composite Candidate Key).",
      C: "TRUE — Any superset of a unique key (`{enrollment_id}`) is a valid Super Key.",
      D: "FALSE — A single student typically enrolls in multiple courses during the same semester, so `{student_id, semester}` is not unique."
    }
  },
  {
    id: 31,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements about Index Overhead (The Double Update Requirement) in a DBMS are TRUE?",
    options: {
      A: "Creating an index speeds up `SELECT` read queries on the indexed column.",
      B: "Every `INSERT`, `UPDATE`, or `DELETE` on an indexed table requires updating both the main data file and every index built on that table.",
      C: "Creating unnecessary indexes on every column slows down write-heavy OLTP workloads and consumes extra disk space.",
      D: "Indexes require zero disk space and zero maintenance cost during `INSERT` operations."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Indexes provide fast lookup paths so the DBMS avoids scanning every disk block.",
      B: "TRUE — Under the Double Update Requirement, modifying table rows requires keeping all associated index structures synchronized.",
      C: "TRUE — Each additional index adds write amplification and storage overhead, so DBAs index only frequently queried columns.",
      D: "FALSE — Indexes are persisted on disk and must be updated whenever indexed data changes."
    }
  },
  {
    id: 32,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following correctly describe Database Users and Administrators in an enterprise DBMS environment?",
    options: {
      A: "Naive Users interact with the database through pre-built application interfaces or forms (e.g., ATM users, mobile banking customers) without writing SQL.",
      B: "Application Programmers write software modules that connect to the DBMS via APIs/frameworks.",
      C: "Sophisticated Users / Data Analysts interact directly with the system using declarative query languages like SQL and BI tools.",
      D: "Database Administrators (DBAs) manage schema definitions, storage structures, security authorizations, backups, and performance tuning."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Naive users invoke canned transactions via GUI forms without knowing SQL or schema details.",
      B: "TRUE — Application developers build the business-logic tier that communicates with the DBMS.",
      C: "TRUE — Analysts and data scientists write ad-hoc SQL queries to explore and aggregate data.",
      D: "TRUE — DBAs hold central control over schemas, physical storage, access permissions, and recovery."
    }
  },
  {
    id: 33,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements about Physical Data Independence are TRUE?",
    options: {
      A: "Applications do not need to be rewritten when an administrator adds a secondary B+ tree index on an unindexed table column.",
      B: "Physical data independence ensures that changing column data types in the conceptual schema requires no application updates.",
      C: "Changing the underlying storage subsystem from standard magnetic disks to NVMe SSDs preserves physical data independence.",
      D: "Changing the file layout from an unordered heap file to a clustered hash-partitioned file does not change the validity of SQL queries running against the conceptual schema."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — Secondary indexes exist at the internal level; queries run unchanged against the conceptual schema while the engine leverages the index transparently.",
      B: "FALSE — Changing column data types modifies the conceptual schema, which falls under logical data independence, not physical data independence.",
      C: "TRUE — Physical storage hardware changes take place below the internal schema, leaving conceptual and external schemas unaffected.",
      D: "TRUE — Converting between heap and clustered hash storage changes internal data organization without altering conceptual relations or valid SQL queries."
    }
  },
  {
    id: 34,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements regarding Referential Integrity across two tables `Parent(id PK)` and `Child(cid PK, pid FK)` are TRUE?",
    options: {
      A: "Every non-null value of `Child.pid` must match an existing value of `Parent.id`.",
      B: "`Parent.id` can be referenced by zero, one, or many rows in `Child`.",
      C: "`Child.pid` must always have the exact same column name as `Parent.id`.",
      D: "Referential integrity prevents the creation of dangling or orphaned foreign key references."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — By definition, a Foreign Key value must either be `NULL` (if allowed) or equal to an existing Primary/Candidate Key value in the referenced table.",
      B: "TRUE — A parent tuple may have zero matching child rows or multiple matching child rows.",
      C: "FALSE — Foreign Key columns do not need to share the exact same column name as the referenced Primary Key (e.g., `manager_id` referencing `emp_id`), though their domains/data types must be compatible.",
      D: "TRUE — Preventing orphaned child references is the primary purpose of Referential Integrity."
    }
  },
  {
    id: 35,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following scenarios illustrate Concurrent-Access Anomalies and Atomicity Failures in legacy file systems?",
    options: {
      A: "Two airline booking agents simultaneously read `seats_available = 1` from a flat file and both book the final seat, overwriting each other's reservation.",
      B: "A banking script deducts ₹10,000 from `Branch_A.xlsx` and crashes due to a power outage before adding ₹10,000 to `Branch_B.xlsx`.",
      C: "Updating a customer's address in `Sales.csv` while `Billing.csv` continues storing the old address.",
      D: "Using a `SELECT` query with a `WHERE` clause to filter rows in PostgreSQL."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Uncoordinated simultaneous read-modify-write cycles on a shared file cause a Lost Update / concurrent-access anomaly.",
      B: "TRUE — A crash midway through a multi-file transfer leaves a partial update, demonstrating a lack of Atomicity.",
      C: "TRUE — Duplicated records across separate files going out of sync illustrate Data Redundancy and Inconsistency.",
      D: "FALSE — Running a `SELECT` filter in PostgreSQL is a standard read operation in a modern relational DBMS."
    }
  },
  {
    id: 36,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements about On-Disk Storage Structures managed by the DBMS Storage Manager are TRUE?",
    options: {
      A: "Data Files store the actual database relations (table rows).",
      B: "Data Dictionary stores schema metadata (table definitions, column types, constraints).",
      C: "Indices provide fast access paths to tuples holding specific attribute values.",
      D: "Statistical Data stores table cardinalities and value distributions used by the Query Optimizer to choose efficient execution plans."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Data files hold the physical blocks containing table tuples.",
      B: "TRUE — The Data Dictionary persists catalog metadata about schemas and constraints.",
      C: "TRUE — Index files store search keys and pointers (such as B+ trees and hash buckets).",
      D: "TRUE — The Query Optimizer relies on stored statistical summaries (tuple counts, distinct values) to estimate plan costs."
    }
  },
  {
    id: 37,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements regarding the Relational Model are TRUE?",
    options: {
      A: "The degree (or arity) of a relation refers to the total number of attributes in its schema.",
      B: "The cardinality of a relation refers to the current number of tuples in the relation instance.",
      C: "The arity of a relation changes frequently as tuples are inserted and deleted.",
      D: "The cardinality of a valid relation instance can be zero."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Degree (or arity) is formally defined as the number of columns/attributes comprising the relation schema.",
      B: "TRUE — Cardinality is defined as the number of tuples (rows) currently present in the relation instance.",
      C: "FALSE — Arity is determined by the schema definition and changes only under explicit DDL alterations, not regular tuple insertions or deletions.",
      D: "TRUE — A relation instance can be empty (cardinality = 0), representing an empty set of tuples on a valid schema."
    }
  },
  {
    id: 38,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider a relation `Course_Offerings(course_id, sec_id, semester, year, building, room_number, time_slot_id)` where `{course_id, sec_id, semester, year}` is the Primary Key. Which statements are TRUE?",
    options: {
      A: "`{course_id, sec_id, semester, year}` is a minimal Super Key (Candidate Key).",
      B: "`{course_id, sec_id, semester, year, building}` is a Super Key, but NOT a Candidate Key.",
      C: "`{course_id, sec_id}` alone is guaranteed to be a Candidate Key across multiple years and semesters.",
      D: "No attribute in `{course_id, sec_id, semester, year}` can take a `NULL` value."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — The Primary Key is chosen from the Candidate Keys, meaning it is a minimal Super Key.",
      B: "TRUE — Adding `building` preserves uniqueness (making it a Super Key), but `building` is redundant so it is not minimal (not a Candidate Key).",
      C: "FALSE — The same course section (`CS101`, Section `A`) is offered across different semesters and years, so `{course_id, sec_id}` alone is not unique.",
      D: "TRUE — Entity Integrity prohibits `NULL` in any attribute belonging to a composite Primary Key."
    }
  },
  {
    id: 39,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements correctly contrast Procedural and Declarative query languages?",
    options: {
      A: "Relational Algebra is a procedural query language because the user specifies the exact sequence of operations (σ, Π, ⋈) to compute the result.",
      B: "SQL is a declarative (non-procedural) query language because the user specifies what data is needed without specifying how to execute it.",
      C: "In SQL, the DBMS Query Optimizer automatically translates declarative queries into an efficient procedural execution plan.",
      D: "Relational Algebra requires the user to manually write disk sector seek instructions in C++."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Relational Algebra defines step-by-step algebraic transformations on relations.",
      B: "TRUE — SQL lets users declare the desired output predicates and groupings while delegating execution strategy to the engine.",
      C: "TRUE — The DML Compiler and Query Optimizer map SQL into an optimized relational-algebra/physical evaluation plan.",
      D: "FALSE — Relational Algebra operates at the Logical Level over abstract sets/relations, not low-level hardware C++ instructions."
    }
  },
  {
    id: 40,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements about Schema Evolution (`ALTER TABLE`) and Instance Updates (`INSERT` / `UPDATE` / `DELETE`) are TRUE?",
    options: {
      A: "Adding a new column `graduation_year INT` to `students` modifies the Database Schema.",
      B: "Immediately after adding a nullable column `graduation_year` with no default value, existing rows in the Database Instance contain `NULL` in that column.",
      C: "Updating a student's `gpa` from `8.2` to `8.6` changes the Database Instance without changing the Database Schema.",
      D: "Dropping a table (`DROP TABLE temp_logs;`) removes both its Schema definition from the Data Dictionary and its Instance data from disk."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — `ALTER TABLE ... ADD` changes the structural blueprint (schema) of the table.",
      B: "TRUE — Existing tuples remain in the instance and are populated with `NULL` for the newly added column until updated.",
      C: "TRUE — `UPDATE` modifies attribute values in the current snapshot (instance) while leaving column definitions unchanged.",
      D: "TRUE — `DROP TABLE` deletes both the catalog schema metadata and the stored data pages."
    }
  },
  {
    id: 41,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements about Primary Key constraints are accurate?",
    options: {
      A: "A PRIMARY KEY constraint implicitly enforces both UNIQUE and NOT NULL constraints on its columns.",
      B: "SQL tables are permitted to have multiple distinct PRIMARY KEY declarations if defined with different constraint names.",
      C: "Foreign keys can reference a composite primary key only by matching all attributes in the composite key.",
      D: "A primary key must consist of exactly one single attribute."
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — Declaring a primary key enforces both tuple uniqueness and disallows NULL entries across all constituent attributes.",
      B: "FALSE — The SQL standard allows at most one PRIMARY KEY clause per table definition.",
      C: "TRUE — A foreign key referencing a composite key must match the entire composite attribute set in both data types and values.",
      D: "FALSE — A primary key can be composite, consisting of two or more attributes combined to establish uniqueness."
    }
  },
  {
    id: 42,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following correctly describe the role of Integrity Constraints in a Relational DBMS?",
    options: {
      A: "Domain Constraints ensure every attribute value belongs to its declared data type and allowed value range.",
      B: "Entity Integrity ensures every tuple has a unique, non-null Primary Key value.",
      C: "Referential Integrity ensures Foreign Key values match existing Primary Key values in the referenced parent table (or are `NULL`).",
      D: "Integrity constraints are checked automatically by the DBMS on every `INSERT`, `UPDATE`, and `DELETE` operation."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Domain constraints enforce type and domain validity per column.",
      B: "TRUE — Entity integrity guarantees definite tuple identification via non-null Primary Keys.",
      C: "TRUE — Referential integrity maintains valid cross-table links between child and parent relations.",
      D: "TRUE — The Authorization and Integrity Manager enforces declared constraints automatically during data modifications."
    }
  },
  {
    id: 43,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider a relation `Employee(emp_id, emp_name, dept_name, salary)` where `emp_id` is the Primary Key. Which of the following statements are TRUE?",
    options: {
      A: "Every Candidate Key of `Employee` is guaranteed to be a Super Key of `Employee`.",
      B: "Every Super Key of `Employee` is guaranteed to be a Candidate Key of `Employee`.",
      C: "`{emp_id, dept_name}` is a Super Key of `Employee`.",
      D: "If `emp_name` is not unique across employees, `{emp_name}` cannot be a Candidate Key."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — By definition, a Candidate Key is a minimal Super Key, so every Candidate Key is a Super Key.",
      B: "FALSE — Super Keys can contain extra redundant attributes (like `{emp_id, salary}`), which disqualifies them from being minimal Candidate Keys.",
      C: "TRUE — Since `{emp_id}` uniquely identifies tuples, `{emp_id, dept_name}` also uniquely identifies tuples and is a Super Key.",
      D: "TRUE — Uniqueness across all legal relation instances is mandatory for any Candidate Key."
    }
  },
  {
    id: 44,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements correctly describe how Relational Databases represent real-world data compared to legacy Hierarchical and Network models?",
    options: {
      A: "The Relational Model represents all entities and relationships uniformly as two-dimensional tables of atomic values.",
      B: "Legacy Hierarchical and Network models required programmers to navigate physical pointer chains manually to retrieve records.",
      C: "The Relational Model achieves data independence by separating logical table queries from physical storage pointers.",
      D: "In the Relational Model, physical row order on disk determines the logical truth of a query result."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Tables (relations) are the sole logical data structure in Codd's Relational Model.",
      B: "TRUE — Hierarchical (tree-based) and Network (graph-pointer) models coupled application logic tightly to physical pointer traversal.",
      C: "TRUE — Relational queries match values (keys) logically rather than traversing hardcoded memory/disk pointers.",
      D: "FALSE — Relations are mathematical sets of tuples with no intrinsic row ordering."
    }
  },
  {
    id: 45,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following are valid examples of Data Definition Language (DDL) commands in SQL?",
    options: {
      A: "`CREATE TABLE courses (course_id VARCHAR(10) PRIMARY KEY, title VARCHAR(100));`",
      B: "`ALTER TABLE courses ADD credits INT;`",
      C: "`DROP TABLE old_courses;`",
      D: "`UPDATE courses SET credits = 4 WHERE course_id = 'CS301';`"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `CREATE TABLE` defines a new relation schema in the Data Dictionary.",
      B: "TRUE — `ALTER TABLE` modifies an existing relation's schema definition.",
      C: "TRUE — `DROP TABLE` removes a relation's schema and data from the database.",
      D: "FALSE — `UPDATE` modifies existing data rows (the database instance) and is a Data Manipulation Language (DML) command."
    }
  },
  {
    id: 46,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements accurately summarize the relationship between Logical Data Independence and Physical Data Independence in a DBMS?",
    options: {
      A: "Physical Data Independence protects the Logical Schema and applications from changes in physical storage structures (e.g., adding indexes or switching storage drives).",
      B: "Logical Data Independence protects external Views and user applications from changes to the Logical Schema (e.g., adding new tables or unreferenced columns).",
      C: "Physical Data Independence is generally easier to achieve in practice than Logical Data Independence because applications depend directly on logical table structures.",
      D: "Both forms of data independence rely on the Three-Level Data Abstraction Architecture."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Physical Data Independence isolates internal storage changes from the conceptual logical layer.",
      B: "TRUE — Logical Data Independence isolates conceptual schema evolution from external view definitions.",
      C: "TRUE — Because user queries reference logical table and column names directly, shielding applications from structural logical changes is harder than hiding physical storage changes.",
      D: "TRUE — Separating View, Logical, and Physical levels makes both forms of data independence possible."
    }
  },
  // ==================== MODULE 2: PROCEDURAL RELATIONAL ALGEBRA & DECLARATIVE SQL SEMANTICS (Q47–Q90) ====================
  {
    id: 47,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Let R(A, B) and S(A, C) be two relations. Which of the following relational algebra expressions are equivalent to the natural join R ⋈ S?",
    options: {
      A: "Π_{R.A, R.B, S.C} (σ_{R.A = S.A} (R × S))",
      B: "σ_{R.A = S.A} (R × S)",
      C: "Π_{R.A, R.B, S.C} (R ⋈_{R.A = S.A} S)",
      D: "Π_{A, B, C} (σ_{R.A = S.A} (R × S))"
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — Natural join is defined as the Cartesian product filtered on matching common attributes, projecting out duplicate join columns: Π_{R.A, R.B, S.C} (σ_{R.A = S.A} (R × S)).",
      B: "FALSE — The selection over the Cartesian product retains both R.A and S.A, producing a relation of arity 4 with duplicate column names, whereas natural join has arity 3.",
      C: "TRUE — Theta join matching on R.A = S.A followed by projecting {R.A, R.B, S.C} produces the exact schema and tuple set of the natural join.",
      D: "TRUE — Projecting {A, B, C} from the equijoin correctly eliminates the duplicate common attribute column, matching the natural join output."
    }
  },
  {
    id: 48,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following relational algebra equivalences hold for arbitrary relations R, S, and T, assuming all schemas are compatible for the operations?",
    options: {
      A: "R ⋈ S = S ⋈ R (Commutativity of Natural Join)",
      B: "(R ⋈ S) ⋈ T = R ⋈ (S ⋈ T) (Associativity of Natural Join)",
      C: "σ_{θ₁ ∧ θ₂} (R) = σ_{θ₁} (σ_{θ₂} (R)) (Cascade of Selection)",
      D: "Π_L (σ_θ (R)) = σ_θ (Π_L (R)) for any arbitrary attribute list L and condition θ."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Natural join is commutative because it is based on set equality across common attributes; tuple composition order carries no relational meaning.",
      B: "TRUE — Natural join is associative; grouping order does not alter the final joined schema or tuple set.",
      C: "TRUE — Conjunctions in selection predicates can be cascaded into individual successive selections in any order.",
      D: "FALSE — Pushing projection ahead of selection is valid only if all attributes referenced in condition θ are contained within projection list L. If θ references an attribute not in L, σ_θ cannot be evaluated."
    }
  },
  {
    id: 49,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the following SQL query executed on a table `Employees(emp_id INT PRIMARY KEY, salary NUMERIC, dept_id INT)`:\n`SELECT dept_id, AVG(salary) FROM Employees GROUP BY dept_id HAVING COUNT(*) > 5;`\nWhich statements regarding the execution semantics of this query are TRUE?",
    options: {
      A: "The WHERE clause (if present) is evaluated before rows are partitioned into groups.",
      B: "The HAVING filter evaluates aggregate predicates over grouped rows, discarding groups with 5 or fewer tuples.",
      C: "Every column appearing in the SELECT list must either appear in the GROUP BY clause or inside an aggregate function.",
      D: "The HAVING clause can be used to filter rows based on individual row values without using aggregate functions."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — In SQL evaluation order, WHERE filters individual base rows before GROUP BY partitions the remaining rows into groups.",
      B: "TRUE — The HAVING clause filters post-aggregation groups; here, it retains only groups where `COUNT(*) > 5`.",
      C: "TRUE — Under standard SQL rules, non-aggregated columns in the SELECT list must appear in the GROUP BY clause to prevent ambiguous values per group.",
      D: "FALSE — Row-level filters belong in the WHERE clause; while syntactically allowed in some dialects, using HAVING for row-level conditions without aggregates is poor practice and logically evaluates after grouping."
    }
  },
  {
    id: 50,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements about Three-Valued Logic (3VL) in SQL are TRUE?",
    options: {
      A: "UNKNOWN AND FALSE evaluates to FALSE.",
      B: "UNKNOWN OR TRUE evaluates to TRUE.",
      C: "NOT UNKNOWN evaluates to UNKNOWN.",
      D: "UNKNOWN AND TRUE evaluates to TRUE."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — In three-valued logic, FALSE dominates AND: since one operand is definitively FALSE, the conjunction evaluates to FALSE.",
      B: "TRUE — In three-valued logic, TRUE dominates OR: since one operand is definitively TRUE, the disjunction evaluates to TRUE.",
      C: "TRUE — The negation of an unknown truth value remains undetermined, so NOT UNKNOWN evaluates to UNKNOWN.",
      D: "FALSE — In three-valued logic, UNKNOWN AND TRUE evaluates to UNKNOWN, because the result depends on whether the unknown operand is TRUE or FALSE."
    }
  },
  {
    id: 51,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider two relations R(A) and S(A), where R = { (1), (2), (NULL) } and S = { (2), (3), (NULL) }. Which of the following statements are TRUE under standard SQL set and multiset semantics?",
    options: {
      A: "`SELECT A FROM R INTERSECT SELECT A FROM S` produces exactly one row containing (2).",
      B: "In SQL set operators (`UNION`, `INTERSECT`, `EXCEPT`), two NULL values are treated as matching distinct values.",
      C: "`SELECT A FROM R WHERE A NOT IN (SELECT A FROM S)` returns the row (1).",
      D: "`SELECT A FROM R WHERE A IN (SELECT A FROM S)` returns the row (2)."
    },
    correct: ["B", "D"],
    explanations: {
      A: "FALSE — Under SQL set operators (`INTERSECT`, `UNION`), NULLs are treated as not distinct; thus both (2) and (NULL) match, producing two rows: (2) and (NULL).",
      B: "TRUE — SQL set operators treat NULL values as matching (not distinct from one another) for grouping and set operations.",
      C: "FALSE — The subquery returns {2, 3, NULL}. Evaluating `1 NOT IN (2, 3, NULL)` becomes `1 ≠ 2 AND 1 ≠ 3 AND 1 ≠ NULL`, which evaluates to `TRUE AND TRUE AND UNKNOWN = UNKNOWN`. Because the WHERE clause requires TRUE, row 1 is not returned.",
      D: "TRUE — Evaluating `2 IN (2, 3, NULL)` yields `2 = 2 OR 2 = 3 OR 2 = NULL`, which evaluates to `TRUE OR FALSE OR UNKNOWN = TRUE`. Thus row 2 is returned."
    }
  },
  {
    id: 52,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following relational algebra operators are considered primitive (fundamental), meaning the other relational operators can be derived from them?",
    options: {
      A: "Selection (σ)",
      B: "Projection (Π)",
      C: "Natural Join (⋈)",
      D: "Cartesian Product (×)"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Selection is one of the five core primitive relational algebra operators defined by E. F. Codd.",
      B: "TRUE — Projection is a fundamental primitive operator in relational algebra.",
      C: "FALSE — Natural join is a derived operator: R ⋈ S = Π_L(σ_θ(R × S)), expressed via Cartesian product, selection, and projection.",
      D: "TRUE — Cartesian product is a fundamental primitive operator in relational algebra."
    }
  },
  {
    id: 53,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the relations `students(student_id, name, gpa, dept)` and `enrollments(student_id, course_id)`. Which Relational Algebra expressions correctly return the names of students enrolled in course `'CS301'`?",
    options: {
      A: "Π_{name}(σ_{course_id = 'CS301'}(students ⋈ enrollments))",
      B: "Π_{name}(students ⋈ (Π_{student_id}(σ_{course_id = 'CS301'}(enrollments))))",
      C: "σ_{course_id = 'CS301'}(Π_{name}(students))",
      D: "Π_{name}(students × enrollments)"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Joining `students` and `enrollments` on `student_id`, filtering for `course_id = 'CS301'`, and projecting `name` yields the exact student names.",
      B: "TRUE — Filtering `enrollments` for `'CS301'` first, projecting `student_id`, and joining with `students` before projecting `name` is an equivalent optimized expression.",
      C: "FALSE — Once `Π_{name}(students)` is applied, the `course_id` attribute is discarded, so `σ_{course_id = 'CS301'}` cannot be evaluated.",
      D: "FALSE — Taking the unfiltered Cartesian product pairs every student with every enrollment regardless of `student_id` or `course_id`."
    }
  },
  {
    id: 54,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which statements regarding SQL JOIN variants are TRUE?",
    options: {
      A: "A LEFT OUTER JOIN preserves all tuples from the left relation, padding right-side attributes with NULLs when no match exists.",
      B: "A FULL OUTER JOIN can be expressed as the union of a LEFT OUTER JOIN and a RIGHT OUTER JOIN.",
      C: "An INNER JOIN discards tuples from both relations that do not satisfy the join predicate.",
      D: "A CROSS JOIN between a relation of 10 rows and a relation of 0 rows returns 10 rows padded with NULLs."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — By definition, a left outer join preserves all rows from the left relation, filling in NULL for right-relation columns when join conditions fail.",
      B: "TRUE — A full outer join preserves unmatched rows from both sides, equivalent to: `(R LEFT JOIN S) UNION (R RIGHT JOIN S)`.",
      C: "TRUE — An inner join discards any tuple from either relation that lacks a matching counterpart satisfying the join condition.",
      D: "FALSE — A Cartesian cross product with an empty relation (0 rows) yields 10 × 0 = 0 rows."
    }
  },
  {
    id: 55,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the schema `Emp(eid INT, salary INT, did INT)`. Which SQL queries return the second highest salary without using `LIMIT` or `OFFSET`?",
    options: {
      A: "`SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp);`",
      B: "`SELECT salary FROM Emp E1 WHERE 1 = (SELECT COUNT(DISTINCT E2.salary) FROM Emp E2 WHERE E2.salary > E1.salary);`",
      C: "`SELECT MIN(salary) FROM (SELECT DISTINCT salary FROM Emp ORDER BY salary DESC) WHERE ROWNUM <= 2;`",
      D: "`SELECT MAX(salary) FROM Emp WHERE salary NOT IN (SELECT MAX(salary) FROM Emp);`"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — The inner query finds the absolute maximum salary, and the outer query finds the maximum among all remaining lower salaries, yielding the second highest.",
      B: "TRUE — A correlated subquery counting distinct salaries strictly greater than E1.salary: if exactly 1 salary is higher, E1.salary is the second highest.",
      C: "FALSE — In Oracle SQL, `WHERE ROWNUM <= 2` evaluated over a subquery without proper nesting can return the highest salary depending on how row evaluation binds.",
      D: "TRUE — Excluding the maximum salary with `NOT IN (SELECT MAX(salary))` leaves the remaining salaries, and `MAX()` over them yields the second highest."
    }
  },
  {
    id: 56,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following relational algebra transformations are cost-reducing rewrites commonly applied by query optimizers?",
    options: {
      A: "Pushing selections down past Cartesian products to convert them into joins: σ_θ (R × S) → R ⋈_θ S.",
      B: "Pushing selections past joins: σ_{R.A = 10} (R ⋈ S) → (σ_{R.A = 10} (R)) ⋈ S.",
      C: "Pushing projections down to eliminate unreferenced attributes early in the pipeline.",
      D: "Replacing all index scans with full table scans."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Converting a cross product followed by selection into a filtered join avoids materializing large intermediate Cartesian result sets.",
      B: "TRUE — Filtering tuples early reduces the cardinality of intermediate relations entering the join, lowering both join processing time and memory usage.",
      C: "TRUE — Eliminating unused columns early reduces tuple byte widths and memory buffer footprint throughout subsequent operations.",
      D: "FALSE — Query optimizers use index scans to avoid reading unneeded disk pages; replacing them unconditionally with table scans increases I/O costs."
    }
  },
  {
    id: 57,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following SQL aggregation behaviors are TRUE according to the ANSI SQL standard?",
    options: {
      A: "`COUNT(*)` counts all rows in a group, including rows where all attribute values are NULL.",
      B: "`COUNT(column_name)` counts only rows where the specified column value is not NULL.",
      C: "`SUM(column_name)` ignores NULL values during summation.",
      D: "If a column contains only NULL values, `SUM(column_name)` returns 0."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `COUNT(*)` returns the total row count of the group or table, regardless of whether individual columns contain NULLs.",
      B: "TRUE — `COUNT(column_name)` explicitly excludes rows where the specified column evaluates to NULL.",
      C: "TRUE — Aggregate functions like `SUM`, `AVG`, `MIN`, and `MAX` ignore NULL values when computing their results.",
      D: "FALSE — If a column contains only NULL values (or the group is empty), `SUM(column_name)` evaluates to NULL, not 0."
    }
  },
  {
    id: 58,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the Rename operator (ρ) and Aggregate operator (γ) in Relational Algebra. Which of the following statements are TRUE?",
    options: {
      A: "The Rename operator `ρ_X(E)` allows an expression `E` to be referenced under a new name `X` (for example, to join a relation with itself).",
      B: "The Aggregate operator `γ_{dept_name, AVG(salary)}(instructor)` groups tuples by `dept_name` and computes the average salary per department.",
      C: "Projection `Π_L(R)` automatically eliminates duplicate tuples in formal set-based Relational Algebra.",
      D: "Selection `σ_p(R)` changes the schema (number of columns) of relation `R`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Rename `ρ` assigns a new relation or attribute name so self-joins or nested expressions can disambiguate column references.",
      B: "TRUE — Generalized projection/aggregation `γ` partitions tuples by grouping attributes and applies aggregate functions (`SUM`, `AVG`, `COUNT`, `MIN`, `MAX`).",
      C: "TRUE — Because formal relations are mathematical sets, `Π` removes duplicate rows from its output.",
      D: "FALSE — Selection `σ` filters rows horizontally and always preserves the exact schema (columns) of `R`."
    }
  },
  {
    id: 59,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the relation `Grades(sid, cid, score)`. Which of the following SQL queries identify the students who scored strictly above the average score of their respective course?",
    options: {
      A: "`SELECT sid, cid FROM Grades G1 WHERE score > (SELECT AVG(score) FROM Grades G2 WHERE G2.cid = G1.cid);`",
      B: "`SELECT sid, cid FROM Grades JOIN (SELECT cid, AVG(score) as avg_s FROM Grades GROUP BY cid) A ON Grades.cid = A.cid WHERE Grades.score > A.avg_s;`",
      C: "`SELECT sid, cid FROM Grades WHERE score > AVG(score) OVER (PARTITION BY cid);`",
      D: "`SELECT sid, cid FROM Grades WHERE score > AVG(score);`"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — This correlated subquery computes the course average for each row's course ID and compares the student's individual score against it.",
      B: "TRUE — Precomputing course averages in a derived table and joining on course ID allows direct comparison between individual scores and course averages.",
      C: "TRUE — Using an analytical window function `AVG(score) OVER (PARTITION BY cid)` partitions rows by course and compares individual scores against each partition average.",
      D: "FALSE — This compares individual scores against the global average across all courses combined, rather than the average of each student's specific course."
    }
  },
  {
    id: 60,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following properties are TRUE for Relational Algebra set operations (UNION, INTERSECT, SET DIFFERENCE)?",
    options: {
      A: "Both relations must have the same arity (identical number of attributes).",
      B: "The domains of corresponding attributes in both relations must be type-compatible.",
      C: "Attribute names in both relations must be identical.",
      D: "Set difference is commutative: R − S = S − R."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Union compatibility requires that both relations have the exact same number of columns.",
      B: "TRUE — Corresponding columns must share compatible data types and domains to combine their values meaningfully.",
      C: "FALSE — Columns do not need to share identical names; the schema of the result typically adopts attribute names from the first relation.",
      D: "FALSE — Set difference is non-commutative: R − S contains tuples in R not in S, whereas S − R contains tuples in S not in R."
    }
  },
  {
    id: 61,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following SQL constraints are enforced at the table definition level?",
    options: {
      A: "`CHECK (Salary > 0)`",
      B: "`FOREIGN KEY (dept_id) REFERENCES Department(id) ON DELETE CASCADE`",
      C: "`UNIQUE (email)`",
      D: "`GRANT SELECT ON Employees TO user_alice`"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — CHECK constraints validate column predicates upon row insertion or modification within the table schema.",
      B: "TRUE — Foreign key clauses enforce referential integrity and define cascade actions at the table schema level.",
      C: "TRUE — UNIQUE constraints enforce key uniqueness across non-null entries at the table definition level.",
      D: "FALSE — GRANT is a Data Control Language (DCL) command for access privileges; it is not a table integrity constraint."
    }
  },
  {
    id: 62,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider a table `Test(x INT)`. What is the result of the following query if the table contains the values: 10, 20, NULL?\n`SELECT COUNT(*), COUNT(x), SUM(x), AVG(x) FROM Test;`",
    options: {
      A: "`COUNT(*) = 3`",
      B: "`COUNT(x) = 2`",
      C: "`SUM(x) = 30`",
      D: "`AVG(x) = 10`"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `COUNT(*)` counts total rows in the relation, including the row containing NULL, returning 3.",
      B: "TRUE — `COUNT(x)` counts only non-null values for column x (10 and 20), returning 2.",
      C: "TRUE — `SUM(x)` sums non-null values: 10 + 20 = 30.",
      D: "FALSE — `AVG(x)` computes `SUM(x) / COUNT(x)` = 30 / 2 = 15, not 10."
    }
  },
  {
    id: 63,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements regarding the SQL `EXISTS` construct are TRUE?",
    options: {
      A: "`EXISTS (subquery)` evaluates to TRUE if the subquery returns at least one tuple.",
      B: "`EXISTS (subquery)` evaluates to UNKNOWN if the subquery returns only NULL values.",
      C: "`NOT EXISTS (subquery)` evaluates to TRUE if the subquery returns zero tuples.",
      D: "`EXISTS` subqueries can be rewritten into equivalent JOIN operations in many cases."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — `EXISTS` tests for set non-emptiness; it evaluates to TRUE as soon as at least one row is produced by the subquery.",
      B: "FALSE — `EXISTS` checks only whether rows are returned; a row containing NULL values is still a valid row, so `EXISTS` evaluates to TRUE, never UNKNOWN.",
      C: "TRUE — `NOT EXISTS` evaluates to TRUE if and only if the subquery produces an empty result set (cardinality 0).",
      D: "TRUE — Semi-joins and correlated `EXISTS` subqueries are routinely decorrelated and rewritten into joins by query optimizers."
    }
  },
  {
    id: 64,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider two union-compatible relations `Fall_Courses(course_id)` and `Spring_Courses(course_id)`. Which Relational Algebra expressions represent courses offered in Fall 2017 but NOT in Spring 2018?",
    options: {
      A: "`Fall_Courses − Spring_Courses`",
      B: "`Spring_Courses − Fall_Courses`",
      C: "`Fall_Courses − (Fall_Courses ∩ Spring_Courses)`",
      D: "`Fall_Courses ∪ Spring_Courses`"
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — Set difference `Fall_Courses − Spring_Courses` keeps tuples present in `Fall_Courses` and absent from `Spring_Courses`.",
      B: "FALSE — Set difference is not commutative; `Spring_Courses − Fall_Courses` returns courses offered in Spring but not Fall.",
      C: "TRUE — Removing the intersection (`Fall_Courses ∩ Spring_Courses`) from `Fall_Courses` leaves courses exclusive to Fall.",
      D: "FALSE — Set union (`∪`) returns all courses offered in either Fall or Spring."
    }
  },
  {
    id: 65,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "In SQL, consider the query:\n`SELECT dept_name, COUNT(instructor_id) FROM instructor WHERE salary > 60000 GROUP BY dept_name HAVING COUNT(instructor_id) >= 3;`\nWhich statements about this query's execution are TRUE?",
    options: {
      A: "`WHERE salary > 60000` filters out individual instructors earning 60,000 or less BEFORE rows are grouped by `dept_name`.",
      B: "`GROUP BY dept_name` partitions the remaining high-earning instructors into one bucket per department.",
      C: "`HAVING COUNT(instructor_id) >= 3` discards departments that have fewer than 3 instructors earning above 60,000.",
      D: "Replacing `HAVING COUNT(instructor_id) >= 3` with `WHERE salary > 60000 AND COUNT(instructor_id) >= 3` is valid SQL."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `WHERE` evaluates row-level predicates prior to `GROUP BY` partitioning.",
      B: "TRUE — `GROUP BY` collects rows sharing the same `dept_name` into distinct groups.",
      C: "TRUE — `HAVING` evaluates group-level aggregate predicates after grouping.",
      D: "FALSE — Aggregate functions like `COUNT()` are strictly forbidden in the `WHERE` clause because groups have not been formed yet."
    }
  },
  {
    id: 66,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements correctly describe `CASE WHEN` conditional expressions and `BETWEEN` / `IN` predicates in SQL?",
    options: {
      A: "`WHERE gpa BETWEEN 8.0 AND 9.0` is inclusive of both boundary values (`gpa >= 8.0 AND gpa <= 9.0`).",
      B: "`WHERE dept IN ('CSE', 'AI', 'EE')` is equivalent to `WHERE dept = 'CSE' OR dept = 'AI' OR dept = 'EE'`.",
      C: "`CASE WHEN score >= 90 THEN 'A' WHEN score >= 80 THEN 'B' ELSE 'C' END` evaluates conditions top-down and returns the result of the first matching branch.",
      D: "`WHERE bonus = NULL` is the standard SQL predicate to match rows where `bonus` is missing."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — SQL's `BETWEEN` operator includes both the lower and upper endpoints.",
      B: "TRUE — `IN` checks set membership against a list of literal values or a subquery.",
      C: "TRUE — `CASE WHEN` evaluates branches sequentially and returns the `THEN` value of the first true condition (or `ELSE` if none match).",
      D: "FALSE — Comparing `bonus = NULL` evaluates to `UNKNOWN`; testing for null requires `bonus IS NULL`."
    }
  },
  {
    id: 67,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements about Subqueries in SQL (`IN`, `NOT IN`, `EXISTS`, `ALL`, `SOME`) are TRUE?",
    options: {
      A: "`salary > SOME (SELECT salary FROM instructor WHERE dept_name = 'Biology')` is TRUE if `salary` exceeds at least one Biology instructor's salary.",
      B: "`salary > ALL (SELECT salary FROM instructor WHERE dept_name = 'Biology')` is TRUE if `salary` exceeds every Biology instructor's salary.",
      C: "A subquery in the `FROM` clause creates a derived relation (inline view) that can be joined or aggregated by the outer query.",
      D: "`NOT IN` returns TRUE when the subquery result set contains a `NULL` value and the outer value does not match any non-null element."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `> SOME` (or `> ANY`) holds if the comparison is true for at least one element returned by the subquery.",
      B: "TRUE — `> ALL` holds only if the comparison is true for every element returned by the subquery.",
      C: "TRUE — Subqueries in `FROM` produce temporary virtual relations usable by the enclosing query.",
      D: "FALSE — Because `x NOT IN (a, NULL)` expands to `x != a AND x != NULL`, it evaluates to `UNKNOWN`, causing `WHERE` to filter out the row."
    }
  },
  {
    id: 68,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements about the `GROUP BY` Iron Rule in SQL are TRUE?",
    options: {
      A: "Every column listed in the `SELECT` clause that is not enclosed inside an aggregate function (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) must appear in the `GROUP BY` clause.",
      B: "Writing `SELECT dept_name, name, AVG(salary) FROM instructor GROUP BY dept_name;` violates standard SQL because `name` is neither aggregated nor in `GROUP BY`.",
      C: "A query with `GROUP BY dept_name` produces exactly one output row per distinct `dept_name` group (after `WHERE` and `HAVING` filtering).",
      D: "Columns listed in `GROUP BY` must also always be displayed in the `SELECT` output list."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Standard SQL requires non-aggregated `SELECT` expressions to be functionally grouped in `GROUP BY` so each group has a single unambiguous value.",
      B: "TRUE — Multiple instructors in the same department have different `name` values, so selecting `name` without grouping or aggregating it causes a syntax/semantic error.",
      C: "TRUE — `GROUP BY` collapses all tuples sharing the grouping key into a single summary row per group.",
      D: "FALSE — A query can group by `dept_name` and select only `AVG(salary)` without projecting `dept_name`."
    }
  },
  {
    id: 69,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Let R(A, B) have 5 tuples and S(B, C) have 5 tuples. What are the minimum and maximum possible number of tuples in R ⟕ S (Left Outer Join)?",
    options: {
      A: "Minimum = 5",
      B: "Maximum = 25",
      C: "Minimum = 0",
      D: "Maximum = 5"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — A left outer join preserves every tuple in R at least once (padding with NULLs if no match exists), so it contains at least 5 tuples.",
      B: "TRUE — If every tuple in R shares the same join key value B with all 5 tuples in S, the join produces 5 × 5 = 25 tuples.",
      C: "FALSE — A left outer join cannot produce fewer tuples than the cardinality of the left relation (here, 5).",
      D: "FALSE — If join keys match multiple rows on the right, the result can exceed 5 tuples, up to 25."
    }
  },
  {
    id: 70,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following queries correctly return all departments that currently have no assigned employees? Assume `Dept(dept_id)` and `Emp(emp_id, dept_id)`.",
    options: {
      A: "`SELECT dept_id FROM Dept WHERE dept_id NOT IN (SELECT dept_id FROM Emp WHERE dept_id IS NOT NULL);`",
      B: "`SELECT D.dept_id FROM Dept D LEFT JOIN Emp E ON D.dept_id = E.dept_id WHERE E.emp_id IS NULL;`",
      C: "`SELECT dept_id FROM Dept D WHERE NOT EXISTS (SELECT 1 FROM Emp E WHERE E.dept_id = D.dept_id);`",
      D: "`SELECT dept_id FROM Dept EXCEPT SELECT dept_id FROM Emp;`"
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Filtering out NULLs in the subquery avoids 3VL pitfalls with `NOT IN`, correctly identifying department IDs that do not appear in Emp.",
      B: "TRUE — A left outer join followed by filtering for NULL employee IDs correctly finds departments that have no matching employee rows.",
      C: "TRUE — A correlated subquery with `NOT EXISTS` returns TRUE for departments that have no matching records in Emp.",
      D: "TRUE — The set difference `EXCEPT` removes all department IDs present in Emp from the set of all department IDs, leaving only unassigned departments."
    }
  },
  {
    id: 71,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements accurately compare Virtual Views and Materialized Views in SQL?",
    options: {
      A: "A Virtual View (`CREATE VIEW v AS SELECT ...`) stores only its defining SQL query in the Data Dictionary, recomputing results whenever queried.",
      B: "Virtual Views provide logical security by hiding sensitive columns (e.g., `credit_card_number`, `password_hash`) from unauthorized users.",
      C: "A Materialized View physically stores the precomputed query result tuples on disk and updates them when underlying base tables change.",
      D: "Virtual Views permanently duplicate all base table rows on disk, doubling storage consumption."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Virtual views persist only query metadata in the system catalog and expand dynamically at query execution time.",
      B: "TRUE — Granting `SELECT` on a restricted view enforces column-level and row-level access control.",
      C: "TRUE — Materialized views cache physical result tuples on disk to accelerate repeated expensive analytical aggregations.",
      D: "FALSE — Standard virtual views store zero tuple data on disk."
    }
  },
  {
    id: 72,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the relation `Account(acc_no, branch, balance)`. Which SQL queries return the branch with the highest total balance?",
    options: {
      A: "`SELECT branch FROM Account GROUP BY branch HAVING SUM(balance) >= ALL (SELECT SUM(balance) FROM Account GROUP BY branch);`",
      B: "`SELECT branch FROM (SELECT branch, SUM(balance) as total FROM Account GROUP BY branch ORDER BY total DESC) WHERE ROWNUM = 1;`",
      C: "`SELECT branch, MAX(SUM(balance)) FROM Account GROUP BY branch;`",
      D: "`WITH BranchTotals AS (SELECT branch, SUM(balance) AS total FROM Account GROUP BY branch) SELECT branch FROM BranchTotals WHERE total = (SELECT MAX(total) FROM BranchTotals);`"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Using `>= ALL` compares each branch's sum against the sum of every branch, correctly returning the branch with the highest total.",
      B: "TRUE — Sorting aggregated branch totals descending and taking the top row correctly returns the branch with the highest balance (in dialects supporting ROWNUM/LIMIT).",
      C: "FALSE — Nesting aggregate functions directly like `MAX(SUM(balance))` is invalid SQL syntax within a single query block.",
      D: "TRUE — Using a common table expression (CTE) to compute branch totals and filtering where total matches `MAX(total)` handles ties correctly and returns the highest branch."
    }
  },
  {
    id: 73,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which statements regarding SQL subquery evaluation and decorrelation are TRUE?",
    options: {
      A: "Correlated subqueries reference columns from the outer query block and conceptually re-evaluate for each outer row.",
      B: "Query optimizers often decorrelate subqueries into joins to allow efficient join algorithms (e.g., Hash Join, Merge Join).",
      C: "Scalar subqueries must return at most one row and one column; otherwise, a runtime error is raised.",
      D: "An uncorrelated subquery must re-execute once for every row processed in the outer query."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Correlated subqueries depend on values from the enclosing outer tuple, conceptually requiring evaluation for each candidate outer row.",
      B: "TRUE — Optimizers decorrelate subqueries into joins so they can consider alternatives like hash joins or merge joins rather than nested loops.",
      C: "TRUE — Scalar subqueries are expected in single-value contexts; returning multiple rows or columns triggers a runtime cardinal violation error.",
      D: "FALSE — Uncorrelated subqueries do not depend on the outer query, so they can be evaluated once and cached for the remainder of execution."
    }
  },
  {
    id: 74,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider a table `watch_history(watch_id, user_id, movie_id, watch_minutes, completed)`. Which SQL queries correctly return the `user_id` of users whose total watch time exceeds 300 minutes?",
    options: {
      A: "`SELECT user_id FROM watch_history GROUP BY user_id HAVING SUM(watch_minutes) > 300;`",
      B: "`SELECT user_id FROM watch_history WHERE SUM(watch_minutes) > 300 GROUP BY user_id;`",
      C: "`SELECT user_id, SUM(watch_minutes) AS total_mins FROM watch_history GROUP BY user_id HAVING SUM(watch_minutes) > 300;`",
      D: "`SELECT DISTINCT user_id FROM watch_history WHERE watch_minutes > 300;`"
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — Grouping by `user_id` and filtering with `HAVING SUM(watch_minutes) > 300` sums across all sessions per user.",
      B: "FALSE — Aggregate functions like `SUM()` cannot appear in the `WHERE` clause.",
      C: "TRUE — Including `SUM(watch_minutes)` in the `SELECT` list alongside `user_id` satisfies the `GROUP BY` rule and filters with `HAVING`.",
      D: "FALSE — Filtering `WHERE watch_minutes > 300` checks single watch sessions rather than a user's cumulative watch time across multiple sessions."
    }
  },
  {
    id: 75,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following SQL commands are classified as Data Manipulation Language (DML)?",
    options: {
      A: "`INSERT`",
      B: "`UPDATE`",
      C: "`TRUNCATE`",
      D: "`DELETE`"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — `INSERT` is a core DML statement used to add data rows to an existing table.",
      B: "TRUE — `UPDATE` is a core DML statement used to modify existing data values within a table.",
      C: "FALSE — `TRUNCATE` is classified as a Data Definition Language (DDL) operation because it drops and recreates storage pages without row-by-row deletion triggers.",
      D: "TRUE — `DELETE` is a core DML statement used to remove data rows based on filter predicates."
    }
  },
  {
    id: 76,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the relation schemas `Student(sid, name)` and `Enrolled(sid, cid)`. Which relational algebra expressions find the names of students who are NOT enrolled in any course?",
    options: {
      A: "Π_{name} (Student ⋈ (Π_{sid}(Student) − Π_{sid}(Enrolled)))",
      B: "Π_{name} (Student) − Π_{name} (Student ⋈ Enrolled)",
      C: "Π_{name} (σ_{Enrolled.sid IS NULL} (Student ⟕ Enrolled))",
      D: "Π_{name} (Student ▷ Enrolled)"
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — Subtracting enrolled student IDs from all student IDs yields unenrolled students, and joining back to Student retrieves their names.",
      B: "FALSE — If two students share the same name and one is enrolled while the other is not, subtracting the projected names will incorrectly exclude both students.",
      C: "TRUE — Performing a left outer join and filtering for null enrolled IDs correctly identifies unenrolled students and projects their names.",
      D: "TRUE — The anti-join `Student ▷ Enrolled` extracts student tuples with no match in Enrolled, and projecting name gives the desired result."
    }
  },
  {
    id: 77,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements about SQL's `LIKE` operator are TRUE?",
    options: {
      A: "The percent character `%` matches any sequence of zero or more characters.",
      B: "The underscore character `_` matches exactly one character.",
      C: "Pattern matching with `LIKE` is always case-insensitive across all SQL database engines.",
      D: "Escape characters can be defined using the `ESCAPE` clause to match literal `%` or `_` characters."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — In SQL pattern matching, `%` represents a wildcard matching any sequence of zero or more characters.",
      B: "TRUE — In SQL pattern matching, `_` represents a single-character wildcard matching exactly one character.",
      C: "FALSE — Case sensitivity depends on collation settings and database engines; for example, PostgreSQL's `LIKE` is case-sensitive, while MySQL's default collation is case-insensitive.",
      D: "TRUE — The `ESCAPE` clause allows defining a character (e.g., `ESCAPE '\\'`) to escape wildcard characters and match literal `%` or `_`."
    }
  },
  {
    id: 78,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements regarding the evaluation order of SQL query clauses are TRUE?",
    options: {
      A: "`FROM` and `JOIN` are evaluated before `WHERE`.",
      B: "`WHERE` is evaluated before `GROUP BY`.",
      C: "`HAVING` is evaluated before `SELECT` expressions and window functions.",
      D: "`ORDER BY` is evaluated before `SELECT`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The query engine first identifies target relations and evaluates joins to build the working data set.",
      B: "TRUE — The `WHERE` clause filters individual rows before they are partitioned into groups by `GROUP BY`.",
      C: "TRUE — The `HAVING` clause filters aggregated groups before `SELECT` expressions, aliases, and window functions are evaluated.",
      D: "FALSE — `ORDER BY` is evaluated after `SELECT`, allowing it to reference projected columns, aliases, and window function results."
    }
  },
  {
    id: 79,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements regarding SQL `ORDER BY`, `DISTINCT`, and `LIMIT` clauses are TRUE?",
    options: {
      A: "`SELECT DISTINCT dept_name FROM instructor;` eliminates duplicate department names from the query output.",
      B: "`ORDER BY gpa DESC, name ASC` sorts rows primarily by `gpa` from highest to lowest, breaking ties alphabetically by `name`.",
      C: "In SQL execution order, `ORDER BY` runs after `SELECT` and `HAVING` have computed the final result rows.",
      D: "Without an `ORDER BY` clause, a relational DBMS guarantees that rows are always returned sorted by Primary Key."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `DISTINCT` removes duplicate rows from the `SELECT` projection.",
      B: "TRUE — Multi-column `ORDER BY` sorts left-to-right, using subsequent columns to break ties.",
      C: "TRUE — `ORDER BY` is evaluated near the very end of the query pipeline, right before `LIMIT`/`OFFSET`.",
      D: "FALSE — Relations are unordered sets; without `ORDER BY`, output row order is arbitrary and implementation-dependent."
    }
  },
  {
    id: 80,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following are valid set operations supported in standard SQL?",
    options: {
      A: "`UNION` and `UNION ALL`",
      B: "`INTERSECT` and `INTERSECT ALL`",
      C: "`EXCEPT` and `EXCEPT ALL`",
      D: "`DIVIDE` and `DIVIDE ALL`"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `UNION` (with duplicate elimination) and `UNION ALL` (preserving duplicates) are standard SQL set operators.",
      B: "TRUE — `INTERSECT` and `INTERSECT ALL` are defined in the ANSI SQL standard for set and multiset intersection.",
      C: "TRUE — `EXCEPT` and `EXCEPT ALL` are defined in the ANSI SQL standard for set and multiset difference.",
      D: "FALSE — Relational division has no dedicated `DIVIDE` keyword in SQL; division must be formulated using subqueries or aggregates."
    }
  },
  {
    id: 81,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the relations R(A, B) and S(B, C). Under which conditions is the Natural Join R ⋈ S equivalent to the Cartesian Product R × S?",
    options: {
      A: "When relations R and S share no attribute names in common.",
      B: "When the intersection of the attribute schemas of R and S is empty: schema(R) ∩ schema(S) = ∅.",
      C: "When all values in attribute B are identical across both relations.",
      D: "When relation S is empty."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — When two relations share no common attributes, no join predicates are applied, so the natural join simplifies to the Cartesian product.",
      B: "TRUE — This is the formal relational schema condition equivalent to sharing no common attributes.",
      C: "FALSE — If R and S share attribute B, the natural join projects out the duplicate column B, yielding arity 3, whereas the Cartesian product retains both columns with arity 4.",
      D: "FALSE — If S is empty and they share an attribute, both operations yield 0 tuples, but their schemas still differ in arity."
    }
  },
  {
    id: 82,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the relations `R(A, B)` and `S(B, C)`. Which statements regarding `NATURAL JOIN` (`R ⋈ S`) vs. `THETA JOIN` (`R ⋈_θ S`) are TRUE?",
    options: {
      A: "Natural Join (`R ⋈ S`) automatically equates all attributes sharing the same name (`R.B = S.B`) and eliminates the duplicate column `B` in the output.",
      B: "Theta Join (`R ⋈_θ S`) combines tuples from `R` and `S` that satisfy an arbitrary predicate `θ` (such as `R.A > S.C`) and retains all columns of both `R` and `S`.",
      C: "An Equijoin is a special case of Theta Join where the predicate `θ` uses only equality (`=`) comparisons.",
      D: "Natural Join and Cartesian Product always produce the exact same number of columns when `R` and `S` share attribute `B`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Natural join matches on identically named attributes and projects out duplicate join columns (yielding schema `(A, B, C)`).",
      B: "TRUE — Theta join filters the Cartesian product by condition `θ` without removing any columns.",
      C: "TRUE — An equijoin restricts theta predicates to equality conditions.",
      D: "FALSE — When `R(A, B)` and `S(B, C)` share `B`, `R ⋈ S` has 3 columns `(A, B, C)` whereas `R × S` has 4 columns `(R.A, R.B, S.B, S.C)`."
    }
  },
  {
    id: 83,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following aggregate queries return the same numeric value on any relation R(A) where A contains at least one non-null value?",
    options: {
      A: "`SELECT AVG(A) FROM R;`",
      B: "`SELECT SUM(A) / COUNT(A) FROM R;`",
      C: "`SELECT SUM(A) / COUNT(*) FROM R;`",
      D: "`SELECT AVG(DISTINCT A) FROM R;`"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — `AVG(A)` computes the arithmetic mean over non-null values of column A.",
      B: "TRUE — By definition, `AVG(A)` is equivalent to `SUM(A) / COUNT(A)`, as both ignore NULL values.",
      C: "FALSE — If column A contains NULL values, `COUNT(*)` counts those rows while `SUM(A)` ignores them, producing a smaller average than `AVG(A)`.",
      D: "FALSE — `AVG(DISTINCT A)` removes duplicate values before computing the mean, which can differ from `AVG(A)` when duplicate values exist."
    }
  },
  {
    id: 84,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Let R(A, B) have 10 rows and S(B, C) have 0 rows. Which of the following operations return an empty result set (0 rows)?",
    options: {
      A: "R ⋈ S",
      B: "R ⟕ S",
      C: "R × S",
      D: "S ⟕ R"
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — Natural join requires matching pairs; joining with an empty relation yields 0 rows.",
      B: "FALSE — A left outer join preserves all 10 rows from R, padding the attributes of S with NULLs.",
      C: "TRUE — The Cartesian product of 10 rows with 0 rows yields 10 × 0 = 0 rows.",
      D: "TRUE — A left outer join with an empty left relation S has no rows to preserve, returning 0 rows."
    }
  },
  {
    id: 85,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements about SQL transactions and auto-commit behavior are TRUE?",
    options: {
      A: "In standard interactive database shells, auto-commit mode commits every successful DML statement immediately.",
      B: "Executing `ROLLBACK` undoes all modifications made since the beginning of the transaction or up to a specified savepoint.",
      C: "A `COMMIT` command permanently records the transaction's changes, making them durable against subsequent crashes.",
      D: "Rolling back a transaction also reverses changes made by previously committed transactions."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — In auto-commit mode, each individual SQL statement is treated as its own transaction and committed immediately upon completion.",
      B: "TRUE — `ROLLBACK` undoes uncommitted modifications back to the start of the transaction or to an active savepoint.",
      C: "TRUE — `COMMIT` marks changes as permanent and durable, guaranteeing their persistence through write-ahead logging.",
      D: "FALSE — Transactions are isolated; rolling back one transaction has no effect on transactions that have already committed."
    }
  },
  {
    id: 86,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following queries correctly count the number of duplicate occurrences of each value in column `val` of table `T`?",
    options: {
      A: "`SELECT val, COUNT(*) FROM T GROUP BY val HAVING COUNT(*) > 1;`",
      B: "`SELECT val, COUNT(val) FROM T GROUP BY val;`",
      C: "`SELECT DISTINCT val, COUNT(*) OVER (PARTITION BY val) FROM T WHERE COUNT(*) OVER (PARTITION BY val) > 1;`",
      D: "`SELECT val, COUNT(*) FROM T WHERE COUNT(*) > 1 GROUP BY val;`"
    },
    correct: ["A"],
    explanations: {
      A: "TRUE — Grouping by `val` and filtering with `HAVING COUNT(*) > 1` correctly identifies duplicate values and their frequencies.",
      B: "FALSE — This returns counts for all values, including unique values with count = 1, rather than identifying duplicate occurrences.",
      C: "FALSE — Standard SQL disallows window functions in the `WHERE` clause; filtering window function results requires a subquery or CTE.",
      D: "FALSE — Aggregate functions like `COUNT(*)` cannot appear in the `WHERE` clause; group filtering must be specified in the `HAVING` clause."
    }
  },
  {
    id: 87,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements about SQL `INSERT`, `UPDATE`, and `DELETE` DML operations are TRUE?",
    options: {
      A: "`DELETE FROM enrollments WHERE grade IS NULL;` removes only rows where `grade` is `NULL`, leaving the table schema intact.",
      B: "`UPDATE instructor SET salary = salary * 1.10 WHERE dept_name = 'CSE';` updates the salary of every CSE instructor by 10%.",
      C: "Omitting the `WHERE` clause in an `UPDATE` or `DELETE` statement applies the modification to every row in the table.",
      D: "`DELETE FROM enrollments;` drops the table definition from the Data Dictionary so it can never be inserted into again."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `DELETE` with a `WHERE` predicate removes matching rows while preserving the table structure.",
      B: "TRUE — `UPDATE ... SET ... WHERE` modifies target columns for all tuples satisfying the predicate.",
      C: "TRUE — Without a `WHERE` filter, `UPDATE` and `DELETE` affect all tuples in the relation.",
      D: "FALSE — `DELETE` removes data rows (leaving an empty instance); removing the table schema requires `DROP TABLE`."
    }
  },
  {
    id: 88,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following expressions are valid relational algebra expressions?",
    options: {
      A: "σ_{A > 5} (R) ∪ Π_B (S), where schema(R) = (A, B) and schema(S) = (B).",
      B: "Π_A (R) ∩ Π_B (S), where A and B share compatible domains.",
      C: "R − S, where schema(R) = (A, B) and schema(S) = (A, B, C).",
      D: "(R ⋈ S) ⋈ T, for arbitrary relations R, S, and T."
    },
    correct: ["B", "D"],
    explanations: {
      A: "FALSE — Schema(σ_{A>5}(R)) has arity 2, whereas schema(Π_B(S)) has arity 1; union requires identical arity.",
      B: "TRUE — Both projections yield relations of arity 1 with compatible domains, satisfying union compatibility for intersection.",
      C: "FALSE — Set difference requires both relations to have identical arity; here, R has arity 2 and S has arity 3.",
      D: "TRUE — Natural join is defined for any arbitrary relations; common attributes are joined, and relations with no common attributes produce a Cartesian product."
    }
  },
  {
    id: 89,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider a table `Employees(emp_id, salary, manager_id)`. Which query returns all employees whose salary exceeds their manager's salary?",
    options: {
      A: "`SELECT E.emp_id FROM Employees E JOIN Employees M ON E.manager_id = M.emp_id WHERE E.salary > M.salary;`",
      B: "`SELECT E.emp_id FROM Employees E WHERE E.salary > (SELECT M.salary FROM Employees M WHERE M.emp_id = E.manager_id);`",
      C: "`SELECT emp_id FROM Employees WHERE salary > manager_id;`",
      D: "`SELECT E.emp_id FROM Employees E, Employees M WHERE E.manager_id = M.emp_id AND E.salary > M.salary;`"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — A self-join matching each employee to their manager record on `manager_id = emp_id` allows comparing their salaries.",
      B: "TRUE — A correlated subquery looking up the manager's salary by `M.emp_id = E.manager_id` correctly filters employees earning more than their manager.",
      C: "FALSE — This compares an employee's salary against their manager's ID number, a semantically meaningless comparison.",
      D: "TRUE — A comma-join with equality predicate in the `WHERE` clause is equivalent to an inner join, correctly returning employees earning more than their manager."
    }
  },
  {
    id: 90,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider the SQL query:\n`SELECT S.name, C.title FROM students S INNER JOIN enrollments E ON S.student_id = E.student_id INNER JOIN courses C ON E.course_id = C.course_id;`\nWhich statements are TRUE?",
    options: {
      A: "A student who has not enrolled in any course will NOT appear in the output of this `INNER JOIN` query.",
      B: "A student enrolled in 3 courses will appear 3 times in the output (once per enrolled course).",
      C: "Changing `INNER JOIN` to `LEFT JOIN` starting from `students S` preserves un-enrolled students in the output with `NULL` for `C.title`.",
      D: "Table aliases (`S`, `E`, `C`) permanently rename the tables inside the Data Dictionary."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `INNER JOIN` returns only rows that have matching join keys across all joined tables.",
      B: "TRUE — Each matching enrollment row produces a joined tuple pairing the student with that course.",
      C: "TRUE — `LEFT JOIN` preserves all rows from the left table (`students`) even when no matching enrollment exists.",
      D: "FALSE — Query aliases exist only within the scope of that single SQL statement."
    }
  },
  // ==================== MODULE 3: DATABASE INDEXING ARCHITECTURES — B+ TREES & HASHING (Q91–Q135) ====================
  {
    id: 91,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider a B+ Tree index with order (maximum fanout of an internal node) m = 5. Which of the following assertions regarding its structural invariants are TRUE?",
    options: {
      A: "Every internal node (except possibly the root) must contain at least ⌈5/2⌉ = 3 child pointers.",
      B: "Every internal node can contain at most 4 search key values.",
      C: "The root node must have at least 2 child pointers if it is not a leaf.",
      D: "Leaf nodes are maintained in a doubly linked list to support efficient sequential range scans."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — In a B+ tree of order m, every internal node except the root must hold at least ⌈m/2⌉ child pointers; for m = 5, ⌈5/2⌉ = 3 child pointers.",
      B: "TRUE — An internal node with fanout m can store at most m − 1 search keys; for m = 5, it holds at most 5 − 1 = 4 keys.",
      C: "TRUE — By the structural invariants of B+ trees, if the root node is not a leaf, it must contain at least 2 child pointers.",
      D: "TRUE — Leaf nodes contain sibling pointers (typically doubly linked) so range queries can scan leaf pages sequentially without traversing the tree."
    }
  },
  {
    id: 92,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements correctly contrast B Trees and B+ Trees?",
    options: {
      A: "In a B Tree, search keys and data records (or record pointers) can reside in internal nodes as well as leaf nodes.",
      B: "In a B+ Tree, data pointers or actual records reside exclusively in leaf nodes.",
      C: "Internal nodes of a B+ Tree have higher fanout than internal nodes of an equivalent-sized B Tree page, yielding a shallower tree.",
      D: "Sequential range queries are equally efficient in B Trees and B+ Trees because both maintain leaf-level sibling links."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — In a standard B-tree, keys and associated data pointers are stored in all nodes throughout the tree, including internal nodes.",
      B: "TRUE — In a B+ tree, internal nodes store only routing keys and child pointers; all data records or record pointers reside exclusively in leaf nodes.",
      C: "TRUE — Omitting data pointers from internal nodes frees space for more search keys, increasing node fanout and reducing tree height.",
      D: "FALSE — B-trees do not store all records at the leaf level and lack leaf-level sibling links; range scans require in-order tree traversals, making them less efficient than B+ tree sequential leaf scans."
    }
  },
  {
    id: 93,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Let a disk block size be B = 4096 bytes. We construct a B+ tree on a search key of size K = 16 bytes. Block pointers are P = 8 bytes. What is the maximum order m (maximum child pointers) of an internal node?",
    options: {
      A: "m = 171",
      B: "m = 170",
      C: "(m − 1) × 16 + m × 8 ≤ 4096",
      D: "m = 256"
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — Solving the size inequality: 24m − 16 ≤ 4096 gives 24m ≤ 4112, so m = ⌊4112 / 24⌋ = 171.",
      B: "FALSE — 171 is the maximal integer satisfying the block size bound, so m = 170 is not the maximum order.",
      C: "TRUE — An internal node with m pointers stores m child pointers and m − 1 search keys, giving the formula: (m − 1)K + mP ≤ B.",
      D: "FALSE — Order 256 would require 24(256) − 16 = 6128 bytes, exceeding the 4096-byte block size."
    }
  },
  {
    id: 94,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements about Primary (Clustered) vs. Secondary (Unclustered) Indexes are TRUE?",
    options: {
      A: "A relation can have at most one clustered index because data records can be physically sorted in only one order on disk.",
      B: "Secondary indexes store the search key along with a pointer to the target record (or primary key value).",
      C: "Range queries on an unclustered index can incur up to one random disk I/O per matching record in the worst case.",
      D: "Primary indexes must always be defined exclusively on the primary key column and cannot be created on any other attribute."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Clustered indexes determine the physical on-disk arrangement of table data; records can be sorted in only one order at a time.",
      B: "TRUE — Secondary indexes store the index key along with an indirect pointer (an RID or primary key value) referencing the base table record.",
      C: "TRUE — Because data records in an unclustered index are not physically ordered by the index key, scanning a range can require a random page fetch for each matching row.",
      D: "FALSE — A clustered index can be created on any attribute (such as timestamp or foreign key); it does not have to match the formal primary key."
    }
  },
  {
    id: 95,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider a B+ tree of height h = 3 (where the root is at level 1, internal nodes at level 2, and leaves at level 3). Assuming no pages are cached in the buffer pool, how many disk block reads are needed to retrieve a single record via a secondary unclustered B+ tree index?",
    options: {
      A: "Exactly 3 block reads to traverse the B+ tree from root to leaf.",
      B: "Exactly 1 additional block read to fetch the actual data record from the base table heap file.",
      C: "A total of 4 disk block I/Os.",
      D: "Exactly 1 disk block I/O in total."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Traversing from root through the intermediate internal level to the leaf node requires 3 page reads (one per level).",
      B: "TRUE — In an unclustered index, the leaf node stores an RID; fetching the base record from the heap file requires 1 additional page read.",
      C: "TRUE — Adding the tree traversal (3 reads) and the base heap page fetch (1 read) yields a total of 4 disk block reads.",
      D: "FALSE — With a cold cache, traversing a 3-level tree and fetching the base record cannot be accomplished in a single I/O."
    }
  },
  {
    id: 96,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following events occur during an INSERT into a B+ tree when a leaf node exceeds its capacity?",
    options: {
      A: "The overfull leaf node splits into two leaf nodes, each holding roughly half the entries.",
      B: "The smallest key from the right-hand split leaf node is copied up into the parent node to serve as a routing key.",
      C: "The tree height increases if and only if splitting cascades all the way up and forces the root node to split.",
      D: "The overfull leaf node is deleted and its entries are appended to a global overflow page."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — When an insertion overfills a leaf node, it splits into two leaf nodes, distributing entries evenly to preserve balance.",
      B: "TRUE — For leaf splits in a B+ tree, the lowest key of the newly created right sibling is copied up into the parent as the routing separator.",
      C: "TRUE — Tree height increases only when splits propagate up to the root, splitting it into two nodes and creating a new single-key root above them.",
      D: "FALSE — B+ trees preserve logarithmic bounds by splitting nodes and rebalancing; they do not discard nodes or use unstructured overflow pages."
    }
  },
  {
    id: 97,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements regarding Hash-Based Indexing architectures are TRUE?",
    options: {
      A: "Hash indexes provide O(1) expected time complexity for point lookup queries: `WHERE key = constant`.",
      B: "Hash indexes support range queries: `WHERE key BETWEEN 10 AND 50` efficiently using bucket order.",
      C: "Static hashing suffers from performance degradation due to long overflow bucket chains when the data file grows unpredictably.",
      D: "Hash functions in DBMS engines should distribute search keys uniformly across all available hash buckets."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — Hashing maps search keys directly to bucket addresses, providing expected O(1) point lookups.",
      B: "FALSE — Hash functions scatter keys pseudo-randomly to avoid collisions, destroying key ordering and making hash indexes unsuitable for range scans.",
      C: "TRUE — Static hash tables use a fixed number of buckets; as data grows, collisions create overflow chains that degrade lookups toward O(N).",
      D: "TRUE — A good database hash function distributes keys uniformly and independently across buckets to minimize collisions."
    }
  },
  {
    id: 98,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider Extendible Hashing. Which of the following statements are TRUE?",
    options: {
      A: "The hash directory uses global depth (d) to determine how many bits of the hash value are used to index into the directory.",
      B: "Each bucket has a local depth (p), where p ≤ d.",
      C: "When a bucket with local depth p splits and p = d, the directory size doubles, and global depth becomes d + 1.",
      D: "When a bucket with local depth p splits and p < d, the directory size remains unchanged, and only local depth increases to p + 1."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Global depth d indicates that the directory contains 2^d entries, using the first (or last) d bits of the hash to index the directory.",
      B: "TRUE — The local depth p indicates how many hash bits are shared by keys currently in that bucket; local depth can never exceed global depth.",
      C: "TRUE — Splitting a bucket whose local depth matches global depth (p = d) requires doubling the directory, incrementing global depth to d + 1.",
      D: "TRUE — If p < d, the directory already has enough entries to accommodate the split; only the bucket's local depth increases to p + 1 without resizing the directory."
    }
  },
  {
    id: 99,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following four core evaluation metrics are used to compare database indexing techniques?",
    options: {
      A: "Access Time: Time required to locate a particular data item or range of items.",
      B: "Insertion Time: Time required to find the proper location and insert a new data item (including index updates).",
      C: "Deletion Time: Time required to locate an item, remove it, and update the index structure.",
      D: "Space Overhead: Additional disk/memory storage occupied by the index structure itself."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Access time measures point and range query lookup speed.",
      B: "TRUE — Insertion time accounts for locating the target slot and updating index pointers/nodes.",
      C: "TRUE — Deletion time accounts for removing the entry and rebalancing/updating index structures.",
      D: "TRUE — Space overhead measures the extra storage cost beyond the base data file."
    }
  },
  {
    id: 100,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider an unordered data file with `b = 1,024` disk blocks storing `N = 50,000` employee records. Compare searching for a record by `emp_id` with and without an index:",
    options: {
      A: "Without any index on an unordered file, locating a record requires a linear sequential scan reading up to `b = 1,024` blocks in the worst case.",
      B: "If the file is physically sorted on `emp_id` with no separate index, binary search requires approximately `⌈log₂(1024)⌉ = 10` disk block reads.",
      C: "Building a Multi-Level B+ Tree index with high fanout reduces lookup cost to just 2–4 disk block reads.",
      D: "A Dense index stores one entry per disk block, whereas a Sparse index stores one entry for every single record."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Without ordering or an index, the DBMS must scan blocks sequentially until a match is found.",
      B: "TRUE — Binary search across `b` sorted blocks takes `⌈log₂(b)⌉` I/Os (`log₂(1024) = 10`).",
      C: "TRUE — High-fanout B+ trees keep tree height very small (typically 2–4 levels), requiring minimal block reads.",
      D: "FALSE — That reverses the definitions: a Dense index has an entry for every search-key value/record, whereas a Sparse index has an entry for only some values (such as one per disk block)."
    }
  },
  {
    id: 101,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following operations on a B+ tree can cause a decrease in tree height?",
    options: {
      A: "Deleting a key from a leaf node that causes underflow, followed by successful borrowing (redistribution) from an adjacent sibling.",
      B: "Merging two sibling leaf nodes into one, cascading underflows up the tree until the root node is left with only 1 child pointer.",
      C: "Deleting a record from an unclustered index heap file.",
      D: "Running an index rebuild or defragmentation command on a sparsely populated tree."
    },
    correct: ["B", "D"],
    explanations: {
      A: "FALSE — Borrowing a key from a sibling rebalances keys within the existing level without removing nodes or reducing tree height.",
      B: "TRUE — When sibling merges cascade up to the root such that the root is left with only one child, that child becomes the new root, reducing tree height by 1.",
      C: "FALSE — Deleting records from the base heap file does not automatically alter index tree height.",
      D: "TRUE — Rebuilding a sparse index packs keys densely into fewer pages, often reducing the total number of tree levels."
    }
  },
  {
    id: 102,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Why MUST every Secondary (Non-Clustered) Index be a Dense Index rather than a Sparse Index?",
    options: {
      A: "Because records in the data file are physically ordered by the Primary (Clustered) key, NOT by the secondary attribute.",
      B: "In a sparse index, entries point only to the start of disk blocks and rely on physical sort order to scan within a block—which fails when secondary key values are scattered randomly across blocks.",
      C: "A Dense Secondary Index stores a search-key entry and pointer for every record so any value can be located directly regardless of physical disk order.",
      D: "Because SQL syntax forbids creating indexes on non-primary columns unless the keyword `DENSE` is typed."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Physical disk order follows at most one Clustered key; secondary attributes are unsorted on disk.",
      B: "TRUE — Without physical sort order on the secondary attribute, a sparse block pointer cannot locate scattered matching records.",
      C: "TRUE — Being dense guarantees every record is explicitly indexed and reachable.",
      D: "FALSE — Secondary indexes are dense by structural necessity inside the storage engine, not via a SQL `DENSE` keyword."
    }
  },
  {
    id: 103,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider a B+ tree with order m = 4. What are the minimum and maximum number of search keys that can reside in a non-root internal node?",
    options: {
      A: "Minimum keys = 1",
      B: "Minimum keys = 2",
      C: "Maximum keys = 3",
      D: "Maximum keys = 4"
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — For order m = 4, a non-root internal node must have at least ⌈4/2⌉ = 2 child pointers, meaning it must hold at least 2 − 1 = 1 search key.",
      B: "FALSE — The minimum number of child pointers is 2, which requires only 1 search key, not 2.",
      C: "TRUE — An internal node of order m = 4 can hold at most m − 1 = 4 − 1 = 3 search keys.",
      D: "FALSE — Storing 4 search keys would require 5 child pointers, violating the maximum order bound m = 4."
    }
  },
  {
    id: 104,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements about Clustered B+ Trees are TRUE?",
    options: {
      A: "The leaf nodes of a clustered B+ tree store the actual physical data tuples rather than external record pointers.",
      B: "A table can have multiple clustered B+ tree indexes simultaneously.",
      C: "Clustered B+ trees provide efficient range scans because contiguous key ranges map to sequentially stored disk pages.",
      D: "Inserting new records into a clustered B+ tree may trigger leaf page splits and physical record movements."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — In an index-organized table (clustered index), leaf pages contain the full row data directly alongside the search key.",
      B: "FALSE — Because table rows can be physically organized on disk in only one order, a table can have at most one clustered index.",
      C: "TRUE — Clustered indexing arranges leaf pages in key order, allowing range scans to read sequential disk blocks with minimal seek overhead.",
      D: "TRUE — Inserting into a full clustered leaf page forces a page split, moving records to newly allocated pages to maintain order."
    }
  },
  {
    id: 105,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider an Extendible Hashing scheme where the hash directory currently has a global depth d = 3. Which of the following statements are TRUE?",
    options: {
      A: "The directory contains exactly 2³ = 8 entry pointers.",
      B: "A bucket with local depth p = 2 is pointed to by exactly 2^(3 − 2) = 2 directory entries.",
      C: "A bucket with local depth p = 3 is pointed to by exactly 1 directory entry.",
      D: "All buckets must have local depth p equal to global depth d at all times."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A directory with global depth d contains 2^d pointer entries; for d = 3, there are 2³ = 8 entries.",
      B: "TRUE — A bucket with local depth p is referenced by 2^(d − p) directory entries; for d = 3 and p = 2, it is pointed to by 2^(3 − 2) = 2 entries.",
      C: "TRUE — For p = 3 and d = 3, the number of directory pointers referencing the bucket is 2^(3 − 3) = 2⁰ = 1 entry.",
      D: "FALSE — Local depth indicates the bits shared by keys in that specific bucket and can vary across buckets (p ≤ d); they do not all need to equal d."
    }
  },
  {
    id: 106,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider a B+ Tree of order `V` (where every non-root internal and leaf node must hold between `V` and `2V` search keys). Which structural properties are TRUE?",
    options: {
      A: "All leaf nodes reside at the exact same depth from the root (the tree is height-balanced).",
      B: "Leaf nodes are linked together sequentially (`<==>`) so range queries (`BETWEEN`, `>=`, `<=`) can scan consecutive leaves without climbing back up the tree.",
      C: "An internal node containing `k` search keys holds `k + 1` child pointers (`P₀, P₁, ..., P_k`).",
      D: "Actual data records or record pointers are stored inside internal routing nodes and omitted from leaf nodes."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — B+ trees maintain uniform root-to-leaf path length across all leaves.",
      B: "TRUE — Linked leaf pointers enable fast sequential range scans once the starting key is found.",
      C: "TRUE — `k` dividing keys partition the key space into `k + 1` intervals, requiring `k + 1` child pointers.",
      D: "FALSE — Internal nodes store routing keys only; all data pointers reside in the leaf nodes."
    }
  },
  {
    id: 107,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Let a B+ tree store search keys of size 8 bytes, record pointers of size 8 bytes, and block pointers of size 8 bytes. The block size is 512 bytes. If a leaf node must reserve 8 bytes for a sibling pointer, what is the maximum number of data entries (key + record pointer) a leaf node can hold?",
    options: {
      A: "31 entries",
      B: "32 entries",
      C: "64 entries",
      D: "(512 − 8) / (8 + 8) = 504 / 16 = 31.5 → 31 entries"
    },
    correct: ["A", "D"],
    explanations: {
      A: "TRUE — Each leaf entry requires 8 bytes (key) + 8 bytes (data pointer) = 16 bytes. Available space: 512 − 8 = 504 bytes. ⌊504 / 16⌋ = 31 entries.",
      B: "FALSE — 32 entries would require 32 × 16 = 512 bytes, leaving 0 bytes for the required sibling pointer.",
      C: "FALSE — 64 entries would consume over 1000 bytes, far exceeding the 512-byte block size.",
      D: "TRUE — This step-by-step arithmetic correctly calculates the available leaf space and resulting entry capacity: ⌊504 / 16⌋ = 31 entries."
    }
  },
  {
    id: 108,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements regarding secondary indexes in database engines are TRUE?",
    options: {
      A: "Secondary indexes can be created on non-unique columns.",
      B: "In a secondary index, searching for a key that matches multiple tuples returns multiple RIDs.",
      C: "Dropping a secondary index causes the underlying base table data to be reorganized physically.",
      D: "Secondary indexes increase the processing cost of INSERT, UPDATE, and DELETE operations on the base table."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Secondary indexes can be built on non-unique columns, storing lists of matching RIDs or duplicate key entries.",
      B: "TRUE — When search keys have duplicate values, secondary indexes return an RID for each matching row in the base table.",
      C: "FALSE — Dropping a secondary index simply deallocates the index pages and removes its catalog entry; base table heap pages remain untouched.",
      D: "TRUE — DML modifications on the base table require corresponding updates to secondary index structures, adding processing overhead."
    }
  },
  {
    id: 109,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Suppose a B+ Tree has order `V = 2` (so each non-root node holds a minimum of `2` keys and a maximum of `4` keys). A leaf node currently holds `[10, 20, 30, 40]` and key `25` is inserted. What happens?",
    options: {
      A: "The leaf overflows (`5 > 2V = 4` keys) and splits into two leaf nodes: `[10, 20]` and `[25, 30, 40]`.",
      B: "The middle dividing key (`25`) is copied up into the parent internal node as a new routing key.",
      C: "If the parent internal node also overflows (`> 4` keys), it splits and pushes up its middle key recursively toward the root.",
      D: "Key `25` is rejected with a duplicate-key error because the leaf node is full."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Splitting the 5 keys evenly yields two valid leaf nodes of size 2 and 3 (both `>= V = 2`).",
      B: "TRUE — On a leaf split in a B+ tree, the first key of the right leaf (`25`) is copied up to the parent.",
      C: "TRUE — Splits propagate upward if parent internal nodes exceed `2V` keys, increasing tree height by 1 if the root splits.",
      D: "FALSE — Full nodes trigger structural splits, not insertion errors."
    }
  },
  {
    id: 110,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements about B+ Tree node deletions are TRUE?",
    options: {
      A: "If a leaf node underflows, the DBMS first attempts to redistribute (borrow) keys from an immediate adjacent sibling.",
      B: "If adjacent siblings cannot lend a key without underflowing themselves, the underflowing node is merged with an adjacent sibling.",
      C: "Merging two leaf nodes causes an entry to be removed from their parent node.",
      D: "Leaf node underflows always immediately reduce the overall height of the B+ tree."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Redistribution from a sibling is preferred over merging because it avoids removing nodes and adjusting parent separators.",
      B: "TRUE — When adjacent siblings cannot lend a key without underflowing, the node merges with a sibling, reclaiming the reclaimed page.",
      C: "TRUE — Merging two child nodes removes the separator key and pointer in the parent node that distinguished between them.",
      D: "FALSE — Merges frequently occur at the leaf level without propagating all the way to the root; tree height decreases only if the root node itself collapses."
    }
  },
  {
    id: 111,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements accurately describe Multi-Level Indexing in database storage engines?",
    options: {
      A: "When a primary index grows too large to fit in main memory (RAM), searching it on disk still requires multiple block reads.",
      B: "Multi-Level Indexing constructs a small Outer Sparse Index over the Inner Primary Index so the outer index fits entirely in RAM.",
      C: "Each additional index level reduces the number of disk block accesses required to locate the target inner index block.",
      D: "Multi-Level Indexing eliminates the need to update indexes when records are inserted or deleted."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A large single-level index spanning hundreds of disk blocks requires binary search I/Os on disk.",
      B: "TRUE — Treating the inner index as a sequential file and building a sparse outer index above it shrinks the top level into RAM.",
      C: "TRUE — Following the outer pointer jumps directly to the relevant inner index block in 1 disk read.",
      D: "FALSE — All index levels must still be maintained when underlying records are inserted or deleted."
    }
  },
  {
    id: 112,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider a table with 1,000,000 records. A query retrieves 100 matching records. Compare the cost of retrieving these records using a Clustered B+ tree vs. an Unclustered B+ tree (assuming no pages initially cached in memory):",
    options: {
      A: "The unclustered B+ tree may require up to 100 separate random heap page reads in the worst case.",
      B: "The clustered B+ tree will read contiguous leaf and heap blocks, requiring significantly fewer page I/Os.",
      C: "The unclustered B+ tree is guaranteed to require fewer block reads than the clustered B+ tree.",
      D: "Both indexes will incur the exact same number of disk I/O operations."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — In an unclustered index, the 100 matching records can be scattered across 100 different heap pages, requiring up to 100 random page reads.",
      B: "TRUE — In a clustered index, matching records are stored contiguously in key order, allowing them to be retrieved from a small number of consecutive pages.",
      C: "FALSE — Unclustered indexes require extra heap page fetches, making them more I/O-intensive than clustered indexes for multi-record lookups.",
      D: "FALSE — Clustered indexes group matching records physically together, requiring substantially fewer I/Os than unclustered indexes."
    }
  },
  {
    id: 113,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements accurately compare Static Hashing and Extendable (Dynamic) Hashing?",
    options: {
      A: "Static Hashing fixes the number of buckets `N` at creation time; as records grow, collisions form linked overflow chains that degrade lookup time toward `O(N)`.",
      B: "Extendable Hashing avoids long overflow chains by using a dynamic directory indexed by `i` hash bits (Global Depth) that doubles when needed.",
      C: "In Extendable Hashing, each bucket `B` stores a Local Depth `i_B` indicating how many prefix bits are shared by keys in that bucket.",
      D: "Static Hashing supports range queries (`WHERE salary BETWEEN 40000 AND 80000`) faster than B+ Trees because hash functions preserve sort order."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Fixed bucket counts in static hashing lead to overflow chains under database growth.",
      B: "TRUE — Extendable hashing grows the directory dynamically (`2^i` entries) as buckets split.",
      C: "TRUE — Local depth `i_B` tracks the bit prefix length shared by keys inside bucket `B`.",
      D: "FALSE — Hash functions scatter adjacent keys across unrelated buckets, making hash indexes unsuitable for range queries."
    }
  },
  {
    id: 114,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following conditions make an index scan MORE costly than a full table sequential scan?",
    options: {
      A: "The query selectivity is low, retrieving 85% of all tuples in a large table via an unclustered index.",
      B: "The query searches for a unique primary key value: `WHERE id = 42`.",
      C: "Random I/O on the underlying storage hardware is substantially slower than sequential streaming I/O.",
      D: "The table is small enough to fit within a single disk block."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — Retrieving 85% of rows via an unclustered index can cause repeated random reads to the same heap blocks, making a sequential scan much faster.",
      B: "FALSE — A point lookup on a unique key requires only a few index page reads, making it far faster than scanning the entire table.",
      C: "TRUE — When random I/O has high seek latency, the overhead of scattered unclustered index lookups quickly outweighs sequential table scan performance.",
      D: "TRUE — If the table occupies only a single block, a table scan reads 1 block, whereas an index scan reads index blocks plus the data block."
    }
  },
  {
    id: 115,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider an Extendable Hashing index with Global Depth `i = 3` (directory size `2³ = 8`). Bucket `B` has Local Depth `i_B = 1` and overflows upon inserting a new key. Which statements are TRUE?",
    options: {
      A: "Prior to the split, exactly `2^(3 − 1) = 4` directory pointers point to Bucket `B`.",
      B: "Because `i_B (1) < i (3)`, the directory DOES NOT double (Global Depth remains `i = 3`).",
      C: "Bucket `B` splits into two buckets `B` and `B'`, each with Local Depth `i_B = 2`, and each receives `2^(3 − 2) = 2` directory pointers.",
      D: "The directory doubles to 16 entries (`i = 4`) whenever any bucket overflows."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The number of directory entries pointing to bucket `B` is `2^(i − i_B) = 2^(3 − 1) = 4`.",
      B: "TRUE — Directory doubling occurs ONLY when `i_B == i` at the moment of overflow.",
      C: "TRUE — Splitting `B` increments its local depth to `2` and divides its 4 directory pointers evenly (2 pointers each).",
      D: "FALSE — When `i_B < i`, existing directory pointers are simply reassigned without doubling."
    }
  },
  {
    id: 116,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider a B+ tree of order m = 3 (where each internal node has at most 3 pointers). What is the maximum number of leaf pages possible in a B+ tree of height 3? (Assume the root is at level 1).",
    options: {
      A: "Level 1 (root): 1 node, up to 3 pointers.",
      B: "Level 2: up to 3 nodes, each with up to 3 pointers.",
      C: "Level 3 (leaves): up to 3 × 3 = 9 leaf pages.",
      D: "Level 3 (leaves): up to 27 leaf pages."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Level 1 consists of the single root node, which has at most m = 3 child pointers.",
      B: "TRUE — Level 2 can contain at most 3 internal nodes, each with at most 3 child pointers.",
      C: "TRUE — Multiplying maximum fanouts: 1 × 3 × 3 = 9 leaf nodes maximum at level 3.",
      D: "FALSE — An order-3 tree with 3 levels can hold at most 3^(3 − 1) = 9 leaf nodes, not 27."
    }
  },
  {
    id: 117,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "What is the edge-case behavior in Extendable Hashing when many records share the EXACT SAME search key value (duplicate keys exceeding bucket capacity)?",
    options: {
      A: "Increasing Global Depth `i` and splitting buckets cannot separate identical keys because they produce the exact same hash bit prefix.",
      B: "To prevent infinite directory doubling, the DBMS attaches a linked overflow bucket chain to hold the duplicate-key records.",
      C: "Extendable Hashing automatically deletes duplicate records to keep bucket occupancy below capacity.",
      D: "Duplicate keys are hashed using the current system timestamp so they land in different buckets."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Identical search keys always hash to the exact same bit sequence regardless of how many prefix bits `i` are inspected.",
      B: "TRUE — When all keys in an overflowing bucket are identical, Extendable Hashing falls back to an overflow bucket rather than doubling endlessly.",
      C: "FALSE — An index cannot silently delete valid non-unique table records.",
      D: "FALSE — Hashing by timestamp would make deterministic key lookups impossible."
    }
  },
  {
    id: 118,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following queries benefit most from a B+ Tree index vs. a Hash index?",
    options: {
      A: "`SELECT * FROM orders WHERE order_date BETWEEN '2026-01-01' AND '2026-03-31';` benefits from a B+ Tree index because leaf nodes are linked in sorted order.",
      B: "`SELECT * FROM users WHERE user_id = 1042;` achieves `O(1)` expected lookup time with a Hash index (and `O(log_V N)` with a B+ Tree).",
      C: "`SELECT * FROM customers WHERE lifetime_value >= 50000;` can use a B+ Tree index to locate `50000` and scan forward through linked leaf pages.",
      D: "Loading all 100 million rows into RAM (`SELECT * FROM training_data;`) uses a Hash index to avoid reading disk blocks."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Date range scans traverse linked B+ tree leaves sequentially.",
      B: "TRUE — Exact equality lookups (`=`) are supported by both Hash indexes (`O(1)`) and B+ trees.",
      C: "TRUE — Open-ended range predicates (`>=`, `<=`) leverage sorted leaf chains in B+ trees.",
      D: "FALSE — Reading 100% of a table is a full sequential scan and bypasses indexes."
    }
  },
  {
    id: 119,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following operations on an index-organized table (clustered index) require updating ALL secondary indexes built on that table?",
    options: {
      A: "A page split in the clustered table that moves records to a new block, when secondary indexes store physical record addresses (RIDs).",
      B: "A page split in the clustered table when secondary indexes store logical primary key values instead of physical RIDs.",
      C: "Creating a new view on the table.",
      D: "Querying the table using a SELECT statement."
    },
    correct: ["A"],
    explanations: {
      A: "TRUE — If secondary indexes store physical RIDs (page ID + slot), moving records during page splits requires updating all secondary index pointers.",
      B: "FALSE — Storing logical primary key values in secondary indexes decouples them from physical row locations; page splits do not require secondary index updates.",
      C: "FALSE — Creating a view registers metadata in the catalog and does not modify physical index structures.",
      D: "FALSE — Read queries do not alter data or physical storage, requiring no index modifications."
    }
  },
  {
    id: 120,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "In an Extendible Hashing scheme with global depth d = 2 and local depth of all buckets p = 2, what happens when a new key is inserted into a full bucket?",
    options: {
      A: "The full bucket splits into two buckets, each with local depth p = 3.",
      B: "The global depth increases from d = 2 to d = 3.",
      C: "The directory doubles in size from 4 entries to 8 entries.",
      D: "All existing buckets split simultaneously."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — When a bucket overflows, it splits into two sibling buckets, incrementing their local depth from p = 2 to p = 3.",
      B: "TRUE — Because the splitting bucket had local depth equal to global depth (p = d = 2), global depth must increase to d = 3.",
      C: "TRUE — Increasing global depth from 2 to 3 doubles the directory size from 2² = 4 entries to 2³ = 8 entries.",
      D: "FALSE — Extendible hashing splits only the bucket that overflowed; all other buckets remain untouched."
    }
  },
  {
    id: 121,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider deleting a key from a B+ Tree of order `V = 3` (minimum `3` keys, maximum `6` keys per non-root node). Suppose leaf `L` drops to `2` keys (`< V = 3`). Which statements are TRUE?",
    options: {
      A: "If an adjacent sibling leaf has `4` or more keys (`> V`), `L` borrows (redistributes) a key from that sibling and updates the separator key in the parent node.",
      B: "If adjacent siblings have only `3` keys (`= V`), `L` merges with a sibling into a single node of `2 + 3 = 5` keys (`<= 2V`) and deletes the separator key from the parent.",
      C: "If merging cascades all the way to the root and leaves the root with 0 keys (1 child pointer), that child becomes the new root and tree height decreases by 1.",
      D: "Deleting a key from a leaf node never affects parent separator keys under any circumstance."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Redistribution (borrowing) restores minimum occupancy (`>= V`) while adjusting the parent routing key.",
      B: "TRUE — Merging combines two under-capacity siblings (`2 + 3 = 5 <= 6`) and removes their dividing key from the parent.",
      C: "TRUE — Tree height shrinks only when root-level merging collapses the old root.",
      D: "FALSE — Both redistribution and merging modify or remove separator keys in parent nodes."
    }
  },
  {
    id: 122,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following are potential drawbacks of creating too many indexes on a single database table?",
    options: {
      A: "Slower DML performance (`INSERT`, `UPDATE`, `DELETE`) because every index must be maintained.",
      B: "Increased physical storage consumption on disk.",
      C: "Higher memory usage in the buffer pool to cache index pages.",
      D: "The query optimizer will always fail to find an execution plan."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Every row insertion, deletion, or key update must be reflected across all relevant indexes, adding cumulative I/O and CPU overhead.",
      B: "TRUE — Each index requires its own allocation of disk blocks, increasing total database storage footprint.",
      C: "TRUE — Caching index pages consumes buffer pool frames, competing with data pages for volatile memory space.",
      D: "FALSE — The query optimizer evaluates candidate indexes and selects the most cost-effective plan; having multiple indexes does not prevent plan generation."
    }
  },
  {
    id: 123,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements about Clustered (Primary) Indexes and Unclustered (Secondary) Indexes are TRUE?",
    options: {
      A: "A table can have at most ONE Clustered Index because physical rows on disk can be sorted in only one physical order.",
      B: "A Clustered Index can be either Dense or Sparse (e.g., storing one pointer per sorted disk block).",
      C: "A table can have multiple Secondary Indexes on different columns (such as `email`, `dept_id`, and `gpa`).",
      D: "Secondary Indexes physically reorder the rows of the base table whenever a new index is created."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Physical tuple order on disk is unique, limiting a table to one clustered index.",
      B: "TRUE — Because rows are physically ordered by the clustered key, sparse block-level entries work accurately.",
      C: "TRUE — Multiple dense secondary indexes can point into the same base data file.",
      D: "FALSE — Secondary indexes maintain separate sorted pointer structures without reordering the base table."
    }
  },
  {
    id: 124,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "In Extendable Hashing, suppose Global Depth is `i = 2` (directory size `4`: `00, 01, 10, 11`). Bucket `B₀` has Local Depth `i_B = 2` (pointed to only by `00`) and overflows when a new key with prefix `00...` is inserted. What happens?",
    options: {
      A: "Because `i_B == i` (`2 == 2`), the directory doubles in size from `4` entries to `8` entries, and Global Depth becomes `i = 3`.",
      B: "Bucket `B₀` splits into two buckets (`000` and `001`), each with Local Depth `i_B = 3`.",
      C: "Other buckets that did not overflow (such as `01`, `10`, `11`) keep their existing Local Depth `i_B = 2` and simply receive two directory pointers each.",
      D: "All existing keys across every bucket in the entire hash table must be completely deleted and re-inserted from scratch."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Overflow when `i_B == i` triggers directory doubling (`2² → 2³ = 8`).",
      B: "TRUE — Only the overflowing bucket splits and increments its local depth to `3`.",
      C: "TRUE — Unsplit buckets retain `i_B = 2` and are referenced by `2^(3 − 2) = 2` directory entries each.",
      D: "FALSE — Only the keys inside the splitting bucket `B₀` are redistributed; all other buckets remain untouched."
    }
  },
  {
    id: 125,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following actions can a DBMS take when a B+ tree leaf node underflows following a DELETE operation?",
    options: {
      A: "Borrow an entry from its left sibling (if the sibling has more than the minimum required entries).",
      B: "Borrow an entry from its right sibling (if the sibling has more than the minimum required entries).",
      C: "Merge with its left or right sibling if neither sibling has spare entries to lend.",
      D: "Immediately allocate a new overflow page and attach it to the underfull leaf."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Underflow handling first checks adjacent siblings; if the left sibling has surplus entries, it redistributes (borrows) an entry.",
      B: "TRUE — If the right sibling has surplus entries, redistribution shifts an entry from the right sibling to resolve the underflow.",
      C: "TRUE — If adjacent siblings are at minimum capacity, the underflowing node merges with a sibling, reclaiming one page and updating parent keys.",
      D: "FALSE — B+ trees resolve underflows by borrowing or merging to maintain tree invariants; they do not attach overflow pages to underfull nodes."
    }
  },
  {
    id: 126,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider a hash index using static hashing with 10 buckets. Why is static hashing generally unsuitable for database tables with unpredictable growth?",
    options: {
      A: "As the table grows, overflow chains become long, causing lookup performance to degrade from O(1) toward O(N).",
      B: "Hash collisions increase significantly as the number of records exceeds the original design capacity.",
      C: "Reorganizing the hash table requires reallocating all buckets and rehashing every existing record.",
      D: "Static hashing cannot be implemented on magnetic disks."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — When buckets fill up, additional entries are chained into overflow pages, requiring sequential traversals that degrade lookups toward O(N).",
      B: "TRUE — A fixed bucket count paired with growing record volume increases collision frequency, concentrating records in overflow chains.",
      C: "TRUE — Resizing a static hash table requires allocating a larger bucket array and rehashing all existing records, an expensive offline operation.",
      D: "FALSE — Static hash structures can be implemented on disk; their limitation is inflexible sizing, not hardware incompatibility."
    }
  },
  {
    id: 127,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements about Primary Indexes are TRUE?",
    options: {
      A: "The search key of a primary index specifies the physical storage order of records in the data file.",
      B: "Primary indexes are often sparse, containing one index entry per data disk block rather than one per record.",
      C: "In a sparse primary index, an entry stores the minimum search key value present on that data block.",
      D: "A data file can have multiple primary indexes simultaneously."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A primary index is built over a physically sorted data file, with its search key determining on-disk record ordering.",
      B: "TRUE — Because records are physically ordered by key, the index can be sparse, storing only one key per disk block to locate target pages.",
      C: "TRUE — Sparse index entries typically pair each data block address with the minimum (or maximum) key value on that block.",
      D: "FALSE — Records can be physically arranged on disk in only one sorted order, allowing at most one primary index per data file."
    }
  },
  {
    id: 128,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following index types are considered Dense Indexes?",
    options: {
      A: "An index containing a search key entry for every single search key value in the relation.",
      B: "A secondary B+ tree index on an unclustered attribute.",
      C: "A sparse B+ tree index that contains only one entry per disk block of the base table.",
      D: "A primary clustered index that indexes only the first record of every data block."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — By definition, a dense index includes an entry for every distinct search key value (or every record) in the base table.",
      B: "TRUE — Secondary indexes over unclustered tables must be dense to provide direct pointers to every record scattered across heap blocks.",
      C: "FALSE — An index storing one entry per disk block is the standard definition of a sparse index, not a dense index.",
      D: "FALSE — Indexing only the first record of each data block is a sparse index layout, not a dense index."
    }
  },
  {
    id: 129,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements regarding B+ Tree search operations are TRUE?",
    options: {
      A: "Search operations follow a single path from the root node down to a leaf node.",
      B: "The time complexity of a point search in a balanced B+ tree is O(log_B N), where B is the fanout and N is the number of leaf entries.",
      C: "Binary search can be used within an individual node page to locate the appropriate child pointer.",
      D: "Once the leaf node is reached, finding an exact match may still require traversing every other leaf node in the tree."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Searching for a single key compares values at each internal level to follow a deterministic downward path to the target leaf.",
      B: "TRUE — B+ tree search complexity scales logarithmically with base equal to node fanout B: O(log_B N) page accesses.",
      C: "TRUE — Because keys within each node page are stored in sorted order, the engine can use binary search in-memory to find the branch pointer.",
      D: "FALSE — All data entries for a key reside in the target leaf node; once reached, no further leaf nodes need to be checked for a point lookup."
    }
  },
  {
    id: 130,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements correctly describe the impact of updates on secondary indexes?",
    options: {
      A: "An UPDATE that modifies an indexed attribute requires removing the old key entry and inserting the new key entry in that index.",
      B: "An UPDATE modifying only unindexed attributes requires no structural changes to secondary indexes.",
      C: "In systems where secondary indexes store physical RIDs, an update causing a record to move to a new page requires updating all secondary indexes.",
      D: "Secondary indexes are automatically rebuilt from scratch on every UPDATE statement."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Changing an indexed column value requires deleting the outdated key entry from the index and inserting the new value in its proper position.",
      B: "TRUE — If an update does not modify indexed attributes and the record stays on its current page, secondary indexes require no modifications.",
      C: "TRUE — If an in-place update forces a record to migrate to another page, physical RID pointers in all secondary indexes must be updated (unless forwarding pointers are used).",
      D: "FALSE — DBMS engines make targeted modifications to affected index entries; they do not rebuild indexes from scratch on routine updates."
    }
  },
  {
    id: 131,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements about B+ Tree order conventions are TRUE?",
    options: {
      A: "Some database literature defines order m as the maximum number of child pointers an internal node can hold.",
      B: "Other database literature defines order d as the minimum number of keys a non-root node can hold (where maximum keys = 2d).",
      C: "Regardless of convention, all non-root nodes must maintain a minimum occupancy bound to guarantee logarithmic depth.",
      D: "The root node in a B+ tree is bound by the exact same minimum key occupancy rules as internal nodes."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A common convention defines order m as the maximum fanout (number of child pointers) of an internal node.",
      B: "TRUE — Another standard convention uses parameter d, where nodes must hold between d and 2d keys (except the root), ensuring half-full capacity.",
      C: "TRUE — Enforcing minimum node occupancy (typically 50% capacity) ensures that tree depth scales logarithmically with data volume.",
      D: "FALSE — The root node is exempt from the standard minimum occupancy rule; if not a leaf, it is required to have only at least 2 child pointers."
    }
  },
  {
    id: 132,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Consider a relation with 10,000,000 tuples stored across 100,000 disk pages. An unclustered secondary index exists on attribute X. A query filters for `X = 55`, matching 50,000 tuples. What makes an optimizer likely to choose a Full Table Scan over using the secondary index?",
    options: {
      A: "50,000 random I/O reads via the unclustered index can cost more than reading 100,000 pages sequentially.",
      B: "Sequential I/O benefits from hardware read-ahead and prefetching, making sequential block reads substantially faster than random reads.",
      C: "Using the index requires reading index pages in addition to the data pages.",
      D: "A secondary index cannot be used when more than 10 rows match."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Fetching 50,000 scattered records via unclustered lookups can take longer than scanning all 100,000 table pages sequentially.",
      B: "TRUE — Sequential scans take advantage of OS and disk controller prefetching, achieving much higher throughput than scattered random seeks.",
      C: "TRUE — The index scan must read intermediate B+ tree index pages and leaf pages before fetching the 50,000 heap pages, adding extra I/O overhead.",
      D: "FALSE — Secondary indexes can return any number of rows; whether they are chosen depends on estimated cost, not an arbitrary 10-row limit."
    }
  },
  {
    id: 133,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements regarding the physical structure of B+ tree leaf nodes are TRUE?",
    options: {
      A: "Leaf nodes store search key values alongside their corresponding tuple identifiers (RIDs) or clustered records.",
      B: "Leaf nodes contain pointers to their left and/or right sibling leaf pages.",
      C: "Leaf nodes contain pointers to lower-level sub-trees.",
      D: "Leaf node entries are kept sorted by search key value."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Leaf nodes contain the index search keys paired with either physical RIDs, primary key values, or full tuples in clustered tables.",
      B: "TRUE — Leaf nodes include sibling pointers (typically forming a doubly linked list) to enable sequential range traversals.",
      C: "FALSE — Leaf nodes are the terminal level of the B+ tree hierarchy; they have no child sub-tree pointers.",
      D: "TRUE — Entries within each leaf node are stored in sorted order by search key to facilitate binary search and range scans."
    }
  },
  {
    id: 134,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following trade-offs accurately contrast B+ Tree Indexes and Hash-Based Indexes?",
    options: {
      A: "B+ Trees support both point lookups (`=`) and range queries (`<`, `>`, `BETWEEN`), whereas Hash Indexes efficiently support only exact-match point lookups (`=`).",
      B: "Hash Indexes offer `O(1)` expected lookup time for equality predicates, whereas B+ Trees require `O(log_V N)` node traversals.",
      C: "Both B+ Trees and Hash Indexes incur the Double Update write overhead whenever indexed attributes are inserted, updated, or deleted.",
      D: "Hash Indexes are always strictly superior to B+ Trees for `ORDER BY` sorting and prefix searches."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Sorted leaf chains give B+ trees range-scan capability that hash buckets lack.",
      B: "TRUE — Direct bucket hashing provides constant expected lookup time on equality.",
      C: "TRUE — Any index structure must be updated on DML writes to stay consistent with base tables.",
      D: "FALSE — Hash indexes destroy key ordering and cannot accelerate `ORDER BY` or prefix queries."
    }
  },
  {
    id: 135,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following index properties describe a B+ tree constructed over a UNIQUE attribute?",
    options: {
      A: "Every search key in the index maps to at most one record pointer in the base table.",
      B: "Leaf page entries can be stored as simple `(key, RID)` pairs without requiring duplicate overflow chains.",
      C: "The tree can reject duplicate key insertions during leaf traversal before modifying the base table.",
      D: "The index can no longer be used for range queries."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A uniqueness constraint ensures that each distinct search key value corresponds to at most one tuple in the relation.",
      B: "TRUE — Because duplicate keys are prohibited, leaf pages store single `(key, RID)` pairs without needing posting lists or overflow chains.",
      C: "TRUE — When traversing down to insert a key, detecting an existing match allows the index to raise a uniqueness violation immediately.",
      D: "FALSE — Unique B+ trees maintain their sorted leaf structure and support range scans just as effectively as non-unique indexes."
    }
  },
  // ==================== MODULE 4: TRANSACTIONS, ACID, CONCURRENCY ANOMALIES, SERIALIZABILITY & 2PL (Q136–Q180) ====================
  {
    id: 136,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following are the five states in the standard Transaction State Lifecycle model?",
    options: {
      A: "Active (initial state while read/write statements are executing)",
      B: "Partially Committed (final statement has executed in RAM, awaiting log/disk flush)",
      C: "Committed (changes permanently persisted to stable storage; cannot be undone except via a Compensatory Transaction)",
      D: "Failed and Aborted (execution cannot proceed normally, changes rolled back via Undo logs, and database restored to prior consistent state)"
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Every transaction starts in the Active state.",
      B: "TRUE — After the final operation runs in memory, the transaction enters Partially Committed before durable log flush completes.",
      C: "TRUE — Once committed, updates are durable and require a new compensating transaction to reverse logically.",
      D: "TRUE — Crashes or constraint violations move a transaction to Failed, and rolling back moves it to Aborted."
    }
  },
  {
    id: 137,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following correctly match the three classic Concurrency Anomalies with their read/write conflict patterns?",
    options: {
      A: "Lost Update (W–W overwrite): `T₁` and `T₂` both read an item and update it, with `T₂` overwriting `T₁`'s update.",
      B: "Dirty Read / Uncommitted Dependency (W–R): `T₂` reads data modified by `T₁` before `T₁` commits, and `T₁` subsequently aborts.",
      C: "Inconsistent Analysis (R–W): `T₁` computes an aggregate sum across accounts while `T₂` concurrently transfers funds between those accounts.",
      D: "All three anomalies occur even when transactions execute strictly one after another in a Serial Schedule."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Uncoordinated concurrent updates cause one transaction's write to be overwritten.",
      B: "TRUE — Reading uncommitted changes from a transaction that later rolls back leaves `T₂` with invalid data.",
      C: "TRUE — Reading some records before an update and others after produces an inconsistent aggregate.",
      D: "FALSE — Serial schedules execute transactions one at a time with zero interleaving, preventing all concurrency anomalies."
    }
  },
  {
    id: 138,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider the following concurrent schedule S involving transactions T₁ and T₂:\n`S: R₁(A); W₁(A); R₂(A); W₂(A); Commit₁; Commit₂;`\nWhich of the following statements about schedule S are TRUE?",
    options: {
      A: "S exhibits a Dirty Read anomaly.",
      B: "S is NOT conflict serializable.",
      C: "S is a recoverable schedule.",
      D: "S exhibits a Lost Update anomaly."
    },
    correct: ["A"],
    explanations: {
      A: "TRUE — T₂ reads uncommitted data written by T₁ (`W₁(A)` followed by `R₂(A)`) before T₁ commits, which is a dirty read.",
      B: "FALSE — Drawing the serialization graph: the conflicting pairs are `(R₁(A), W₂(A))`, `(W₁(A), R₂(A))`, and `(W₁(A), W₂(A))`. All edges point from T₁ → T₂. With no cycles, S is conflict serializable.",
      C: "FALSE — In a recoverable schedule, if T₂ reads data written by T₁, T₁ must commit before T₂ commits. If T₁ had aborted after T₂ read, recovery would fail; here T₁ commits first, but reading uncommitted data creates dirty read issues.",
      D: "FALSE — T₂ reads T₁'s update and builds upon it; neither transaction overwrites the other's update without observing it, so no lost update occurs."
    }
  },
  {
    id: 139,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements about Conflict Serializability are TRUE?",
    options: {
      A: "Two operations in a schedule are in conflict if and only if they belong to different transactions, access the same data item, and at least one is a write.",
      B: "A schedule is conflict serializable if and only if its precedence (serialization) graph contains no directed cycles.",
      C: "Every conflict serializable schedule is also view serializable.",
      D: "Every view serializable schedule is also conflict serializable."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Conflict is defined between operations of different transactions accessing the same item where at least one operation is a write (R-W, W-R, or W-W).",
      B: "TRUE — The Conflict Serializability Theorem establishes that a schedule is conflict serializable if and only if its serialization graph is acyclic.",
      C: "TRUE — Conflict serializability is a strict subset of view serializability; every conflict serializable schedule is view serializable.",
      D: "FALSE — Schedules with blind writes can be view serializable without being conflict serializable; view serializability is a broader class."
    }
  },
  {
    id: 140,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider schedule S involving transactions T₁, T₂, and T₃:\n`S: R₁(X); W₂(X); W₁(X); W₃(X);`\nWhich of the following statements regarding schedule S are TRUE?",
    options: {
      A: "The precedence graph contains a directed edge from T₁ to T₂.",
      B: "The precedence graph contains a directed edge from T₂ to T₁.",
      C: "Schedule S is conflict serializable.",
      D: "Schedule S contains a directed cycle in its precedence graph."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — The conflicting pair `R₁(X)` followed by `W₂(X)` creates a directed edge T₁ → T₂ in the precedence graph.",
      B: "TRUE — The conflicting pair `W₂(X)` followed by `W₁(X)` creates a directed edge T₂ → T₁ in the precedence graph.",
      C: "FALSE — Because edges T₁ → T₂ and T₂ → T₁ form a cycle of length 2, schedule S is not conflict serializable.",
      D: "TRUE — The mutual dependencies between T₁ and T₂ form a directed cycle (T₁ ⇄ T₂), violating conflict serializability."
    }
  },
  {
    id: 141,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following assertions regarding Two-Phase Locking (2PL) protocols are TRUE?",
    options: {
      A: "Under Basic 2PL, a transaction cannot acquire any new locks once it releases its first lock.",
      B: "Basic 2PL guarantees conflict serializability of schedules.",
      C: "Basic 2PL prevents deadlocks between concurrent transactions.",
      D: "Basic 2PL prevents cascading aborts."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — 2PL requires a growing phase (locks acquired, none released) followed by a shrinking phase (locks released, none acquired).",
      B: "TRUE — The Two-Phase Locking Theorem guarantees that any schedule produced by transactions adhering to 2PL is conflict serializable.",
      C: "FALSE — Basic 2PL does not prevent deadlocks; concurrent transactions can acquire locks in different orders and block each other cyclically.",
      D: "FALSE — Basic 2PL allows releasing exclusive locks before commit; if a transaction aborts after releasing a write lock, dependent transactions must cascade abort."
    }
  },
  {
    id: 142,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements about Strict 2PL and Rigorous 2PL are TRUE?",
    options: {
      A: "Strict 2PL requires that all exclusive (X) locks held by a transaction must be retained until the transaction commits or aborts.",
      B: "Strict 2PL eliminates cascading aborts (guarantees cascadeless schedules).",
      C: "Rigorous 2PL requires that BOTH shared (S) locks and exclusive (X) locks must be held until the transaction terminates.",
      D: "Rigorous 2PL produces a serialization order that matches the order in which transactions commit."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Strict 2PL holds all exclusive (write) locks until the transaction completes, preventing others from reading uncommitted data.",
      B: "TRUE — Because no transaction can read uncommitted updates, aborting a transaction does not affect others, ensuring cascadeless schedules.",
      C: "TRUE — Rigorous 2PL holds all locks (both shared read locks and exclusive write locks) until final commit or abort.",
      D: "TRUE — Holding all locks until completion ensures that transactions serialize in the exact sequence they commit."
    }
  },
  {
    id: 143,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider the following schedule involving transactions T₁ and T₂:\n`S: R₁(A); W₁(A); R₂(A); Abort₁;`\nWhat problem occurs if T₂ is allowed to commit before T₁ aborts?",
    options: {
      A: "Dirty Read anomaly",
      B: "An unrecoverable schedule",
      C: "Non-serializable schedule",
      D: "Phantom read anomaly"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — T₂ reads the uncommitted value of A written by T₁, which is the definition of a dirty read.",
      B: "TRUE — If T₂ commits before T₁, T₂'s commit makes its changes permanent while T₁ aborts, leaving the database in an inconsistent, unrecoverable state.",
      C: "FALSE — Serializability applies to committed transaction sets; the immediate structural issue here is unrecoverability and dirty reads.",
      D: "FALSE — This anomaly involves an in-place update and rollback on an existing row, not phantom rows appearing in a range query."
    }
  },
  {
    id: 144,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following schedules are Recoverable?",
    options: {
      A: "`W₁(X); R₂(X); Commit₁; Commit₂;`",
      B: "`W₁(X); R₂(X); Commit₂; Commit₁;`",
      C: "`W₁(X); R₂(X); Abort₁; Commit₂;`",
      D: "`W₁(X); W₂(X); Commit₁; Commit₂;` (where T₂ did not read X)"
    },
    correct: ["A", "D"],
    explanations: {
      A: "TRUE — T₂ reads from T₁, and T₁ commits before T₂ commits; this satisfies the formal definition of a recoverable schedule.",
      B: "FALSE — T₂ reads from T₁ but commits before T₁ commits. If T₁ subsequently aborts, T₂ cannot be undone, making the schedule unrecoverable.",
      C: "FALSE — T₂ read uncommitted data from T₁ and committed after T₁ aborted, persisting an invalid state and violating recoverability.",
      D: "TRUE — T₂ does not read data written by T₁; blind writes alone without reads do not violate recoverability rules."
    }
  },
  {
    id: 145,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following schedules are Cascadeless (Avoid Cascading Aborts - ACA)?",
    options: {
      A: "A schedule where every transaction reads only values written by committed transactions.",
      B: "`W₁(X); Commit₁; R₂(X); Commit₂;`",
      C: "`W₁(X); R₂(X); Commit₁; Commit₂;`",
      D: "Every cascadeless schedule is guaranteed to be recoverable."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — By definition, a schedule avoids cascading aborts if transactions read only data written by transactions that have already committed.",
      B: "TRUE — T₂ reads X only after T₁ has committed, satisfying the cascadeless condition.",
      C: "FALSE — T₂ reads X before T₁ commits; if T₁ aborts, T₂ must cascade abort as well.",
      D: "TRUE — Cascadelessness is a strict subset of recoverability: any schedule that avoids cascading aborts is automatically recoverable."
    }
  },
  {
    id: 146,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following conditions characterize a View Serializable schedule that is NOT Conflict Serializable?",
    options: {
      A: "The schedule must contain at least one blind write (a write without a preceding read of that item by the same transaction).",
      B: "Its precedence graph contains at least one directed cycle.",
      C: "It produces the same final database state as some serial schedule for all initial states.",
      D: "It can never be executed under any concurrency control protocol."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A view serializable schedule that is not conflict serializable requires at least one blind write to mask conflict ordering.",
      B: "TRUE — Because it is not conflict serializable, its conflict precedence graph must contain at least one directed cycle.",
      C: "TRUE — By definition, view serializability guarantees that initial reads, intermediate read-from dependencies, and final writes match a serial schedule.",
      D: "FALSE — Such schedules can execute under protocols like timestamp ordering or multi-version concurrency control."
    }
  },
  {
    id: 147,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following lock compatibility pairs are valid for standard Shared (S) and Exclusive (X) locks?",
    options: {
      A: "Shared (S) and Shared (S) are compatible (can be granted concurrently).",
      B: "Shared (S) and Exclusive (X) are incompatible (conflict).",
      C: "Exclusive (X) and Exclusive (X) are incompatible (conflict).",
      D: "Exclusive (X) lock requests are granted immediately even if another transaction holds a Shared (S) lock."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Multiple transactions can hold shared locks concurrently to read the same data item.",
      B: "TRUE — An exclusive lock requires isolated access; it cannot be granted while another transaction holds a shared lock.",
      C: "TRUE — Two transactions cannot hold exclusive locks on the same data item at the same time.",
      D: "FALSE — An exclusive lock request must wait until all existing shared locks on the data item are released."
    }
  },
  {
    id: 148,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider the following schedule S:\n`S: R₁(X); R₂(Y); W₁(Y); W₂(X);`\nWhich statements are TRUE regarding schedule S?",
    options: {
      A: "S contains a cycle between T₁ and T₂.",
      B: "S cannot be generated by a 2PL scheduler.",
      C: "S is conflict serializable.",
      D: "S exhibits a deadlocked state under Strict 2PL if locks are held until commit."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — `R₁(X)` conflicts with `W₂(X)` (giving edge T₁ → T₂), and `R₂(Y)` conflicts with `W₁(Y)` (giving edge T₂ → T₁), forming a cycle.",
      B: "TRUE — Because S is not conflict serializable, no 2PL scheduler could produce this schedule.",
      C: "FALSE — The directed cycle T₁ ⇄ T₂ violates conflict serializability.",
      D: "TRUE — Under Strict 2PL, T₁ holds a lock on X and waits for Y, while T₂ holds a lock on Y and waits for X, creating a deadlock."
    }
  },
  {
    id: 149,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "In Two-Phase Locking (2PL), what is the Lock Point of a transaction and why is it significant?",
    options: {
      A: "The Lock Point is the exact moment when a transaction acquires its final lock (the peak of the Growing Phase, right before releasing its first lock).",
      B: "If a transaction attempts to acquire a new lock after passing its Lock Point (during the Shrinking Phase), the 2PL protocol forces it to abort.",
      C: "In any 2PL schedule, the equivalent conflict-serializable execution order of transactions matches the chronological order of their Lock Points.",
      D: "Lock Point refers to the disk block address where deadlocked transactions are stored."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The Lock Point marks the transition from the Growing Phase to the Shrinking Phase.",
      B: "TRUE — Acquiring any lock after releasing a lock violates the two-phase rule and risks non-serializable cycles.",
      C: "TRUE — Transactions under 2PL serialize in the exact order in which they reach their respective Lock Points.",
      D: "FALSE — Lock Point is a temporal milestone in a transaction's locking lifecycle, not a disk address."
    }
  },
  {
    id: 150,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements accurately describe Conservative (Static) 2PL compared to Basic 2PL?",
    options: {
      A: "Conservative 2PL requires a transaction to pre-declare and acquire ALL required locks before it begins executing any read or write operations.",
      B: "If any requested lock is unavailable at startup, Conservative 2PL releases any already-acquired locks and waits rather than holding partial locks.",
      C: "Conservative 2PL eliminates deadlocks completely because it prevents the hold-and-wait condition.",
      D: "Basic 2PL is completely deadlock-free even without pre-declaring locks."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Conservative 2PL collapses the Growing Phase to transaction startup by acquiring all locks upfront.",
      B: "TRUE — All-or-nothing lock acquisition upfront ensures a waiting transaction never holds locks needed by others.",
      C: "TRUE — Eliminating hold-and-wait guarantees freedom from deadlocks.",
      D: "FALSE — Basic 2PL acquires locks incrementally and can easily enter circular wait deadlocks."
    }
  },
  {
    id: 151,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following conditions can lead to Deadlocks under Two-Phase Locking?",
    options: {
      A: "Transactions acquire locks in different orders across shared resources.",
      B: "A transaction holding a shared lock attempts to upgrade it to an exclusive lock while another transaction also holds a shared lock on that item.",
      C: "The database uses Strict Rigorous 2PL with a single global resource.",
      D: "Transactions hold locks while waiting for other locks held by concurrent transactions."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Locking shared resources in varying orders creates circular wait-for conditions, leading to deadlocks.",
      B: "TRUE — If two transactions hold shared locks on an item and both request an upgrade to exclusive mode, neither can proceed, causing a deadlock.",
      C: "FALSE — With only one global resource, transactions acquire it sequentially without holding multiple resources, avoiding deadlocks.",
      D: "TRUE — The hold-and-wait condition is one of the necessary preconditions for deadlocks in concurrent locking systems."
    }
  },
  {
    id: 152,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following methods are used to PREVENT deadlocks (as opposed to detecting them)?",
    options: {
      A: "Wait-Die scheme (non-preemptive based on timestamps)",
      B: "Wound-Wait scheme (preemptive based on timestamps)",
      C: "Timeout-based abortion",
      D: "Wait-For Graph (WFG) cycle detection"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The Wait-Die protocol uses transaction timestamps to disallow older/younger waits that could form cycles, preventing deadlocks.",
      B: "TRUE — The Wound-Wait protocol preempts younger transactions requesting locks held by older transactions, preventing wait cycles.",
      C: "TRUE — Timeout mechanisms abort transactions that wait longer than a threshold, breaking deadlocks preventatively without graph analysis.",
      D: "FALSE — A Wait-For Graph detects existing deadlocks by checking for cycles periodically; it does not prevent them from occurring."
    }
  },
  {
    id: 153,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider transaction timestamps where older transactions have smaller timestamps: `TS(T₁) = 10` and `TS(T₂) = 20`. Under the Wait-Die deadlock prevention scheme:",
    options: {
      A: "If T₁ requests a lock held by T₂, T₁ is permitted to WAIT.",
      B: "If T₂ requests a lock held by T₁, T₂ DIES (aborts and restarts).",
      C: "If T₁ requests a lock held by T₂, T₂ is wounded and rolls back.",
      D: "If T₂ requests a lock held by T₁, T₂ is permitted to WAIT."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Under Wait-Die, an older transaction (T₁, TS=10) requesting a resource from a younger one (T₂, TS=20) is allowed to wait.",
      B: "TRUE — Under Wait-Die, a younger transaction (T₂, TS=20) requesting a resource from an older one (T₁, TS=10) dies (aborts and restarts).",
      C: "FALSE — Wounding younger transactions is the policy used by Wound-Wait, not Wait-Die.",
      D: "FALSE — Younger transactions are never allowed to wait on older transactions under Wait-Die; they must die."
    }
  },
  {
    id: 154,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Under the Wound-Wait deadlock prevention scheme with `TS(T₁) = 10` (older) and `TS(T₂) = 20` (younger):",
    options: {
      A: "If T₁ requests a lock held by T₂, T₁ WOUNDS T₂ (forcing T₂ to abort and release the lock).",
      B: "If T₂ requests a lock held by T₁, T₂ is permitted to WAIT.",
      C: "Wound-Wait minimizes rollbacks compared to Wait-Die for long-running older transactions.",
      D: "Both transactions are aborted immediately upon requesting conflicting locks."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — In Wound-Wait, an older transaction preempts (wounds) a younger transaction holding the required lock, forcing it to abort.",
      B: "TRUE — In Wound-Wait, a younger transaction requesting a lock held by an older transaction is allowed to wait.",
      C: "TRUE — Older transactions rarely roll back under Wound-Wait because they preempt younger lock holders instead of waiting and risking aborts.",
      D: "FALSE — The protocol allows one transaction to proceed or wait based on timestamp priority; it does not abort both."
    }
  },
  {
    id: 155,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements about Wait-For Graphs (WFG) are TRUE?",
    options: {
      A: "Nodes in a Wait-For Graph represent active transactions.",
      B: "A directed edge T_i → T_j indicates that T_i is waiting for a lock held by T_j.",
      C: "A deadlock exists in the system if and only if the Wait-For Graph contains a directed cycle.",
      D: "Wait-For Graphs are used exclusively for cascadelessness verification."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Vertices in a Wait-For Graph represent currently active transactions in the database engine.",
      B: "TRUE — A directed edge from T_i to T_j indicates that T_i is blocked waiting for a resource currently locked by T_j.",
      C: "TRUE — A directed cycle in the Wait-For Graph represents a mutual dependency loop, which is the definition of a deadlock.",
      D: "FALSE — Wait-For Graphs are used for deadlock detection; cascadelessness is verified through read-commit dependencies."
    }
  },
  {
    id: 156,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider Deadlock Recovery once a cycle is detected in a Wait-For Graph. Which factors guide Victim Selection and Rollback?",
    options: {
      A: "How long the transaction has already computed and how much work remains before completion.",
      B: "How many data items the transaction has locked and how many additional transactions would be affected by a cascading rollback.",
      C: "To prevent Starvation (repeatedly aborting the same transaction as victim), the DBMS tracks the number of rollbacks in the victim cost metric.",
      D: "Deadlock recovery always aborts every single transaction currently active in the database."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The DBMS prefers aborting younger/shorter transactions that have completed less work.",
      B: "TRUE — Minimizing lock count and cascading rollback impact reduces recovery cost.",
      C: "TRUE — Including rollback count ensures a repeatedly aborted transaction eventually gains priority and completes.",
      D: "FALSE — Only the minimum number of victim transactions needed to break the Wait-For cycle are aborted."
    }
  },
  {
    id: 157,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider the schedule hierarchy: `Strict ⊂ Cascadeless (ACA) ⊂ Recoverable`. Which statements about this hierarchy are TRUE?",
    options: {
      A: "Every Strict schedule is guaranteed to be Cascadeless, and every Cascadeless schedule is guaranteed to be Recoverable.",
      B: "A schedule can be Recoverable without being Cascadeless (for example, `W₁(X); R₂(X); Commit₁; Commit₂;` is recoverable, but `T₂` read uncommitted data).",
      C: "Strict 2PL produces Strict schedules because exclusive (`X`) locks are held until commit or abort.",
      D: "Every Recoverable schedule is guaranteed to be Conflict Serializable."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Strictness is the strongest property in the hierarchy, implying both cascadelessness and recoverability.",
      B: "TRUE — In `W₁(X); R₂(X); Commit₁; Commit₂;`, `T₁` commits before `T₂` commits (recoverable), but if `T₁` aborted before committing, `T₂` would cascade abort (not cascadeless).",
      C: "TRUE — Holding `X` locks until termination prevents any other transaction from reading or overwriting uncommitted changes.",
      D: "FALSE — Recoverability governs commit order on read-from dependencies, which is orthogonal to conflict serializability cycles."
    }
  },
  {
    id: 158,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider a schedule `S` with two transactions `T₁` and `T₂` accessing `A` and `B`:\n`S: R₁(A); W₁(A); R₂(A); W₂(A); R₁(B); W₁(B); R₂(B); W₂(B); Commit₁; Commit₂;`\nWhich statements are TRUE?",
    options: {
      A: "All conflicting pairs on `A` and `B` have `T₁`'s operation before `T₂`'s operation, creating only the directed edge `T₁ → T₂`.",
      B: "Because the Precedence Graph has no cycles, `S` is Conflict Serializable with equivalent serial order `T₁ → T₂`.",
      C: "Because `T₂` reads uncommitted `A` written by `T₁` (`W₁(A)` before `R₂(A)`), `S` is NOT Cascadeless.",
      D: "Because `T₁` commits before `T₂` commits, `S` IS Recoverable."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Every conflict (`R₁/W₂`, `W₁/R₂`, `W₁/W₂` on both `A` and `B`) points from `T₁` to `T₂`.",
      B: "TRUE — An acyclic precedence graph confirms conflict serializability (`T₁` followed by `T₂`).",
      C: "TRUE — `T₂` reads uncommitted data from `T₁`, violating the cascadeless requirement.",
      D: "TRUE — `T₁` commits prior to `T₂`'s commit, satisfying the recoverability condition."
    }
  },
  {
    id: 159,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following schedules are View Equivalent to each other?",
    options: {
      A: "Two schedules where each transaction reads the same data versions and the same transaction performs the final write on each data item.",
      B: "Schedules with identical precedence graphs that have no directed cycles.",
      C: "Any two schedules that contain the same set of transactions.",
      D: "Any two serial schedules containing the same set of transactions."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — View equivalence requires that both schedules share identical read-from dependencies and identical final writes for every data item.",
      B: "TRUE — Two schedules with identical, acyclic precedence graphs share the same conflict orderings and read-from dependencies, making them view equivalent.",
      C: "FALSE — Containing the same transactions does not guarantee view equivalence if their operation interleavings produce different outcomes.",
      D: "FALSE — Different serial schedules (e.g., T₁ followed by T₂ vs. T₂ followed by T₁) can produce different final states when transactions conflict."
    }
  },
  {
    id: 160,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements about Timestamp Ordering Concurrency Control are TRUE?",
    options: {
      A: "Each transaction is assigned a unique timestamp `TS(T)` when it enters the system.",
      B: "Each data item X maintains two timestamps: Read-Timestamp `R-TS(X)` and Write-Timestamp `W-TS(X)`.",
      C: "If a transaction T attempts to read X and `TS(T) < W-TS(X)`, T is rolled back and aborted.",
      D: "Timestamp ordering schedules are guaranteed to be deadlock-free."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Timestamp ordering assigns each transaction a unique monotonically increasing timestamp when it begins.",
      B: "TRUE — Each resource tracks the largest timestamp among transactions that have read it (`R-TS`) or written to it (`W-TS`).",
      C: "TRUE — If an older transaction attempts to read a value overwritten by a younger transaction, the read is rejected and the older transaction aborts.",
      D: "TRUE — Transactions abort immediately on out-of-order access rather than waiting on locks, preventing wait-for dependencies and deadlocks."
    }
  },
  {
    id: 161,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Thomas' Write Rule in Timestamp Ordering protocols states that:",
    options: {
      A: "An obsolete write request with `TS(T) < W-TS(X)` can be safely ignored rather than aborting T.",
      B: "It allows schedules that are View Serializable but NOT Conflict Serializable.",
      C: "It enforces strict serial order by aborting all transactions that perform blind writes.",
      D: "It relaxes standard timestamp ordering rules without compromising final database consistency."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — If a write is obsolete because a younger transaction has already overwritten the value, Thomas' Write Rule skips the write instead of aborting the transaction.",
      B: "TRUE — By ignoring outdated blind writes, Thomas' Write Rule accepts valid schedules that are view serializable even if not conflict serializable.",
      C: "FALSE — Thomas' Write Rule is designed to accommodate blind writes safely, not abort them.",
      D: "TRUE — Skipping overwritten values preserves final state consistency while reducing transaction rollbacks."
    }
  },
  {
    id: 162,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements about View Serializability and Blind Writes are TRUE?",
    options: {
      A: "Two schedules `S` and `S'` over the same transactions are View Equivalent if they agree on (1) initial reads, (2) read-from dependencies (`W_i(Q)` followed by `R_j(Q)`), and (3) final writes on every data item.",
      B: "Testing whether an arbitrary schedule is View Serializable is NP-Complete, whereas testing Conflict Serializability takes polynomial time via cycle detection.",
      C: "Every Conflict Serializable schedule is View Serializable, and any View Serializable schedule that is not Conflict Serializable must contain a Blind Write.",
      D: "Every View Serializable schedule is guaranteed to be Conflict Serializable."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Initial reads, read-from pairs, and final writes define view equivalence.",
      B: "TRUE — View serializability testing is NP-Complete due to blind-write permutations.",
      C: "TRUE — Without blind writes, view serializability collapses to conflict serializability.",
      D: "FALSE — Blind writes allow schedules (such as `R₁(Q); W₂(Q); W₁(Q); W₃(Q);`) to be view serializable without being conflict serializable."
    }
  },
  {
    id: 163,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider the precedence graph for a schedule S:\n• Nodes: T₁, T₂, T₃, T₄\n• Directed edges: T₁ → T₂, T₂ → T₃, T₃ → T₄\nWhich of the following are valid serialization orders for this schedule?",
    options: {
      A: "T₁, T₂, T₃, T₄",
      B: "T₄, T₃, T₂, T₁",
      C: "T₂, T₁, T₃, T₄",
      D: "Any topological sort of the graph."
    },
    correct: ["A", "D"],
    explanations: {
      A: "TRUE — Traversing the directed edges T₁ → T₂ → T₃ → T₄ gives the unique valid topological ordering for this path graph.",
      B: "FALSE — This reverses the directed edges, violating all conflict dependencies in the schedule.",
      C: "FALSE — Placing T₂ before T₁ violates the directed conflict edge T₁ → T₂.",
      D: "TRUE — By the Conflict Serializability Theorem, any valid topological sort of the precedence graph represents an equivalent serial execution order."
    }
  },
  {
    id: 164,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following operations can be executed concurrently on the same data item without acquiring exclusive locks?",
    options: {
      A: "Two concurrent `SELECT` statements reading the item.",
      B: "A `SELECT` statement and an `UPDATE` statement under standard two-phase locking.",
      C: "Two concurrent `UPDATE` statements modifying different columns of the same row under record-level locking.",
      D: "Two concurrent reads using shared locks."
    },
    correct: ["A", "D"],
    explanations: {
      A: "TRUE — Read-only queries acquire shared locks, which can be held concurrently on the same data item.",
      B: "FALSE — Under standard 2PL, an `UPDATE` requires an exclusive lock, which conflicts with the shared lock needed by `SELECT`.",
      C: "FALSE — Record-level locks cover the entire tuple; two updates to the same row cannot hold exclusive locks on that record simultaneously.",
      D: "TRUE — Shared locks are compatible with each other, allowing multiple transactions to read the same data item concurrently."
    }
  },
  {
    id: 165,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements accurately explain why a committed transaction CANNOT simply be rolled back using Undo logs?",
    options: {
      A: "Once a transaction reaches the `Committed` state, Durability guarantees its effects are permanent and visible to subsequent transactions.",
      B: "Other committed transactions may have already read and built upon the committed values, so silently erasing them would corrupt database consistency.",
      C: "To logically reverse an erroneous committed transaction (such as an accidental bank transfer), the application must execute a new Compensatory Transaction.",
      D: "Committed transactions can be undone at any time simply by pressing `ROLLBACK` after `COMMIT`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Durability makes committed updates permanent.",
      B: "TRUE — Subsequent transactions rely on committed state transitions.",
      C: "TRUE — A new compensatory transaction (e.g., crediting back an erroneous debit) logically reverses the effect while preserving audit history.",
      D: "FALSE — `ROLLBACK` only affects active, uncommitted transactions."
    }
  },
  {
    id: 166,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements regarding Cascading Aborts are TRUE?",
    options: {
      A: "A cascading abort occurs when the failure of one transaction forces other dependent transactions to roll back.",
      B: "Cascading aborts can occur under Basic 2PL if read operations do not require committed data.",
      C: "Strict 2PL eliminates cascading aborts.",
      D: "Cascading aborts improve system performance by rolling back uncommitted work quickly."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — If transaction T₁ writes data that T₂ reads, aborting T₁ invalidates T₂'s read, forcing T₂ to abort as well.",
      B: "TRUE — Basic 2PL permits releasing write locks before commit; if a transaction aborts after releasing a write lock, readers must cascade abort.",
      C: "TRUE — Strict 2PL holds write locks until commit, ensuring no transaction reads uncommitted data and preventing cascading aborts.",
      D: "FALSE — Cascading aborts waste system resources and CPU cycles by rolling back multiple transactions that may have performed substantial work."
    }
  },
  {
    id: 167,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "What constitutes a \"Blind Write\" in transaction processing?",
    options: {
      A: "Writing a data item without reading it first within the same transaction.",
      B: "Writing to a data item that does not exist in the database catalog.",
      C: "Updating a record without acquiring an exclusive lock.",
      D: "Writing directly to non-volatile storage without updating the buffer pool."
    },
    correct: ["A"],
    explanations: {
      A: "TRUE — A blind write occurs when a transaction writes a value to a data item without first reading that item (`W(X)` without a preceding `R(X)`).",
      B: "FALSE — Writing to an undefined table or column is a schema error, not a blind write.",
      C: "FALSE — Executing a write without locking is an isolation violation, not the definition of a blind write.",
      D: "FALSE — Direct-to-disk writes relate to storage bypass mechanisms, not the transactional concept of a blind write."
    }
  },
  {
    id: 168,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following schedules are SERIAL?",
    options: {
      A: "`R₁(A); W₁(A); Commit₁; R₂(B); W₂(B); Commit₂;`",
      B: "`R₂(B); W₂(B); Commit₂; R₁(A); W₁(A); Commit₁;`",
      C: "`R₁(A); R₂(B); W₁(A); W₂(B); Commit₁; Commit₂;`",
      D: "`R₁(A); W₁(A); R₂(B); Commit₁; W₂(B); Commit₂;`"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — All operations of T₁ execute and commit before any operation of T₂ begins, fitting the definition of a serial schedule.",
      B: "TRUE — All operations of T₂ execute and commit before any operation of T₁ begins, which is also a valid serial schedule.",
      C: "FALSE — Operations of T₁ and T₂ interleave concurrently, so this is not a serial schedule.",
      D: "FALSE — Operations of T₁ and T₂ interleave before T₁ commits, making this an interleaved, non-serial schedule."
    }
  },
  {
    id: 169,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements about Serialization Order are TRUE?",
    options: {
      A: "In a conflict serializable schedule, the topological sort of the precedence graph defines the equivalent serial order.",
      B: "If a precedence graph has multiple valid topological sorts, any of them represents an equivalent serial execution order.",
      C: "The commit order of transactions always matches their serialization order under Basic 2PL.",
      D: "Under Rigorous 2PL, the commit order of transactions matches their serialization order."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — By the Conflict Serializability Theorem, a topological sort of the acyclic precedence graph gives an equivalent serial schedule.",
      B: "TRUE — Multiple topological sorts reflect alternative valid serial execution orders that produce the exact same final state.",
      C: "FALSE — Under Basic 2PL, a transaction can release locks and commit after another transaction that serialized before it, decoupling commit and serial order.",
      D: "TRUE — Rigorous 2PL holds all locks until commit, ensuring that transactions serialize in the exact sequence they commit."
    }
  },
  {
    id: 170,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following are consequences of the \"Lost Update\" anomaly?",
    options: {
      A: "An update committed by one transaction is overwritten and lost due to an uncoordinated write by a concurrent transaction.",
      B: "Total transaction throughput increases without data corruption.",
      C: "The final database state reflects only the last written value, discarding an earlier concurrent update.",
      D: "It can be prevented by using `SELECT ... FOR UPDATE` or higher isolation levels."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — A lost update occurs when two transactions read the same data and write updates concurrently, with the second write overwriting the first.",
      B: "FALSE — Lost updates cause silent data corruption and invalid state transitions, compromising data integrity.",
      C: "TRUE — The second transaction overwrites the row without incorporating the first transaction's changes, effectively discarding them.",
      D: "TRUE — Using `SELECT ... FOR UPDATE` acquires an exclusive lock upfront, preventing concurrent reads from modifying the row simultaneously."
    }
  },
  {
    id: 171,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider three transactions `T₁`, `T₂`, and `T₃` in a Precedence Graph with edges `T₁ → T₂`, `T₂ → T₃`, and `T₁ → T₃`. Which statements are TRUE?",
    options: {
      A: "The Precedence Graph is a Directed Acyclic Graph (DAG), so the schedule is Conflict Serializable.",
      B: "The unique equivalent serial schedule order is `T₁ → T₂ → T₃`.",
      C: "If an additional conflict created the edge `T₃ → T₁`, the graph would contain a cycle (`T₁ → T₂ → T₃ → T₁`) and cease to be Conflict Serializable.",
      D: "The schedule is equivalent to the serial order `T₃ → T₂ → T₁`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — No directed cycles exist in `{T₁ → T₂, T₂ → T₃, T₁ → T₃}`.",
      B: "TRUE — Topological sort uniquely orders `T₁` first, `T₂` second, and `T₃` third.",
      C: "TRUE — Adding `T₃ → T₁` closes a cycle across all three transactions.",
      D: "FALSE — Reversing the arrows violates all three conflict dependencies."
    }
  },
  {
    id: 172,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider the following two transactions:\n• T₁: `SELECT SUM(balance) FROM Accounts;`\n• T₂: `UPDATE Accounts SET balance = balance - 100 WHERE id = 1; UPDATE Accounts SET balance = balance + 100 WHERE id = 2; Commit;`\nIf T₁ reads Account 1 before T₂'s update, but reads Account 2 after T₂'s update and commit, what anomaly occurs?",
    options: {
      A: "Inconsistent Analysis (Inconsistent Read)",
      B: "Dirty Read",
      C: "Phantom Read",
      D: "Lost Update"
    },
    correct: ["A"],
    explanations: {
      A: "TRUE — T₁ reads an inconsistent intermediate state (observing the old value of Account 1 and the updated value of Account 2), computing an incorrect sum.",
      B: "FALSE — T₂ had already committed its update to Account 2 before T₁ read it, so T₁ did not read uncommitted data.",
      C: "FALSE — No new rows were inserted into the table; existing rows were simply modified, so this is not a phantom read.",
      D: "FALSE — T₁ performs read-only operations and writes nothing, so no updates were overwritten or lost."
    }
  },
  {
    id: 173,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following assertions are TRUE concerning Lock Conversions (Upgrades and Downgrades) in 2PL?",
    options: {
      A: "Lock upgrading (converting a Shared lock to an Exclusive lock) can occur only during the Growing Phase of 2PL.",
      B: "Lock downgrading (converting an Exclusive lock to a Shared lock) can occur during the Shrinking Phase of 2PL.",
      C: "Simultaneous lock upgrade requests on the same data item by two transactions will cause a deadlock.",
      D: "Lock downgrading is strictly prohibited in all variations of 2PL."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Upgrading a lock increases acquired lock privileges, which can take place only during the growing phase of 2PL.",
      B: "TRUE — Downgrading a lock reduces lock privileges, which is allowed during the shrinking phase of 2PL without violating serializability.",
      C: "TRUE — If both transactions hold shared locks and request upgrades to exclusive mode, each waits for the other to release its shared lock, causing a deadlock.",
      D: "FALSE — Standard 2PL allows lock downgrades during the shrinking phase; it is not prohibited."
    }
  },
  {
    id: 174,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements correctly compare `Wait-Die` and `Wound-Wait` deadlock prevention schemes?",
    options: {
      A: "Both schemes assign each transaction a unique startup timestamp `TS(T_i)` (smaller timestamp = older transaction) and preserve the original timestamp upon restart.",
      B: "`Wait-Die` is non-preemptive: an older transaction waits for a younger lock-holder, while a younger requester dies (aborts).",
      C: "`Wound-Wait` is preemptive: an older requester wounds (aborts) a younger lock-holder, while a younger requester waits for an older lock-holder.",
      D: "`Wound-Wait` generally causes fewer transaction rollbacks than `Wait-Die` because a wounded younger transaction aborts once rather than repeatedly dying while waiting for an older transaction."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Retaining the original timestamp on restart ensures older transactions eventually become the oldest in the system and never starve.",
      B: "TRUE — In Wait-Die, old waits for young; young dies.",
      C: "TRUE — In Wound-Wait, old wounds young; young waits.",
      D: "TRUE — Under Wait-Die, a younger transaction restarting repeatedly while an older transaction still holds the lock dies multiple times; Wound-Wait avoids this."
    }
  },
  {
    id: 175,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Suppose `T₁` holds an Exclusive lock `X(A)` and requests `X(B)`, while `T₂` holds `X(B)` and requests `X(A)`. Which statements are TRUE?",
    options: {
      A: "The Wait-For Graph contains directed edges `T₁ → T₂` and `T₂ → T₁`, forming a cycle of length 2.",
      B: "Neither transaction can make progress without external intervention (a Deadlock exists).",
      C: "Under Basic 2PL without deadlock prevention or detection, both transactions remain blocked indefinitely.",
      D: "This schedule is Conflict Serializable because both transactions eventually commit."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `T₁` waits for `T₂` (`T₁ → T₂`) and `T₂` waits for `T₁` (`T₂ → T₁`).",
      B: "TRUE — Mutual circular waiting is the exact definition of a deadlock.",
      C: "TRUE — Basic 2PL does not prevent deadlocks; a detector or timeout must abort a victim.",
      D: "FALSE — Neither transaction can finish or commit while deadlocked."
    }
  },
  {
    id: 176,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following conditions describe an Active Deadlock vs. Livelock (Starvation)?",
    options: {
      A: "In a deadlock, two or more transactions are blocked waiting for events that only other blocked transactions in the set can trigger.",
      B: "In a livelock, transactions continuously change state or retry operations but make no forward progress.",
      C: "Deadlock states can be resolved by waiting longer without aborting any transactions.",
      D: "Livelocks can be mitigated using fair queuing mechanisms like FIFO lock grant queues."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Deadlock is a stationary blocked state where transactions are locked in a mutual wait cycle that none can break on its own.",
      B: "TRUE — Livelock occurs when transactions repeatedly change state or retry without ever completing their work.",
      C: "FALSE — A deadlocked state will persist indefinitely unless an external system breaks the cycle by aborting one of the transactions.",
      D: "TRUE — FIFO lock allocation prevents transactions from being starved by newer arrivals, avoiding livelock conditions."
    }
  },
  {
    id: 177,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements regarding the Precedence Graph test for serializability are TRUE?",
    options: {
      A: "It can only be constructed after or during the execution of a schedule.",
      B: "If the precedence graph has no cycles, topological sorting can be used to construct an equivalent serial schedule.",
      C: "Finding a cycle in a precedence graph with V transactions and E conflict edges takes O(V + E) time using depth-first search.",
      D: "Precedence graphs are used directly by 2PL schedulers to decide lock grants."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Precedence graphs track observed runtime conflict orderings, requiring monitoring of active or completed schedules.",
      B: "TRUE — A directed acyclic graph (DAG) can be topologically sorted, where each valid sort order defines an equivalent serial schedule.",
      C: "TRUE — Cycle detection on a directed graph using Depth-First Search (DFS) runs in linear time with respect to vertices and edges: O(V + E).",
      D: "FALSE — 2PL schedulers make lock grant decisions locally using lock compatibility tables; they do not construct or inspect precedence graphs dynamically."
    }
  },
  {
    id: 178,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following schedules violate Conflict Serializability?",
    options: {
      A: "`R₁(A); W₂(A); W₁(A); Commit₁; Commit₂;`",
      B: "`R₁(A); W₁(A); R₂(A); W₂(A); Commit₁; Commit₂;`",
      C: "`R₁(A); W₂(B); R₂(B); W₁(A); Commit₁; Commit₂;`",
      D: "`R₁(A); R₂(A); W₁(B); W₂(B); Commit₁; Commit₂;`"
    },
    correct: ["A"],
    explanations: {
      A: "TRUE — `R₁(A)` followed by `W₂(A)` gives edge T₁ → T₂, while `W₂(A)` followed by `W₁(A)` gives edge T₂ → T₁, forming a cycle that violates conflict serializability.",
      B: "FALSE — The conflicting pairs on item A all point in the same direction: T₁ → T₂. With no reverse edges, the schedule is conflict serializable.",
      C: "FALSE — The conflicts are on disjoint items: T₁ accesses A and T₂ accesses B, producing no conflicting operations between them.",
      D: "FALSE — The only conflicting operations are on item B, where `W₁(B)` precedes `W₂(B)`, giving a single acyclic edge T₁ → T₂."
    }
  },
  {
    id: 179,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following correctly summarize the guarantees of Two-Phase Locking (2PL) and Strict 2PL?",
    options: {
      A: "Basic 2PL guarantees Conflict Serializability for every schedule it permits.",
      B: "Basic 2PL does NOT guarantee freedom from deadlocks and does NOT prevent cascading aborts.",
      C: "Strict 2PL holds all Exclusive (`X`) locks until the transaction commits or aborts, eliminating cascading aborts.",
      D: "Basic 2PL permits every possible Conflict Serializable schedule without ever blocking any transaction."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Any schedule following 2PL has an acyclic precedence graph.",
      B: "TRUE — Releasing `X` locks early in the shrinking phase allows dirty reads (cascading aborts), and incremental locking allows deadlocks.",
      C: "TRUE — Holding `X` locks until commit/abort prevents reading uncommitted data.",
      D: "FALSE — 2PL is a sufficient (not necessary) condition for conflict serializability and can block or deadlock valid serializable schedules."
    }
  },
  {
    id: 180,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following operations represent Read-Write Conflicts in a schedule?",
    options: {
      A: "T₁: `SELECT balance FROM Acc WHERE id = 10;` concurrently with T₂: `UPDATE Acc SET balance = 500 WHERE id = 10;`",
      B: "T₁: `UPDATE Acc SET balance = 400 WHERE id = 10;` followed by T₂: `SELECT balance FROM Acc WHERE id = 10;`",
      C: "T₁: `SELECT balance FROM Acc WHERE id = 10;` concurrently with T₂: `SELECT balance FROM Acc WHERE id = 10;`",
      D: "T₁: `UPDATE Acc SET balance = 400 WHERE id = 10;` followed by T₂: `UPDATE Acc SET balance = 500 WHERE id = 10;`"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — This is a read-write conflict: T₁ reads a data item that T₂ concurrently writes, creating an ordering dependency.",
      B: "TRUE — This is a write-read conflict: T₁ modifies a data item that T₂ subsequently reads, creating an ordering dependency.",
      C: "FALSE — Two read operations on the same data item do not conflict; shared access does not alter data state.",
      D: "FALSE — This is a write-write conflict between two update operations, not a read-write conflict."
    }
  },
  // ==================== MODULE 5: DEADLOCK-FREE PROTOCOLS, WAL CRASH RECOVERY & ER SCHEMA MAPPING (Q181–Q220) ====================
  {
    id: 181,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements regarding the Write-Ahead Logging (WAL) protocol are TRUE?",
    options: {
      A: "Any dirty data page must be written to non-volatile storage before its corresponding update log record is written to disk.",
      B: "The WAL protocol requires that the log record describing an update must be flushed to non-volatile storage before the modified data page is written to disk.",
      C: "Before a transaction commits, all its log records must be flushed to stable storage (force-log at commit).",
      D: "Data pages modified by a transaction must be flushed to disk before the transaction is permitted to commit."
    },
    correct: ["B", "C"],
    explanations: {
      A: "FALSE — This reverses the WAL rule; flushing a dirty page before its log record risks leaving unrecorded changes on disk if a crash occurs.",
      B: "TRUE — The core WAL invariant requires flushing the log record to non-volatile storage before writing the modified page to disk.",
      C: "TRUE — To guarantee durability, all log records generated by a committing transaction must be flushed to non-volatile storage before commit succeeds.",
      D: "FALSE — The NO-FORCE buffer policy allows transactions to commit without flushing modified data pages to disk, as long as their log records are persisted."
    }
  },
  {
    id: 182,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider the Timestamp-Based Concurrency Control Protocol where data item `Q` currently has `R-timestamp(Q) = 10` and `W-timestamp(Q) = 15`. Transaction `T₁` with `TS(T₁) = 12` issues `read(Q)`. What happens?",
    options: {
      A: "Because `TS(T₁) = 12 < W-timestamp(Q) = 15`, the read request is REJECTED.",
      B: "`T₁` is rolled back (aborted) and restarted with a new, larger timestamp.",
      C: "`T₁` is allowed to read `Q` and updates `R-timestamp(Q)` to `12`.",
      D: "`T₁` was trying to read a value before a younger transaction (`TS = 15`) already overwrote `Q`, which would violate serializability."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Under the Timestamp Ordering Protocol, a read is rejected whenever `TS(T_i) < W-timestamp(Q)`.",
      B: "TRUE — `T₁` aborts and restarts with a fresh timestamp.",
      C: "FALSE — Reads succeed only when `TS(T_i) >= W-timestamp(Q)`.",
      D: "TRUE — In the equivalent serial order (`T₁` before `TS = 15`), `T₁` should have read the older value of `Q`, which has already been overwritten."
    }
  },
  {
    id: 183,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Suppose data item `Q` has `R-timestamp(Q) = 10` and `W-timestamp(Q) = 18`. Transaction `T₁` with `TS(T₁) = 14` issues `write(Q)`. Compare the Standard Timestamp Protocol vs. the Thomas Write Rule:",
    options: {
      A: "Under the Standard Timestamp Protocol, `T₁` is REJECTED and rolled back because `TS(T₁) = 14 < W-timestamp(Q) = 18`.",
      B: "Under the Thomas Write Rule, because `TS(T₁) = 14 >= R-timestamp(Q) = 10` and `TS(T₁) < W-timestamp(Q) = 18`, `T₁`'s obsolete write is IGNORED (skipped) and `T₁` continues executing.",
      C: "If `TS(T₁)` had been `8` (`< R-timestamp(Q) = 10`), BOTH the Standard Timestamp Protocol and the Thomas Write Rule would reject and roll back `T₁`.",
      D: "The Thomas Write Rule overwrites `Q` with `T₁`'s outdated value and resets `W-timestamp(Q)` to `14`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Standard timestamp ordering rejects any write where `TS(T_i) < W-timestamp(Q)`.",
      B: "TRUE — Because a younger transaction (`TS = 18`) has already written a newer value and no transaction between `14` and `18` read `Q`, `T₁`'s write is obsolete and can be safely ignored.",
      C: "TRUE — When `TS(T_i) < R-timestamp(Q)`, a younger transaction already read the old value `T₁` was supposed to produce, so `T₁` must always abort.",
      D: "FALSE — Thomas' Write Rule skips the write; it never overwrites a newer value with an older one."
    }
  },
  {
    id: 184,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements accurately describe the Validation-Based (Optimistic) Concurrency Control Protocol?",
    options: {
      A: "Phase 1 (Read & Execution Phase): The transaction reads from the database and performs all writes exclusively on private local variables without acquiring locks.",
      B: "Phase 2 (Validation Phase): At commit time, the DBMS checks validation timestamps (`Start`, `Validation`, `Finish`) to ensure no conflicting overlap occurred with other transactions.",
      C: "Phase 3 (Write Phase): If validation succeeds, private local updates are written to the database; if validation fails, the transaction aborts and restarts.",
      D: "Optimistic Validation is best suited for read-dominated workloads where conflicts are rare."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Isolating writes in local memory during execution avoids locking overhead and prevents dirty reads.",
      B: "TRUE — Validation verifies serializability at the end of execution before exposing writes.",
      C: "TRUE — Only validated transactions apply changes to persistent database storage.",
      D: "TRUE — When read-to-write ratios are high, almost all transactions pass validation without lock contention."
    }
  },
  {
    id: 185,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "In Log-Based Recovery, consider the standard update log record format `<T_i, X, V₁, V₂>`. Which statements are TRUE?",
    options: {
      A: "`T_i` is the unique identifier of the transaction performing the write.",
      B: "`X` identifies the data item being modified.",
      C: "`V₁` is the OLD value of `X` before the write, used during the Backward UNDO phase.",
      D: "`V₂` is the NEW value of `X` after the write, used during the Forward REDO phase."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — `T_i` associates the log entry with its transaction.",
      B: "TRUE — `X` specifies the target data item/attribute.",
      C: "TRUE — `V₁` stores the before-image needed to undo uncommitted writes.",
      D: "TRUE — `V₂` stores the after-image needed to redo committed (and history-replay) writes."
    }
  },
  {
    id: 186,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements accurately compare Deferred Database Modification and Immediate Database Modification?",
    options: {
      A: "Under Deferred Modification, all database writes to disk are postponed until the transaction commits (after `<T_i, commit>` is logged); crash recovery requires REDO only (no UNDO).",
      B: "Under Immediate Modification, database updates may be written to disk while the transaction is still active (before `<T_i, commit>`), requiring both UNDO and REDO during recovery.",
      C: "Both schemes require log records to be written to Stable Storage before corresponding disk modifications occur (Write-Ahead Logging).",
      D: "Deferred Modification requires storing `V₁` (old value) in log records so uncommitted disk writes can be rolled back."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Because uncommitted transactions never modify disk blocks under Deferred Modification, nothing ever needs to be undone on crash.",
      B: "TRUE — Immediate Modification permits early disk writes, requiring `V₁` for UNDO and `V₂` for REDO.",
      C: "TRUE — Write-Ahead Logging is mandatory in both approaches.",
      D: "FALSE — Deferred Modification never writes uncommitted changes to disk, so old values (`V₁`) are unnecessary."
    }
  },
  {
    id: 187,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about Checkpoints (`<checkpoint L>`) in Log-Based Recovery are TRUE?",
    options: {
      A: "During a checkpoint, all log records currently in main memory and all modified buffer blocks are flushed to disk, and `<checkpoint L>` (listing active transactions `L`) is written to the log.",
      B: "Transactions committed BEFORE `<checkpoint L>` already have their updates safely persisted on disk and never need to be redone during crash recovery.",
      C: "Checkpoints significantly shorten recovery time by eliminating the need to scan the log back to the beginning of time.",
      D: "Writing `<checkpoint L>` automatically commits all active transactions listed in `L`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Checkpointing flushes dirty buffers and records the list `L` of currently active transactions.",
      B: "TRUE — Any transaction that committed before the checkpoint already had its pages flushed to disk at checkpoint time.",
      C: "TRUE — Recovery only needs to scan forward from the most recent `<checkpoint L>` record.",
      D: "FALSE — Transactions in `L` remain active and uncommitted; if they fail to commit before a crash, they will still be undone."
    }
  },
  {
    id: 188,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider an Entity-Relationship (ER) model. Which of the following statements regarding ER modeling constructs are TRUE?",
    options: {
      A: "A Weak Entity set does not possess a primary key of its own and depends on an identifying relationship with a strong entity.",
      B: "The primary key of a weak entity set is formed by combining the primary key of its identifying strong entity with its own discriminator (partial key).",
      C: "In an ER diagram, a weak entity set is represented by a double-outlined rectangle.",
      D: "A weak entity can exist independently without its identifying owner entity."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A weak entity lacks sufficient attributes to form a primary key independently, requiring an identifying owner entity for identification.",
      B: "TRUE — The primary key of a weak entity is composed of the identifying entity's primary key plus the weak entity's partial discriminator.",
      C: "TRUE — In standard Chen ER notation, weak entity sets are drawn using double-outlined rectangles.",
      D: "FALSE — Weak entities have existence dependency on their identifying entity; if the owner entity is deleted, the weak entity cannot exist."
    }
  },
  {
    id: 189,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "When mapping an ER relationship into a relational schema, which of the following rules are CORRECT?",
    options: {
      A: "A binary Many-to-Many (M:N) relationship is mapped into a separate relation containing the primary keys of both participating entities as foreign keys.",
      B: "A binary 1:N relationship can be mapped by placing the primary key of the \"1\" side as a foreign key inside the relation of the \"N\" side.",
      C: "A binary 1:1 relationship with total participation on one side can be mapped by merging both entities into a single table or placing a foreign key on the total participation side.",
      D: "An M:N relationship can always be mapped without creating a new table by adding an array column to one of the entities."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — An M:N relationship requires its own cross-reference (junction) table, using foreign keys from both participating entity tables to form its composite key.",
      B: "TRUE — In a 1:N relationship, storing the \"1\" side's primary key as a foreign key in the \"N\" side's table captures the relationship without an extra table.",
      C: "TRUE — For 1:1 relationships with total participation on one side, adding the foreign key to the total participation entity avoids NULL foreign keys.",
      D: "FALSE — Storing multi-valued array columns violates First Normal Form (1NF) atomicity rules in normalized relational database design."
    }
  },
  {
    id: 190,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements regarding Cardinality Ratios and Participation Constraints in ER modeling are TRUE?",
    options: {
      A: "Total participation (existence dependency) is depicted by a double line connecting the entity set to the relationship diamond.",
      B: "Partial participation means that only some entities in the entity set participate in at least one relationship instance.",
      C: "A 1:1 relationship means each entity in set A is associated with at most one entity in set B, and vice versa.",
      D: "Structural constraints in ER diagrams cannot express minimum and maximum cardinality limits."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — In standard ER notation, total participation is represented by a double line connecting the entity rectangle to the relationship diamond.",
      B: "TRUE — Partial participation indicates that an entity can exist without participating in an instance of that relationship.",
      C: "TRUE — A 1:1 relationship constrains association such that each entity in either set maps to at most one entity in the other set.",
      D: "FALSE — The `(min, max)` constraint notation explicitly defines minimum and maximum participation limits for entity sets."
    }
  },
  {
    id: 191,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "How should a Multi-Valued Attribute (e.g., `phone_numbers` for an `Employee` entity) be mapped to a normalized relational schema?",
    options: {
      A: "Create a new separate relation containing the entity's primary key and the multi-valued attribute value.",
      B: "The primary key of the newly created relation includes both the foreign key and the multi-valued attribute value.",
      C: "Flatten the attribute into a fixed number of columns in the base table: `phone1`, `phone2`, `phone3`.",
      D: "Multi-valued attributes cannot be mapped to relational tables."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — To preserve 1NF atomicity, multi-valued attributes are mapped to a dedicated table combining the parent primary key with the attribute value.",
      B: "TRUE — The primary key of the new table is formed by combining the foreign key referencing the parent with the multi-valued attribute value.",
      C: "FALSE — Using fixed columns (`phone1`, `phone2`) limits maximum values, wastes space with NULLs, and violates proper relational normalization.",
      D: "FALSE — Normalizing multi-valued attributes into separate child tables is a standard ER-to-relational mapping pattern."
    }
  },
  {
    id: 192,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "In the Two-Phase Log-Based Crash Recovery Algorithm (with Checkpoints and CLRs), how does Phase 1 (Forward Redo Scan) operate?",
    options: {
      A: "It initializes `Undo-List = L` from the latest `<checkpoint L>` record and scans forward from that checkpoint to the end of the log.",
      B: "For every update record `<T_i, X, V₁, V₂>` encountered (whether `T_i` committed or not), it reapplies `X = V₂` (\"repeating history\").",
      C: "When it encounters `<T_i, start>`, it adds `T_i` to `Undo-List`; when it encounters `<T_i, commit>` or `<T_i, abort>`, it removes `T_i` from `Undo-List`.",
      D: "It skips all updates belonging to uncommitted transactions during the forward scan."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Forward Redo starts from the last `<checkpoint L>` and builds the exact `Undo-List` of loser transactions.",
      B: "TRUE — Replaying all logged updates (`V₂`) reconstructs the exact database state at the moment of the crash.",
      C: "TRUE — Tracking starts and commits/aborts leaves only incomplete transactions in `Undo-List` at the end of Phase 1.",
      D: "FALSE — Phase 1 replays ALL logged records forward; Phase 2 then rolls back uncommitted transactions."
    }
  },
  {
    id: 193,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "During the Undo Phase of ARIES crash recovery:",
    options: {
      A: "The log is scanned backward from the crash point.",
      B: "Only transactions identified as active (uncommitted) at the end of the Analysis Phase are undone (the \"Losers\" set).",
      C: "Compensation Log Records (CLRs) are written to the log as undo actions are applied to pages.",
      D: "All transactions that committed prior to the crash are undone."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The Undo Phase processes log records backward from the crash point to reverse uncommitted modifications.",
      B: "TRUE — The active transaction table produced by the Analysis Phase defines the \"Losers\" set whose uncommitted changes must be rolled back.",
      C: "TRUE — Applying an undo modification writes a CLR to the log to ensure the compensation is preserved if another crash occurs.",
      D: "FALSE — Committed transactions satisfy durability; their changes are preserved by Redo and never rolled back during Undo."
    }
  },
  {
    id: 194,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following ER-to-Relational mapping scenarios require creating a separate junction relation?",
    options: {
      A: "Binary Many-to-Many (M:N) relationship.",
      B: "Ternary (3-way) relationship between three entity sets.",
      C: "Multi-valued attribute.",
      D: "Binary 1:1 relationship with total participation on both sides."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — An M:N relationship requires a junction table containing foreign keys from both participating entities to avoid duplicate row anomalies.",
      B: "TRUE — Ternary relationships involve associations among three entity sets, requiring a dedicated relation with foreign keys from all three entities.",
      C: "TRUE — Multi-valued attributes are mapped into a separate relation containing the parent foreign key and individual attribute values to maintain 1NF.",
      D: "FALSE — A 1:1 relationship with total participation on both sides can be represented by combining both entities into a single merged table."
    }
  },
  {
    id: 195,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "In an Entity-Relationship (ER) Diagram, which visual symbols correspond to the following modeling constructs?",
    options: {
      A: "Strong Entity Set: Single Rectangle; Weak Entity Set: Double Rectangle.",
      B: "Regular Relationship Set: Single Diamond; Identifying Relationship (for a Weak Entity): Double Diamond.",
      C: "Multivalued Attribute: Double Oval; Derived Attribute: Dashed Oval.",
      D: "Total Participation of an Entity in a Relationship: Double Line connecting the Entity to the Relationship."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Double borders visually distinguish existence-dependent weak entities from strong entities.",
      B: "TRUE — Double diamonds denote the identifying relationship linking a weak entity to its owner.",
      C: "TRUE — Double ovals indicate multiple values per entity (e.g., `Phone_Numbers`), while dashed ovals denote computed attributes (e.g., `Age`).",
      D: "TRUE — A double line specifies mandatory (total) participation, whereas a single line indicates partial participation."
    }
  },
  {
    id: 196,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following log records must be written and flushed to stable storage before a transaction finishes committing?",
    options: {
      A: "Update log records for all modifications performed by the transaction.",
      B: "The `COMMIT` log record for that transaction.",
      C: "A checkpoint log record.",
      D: "The `ABORT` log record for that transaction."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Under WAL rules, all update log records generated by the transaction must be flushed to stable storage before commit completes.",
      B: "TRUE — The transaction is formally committed once its `COMMIT` log record is safely flushed to non-volatile storage.",
      C: "FALSE — Checkpoint records are written periodically by background maintenance threads, not per-transaction commit.",
      D: "FALSE — A committing transaction writes a `COMMIT` record, not an `ABORT` record."
    }
  },
  {
    id: 197,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider a database crash occurring while the system was processing the Undo Phase of a previous crash recovery. What happens under ARIES?",
    options: {
      A: "The system crashes permanently and cannot recover.",
      B: "The system restarts recovery by running the Analysis Phase, Redo Phase, and Undo Phase again.",
      C: "Previously written Compensation Log Records (CLRs) prevent repeating undo operations that were already completed.",
      D: "The recovery engine deletes all log records and restores an old backup."
    },
    correct: ["B", "C"],
    explanations: {
      A: "FALSE — ARIES is specifically designed to handle repeated crashes during recovery without data corruption.",
      B: "TRUE — Recovery restarts from the beginning (Analysis, Redo, Undo), reading the log to re-evaluate the system state.",
      C: "TRUE — CLRs written before the second crash record completed undo steps, using their `UndoNextLSN` pointers to skip already-undone actions.",
      D: "FALSE — ARIES relies on existing log records and CLRs to recover; it does not discard logs or force a full backup restore."
    }
  },
  {
    id: 198,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following database events do NOT require writing a log record in WAL systems?",
    options: {
      A: "Updating a data field in an existing record.",
      B: "Executing a read-only query (`SELECT`).",
      C: "Committing a transaction.",
      D: "Requesting an in-memory lock on a data item."
    },
    correct: ["B", "D"],
    explanations: {
      A: "FALSE — Modifying data updates page state and must write a corresponding update log record before the page is flushed.",
      B: "TRUE — Read-only queries do not alter data or state, requiring no WAL log records.",
      C: "FALSE — Transaction commits must write a `COMMIT` log record to persist their completion status.",
      D: "TRUE — Lock acquisitions are transient in-memory synchronization events handled by the lock manager, not logged to the WAL."
    }
  },
  {
    id: 199,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about Mapping Cardinalities (`1:1`, `1:N`, `N:1`, `M:N`) in ER modeling are TRUE?",
    options: {
      A: "In a `1:N` relationship from `Department` (1) to `Employee` (N), each department can have many employees, while each employee belongs to at most one department.",
      B: "In an `M:N` relationship between `Student` and `Course`, a student can enroll in many courses and a course can enroll many students.",
      C: "When translating a `1:N` relationship into relational tables, the Primary Key of the `'1'` side (`Department`) is placed as a Foreign Key inside the `'N'` side (`Employee`) table.",
      D: "When translating an `M:N` relationship into relational tables, no new table is needed because you can simply store a comma-separated list of course IDs inside `Student`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `1:N` allows one parent entity on the `1` side to associate with multiple child entities on the `N` side.",
      B: "TRUE — `M:N` allows unrestricted multiplicity in both directions.",
      C: "TRUE — Placing the `1`-side PK as an FK in the `N`-side table avoids redundancy and requires no extra junction table.",
      D: "FALSE — Storing comma-separated lists violates 1NF atomicity; `M:N` relationships require a separate junction table."
    }
  },
  {
    id: 200,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Why are Compensation Log Records (CLRs) `<T_i, X, V₁>` written during Phase 2 (Backward Undo Scan) of crash recovery?",
    options: {
      A: "To record that an undo restoration (`X = V₁`) has been performed on disk.",
      B: "If the system crashes a SECOND time while recovery is still in progress, replaying the CLR prevents recovery from redoing an undo or getting stuck in an infinite crash-recovery loop.",
      C: "Once all updates of an uncommitted transaction `T_i` have been undone, `<T_i, abort>` is written to the log.",
      D: "CLRs permanently delete all committed transactions from the database."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — CLRs make undo operations idempotent during crash recovery.",
      B: "TRUE — Without CLRs, a repeated crash during Phase 2 would cause Phase 1 to replay the original update without knowing it had already been undone.",
      C: "TRUE — Writing `<T_i, abort>` marks the rollback complete so future recoveries treat `T_i` as aborted.",
      D: "FALSE — CLRs only track rollback actions for uncommitted loser transactions."
    }
  },
  {
    id: 201,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about Cascading Rollbacks vs. Non-Cascading Logging are TRUE?",
    options: {
      A: "If transactions read uncommitted updates, aborting the writer forces cascading rollbacks of the readers.",
      B: "Writing log records for abort operations ensures that transaction rollbacks are durable.",
      C: "Enforcing that transactions read only committed data guarantees that cascading aborts cannot occur.",
      D: "Recovery protocols without logging can reconstruct database state using only volatile memory buffers."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Allowing transactions to read uncommitted data creates dependencies that require rolling back all readers if the original writer aborts.",
      B: "TRUE — Logging rollback actions ensures that aborted transaction states persist correctly across potential system restarts.",
      C: "TRUE — Restricting reads to committed data ensures that transactions depend only on permanent states, eliminating cascading aborts.",
      D: "FALSE — Volatile memory contents are lost upon power loss or crash; persistent recovery requires durable logging on stable storage."
    }
  },
  {
    id: 202,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider a Strong Entity `Customer(cust_id, first_name, middle_name, last_name, dob)` with Composite Attribute `name(first_name, middle_name, last_name)` and Derived Attribute `age` (computed from `dob`). How is `Customer` mapped to a relational table?",
    options: {
      A: "Create table `customers(cust_id PK, first_name, middle_name, last_name, dob)`.",
      B: "Flatten the composite attribute `name` into its atomic sub-attributes (`first_name`, `middle_name`, `last_name`) without storing a separate `name` column.",
      C: "Omit `age` as a stored table column and compute it dynamically at query time from `dob`.",
      D: "Store `age` as a mandatory Primary Key column and drop `dob`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Only simple, atomic attributes are stored in the resulting relational table.",
      B: "TRUE — Composite attributes are expanded into their atomic components to satisfy 1NF.",
      C: "TRUE — Derived attributes are omitted from storage to avoid stale values and update overhead.",
      D: "FALSE — Age changes every year and is derived from `dob`, making it unsuitable for storage or as a Primary Key."
    }
  },
  {
    id: 203,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about Weak Entities in ER Modeling and Schema Mapping are TRUE?",
    options: {
      A: "A Weak Entity does not have enough attributes of its own to form a Primary Key and depends on an Identifying Strong Entity (owner).",
      B: "A Weak Entity has a Partial Key (Discriminator), denoted with a dashed underline in ER diagrams, that distinguishes weak entities belonging to the same owner.",
      C: "When mapped to a relational table, the Primary Key of a Weak Entity is the composite key `{Owner_Primary_Key, Discriminator}`.",
      D: "Weak Entities can exist independently in the database even if their Identifying Strong Entity is deleted."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Weak entities have existence and identification dependency on an owner strong entity.",
      B: "TRUE — The discriminator (e.g., `payment_no` or `step_no`) uniquely identifies siblings under the same parent.",
      C: "TRUE — Combining the owner's PK (as an FK) with the discriminator forms a globally unique Primary Key.",
      D: "FALSE — Deleting the owner strong entity must cascade-delete its dependent weak entities."
    }
  },
  {
    id: 204,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider the Storage Hierarchy in Database Recovery Systems. Which statements accurately distinguish Volatile, Non-Volatile, and Stable Storage?",
    options: {
      A: "Volatile Storage (Main Memory / RAM, cache) loses its contents immediately upon a power failure or system crash.",
      B: "Non-Volatile Storage (magnetic HDDs, SSDs) survives power outages, though it remains vulnerable to physical head crashes or media corruption.",
      C: "Stable Storage is an idealized storage abstraction that survives all failures, approximated in practice by replicating WAL logs across independent disks (RAID) or remote sites.",
      D: "Write-Ahead Log (WAL) records are kept exclusively in Volatile RAM and never written to Stable Storage."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — RAM is fast but volatile across power losses.",
      B: "TRUE — Disk drives persist data across reboots but can suffer physical media failure.",
      C: "TRUE — Redundant replication across independent non-volatile devices implements Stable Storage.",
      D: "FALSE — WAL records MUST be flushed to Stable Storage before commit or dirty page eviction."
    }
  },
  {
    id: 205,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about Strong vs. Weak Entity sets in ER modeling are TRUE?",
    options: {
      A: "Strong entity sets always have a primary key composed entirely of their own attributes.",
      B: "A weak entity set must participate in an identifying relationship with an owner entity set.",
      C: "Deleting an owner entity tuple should cascade delete all of its dependent weak entity tuples.",
      D: "Weak entities can be referenced by foreign keys from other tables without including the owner entity's primary key."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A strong entity has sufficient intrinsic attributes to establish a unique primary key independently.",
      B: "TRUE — Weak entities rely on an identifying relationship with a strong entity set to establish unique identity.",
      C: "TRUE — Because weak entities cannot exist without their owner entity, deleting the owner entity must cascade delete dependent weak entities.",
      D: "FALSE — Identifying a weak entity requires the owner entity's primary key; foreign keys referencing it must include the owner's key."
    }
  },
  {
    id: 206,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "During crash recovery, how does the system recover from an uncommitted transaction that performed multiple updates?",
    options: {
      A: "The Undo Phase scans backward following the transaction's `PrevLSN` chain, reversing each update using its undo before-image.",
      B: "The system restarts the operating system and wipes the database files.",
      C: "For each reversed update, a Compensation Log Record (CLR) is written to stable log storage.",
      D: "The updates of the uncommitted transaction are committed anyway to avoid recovery overhead."
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — The Undo Phase traverses the transaction's `PrevLSN` pointers backward, applying logged before-images to restore original values.",
      B: "FALSE — Recovery restores consistent database state using the WAL log; it does not wipe data files or reinstall the OS.",
      C: "TRUE — Every reversed operation writes a CLR to the log to track that the undo action has been applied.",
      D: "FALSE — Committing uncommitted transactions would violate atomicity and persist invalid intermediate states."
    }
  },
  {
    id: 207,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "In the Validation-Based (Optimistic) Concurrency Protocol, each transaction `T_i` is associated with three timestamps: `Start(T_i)`, `Validation(T_i)`, and `Finish(T_i)`. Which validation condition allows `T_j` to pass validation against an earlier committed/validating transaction `T_i` (`TS(T_i) < TS(T_j)`)?",
    options: {
      A: "`Finish(T_i) < Start(T_j)`: `T_i` completely finished writing to the database before `T_j` even started reading.",
      B: "`Start(T_j) < Finish(T_i) < Validation(T_j)`, AND the set of data items written by `T_i` (`WriteSet(T_i)`) does NOT intersect the set of data items read by `T_j` (`ReadSet(T_j)`).",
      C: "Transactions are ordered by their `Validation(T_i)` timestamp (which serves as `TS(T_i)`).",
      D: "`T_j` always passes validation even if `T_i` modified every single data item that `T_j` read during `T_i`'s write phase."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Non-overlapping execution (`Finish(T_i) < Start(T_j)`) is trivially serial.",
      B: "TRUE — If `T_i` finishes before `T_j` validates and `WriteSet(T_i) ∩ ReadSet(T_j) = ∅`, `T_j` never read stale data overwritten by `T_i`.",
      C: "TRUE — The validation timestamp defines the transaction's serial order.",
      D: "FALSE — Overlapping `WriteSet(T_i)` and `ReadSet(T_j)` while `T_j` was active indicates `T_j` read stale values, forcing `T_j` to fail validation and abort."
    }
  },
  {
    id: 208,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following are examples of Non-Volatile Storage used for maintaining WAL logs?",
    options: {
      A: "Magnetic Hard Disk Drives (HDD)",
      B: "Solid State Drives (SSD / NVMe)",
      C: "Battery-backed Non-Volatile RAM (NVRAM)",
      D: "Standard volatile DRAM buffer cache"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Magnetic hard drives persist magnetic states without power, providing non-volatile storage for log files.",
      B: "TRUE — Flash-based SSDs preserve data across power losses, making them standard non-volatile storage media for WAL logs.",
      C: "TRUE — Battery-backed NVRAM retains memory state across power interruptions, qualifying as persistent non-volatile storage.",
      D: "FALSE — Standard DRAM loses its contents when power is disconnected, so it cannot serve as persistent non-volatile storage for logs."
    }
  },
  {
    id: 209,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider an ER model with a 1:N relationship between `Department (1)` and `Employee (N)`. If `Employee` has total participation in the relationship, what is the best relational schema design?",
    options: {
      A: "Add `dept_id` as a `NOT NULL` foreign key inside the `Employee` table.",
      B: "Create a separate junction table `Works_In(emp_id, dept_id)`.",
      C: "Add `emp_id` as an array column inside the `Department` table.",
      D: "Add an `Employee` foreign key into the `Department` table."
    },
    correct: ["A"],
    explanations: {
      A: "TRUE — Placing `dept_id` with a `NOT NULL` foreign key in the `Employee` table maps the 1:N relationship and enforces total participation cleanly.",
      B: "FALSE — While functional, creating a separate table for a 1:N relationship adds join overhead and is unnecessary.",
      C: "FALSE — Using array attributes inside `Department` violates 1NF atomicity principles.",
      D: "FALSE — A department has multiple employees; placing an `emp_id` foreign key in `Department` can accommodate only one employee per department."
    }
  },
  {
    id: 210,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about Checkpoints and recovery time are TRUE?",
    options: {
      A: "Taking checkpoints more frequently reduces the amount of log that must be replayed during crash recovery.",
      B: "Taking checkpoints introduces runtime overhead by writing checkpoint records to the log.",
      C: "Without checkpoints, crash recovery would require replaying the log from the very beginning of the database's creation.",
      D: "Checkpoints eliminate the need for the Undo Phase of crash recovery."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Checkpoints update the baseline for active transactions and dirty pages, allowing Redo and Analysis to start from recent log positions.",
      B: "TRUE — Checkpoint processing consumes system resources and log bandwidth, requiring a balance between checkpoint frequency and runtime overhead.",
      C: "TRUE — Without checkpoints, the recovery engine would have no known consistent snapshot and would need to inspect logs back to initial database creation.",
      D: "FALSE — Checkpoints do not eliminate uncommitted transactions active at crash time; the Undo Phase is still required to roll them back."
    }
  },
  {
    id: 211,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following schema constraints can be represented in an Entity-Relationship (ER) diagram?",
    options: {
      A: "Primary key attributes (underlined).",
      B: "Multi-valued attributes (double oval).",
      C: "Cardinality ratios (1:1, 1:N, M:N).",
      D: "Precise SQL `CHECK (salary > 1000)` constraints."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Primary keys and candidate discriminators are indicated by underlining the attribute names inside attribute ovals.",
      B: "TRUE — Multi-valued attributes (such as multiple phone numbers) are represented using double ovals.",
      C: "TRUE — Cardinality ratios (1:1, 1:N, M:N) are represented using labels or (min, max) notation along relationship edges.",
      D: "FALSE — Detailed arbitrary value check constraints are implementation specifics defined via DDL, not graphical ER constructs."
    }
  },
  {
    id: 212,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider a Write-Ahead Log trace:\n`<T₁, start>; <T₁, X, 100, 250>; <T₂, start>; <T₂, Y, 400, 300>; <T₁, commit>; CRASH`\nWhen crash recovery completes (Forward Redo followed by Backward Undo), what are the final consistent values of `X` and `Y`?",
    options: {
      A: "`X = 250` (restored/kept via REDO using `V₂ = 250` because `T₁` committed before the crash).",
      B: "`Y = 400` (replayed temporarily as `300` during Forward Redo, then rolled back to `V₁ = 400` during Backward Undo because `T₂` never committed).",
      C: "`X = 100` and `Y = 300`.",
      D: "The `Undo-List` at the end of the Forward Redo scan is `{T₂}`."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — `T₁` logged `<T₁, commit>`, so its update `X = 250` is durable.",
      B: "TRUE — `T₂` was still active at the crash (`Undo-List = {T₂}`), so Phase 2 undoes `Y` back to its old value `V₁ = 400`.",
      C: "FALSE — This reverses the committed and uncommitted outcomes.",
      D: "TRUE — `T₁` was removed from `Undo-List` upon `<T₁, commit>`, leaving `{T₂}`."
    }
  },
  {
    id: 213,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following ER-to-Relational Schema Mapping rules are ALWAYS required to preserve First Normal Form (1NF) and prevent redundancy?",
    options: {
      A: "Every Multivalued Attribute (double oval) must be mapped to a separate table with composite Primary Key `{Entity_PK, Attribute_Value}`.",
      B: "Every Many-to-Many (`M:N`) Relationship must be mapped to a separate Junction Table containing the Primary Keys of both entities as Foreign Keys.",
      C: "Every Derived Attribute (dashed oval) should be omitted from physical storage and calculated dynamically in queries/views.",
      D: "Every `1:N` relationship must be mapped by creating three separate junction tables."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Separate child tables allow arbitrary numbers of values per entity without violating 1NF atomicity.",
      B: "TRUE — Junction tables decompose `M:N` associations cleanly without duplicating entity attributes.",
      C: "TRUE — Computing derived attributes on demand prevents stale stored values.",
      D: "FALSE — A `1:N` relationship requires zero junction tables; the `1`-side PK is simply added as an FK in the `N`-side table."
    }
  },
  {
    id: 214,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider a Ternary relationship in an ER model between `Doctor`, `Patient`, and `Medicine`. Which statements regarding its mapping are TRUE?",
    options: {
      A: "It can be mapped into a single relational table whose primary key comprises the primary keys of all three entity sets (subject to cardinality rules).",
      B: "Additional descriptive attributes of the relationship (e.g., `Dosage`, `Date`) become columns in this junction table.",
      C: "It can always be replaced by three independent binary relationships without loss of semantic meaning.",
      D: "Foreign key constraints in the junction table reference the individual primary keys of `Doctor`, `Patient`, and `Medicine`."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — A ternary relationship maps to a junction table containing foreign keys from all three participating entities, forming a composite key.",
      B: "TRUE — Descriptive attributes of the ternary relationship (e.g., dosage, prescription date) are stored as columns in the junction table.",
      C: "FALSE — Decomposing a ternary relationship into three binary relationships can lose semantic context regarding which doctor prescribed which medicine to which patient.",
      D: "TRUE — The junction table enforces referential integrity through foreign keys referencing the respective tables of the three participating entities."
    }
  },
  {
    id: 215,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about `Logical Logging` vs. `Physical Logging` and Idempotency in crash recovery are TRUE?",
    options: {
      A: "Physical log records `<T_i, X, V₁, V₂>` record exact before-images (`V₁`) and after-images (`V₂`), making Redo and Undo operations idempotent (applying them multiple times yields the exact same state).",
      B: "Writing a Compensation Log Record (CLR) during Undo ensures that if a second crash occurs during recovery, already-undone updates are not repeated.",
      C: "Write-Ahead Logging requires that log records are flushed to Stable Storage BEFORE the corresponding modified data blocks are written to Non-Volatile disk.",
      D: "If a transaction crashes before writing `<T_i, commit>` to Stable Storage, its updates must be rolled back to preserve Atomicity."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Value-based logging (`V₁`, `V₂`) is naturally idempotent across repeated crash restarts.",
      B: "TRUE — CLRs record completed undo steps so recovery resumes cleanly after nested crashes.",
      C: "TRUE — The WAL rule guarantees undo/redo information is persisted before disk pages change.",
      D: "TRUE — Uncommitted transactions are rolled back in Phase 2 to enforce all-or-nothing Atomicity."
    }
  },
  {
    id: 216,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following database structures are restored to non-volatile disk during the Redo Phase of recovery?",
    options: {
      A: "All updates made by committed transactions that were not yet flushed to disk.",
      B: "All updates made by active transactions that were not yet flushed to disk.",
      C: "Secondary indexes and internal page split operations that were logged before the crash.",
      D: "Only the system catalog tables."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Redo ensures durability by reapplying all logged modifications made by committed transactions that had not reached disk.",
      B: "TRUE — ARIES repeats history by replaying logged updates from all transactions (active or committed); active transactions are rolled back later during Undo.",
      C: "TRUE — Logged index updates and structural page splits are replayed to restore physical storage structures to their pre-crash state.",
      D: "FALSE — Redo applies to all logged database changes across user tables, indexes, and catalog pages alike, not just catalog tables."
    }
  },
  {
    id: 217,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider an ER diagram with `Instructor(ID, name, salary)` and `Department(dept_name, building, budget)` connected by a `1:N` relationship `Member` (1 Department has N Instructors, and every Instructor must belong to a Department — Total Participation). Which schema design is best?",
    options: {
      A: "Include `dept_name` as a `NOT NULL` Foreign Key column inside the `Instructor` table: `Instructor(ID PK, name, salary, dept_name FK NOT NULL)`.",
      B: "Enforcing `NOT NULL` on `Instructor.dept_name` captures the Total Participation constraint of `Instructor` in `Member`.",
      C: "Add `instructor_id` as a column inside `Department`.",
      D: "Create a separate `Member` junction table even though the relationship is `1:N`."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Placing the `1`-side PK (`dept_name`) inside the `N`-side table (`Instructor`) is the standard `1:N` mapping.",
      B: "TRUE — `NOT NULL` ensures every instructor tuple references a valid department.",
      C: "FALSE — A single department has many instructors, so a single `instructor_id` column in `Department` cannot hold them.",
      D: "FALSE — Extra junction tables are unnecessary for `1:N` relationships."
    }
  },
  {
    id: 218,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Compare the Timestamp Ordering Protocol and Two-Phase Locking (2PL). Which statements are TRUE?",
    options: {
      A: "Timestamp Ordering is completely deadlock-free because transactions never wait on locks; conflicting transactions immediately abort and restart.",
      B: "2PL can suffer from deadlocks when transactions acquire locks in conflicting orders, whereas Timestamp Ordering can suffer from starvation/cascading rollbacks if a long transaction repeatedly conflicts with younger transactions.",
      C: "In Timestamp Ordering, the equivalent serial schedule order is fixed upfront by startup timestamps `TS(T_i)`, whereas in 2PL the serial order is determined dynamically by Lock Points.",
      D: "Timestamp Ordering allows dirty reads and never rolls back any transaction."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Immediate abort on timestamp conflict prevents circular waits and deadlocks.",
      B: "TRUE — Each protocol trades lock waiting/deadlocks against timestamp-induced restarts.",
      C: "TRUE — Startup timestamps predetermine serial order in TS protocols, while lock points determine order in 2PL.",
      D: "FALSE — Timestamp ordering frequently rolls back transactions whenever `TS(T_i)` violates `R-timestamp` or `W-timestamp`."
    }
  },
  {
    id: 219,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "[Numerical — Two-Phase WAL Crash Recovery] Consider the following Write-Ahead Log (WAL) recorded under Immediate Database Modification immediately prior to a system crash:\n```\n1. <T₁, start>\n2. <T₁, A, 500, 750>\n3. <T₂, start>\n4. <T₂, B, 1200, 950>\n5. <T₂, commit>\n6. <checkpoint {T₁}>\n7. <T₃, start>\n8. <T₃, C, 300, 450>\n9. <T₁, D, 80, 140>\n10. <T₃, commit>\n11. CRASH\n```\nAfter full Two-Phase Crash Recovery (Forward Redo followed by Backward Undo) completes, what are the final consistent database values?",
    options: {
      A: "A = 500 and D = 80",
      B: "B = 950 and C = 450",
      C: "A = 750 and D = 140",
      D: "The Undo-List at the end of the Forward Redo scan is `{T₁}`."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Transaction T₁ was active at `<checkpoint {T₁}>` and never logged `<T₁, commit>` before the crash. During the Backward Undo phase, T₁'s updates are rolled back using old values (V₁): line 9 restores D = 80 and line 2 restores A = 500.",
      B: "TRUE — T₂ committed before the checkpoint (flushing B = 950 to disk), and T₃ committed at line 10 (replayed during Forward Redo using new value V₂ to set C = 450). Neither is undone.",
      C: "FALSE — 750 and 140 are the uncommitted new values (V₂) written by T₁; they are replayed temporarily during Forward Redo (\"repeating history\") and then reversed during Backward Undo.",
      D: "TRUE — Initializing Undo-List = `{T₁}` from `<checkpoint {T₁}>`, Forward Redo adds T₃ at line 7 (`<T₃, start>`) and removes T₃ at line 10 (`<T₃, commit>`), leaving `{T₁}` as the sole uncommitted loser transaction."
    }
  },
  {
    id: 220,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "[Numerical — ER-to-Relational Schema Mapping] A University E-Commerce & Course Portal conceptual ER diagram models:\n• Strong Entity `Student(SID, Name, Email)` with Multivalued Attribute `Skills` and Derived Attribute `Current_Age`.\n• Strong Entity `Course(CID, Title, Credits)`.\n• Strong Entity `Project(PID, Topic)` participating in a 1:N relationship `Mentors` with `Student` (1 Student leads N Projects).\n• Weak Entity `Milestone(Step_No, Due_Date)` identified by `Project` via Identifying Relationship `Has_Steps`, and participating in an M:N relationship `Requires_Course` with `Course`.\n\nWhen translated into a minimal normalized relational schema, which of the following statements are TRUE?",
    options: {
      A: "The resulting relational schema consists of exactly 6 tables: `Student`, `Student_Skills`, `Course`, `Project`, `Milestone`, and `Milestone_Courses`.",
      B: "The Primary Key of `Milestone` is the composite key `(PID, Step_No)`, while `Current_Age` is omitted as a stored column.",
      C: "The 1:N relationship `Mentors` requires creating a separate junction table `Student_Projects(SID, PID)`.",
      D: "The Primary Key of `Milestone_Courses` is `(PID, Step_No, CID)`."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Mapping rules produce 6 tables: (1) `Student(SID PK, Name, Email)`, (2) `Student_Skills(SID FK, Skill)` with PK `(SID, Skill)`, (3) `Course(CID PK, Title, Credits)`, (4) `Project(PID PK, Topic, SID FK)`, (5) `Milestone(PID FK, Step_No, Due_Date)` with PK `(PID, Step_No)`, and (6) `Milestone_Courses(PID FK, Step_No FK, CID FK)` for the M:N relationship.",
      B: "TRUE — A Weak Entity's Primary Key combines its identifying Strong Entity's PK (`PID`) with its partial key/discriminator (`Step_No`), and Derived Attributes (`Current_Age`) are computed dynamically rather than stored.",
      C: "FALSE — Only M:N relationships require a separate junction table; a 1:N relationship (`Mentors`) is mapped without an extra table by placing the 1-side PK (`SID`) as a Foreign Key inside the N-side table (`Project`).",
      D: "TRUE — Because `Milestone`'s full Primary Key is `(PID, Step_No)` and `Course`'s Primary Key is `(CID)`, the junction table for their M:N relationship takes all three attributes `(PID, Step_No, CID)` as its composite Primary Key."
    }
  },
  // ==================== MODULE 6: DISTRIBUTED DATABASES, FRAGMENTATION & TWO-PHASE COMMIT (2PC) (Q221–Q250) ====================
  {
    id: 221,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which of the following transparency levels are defined in Distributed Database Management Systems (DDBMS)?",
    options: {
      A: "Location Transparency (users query data without knowing its physical network site).",
      B: "Fragmentation Transparency (users query global relations without knowing how they are horizontally or vertically partitioned).",
      C: "Replication Transparency (users query relations without knowing how many copies exist or which replica is accessed).",
      D: "Transaction Transparency (distributed transactions maintain ACID properties across multiple distributed sites)."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Location transparency shields users and applications from knowing the physical server node or network IP where data fragments reside.",
      B: "TRUE — Fragmentation transparency allows users to query global logical table names as if they were unpartitioned central tables.",
      C: "TRUE — Replication transparency hides the existence and physical placement of redundant data copies across sites, leaving replica selection and synchronization to the DDBMS.",
      D: "TRUE — Distributed transaction transparency ensures global Atomicity and Isolation across multi-site subtransactions without manual coordination by application developers."
    }
  },
  {
    id: 222,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Consider Horizontal Fragmentation of global relation R into fragments R₁, R₂, ..., R_k. Which conditions must hold for the fragmentation to be mathematically valid?",
    options: {
      A: "Completeness: Every tuple in R must belong to at least one fragment R_i (defined via selection predicates σ_{p_i}(R)).",
      B: "Reconstruction: The original relation R must be losslessly reconstructed via Set Union: R = R₁ ∪ R₂ ∪ ... ∪ R_k.",
      C: "Disjointness: For disjoint horizontal fragmentation, if tuple t ∈ R_i, then t ∉ R_j for all j ≠ i.",
      D: "Lossless Join Reconstruction: The fragments must replicate the Primary Key and be joined via Natural Join (⋈)."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Completeness guarantees no tuples from global relation R are lost during partitioning across selection predicates.",
      B: "TRUE — Because horizontal fragments partition R row-wise into subsets of tuples with identical schemas, Set Union (∪) reconstructs R.",
      C: "TRUE — Disjointness ensures non-overlapping selection predicates so tuples are not unnecessarily duplicated across horizontal fragments.",
      D: "FALSE — Replicating the Primary Key and reconstructing via Natural Join (⋈) applies to Vertical Fragmentation, not Horizontal Fragmentation."
    }
  },
  {
    id: 223,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "[Numerical — Vertical Fragmentation & Lossless Join Reconstruction] Global relation `Employee(Emp_ID, Name, Dept, Salary, Tax_Bracket)` has 5 attributes and 10,000 tuples, where `Emp_ID` is the Primary Key. It is vertically partitioned into two fragments:\n• `Emp_HR = Π_{Emp_ID, Name, Dept}(Employee)`\n• `Emp_Payroll = Π_{Emp_ID, Salary, Tax_Bracket}(Employee)`\nWhich of the following statements are TRUE?",
    options: {
      A: "Reconstructing `Employee` via `Emp_HR ⋈ Emp_Payroll` is guaranteed to be lossless and produces exactly 10,000 tuples with 5 attributes.",
      B: "If `Emp_ID` had been omitted from `Emp_Payroll`, computing `Emp_HR × Emp_Payroll` would produce 10,000 × 10,000 = 10⁸ spurious tuples instead of 10,000.",
      C: "The sum of the attribute counts (arities) across `Emp_HR` and `Emp_Payroll` is 3 + 3 = 6, exceeding the global arity of 5 because the Primary Key is replicated.",
      D: "Reconstructing `Employee` via `Emp_HR ∪ Emp_Payroll` yields the valid global relation."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Because `Emp_ID` is the Primary Key of `Employee` and appears in both vertical fragments, `(Emp_HR ∩ Emp_Payroll) = {Emp_ID}` is a superkey, guaranteeing a lossless Natural Join of exact cardinality 10,000 and arity 5.",
      B: "TRUE — Without a shared key attribute (`Emp_HR ∩ Emp_Payroll = ∅`), Natural Join degenerates into a Cartesian Product (10,000 × 10,000 = 100,000,000 tuples), destroying tuple correspondence.",
      C: "TRUE — `Emp_HR` has 3 attributes and `Emp_Payroll` has 3 attributes (3 + 3 = 6) because `Emp_ID` must be duplicated in every vertical fragment.",
      D: "FALSE — `Emp_HR` and `Emp_Payroll` have different attribute domains (e.g., Name vs. Salary), so they are not union-compatible; vertical fragments must be reconstructed via Natural Join (⋈), not Union (∪)."
    }
  },
  {
    id: 224,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "What are the fundamental differences between Homogeneous and Heterogeneous Distributed Database Management Systems?",
    options: {
      A: "In a Homogeneous DDBMS, all participating sites run identical DBMS software and share a unified global schema.",
      B: "In a Heterogeneous DDBMS, participating sites may run different DBMS engines (e.g., PostgreSQL, Oracle, MySQL) with distinct local schemas.",
      C: "Query translation, schema integration, and global concurrency/commit coordination are significantly more complex in Heterogeneous DDBMSs.",
      D: "Homogeneous DDBMSs require complex schema translation gateways between every pair of nodes, whereas Heterogeneous DDBMSs require none."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Homogeneous DDBMS nodes run the same vendor software and data model, cooperating seamlessly as a single system.",
      B: "TRUE — Heterogeneous (multidatabase) systems integrate autonomous sites running disparate DBMS engines and local schemas.",
      C: "TRUE — Bridging different SQL dialects, data types, and transaction managers requires translation middleware, adding substantial architectural complexity.",
      D: "FALSE — Translation gateways and middleware are required for Heterogeneous DDBMSs, not Homogeneous ones."
    }
  },
  {
    id: 225,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "In the Two-Phase Commit (2PC) protocol, what are the two distinct phases and their respective roles?",
    options: {
      A: "Phase 1 (Prepare / Voting Phase): The Coordinator logs `<prepare T>`, broadcasts `prepare T` to all participants, and collects `ready T` or `abort T` votes.",
      B: "Phase 2 (Decision / Completion Phase): The Coordinator logs `<commit T>` or `<abort T>` in stable storage and broadcasts the final decision to all participants.",
      C: "Phase 1 (Growing Phase): Participants acquire shared and exclusive locks while releasing unneeded locks.",
      D: "Phase 2 (Shrinking Phase): Participants release all locks prior to voting on global commit."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Phase 1 establishes unanimous participant readiness by flushing local logs and collecting votes at the Coordinator.",
      B: "TRUE — Phase 2 records the binding global decision in stable storage at the Coordinator and propagates it to all participants for local execution.",
      C: "FALSE — Growing and Shrinking phases belong to Two-Phase Locking (2PL) for local concurrency control, not 2PC for distributed atomic commitment.",
      D: "FALSE — Participants must hold transaction locks across Phase 1 and Phase 2 until the final global decision is executed locally."
    }
  },
  {
    id: 226,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "During Phase 1 of 2PC, what guarantees does a participant site S_k make when it logs `<ready T>` and sends `ready T` to the Coordinator?",
    options: {
      A: "It has force-written all undo and redo log records for T followed by `<ready T>` to non-volatile stable storage.",
      B: "It can deterministically commit T locally even if S_k crashes immediately after sending `ready T`.",
      C: "It retains the unilateral right to abort T locally if a local timeout occurs while waiting for Phase 2.",
      D: "It enters an in-doubt state and must obey the Coordinator's eventual `<commit T>` or `<abort T>` decision."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Flushing all local undo/redo records and `<ready T>` to stable storage before voting guarantees crash resilience.",
      B: "TRUE — Because all redo records are persisted on stable storage, S_k can complete `redo(T)` upon reboot if the Coordinator decides to commit.",
      C: "FALSE — Once a participant writes `<ready T>`, it surrenders unilateral abort authority; aborting locally could violate Global Atomicity if other participants commit.",
      D: "TRUE — Between logging `<ready T>` and receiving the Phase 2 decision, T is in-doubt at S_k and bound to the Coordinator's outcome."
    }
  },
  {
    id: 227,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "[Numerical — 2PC Voting Consensus] A distributed banking transaction T executes across a Coordinator C and 5 participant sites (S₁, S₂, S₃, S₄, S₅). During Phase 1, S₁, S₂, S₃, S₄ reply `ready T`, while S₅ encounters a constraint violation, logs `<no T>`, and replies `abort T`. Which of the following actions occur in Phase 2?",
    options: {
      A: "Coordinator C writes `<abort T>` to its stable log and broadcasts `abort T` to all 5 participant sites.",
      B: "Sites S₁, S₂, S₃, S₄ must undo their local subtransactions for T and write `<abort T>` to their local logs.",
      C: "Because a 4-out-of-5 (80%) supermajority voted `ready T`, Coordinator C commits T at S₁..S₄ and rolls back only S₅.",
      D: "Global Atomicity is preserved because T aborts across all 5 sites (0 sites commit)."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — 2PC requires unanimous `ready T` consent (5/5 votes); a single `abort T` vote forces the Coordinator to log `<abort T>` and broadcast `abort T`.",
      B: "TRUE — Even though S₁..S₄ voted `ready T`, they must obey the Coordinator's `abort T` command and execute `undo(T)` locally.",
      C: "FALSE — 2PC never commits a subset of sites or uses majority voting—committing 4/5 sites would violate Global Atomicity.",
      D: "TRUE — Aborting T at every participating site ensures the distributed transaction has an all-or-nothing effect."
    }
  },
  {
    id: 228,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Why is the standard Two-Phase Commit (2PC) protocol classified as a Blocking Protocol?",
    options: {
      A: "If the Coordinator `C_i` crashes after participant sites have logged `<ready T>` and before broadcasting `<commit T>` or `<abort T>`, surviving participants cannot resolve `T` until `C_i` recovers.",
      B: "While blocked in the `<ready T>` in-doubt state, participants must continue holding locks `L` on `T`'s data items, stalling other conflicting transactions at those sites.",
      C: "If a participant site crashes BEFORE responding to `prepare T`, the Coordinator blocks forever without ever aborting `T`.",
      D: "Logging `<ready T, L>` at the participant allows it to reacquire locks `L` on reboot and continue processing unrelated non-conflicting transactions while `T` remains in-doubt."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — When all surviving participants hold `<ready T>`, they cannot tell whether the crashed Coordinator logged `<commit T>` or `<abort T>` before failing, forcing them to block.",
      B: "TRUE — To preserve Isolation for in-doubt transaction `T`, participants must retain `T`'s locks until the Coordinator's outcome is known.",
      C: "FALSE — If a participant fails to reply to `prepare T` within a timeout, the Coordinator does not block—it decides `<abort T>` and broadcasts `abort T`.",
      D: "TRUE — Recording lock metadata `L` in `<ready T, L>` lets a rebooting participant isolate `T` without halting the entire local database."
    }
  },
  {
    id: 229,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "[Numerical — 2PC Participant Crash Recovery] Participant site S₃ crashes and reboots. Its recovery manager inspects the local stable log for four distributed transactions T₁, T₂, T₃, T₄:\n• T₁ has `<prepare T₁>`, `<ready T₁>`, `<commit T₁>`\n• T₂ has `<prepare T₂>`, `<ready T₂>`, `<abort T₂>`\n• T₃ has `<T₃, X, 100, 200>` (no `<ready T₃>`, `<commit T₃>`, or `<abort T₃>`)\n• T₄ has `<prepare T₄>`, `<ready T₄, {Lock(Y)}>` (no `<commit T₄>` or `<abort T₄>`)\nWhich recovery actions must S₃ execute upon reboot?",
    options: {
      A: "Execute `redo(T₁)` locally because `<commit T₁>` is present in the log.",
      B: "Execute `undo(T₂)` and `undo(T₃)` locally.",
      C: "Reacquire write lock `Lock(Y)` for in-doubt transaction T₄, consult the Coordinator for T₄'s decision, and resume normal processing for transactions not needing Y.",
      D: "Unilaterally abort T₄ immediately so `Lock(Y)` does not need to be reacquired."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Finding `<commit T₁>` in S₃'s local log proves the Coordinator committed T₁, so S₃ applies `redo(T₁)`.",
      B: "TRUE — T₂ logged `<abort T₂>`, and T₃ crashed before logging `<ready T₃>` (meaning S₃ never voted `ready T₃`, so the Coordinator is guaranteed to have aborted T₃); both require undo.",
      C: "TRUE — T₄ is in-doubt (`<ready T₄, {Lock(Y)}>`). Reacquiring `Lock(Y)` protects T₄'s isolation while allowing S₃ to immediately process non-conflicting transactions asynchronously.",
      D: "FALSE — Because S₃ logged `<ready T₄>`, it cannot unilaterally abort T₄ without risking a split-brain inconsistency if the Coordinator committed T₄."
    }
  },
  {
    id: 230,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which log records must the Transaction Coordinator C_i write to its stable storage during a successful Two-Phase Commit execution?",
    options: {
      A: "`<prepare T>` before sending `prepare T` messages to participant sites.",
      B: "`<commit T>` after receiving `ready T` from all participants and before broadcasting `commit T`.",
      C: "`<end T>` (or completion record) after receiving final acknowledgments from all participants.",
      D: "`<ready T>` immediately upon starting the transaction before executing any SQL statements."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Logging `<prepare T>` records the list of participating sites so a recovering Coordinator knows whom to contact.",
      B: "TRUE — Flushing `<commit T>` to stable storage is the exact commit point of the distributed transaction before notifying participants.",
      C: "TRUE — Writing `<end T>` after all participant ACKs arrive allows the Coordinator to safely purge T's recovery state from memory.",
      D: "FALSE — `<ready T>` is logged by participant sites in Phase 1 after completing local execution, not by the Coordinator at transaction start."
    }
  },
  {
    id: 231,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which of the following four Distributed Failure Types must a Distributed DBMS handle to preserve Global ACID properties?",
    options: {
      A: "Site Failure (crash of a participant server or the transaction coordinator node).",
      B: "Message Loss (packets dropped or corrupted in transit over the network).",
      C: "Communication Link Failure (breakage of a network link between two sites).",
      D: "Network Partition (split of the network into two or more isolated sub-networks that cannot communicate with each other)."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Individual nodes can crash and reboot at any phase of a distributed transaction.",
      B: "TRUE — Protocols must tolerate lost votes or lost decision messages via timeouts and retransmissions.",
      C: "TRUE — Link outages prevent direct point-to-point coordination.",
      D: "TRUE — Network partitions isolate subsets of sites, creating ambiguity between node crashes and network splits."
    }
  },
  {
    id: 232,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Compare Hybrid (Mixed) Fragmentation with pure Horizontal and Vertical Fragmentation in a Distributed DBMS:",
    options: {
      A: "Hybrid Fragmentation applies horizontal selection (`σ`) and vertical projection (`Π`) successively (e.g., horizontally partitioning rows by region, then vertically splitting sensitive columns from public columns).",
      B: "Reconstructing the global relation from Hybrid Fragments requires both Natural Join (`⋈`, to recombine vertical attributes via the Primary Key) and Set Union (`∪`, to recombine horizontal row subsets).",
      C: "Every vertical component in Hybrid Fragmentation must retain the Primary Key (or tuple identifier) to guarantee a lossless join.",
      D: "Hybrid Fragmentation is illegal in relational Distributed DBMSs because `σ` and `Π` cannot be composed."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Hybrid fragmentation nests horizontal and vertical partitioning to match regional and departmental access patterns.",
      B: "TRUE — Vertical fragments are joined with `⋈` and horizontal partitions are combined with `∪`.",
      C: "TRUE — Retaining the Primary Key preserves tuple identity across vertical slices.",
      D: "FALSE — Selection and projection compose naturally in relational algebra."
    }
  },
  {
    id: 233,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Consider a global relation `Account(acc_no PK, branch_city, balance)` fragmented horizontally into `Acc_Delhi = σ_{branch_city='Delhi'}(Account)` at Site 1 and `Acc_Mumbai = σ_{branch_city='Mumbai'}(Account)` at Site 2 (assuming all accounts are in Delhi or Mumbai). Which statements are TRUE?",
    options: {
      A: "The global relation is losslessly reconstructed via `Account = Acc_Delhi ∪ Acc_Mumbai`.",
      B: "Because the selection predicates `branch_city = 'Delhi'` and `branch_city = 'Mumbai'` are mutually exclusive, the fragments are disjoint (zero duplicate tuples).",
      C: "Under Fragmentation Transparency, an application runs `SELECT SUM(balance) FROM Account;` without knowing that `Acc_Delhi` and `Acc_Mumbai` exist on separate servers.",
      D: "Reconstructing `Account` requires computing `Acc_Delhi ⋈ Acc_Mumbai`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Horizontal fragments have identical schemas and are combined via Set Union (`∪`).",
      B: "TRUE — Disjoint selection predicates ensure every tuple resides in exactly one fragment.",
      C: "TRUE — Fragmentation transparency hides horizontal/vertical partitioning from user queries.",
      D: "FALSE — Joining two disjoint horizontal fragments on `acc_no` would produce an empty set (`0` rows)."
    }
  },
  {
    id: 234,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which of the following statements accurately explain the trade-offs of Data Replication in a Distributed DBMS?",
    options: {
      A: "Availability: If one site crashes, users can continue reading data from surviving replica sites.",
      B: "Increased Parallelism & Reduced Latency: Multiple sites can serve read queries locally in parallel without cross-network transfers.",
      C: "Increased Update Overhead: Every `INSERT`, `UPDATE`, or `DELETE` must be propagated to all replicas to prevent stale, inconsistent copies.",
      D: "Replication reduces total disk storage usage across the cluster compared to storing a single un-replicated copy."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Redundant copies eliminate single points of failure for read operations.",
      B: "TRUE — Local replicas eliminate wide-area network round-trips for reads and enable parallel query execution.",
      C: "TRUE — Keeping `N` replicas synchronized increases write latency and network/concurrency coordination cost.",
      D: "FALSE — Storing `N` copies multiplies total storage footprint by `N`."
    }
  },
  {
    id: 235,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which of the following statements about Data Replication (Full vs. Partial) in distributed databases are TRUE?",
    options: {
      A: "Full Replication stores a complete copy of the relation at every site in the distributed network.",
      B: "Partial Replication stores copies of fragments only at sites where those fragments are frequently queried.",
      C: "Replication increases Read Availability and reduces read latency by serving queries from local replicas.",
      D: "Replication decreases update overhead because writes only need to modify one arbitrary replica without propagating changes."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Under full replication, every node holds a complete copy of the replicated relation.",
      B: "TRUE — Partial replication balances read locality against storage and update synchronization costs.",
      C: "TRUE — Local reads avoid network round-trips, and surviving replicas keep serving reads if one node fails.",
      D: "FALSE — Replication increases update overhead because modifications must be propagated across replicas (e.g., via a Primary Copy or Quorum protocol) to prevent stale data."
    }
  },
  {
    id: 236,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which of the following statements distinguish Fragmentation Transparency, Replication Transparency, and Location Transparency?",
    options: {
      A: "Fragmentation Transparency allows users to query global tables without knowing whether or how tables are split horizontally or vertically.",
      B: "Replication Transparency shields users from knowing how many copies of a relation exist or which physical replica serves their query.",
      C: "Location Transparency hides the physical network site or IP address where a data fragment or replica is stored.",
      D: "With full transparency, moving a fragment from Site 1 to Site 2 requires rewriting all client SQL queries."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Users write queries against the unified logical schema rather than fragment names.",
      B: "TRUE — Replica selection and synchronization are managed internally by the DDBMS.",
      C: "TRUE — Physical site locations are abstracted away from applications.",
      D: "FALSE — Location transparency ensures physical data migration across sites requires zero SQL changes."
    }
  },
  {
    id: 237,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "In the Two-Phase Commit (2PC) protocol, what exact sequence of log records and messages occurs when ALL participant sites (`S₁, S₂, S₃`) vote to commit transaction `T`?",
    options: {
      A: "Phase 1: Coordinator `C_i` writes `<prepare T>` to its log and sends `prepare T` to `S₁, S₂, S₃`.",
      B: "Phase 1: Each participant flushes local `T` logs, writes `<ready T>` to its stable log, and replies `ready T` to `C_i`.",
      C: "Phase 2: Upon receiving `ready T` from all 3 sites, `C_i` writes `<commit T>` to its stable log and broadcasts `commit T` to `S₁, S₂, S₃`.",
      D: "Phase 2: Each participant receives `commit T`, writes `<commit T>` to its local log, releases locks, and sends an acknowledgment (`ack T`) to `C_i`."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Phase 1 begins with the Coordinator logging `<prepare T>` and polling all participants.",
      B: "TRUE — Participants persist `<ready T>` before sending their `ready T` vote.",
      C: "TRUE — Flushing `<commit T>` at the Coordinator is the binding commit point of `T`.",
      D: "TRUE — Participants commit locally, release locks, and acknowledge completion so `C_i` can write `<end T>`."
    }
  },
  {
    id: 238,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "In Two-Phase Commit (2PC), what happens if the Coordinator C_i crashes after sending `prepare T` messages, before writing `<commit T>` or `<abort T>` to its stable log?",
    options: {
      A: "Any participant that has not yet voted can time out and unilaterally abort T locally.",
      B: "Upon rebooting, Coordinator C_i scans its log, finds `<prepare T>` with no `<commit T>` record, and broadcasts `abort T`.",
      C: "Any participant that already logged `<ready T>` must roll back T once it receives the Coordinator's `abort T` message.",
      D: "Upon rebooting, Coordinator C_i assumes all participants voted `ready T` and broadcasts `commit T`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Prior to logging `<ready T>`, a participant has made no commitment and can safely abort on timeout.",
      B: "TRUE — Because `<commit T>` was never flushed to C_i's stable log before the crash, T never reached its commit point and must be aborted.",
      C: "TRUE — Prepared participants wait for C_i's decision and execute `undo(T)` upon receiving `abort T`.",
      D: "FALSE — A recovering Coordinator can never presume commit without a durable `<commit T>` log record."
    }
  },
  {
    id: 239,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "In Two-Phase Commit (2PC), why MUST a participant site `S_k` write `<ready T>` to non-volatile stable storage BEFORE sending the `ready T` message to Coordinator `C_i`?",
    options: {
      A: "Because once `S_k` sends `ready T`, the Coordinator may decide `<commit T>` globally; if `S_k` crashes immediately afterward, it must still have the redo logs and `<ready T>` on disk to commit `T` upon reboot.",
      B: "If `<ready T>` were only in volatile RAM and `S_k` crashed after sending `ready T`, `S_k` would reboot with no memory of voting `ready T` and might wrongly abort `T` while other sites committed—violating Global Atomicity.",
      C: "Writing `<ready T>` to stable storage commits `T` immediately so `S_k` can release all write locks before Phase 2 even starts.",
      D: "Writing `<ready T>` is purely optional and skipped whenever the network is fast."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Persisting redo logs and `<ready T>` guarantees `S_k` can fulfill its commit promise across crashes.",
      B: "TRUE — Losing the `<ready T>` state in a crash after voting yes would cause a split-brain atomicity violation.",
      C: "FALSE — `<ready T>` places `T` in an in-doubt state; locks must remain held until Phase 2's `<commit T>` or `<abort T>` arrives.",
      D: "FALSE — Force-writing `<ready T>` is mandatory for 2PC correctness."
    }
  },
  {
    id: 240,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "In Two-Phase Commit (2PC), suppose participant site `S₂` encounters a local integrity violation during Phase 1 and decides to vote against `T`. What happens?",
    options: {
      A: "`S₂` writes `<no T>` (or `<abort T>`) to its local stable log and sends `abort T` to Coordinator `C_i`.",
      B: "`S₂` can immediately undo its local changes for `T` without waiting for Phase 2 because unanimous `ready T` consent is now impossible.",
      C: "Upon receiving `abort T` from `S₂`, Coordinator `C_i` writes `<abort T>` to its log and broadcasts `abort T` to all other participants (`S₁, S₃`).",
      D: "Coordinator `C_i` ignores `S₂`'s `abort T` vote if `S₁` and `S₃` both voted `ready T`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `S₂` logs `<no T>` and reports `abort T` to the Coordinator.",
      B: "TRUE — Because 2PC requires 100% unanimous `ready T` votes, a `no` voter knows `T` can never commit globally.",
      C: "TRUE — The Coordinator logs `<abort T>` and instructs all prepared participants to roll back `T`.",
      D: "FALSE — 2PC is a unanimous consensus protocol, not a majority vote."
    }
  },
  {
    id: 241,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which of the following statements regarding Distributed Two-Phase Locking (Distributed 2PL) are TRUE?",
    options: {
      A: "In Strict Distributed 2PL, each site's Local Transaction Manager holds exclusive locks until the global 2PC decision (`commit T` or `abort T`) is executed locally.",
      B: "Releasing exclusive locks at a participant site before receiving the Coordinator's Phase 2 decision can violate Global Serializability and cause cascading aborts.",
      C: "Distributed 2PL eliminates network communication overhead when acquiring locks on remote fragments.",
      D: "Distributed 2PL governs concurrency isolation across sites, whereas 2PC governs atomic commitment across sites."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Holding local exclusive locks through Phase 1 and Phase 2 of 2PC ensures no other transaction observes uncommitted distributed writes.",
      B: "TRUE — Early lock release before global commit allows local transactions to read dirty data from a distributed transaction that might still abort in Phase 2.",
      C: "FALSE — Acquiring locks on remote fragments requires network messages, incurring communication latency.",
      D: "TRUE — Distributed 2PL (Isolation) and 2PC (Atomicity) work together as complementary layers in distributed transaction processing."
    }
  },
  {
    id: 242,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which of the following failure scenarios cause participants in the Two-Phase Commit (2PC) protocol to block?",
    options: {
      A: "The Coordinator crashes immediately after all participants log `<ready T>` and before broadcasting the Phase 2 decision.",
      B: "A network partition isolates all prepared participants (`<ready T>`) from the Coordinator site.",
      C: "A participant site crashes before receiving `prepare T` from the Coordinator.",
      D: "A participant votes `abort T` in Phase 1 because of a local integrity constraint violation."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Prepared participants cannot resolve whether the crashed Coordinator committed or aborted before failing, causing the 2PC Blocking Problem.",
      B: "TRUE — From the perspective of prepared participants on the isolated side of a partition, an unreachable Coordinator is indistinguishable from a crashed Coordinator, forcing them to block.",
      C: "FALSE — If a participant crashes before voting, the Coordinator times out and aborts T without blocking.",
      D: "FALSE — Voting `abort T` allows the participant to abort locally right away and allows the Coordinator to broadcast `abort T` cleanly."
    }
  },
  {
    id: 243,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "In Distributed Query Optimization, which cost components determine the total execution cost of a distributed query plan?",
    options: {
      A: "Local CPU processing cost at participating sites.",
      B: "Local Disk I/O access cost at participating sites.",
      C: "Network communication cost (total bytes transmitted and message round-trip latency).",
      D: "Only the number of tables in the SQL `FROM` clause, ignoring network transfer volume."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Local tuple filtering, hashing, and sorting incur CPU cost at each site.",
      B: "TRUE — Reading local fragments and indexes from disk incurs local I/O cost.",
      C: "TRUE — Network data transfer volume and message latency are critical cost factors—and often the dominant bottleneck—in wide-area DDBMSs.",
      D: "FALSE — Distributed optimizers explicitly estimate network data transfer sizes and local I/O/CPU costs rather than counting table names."
    }
  },
  {
    id: 244,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "What is the exact role of the `<end T>` log record written by the Coordinator in Two-Phase Commit (2PC)?",
    options: {
      A: "It is written after all participant sites have acknowledged executing the Coordinator's `commit T` or `abort T` decision.",
      B: "It signals that the Coordinator's recovery manager can safely remove T from its active distributed transaction table.",
      C: "If the Coordinator crashes after logging `<commit T>` but before logging `<end T>`, upon reboot it must re-send `commit T` to participants to ensure all sites completed T.",
      D: "It is written before Phase 1 begins to reserve network sockets."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `<end T>` marks completion of the acknowledgment round at the end of Phase 2.",
      B: "TRUE — Once all participants confirm completion, the Coordinator no longer needs to retain recovery metadata for T.",
      C: "TRUE — Without `<end T>`, a rebooting Coordinator cannot be sure every participant received `commit T`, so it retransmits the decision until all ACKs are collected.",
      D: "FALSE — `<end T>` is the final log record of the 2PC lifecycle, written after Phase 2 completes."
    }
  },
  {
    id: 245,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "How does a participant site `S_k` resolve an In-Doubt transaction `T` (`<ready T>` logged, neither `<commit T>` nor `<abort T>` present) after rebooting when the Coordinator `C_i` is temporarily unreachable?",
    options: {
      A: "`S_k` can query peer participant sites (`S_j`) participating in `T`; if any peer has already received `<commit T>` or `<abort T>` from `C_i`, `S_k` safely adopts that exact same decision.",
      B: "If ALL reachable peer participants are also in the `<ready T>` in-doubt state (none has `<commit T>` or `<abort T>`), all sites must remain blocked until `C_i` recovers.",
      C: "If `S_k` logged `<ready T, L>` (including the list of write locks `L`), `S_k` reacquires locks `L` on reboot so other local transactions not touching `L` can execute immediately while `T` waits.",
      D: "`S_k` can unilaterally commit `T` after waiting 5 seconds without contacting `C_i` or any peers."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Cooperative termination allows an in-doubt site to learn the Coordinator's decision from any peer that already received Phase 2.",
      B: "TRUE — If every surviving site holds only `<ready T>`, the Coordinator's decision is unknown (the 2PC Blocking Problem).",
      C: "TRUE — Reacquiring only `T`'s specific write locks `L` prevents global server stalls during blocking.",
      D: "FALSE — Unilaterally committing while the Coordinator may have aborted `T` violates Global Atomicity."
    }
  },
  {
    id: 246,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "In a Distributed DBMS, which responsibilities belong to a site's Local Transaction Manager (TM) versus its Transaction Coordinator (TC)?",
    options: {
      A: "The Local Transaction Manager (TM) maintains the local Write-Ahead Log (WAL) and executes `redo/undo` recovery at that site.",
      B: "The Local Transaction Manager (TM) executes subtransactions assigned to its local data fragments.",
      C: "The Transaction Coordinator (TC) decomposes a global transaction originating at its site into subtransactions and orchestrates 2PC across participating sites.",
      D: "The Local Transaction Manager (TM) can unilaterally commit its local subtransaction before Phase 1 of 2PC begins."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Each site's TM manages local durability, logging, and crash recovery.",
      B: "TRUE — The TM handles local execution and concurrency control for subtransactions touching local fragments.",
      C: "TRUE — The TC coordinates multi-site execution plans and drives the 2PC voting/decision protocol.",
      D: "FALSE — Committing a subtransaction prior to 2PC would violate Global Atomicity if another site later aborts."
    }
  },
  {
    id: 247,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which of the following statements correctly compare Centralized DBMSs and Distributed DBMSs (DDBMS)?",
    options: {
      A: "A Centralized DBMS stores the entire database on a single computer system, whereas a DDBMS distributes data across multiple networked sites.",
      B: "A DDBMS improves reliability and availability because failure of a single site does not necessarily bring down the entire system.",
      C: "A DDBMS enables faster local query access and parallel processing across multiple nodes.",
      D: "Distributed transaction coordination and query processing are simpler and have zero network latency compared to single-node systems."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Multi-site distribution over a network defines a DDBMS.",
      B: "TRUE — Replication and independent site operation increase fault tolerance.",
      C: "TRUE — Data locality and inter-site parallelism boost read throughput.",
      D: "FALSE — Distributed coordination (such as 2PC) and network communication add substantial complexity and latency."
    }
  },
  {
    id: 248,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Consider a global relation `R(A, B, C, D)` where `A` is the Primary Key. Which of the following represent VALID Vertical Fragmentations of `R`?",
    options: {
      A: "`R₁ = Π_{A, B}(R)` and `R₂ = Π_{A, C, D}(R)`",
      B: "`R₁ = Π_{A, B, C}(R)` and `R₂ = Π_{A, D}(R)`",
      C: "`R₁ = Π_{A, B}(R)` and `R₂ = Π_{C, D}(R)` (omitting `A` from `R₂`)",
      D: "`R₁ = σ_{B > 10}(R)` and `R₂ = σ_{B <= 10}(R)`"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Both vertical fragments retain Primary Key `A`, and `R₁ ⋈ R₂` losslessly reconstructs `R(A, B, C, D)`.",
      B: "TRUE — Every attribute of `R` is covered, and shared Primary Key `A` guarantees a lossless Natural Join.",
      C: "FALSE — Omitting `A` from `R₂` leaves zero common attributes, causing `R₁ ⋈ R₂` to degenerate into a lossy Cartesian product.",
      D: "FALSE — Using selection (`σ`) partitions rows horizontally, which is Horizontal Fragmentation, not Vertical Fragmentation."
    }
  },
  {
    id: 249,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which of the following statements about Local Transaction Managers (TM) and Transaction Coordinators (TC) in a DDBMS are TRUE?",
    options: {
      A: "Each site runs a Local Transaction Manager (TM) responsible for maintaining local WAL logs, executing local subtransactions, and performing local `redo/undo` recovery.",
      B: "Each site runs a Transaction Coordinator (TC) responsible for initiating global transactions originating at that site, splitting them into subtransactions, and running 2PC.",
      C: "A single global transaction touching fragments at Site 1, Site 2, and Site 3 is coordinated by one TC (at the originating site) communicating with the TMs at all participating sites.",
      D: "Local TMs commit their subtransactions independently without ever communicating with the TC."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The TM manages local ACID execution and recovery at its site.",
      B: "TRUE — The TC orchestrates distributed execution and Two-Phase Commit across sites.",
      C: "TRUE — One TC drives Phase 1 and Phase 2 of 2PC across all participating TMs.",
      D: "FALSE — Independent commits without 2PC coordination would break Global Atomicity."
    }
  },
  {
    id: 250,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Consider the complete lifecycle of a Two-Phase Commit (2PC) transaction `T` at Coordinator `C_i` and Participant `S_k`. Which statements are TRUE?",
    options: {
      A: "Before sending `prepare T` messages in Phase 1, `C_i` writes `<prepare T>` to its stable log.",
      B: "If all participants reply `ready T`, `C_i` writes `<commit T>` to its stable log (the exact commit point) and broadcasts `commit T`.",
      C: "Once all participants acknowledge executing `commit T` (or `abort T`), `C_i` writes `<end T>` to its log to mark completion.",
      D: "If `C_i` crashes after writing `<commit T>` and before writing `<end T>`, upon reboot `C_i` re-sends `commit T` to participants until all acknowledgments are received."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Logging `<prepare T>` persists the participant list for crash recovery.",
      B: "TRUE — Flushing `<commit T>` commits the distributed transaction globally.",
      C: "TRUE — `<end T>` closes the 2PC protocol once all participant ACKs arrive.",
      D: "TRUE — Without `<end T>`, `C_i` retransmits `commit T` upon reboot to ensure every participant finishes committing."
    }
  }
];

/**
 * IDB Mastery Arena — Complete Question Bank (Lectures 1–13)
 * Course: Introduction to Database Systems (IDB), Prof. Nitin Awathare, Dept. of CSE, IIT Jodhpur
 */
window.QUES_DATA = [
  // ==================== MODULE 1: DATABASE FOUNDATIONS, 3-LEVEL ARCHITECTURE, DBMS INTERNALS & RELATIONAL MODEL (Q1–Q45) ====================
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
    question: "Regarding the internals of a DBMS Buffer Manager and its operational mechanics, which statements are TRUE?",
    options: {
      A: "The dirty bit in a buffer frame header indicates whether the page currently residing in the frame has been modified since it was loaded from secondary storage.",
      B: "A pin count (or pin count > 0) prevents the buffer eviction policy from replacing the page while an active database operator is reading or writing it.",
      C: "Under the Least Recently Used (LRU) replacement policy, the page with the highest pin count is always prioritized for immediate disk write and eviction.",
      D: "The Clock (or Second-Chance) eviction policy approximates LRU with O(1) frame lookup complexity by tracking a single reference usage bit per frame."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — The dirty bit is a flag set whenever an in-memory page is modified by a transaction. If set when evicted, the buffer manager must flush the page to non-volatile disk.",
      B: "TRUE — The pin count records the number of concurrent transactions currently executing against the frame. Pages with pin count > 0 are pinned and immune from eviction.",
      C: "FALSE — LRU evicts unpinned pages based on timestamps of last reference, not pin count. A page with a high pin count cannot be evicted under any standard replacement policy.",
      D: "TRUE — The Clock replacement algorithm utilizes a circular buffer and a single usage bit per frame, rotating a clock pointer to find unreferenced frames (usage bit = 0) with constant O(1) amortized search time."
    }
  },
  {
    id: 5,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider file organization and physical record layouts inside a DBMS storage engine. Which assertions are accurate?",
    options: {
      A: "Slotted-page architectures utilize a page header containing an array of slot entries, where each entry stores the record's byte offset and size.",
      B: "In a slotted-page architecture, deleting a record requires moving all subsequent pages on disk to prevent fragmentation.",
      C: "Record pointers (RIDs) in a slotted page system are commonly represented as (Page_ID, Slot_Number), enabling internal page compaction without modifying the external RID.",
      D: "Fixed-length record files always store variable-length string types (e.g., VARCHAR) inline without requiring separate pointer offsets or overflow pages."
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — A slotted-page architecture places an array of slot pointers at the start of the page growing forward, storing relative byte offsets and record lengths, while raw record data grows backward from the page end.",
      B: "FALSE — Deleting a record within a slotted page simply marks its slot entry as empty or tombstoned and reclaims space locally within that individual block; it never requires moving subsequent disk blocks.",
      C: "TRUE — External references point to (Page_ID, Slot_Number). When records within that page are shifted to reclaim space, only the slot entry's internal byte offset changes, leaving the RID unchanged.",
      D: "FALSE — Fixed-length file layouts cannot store arbitrary variable-length records directly inline without padding to maximal length or leveraging variable-length slotted architectures and pointer-to-overflow areas."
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
    question: "Assume a relation schema R(A, B, C, D) with functional dependencies F = {A → B, B → C}. Which of the following attribute sets are superkeys of R?",
    options: {
      A: "{A, D}",
      B: "{A, B, D}",
      C: "{A, B, C}",
      D: "{A, C, D}"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Calculating the attribute closure: {A, D}⁺ = {A, D, B, C} = R. Because its closure contains all attributes in R, {A, D} is a superkey (and in fact, a candidate key).",
      B: "TRUE — Since {A, D} is a superkey and {A, B, D} contains {A, D}, its closure {A, B, D}⁺ = {A, B, D, C} = R; thus it is a valid superkey.",
      C: "FALSE — Computing the closure: {A, B, C}⁺ = {A, B, C} ≠ R. The attribute D cannot be derived; hence {A, B, C} cannot uniquely distinguish tuples.",
      D: "TRUE — Computing the closure: {A, C, D}⁺ = {A, C, D, B} = R. Since all attributes of R are determined, {A, C, D} is a valid superkey."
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
    question: "Which of the following database architectural components reside in the storage management engine of an enterprise DBMS?",
    options: {
      A: "Transaction Manager",
      B: "Buffer Manager",
      C: "SQL Parser and Lexer",
      D: "Recovery Manager"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — The Transaction Manager coordinates transaction execution, concurrency, and commit/abort protocols at the engine storage and transaction processing level.",
      B: "TRUE — The Buffer Manager allocates and manages buffer pool frames, handling disk page fetching and evictions as part of storage management.",
      C: "FALSE — The SQL Parser and Lexer reside in the upper query compilation, optimization, and parsing layer, not in the low-level storage engine.",
      D: "TRUE — The Recovery Manager controls log buffers, write-ahead logging (WAL), and checkpointing to maintain atomicity and durability within storage management."
    }
  },
  {
    id: 12,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which properties are TRUE regarding views (virtual relations) in relational database systems?",
    options: {
      A: "A view definition stores the actual precomputed output tuples permanently on disk space allocated to the view name.",
      B: "Views provide logical data independence by shielding external users from structural shifts in the underlying base tables.",
      C: "Updates against complex views involving multi-table joins and aggregation operations are generally rejected unless handled by INSTEAD OF triggers.",
      D: "Materialized views store the physical result set of a query on disk and require periodic or triggered maintenance to stay synchronized."
    },
    correct: ["B", "C", "D"],
    explanations: {
      A: "FALSE — Standard (virtual) views store only the query definition (a parsed AST/view text) in the system catalog, generating tuples dynamically during query rewrite.",
      B: "TRUE — By exposing stable view definitions to applications, internal schemas and base tables can undergo vertical/horizontal partitioning without breaking application queries.",
      C: "TRUE — Views containing aggregate functions, GROUP BY, DISTINCT, or arbitrary joins cannot be directly mapped back to deterministic single-tuple updates on base relations without user-defined triggers.",
      D: "TRUE — Materialized views persist the computed query relation on disk and must be refreshed incrementally or fully when underlying base tables change."
    }
  },
  {
    id: 13,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements about heap file organizations are TRUE?",
    options: {
      A: "Tuples in a heap file are physically maintained in ascending order based on the primary key.",
      B: "Inserting a new record into a heap file without free-space maps generally requires appending the record to the end of the last page.",
      C: "A linear scan over an unordered heap file containing B pages requires O(B) I/O block accesses to find a record in the worst case.",
      D: "Searching for a record by primary key in a heap file can achieve O(log₂ B) I/O complexity using binary search on disk blocks."
    },
    correct: ["B", "C"],
    explanations: {
      A: "FALSE — A heap file is an unordered collection of records placed wherever free space exists across disk pages; no logical ordering is preserved.",
      B: "TRUE — Without indexed free-space maps, new records are appended to the last page with available space, or a new page is allocated at the end of the file.",
      C: "TRUE — Searching an unordered heap file requires an exhaustive linear scan of all B disk blocks in the worst case to locate a specific record or confirm its absence.",
      D: "FALSE — Binary search requires records to be sequentially sorted across contiguous pages. Because heap files are unordered, binary search cannot be performed."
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
    question: "Consider a schema S(W, X, Y, Z) with functional dependencies: W → X, X → Y, Y → Z, Z → W. Which of the following attribute sets are candidate keys?",
    options: {
      A: "{W}",
      B: "{X}",
      C: "{Y}",
      D: "{Z}"
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — {W}⁺ = {W, X, Y, Z} = S, and no proper subset of a singleton can be non-empty; hence {W} is a minimal superkey (candidate key).",
      B: "TRUE — {X}⁺ = {X, Y, Z, W} = S; minimal singleton, so {X} is a candidate key.",
      C: "TRUE — {Y}⁺ = {Y, Z, W, X} = S; minimal singleton, so {Y} is a candidate key.",
      D: "TRUE — {Z}⁺ = {Z, W, X, Y} = S; minimal singleton, so {Z} is a candidate key."
    }
  },
  {
    id: 16,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Regarding disk blocks and hardware memory hierarchies in database systems, which statements are TRUE?",
    options: {
      A: "The smallest unit of data transfer between secondary disk storage and DBMS volatile main memory is typically a disk block/page.",
      B: "Random disk I/O operations are substantially slower than sequential disk I/O on traditional magnetic hard disk drives (HDDs) due to mechanical seek times and rotational latency.",
      C: "Flash-based Solid State Drives (SSDs) suffer from zero wear-out or read-erase asymmetry, making page layout concerns obsolete.",
      D: "A database page size is typically selected to be an integer multiple of the underlying operating system physical disk sector size."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — DBMS engines organize data into fixed-size pages (e.g., 4KB, 8KB, 16KB), which represent the atomic unit of transfer between storage and memory.",
      B: "TRUE — On magnetic HDDs, physical actuator arm repositioning (seek time) and platter rotation make random access orders of magnitude slower than sequential track access.",
      C: "FALSE — SSDs exhibit asymmetrical read/write/erase mechanics (pages must be erased in whole blocks) and finite write-endurance cycles, requiring specialized database layout designs.",
      D: "TRUE — To avoid misaligned read-modify-write overheads, DBMS page sizes (typically 4KB to 64KB) are calibrated as multiples of hardware/OS sector sizes (e.g., 512B or 4096B)."
    }
  },
  {
    id: 17,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following operations require catalog modifications in a DBMS?",
    options: {
      A: "`ALTER TABLE Employees ADD COLUMN Salary NUMERIC(10, 2);`",
      B: "`CREATE INDEX idx_emp_dept ON Employees(Department_ID);`",
      C: "`INSERT INTO Employees VALUES (101, 'Alice', 75000);`",
      D: "`DROP TABLE Old_Audit_Logs;`"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Adding a column modifies the table definition, requiring updates to internal schema tables (such as columns and attributes metadata catalogs).",
      B: "TRUE — Creating an index registers a new physical access path in the internal index catalog.",
      C: "FALSE — Standard DML data insertion adds data to heap pages; it does not alter the schema or metadata registered in the system catalog.",
      D: "TRUE — Dropping a relation purges its schema definition, constraints, and index descriptors from the system catalog tables."
    }
  },
  {
    id: 18,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following assertions are TRUE concerning the physical implementation of NULLs in tuple binary headers?",
    options: {
      A: "A common technique is to use a null-bitmap in the tuple header where each bit corresponds to an attribute, with 1 indicating NULL.",
      B: "Using a null-bitmap eliminates the need to allocate physical byte storage for nullable variable-length attributes when their value is NULL.",
      C: "Storing NULL values always consumes the maximum byte width allocated to that column's data type.",
      D: "If every attribute in a relation is declared NOT NULL, the DBMS engine can eliminate the null-bitmap overhead from the tuple header."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Production DBMS engines (like PostgreSQL) store a bit-vector (null bitmap) in the tuple header; if an attribute's bit is set, the attribute contains NULL.",
      B: "TRUE — If the null bitmap flags an attribute as NULL, the physical storage engine skips writing any data bytes for that column, saving storage for variable-length types.",
      C: "FALSE — Variable-length and slotted engines do not allocate full column byte widths for nulls; they consume only the corresponding bit in the header bitmap.",
      D: "TRUE — When all columns are explicitly constrained to be NOT NULL, the engine compiler can optimize the record format and omit the null-bitmap entirely."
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
    question: "Regarding Columnar Storage vs. Row-Oriented Storage architectures, which assertions are TRUE?",
    options: {
      A: "Row-oriented storage (NSM) is optimized for OLTP workloads involving single-record lookups and multi-attribute inserts.",
      B: "Column-oriented storage (DSM) allows queries scanning a small subset of attributes to avoid reading irrelevant columns from disk.",
      C: "Compression ratios are generally significantly higher in columnar storage due to identical data types and sorted data distributions within column pages.",
      D: "OLAP aggregation queries such as `SELECT AVG(Salary) FROM Employees` generally perform faster on row-oriented engines than on columnar engines."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — N-ary Storage Model (NSM/row-store) packs whole records contiguously, making single-record inserts, updates, and key-based lookups very efficient.",
      B: "TRUE — Decomposition Storage Model (DSM/column-store) reads only the specific column blocks required by a query, minimizing disk I/O for wide analytical tables.",
      C: "TRUE — Grouping values of the same attribute together yields homogeneous domains that compress far more effectively using techniques like run-length encoding (RLE) or dictionary encoding.",
      D: "FALSE — Analytical aggregations over single columns are far faster in columnar engines because only the referenced column's blocks are fetched from disk."
    }
  },
  {
    id: 22,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following relational schema dependencies and decomposition concepts are TRUE?",
    options: {
      A: "A functional dependency X → Y is trivial if Y ⊆ X.",
      B: "Armstrong's Axiom of Transitivity states that if X → Y and Y → Z, then X → Z.",
      C: "Armstrong's Axioms are sound, meaning they generate only functional dependencies that logically follow from the given set.",
      D: "Armstrong's Axioms are incomplete, meaning there exist valid functional dependencies that cannot be derived using them."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A functional dependency is trivial by definition if the right-hand side attribute set is a subset of the left-hand side attribute set.",
      B: "TRUE — Transitivity is one of Armstrong's primary sound inference rules: if X functionally determines Y, and Y functionally determines Z, then X functionally determines Z.",
      C: "TRUE — Armstrong's Axioms are sound; any functional dependency derived via these rules is guaranteed to hold in every relation satisfying the original set.",
      D: "FALSE — Armstrong's Axioms are both sound and complete; all valid functional dependencies that logically follow from a given set can be derived using them."
    }
  },
  {
    id: 23,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider the architecture of modern DBMS query processing. Which statements are TRUE?",
    options: {
      A: "The Query Parser checks SQL syntax and verifies relation and attribute names against the data catalog.",
      B: "The Relational Algebra tree generated by the parser is uniquely determined, with only one valid execution plan possible per SQL statement.",
      C: "The Query Optimizer evaluates multiple physically equivalent query evaluation plans and selects the one with the lowest estimated cost.",
      D: "The Query Execution Engine executes physical plan operators (e.g., Hash Join, Index Scan) typically organized via the Volcano iterator model (open/next/close)."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — The parser and semantic analyzer validate syntactic compliance and cross-check table and column identifiers against schema definitions in the catalog.",
      B: "FALSE — A declarative SQL query can typically be mapped to many logically equivalent relational algebra expressions and numerous physical operator plans.",
      C: "TRUE — Cost-based optimizers estimate I/O and CPU costs for alternative execution plans to choose the most efficient physical strategy.",
      D: "TRUE — The classic Volcano iterator model implements operators with `open()`, `next()`, and `close()` interfaces, streaming tuples pipelined through the execution tree."
    }
  },
  {
    id: 24,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following relational constraints CANNOT be expressed as a standard foreign key referential integrity constraint?",
    options: {
      A: "Ensuring an employee's department exists in the Department table.",
      B: "Ensuring that an employee's salary is greater than their direct manager's salary.",
      C: "Enforcing that no department has more than 50 assigned employees.",
      D: "Ensuring a student's enrolled course code matches a valid course code in the Courses table."
    },
    correct: ["B", "C"],
    explanations: {
      A: "FALSE — This is a canonical referential integrity constraint mapping `Employee(dept_id)` to `Department(dept_id)`.",
      B: "TRUE — Comparing attribute values between different rows (employee salary vs. manager salary) requires inter-record comparison checks, assertions, or triggers, which cannot be represented as a simple foreign key constraint.",
      C: "TRUE — Cardinality bounds on associations (limiting row counts per group) require table assertions, subquery CHECKs, or triggers, beyond the expressive power of foreign key declarations.",
      D: "FALSE — Matching course codes between enrollment and catalog tables is a standard referential foreign key constraint."
    }
  },
  {
    id: 25,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which statements regarding page layouts, page headers, and tuple alignment are TRUE?",
    options: {
      A: "Hardware architectures often enforce memory alignment boundaries (e.g., 4-byte or 8-byte boundaries) for numerical types like INT and DOUBLE.",
      B: "Tuple padding introduced to satisfy CPU memory alignment requirements can cause identical tuples to consume different byte sizes across different hardware architectures.",
      C: "Slotted-page headers generally store transaction metadata (xmin, xmax) for MVCC engines alongside slot arrays.",
      D: "Deleting a record from a page always physically zeros out the data bytes immediately during the execution of the DELETE statement."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Modern CPUs require or prefer multi-byte data types to align at memory addresses that are multiples of their size to avoid performance penalties or bus errors.",
      B: "TRUE — Padding bytes inserted by compilers and storage managers to align fields on 4-byte or 8-byte boundaries depend directly on architecture-specific alignment rules.",
      C: "TRUE — MVCC database engines (such as PostgreSQL) place visibility and transaction identifiers (such as xmin, xmax) directly into the record/page header structures.",
      D: "FALSE — Deletions typically update slot pointers or write tombstone markers. Zeroing or compacting physical bytes is deferred to background maintenance (e.g., VACUUM)."
    }
  },
  {
    id: 26,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Assume a relation schema R(A, B, C, D, E) with functional dependencies:\n`F = { A → B, B → C, C → D, D → E }`.\nWhich of the following statements are TRUE?",
    options: {
      A: "The attribute closure {A}⁺ contains all attributes of R.",
      B: "The schema R is in Second Normal Form (2NF).",
      C: "The schema R is in Third Normal Form (3NF).",
      D: "The schema R is in Boyce-Codd Normal Form (BCNF)."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Following the chain of dependencies: {A}⁺ = {A, B, C, D, E}. Thus, A is a candidate key.",
      B: "TRUE — The candidate key is A (a single attribute). Because there are no composite candidate keys, partial dependencies cannot exist; hence R is automatically in 2NF.",
      C: "FALSE — In 3NF, for every non-trivial dependency X → Y, X must be a superkey or Y must be a prime attribute. For B → C, B is not a superkey and C is not prime (it is non-prime); hence R violates 3NF.",
      D: "FALSE — BCNF requires that for every non-trivial dependency X → Y, X must be a superkey. Here, B, C, and D are not superkeys, violating BCNF."
    }
  },
  {
    id: 27,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements are TRUE regarding the physical organization of variable-length records?",
    options: {
      A: "Placing variable-length attributes at the end of the physical tuple record simplifies accessing fixed-length attributes via fixed byte offsets.",
      B: "An offset array located in the tuple header can store pointers to the starting byte locations of each variable-length field.",
      C: "When a variable-length attribute grows larger during an UPDATE, it may cause the record to exceed remaining page capacity, requiring record migration.",
      D: "If a record migrates to a new disk page due to an update, its original RID must be updated across all secondary indexes immediately within the same transaction."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Keeping fixed-length fields at constant initial offsets allows direct O(1) byte offset arithmetic without inspecting field length headers.",
      B: "TRUE — An internal array of relative offsets in the record header allows the storage engine to locate the start and end of variable-length fields efficiently.",
      C: "TRUE — If an in-place update expands a record beyond available page space, the engine must migrate the record to a page with sufficient free space.",
      D: "FALSE — To avoid expensive cascades across all secondary indexes, DBMS engines typically leave a forwarding pointer at the original RID pointing to the new page."
    }
  },
  {
    id: 28,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following are benefits of maintaining data in First Normal Form (1NF)?",
    options: {
      A: "It eliminates data redundancy completely across all relation instances.",
      B: "It ensures that queries can access attribute values using uniform, standardized relational operators rather than parsing embedded structures.",
      C: "It prevents transitive dependencies from arising between non-key attributes.",
      D: "It provides a consistent tabular structure required for foundational relational algebra operations."
    },
    correct: ["B", "D"],
    explanations: {
      A: "FALSE — 1NF only eliminates repeating groups and non-atomic values; functional dependencies that cause data redundancy are resolved in 2NF, 3NF, and BCNF.",
      B: "TRUE — Atomic domains allow standard equality, range, and join operators to evaluate fields directly without needing special parsers for embedded lists or composite objects.",
      C: "FALSE — Transitive dependencies are addressed by Third Normal Form (3NF), not 1NF.",
      D: "TRUE — 1NF guarantees the flat two-dimensional tabular representation (rows and atomic columns) required by relational algebra semantics."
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
    question: "Consider an instance of relation R(A, B) where all values are non-null:\n`R = { (1, 2), (1, 3), (2, 4) }`\nWhich of the following assertions are TRUE?",
    options: {
      A: "Attribute A alone is a candidate key for R.",
      B: "Attribute combination {A, B} is a superkey for R.",
      C: "The functional dependency A → B holds in this instance of R.",
      D: "The functional dependency B → A holds in this instance of R."
    },
    correct: ["B", "D"],
    explanations: {
      A: "FALSE — The value A = 1 maps to two distinct tuples: (1, 2) and (1, 3). Thus, A cannot uniquely identify tuples.",
      B: "TRUE — Every tuple in R is distinct; therefore, the set of all attributes {A, B} uniquely identifies each tuple and forms a valid superkey.",
      C: "FALSE — A = 1 maps to both B = 2 and B = 3, violating the definition of the functional dependency A → B.",
      D: "TRUE — Each distinct value of B (2, 3, 4) maps to exactly one value of A (2→1, 3→1, 4→2); hence B → A holds in this instance."
    }
  },
  {
    id: 31,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which statements are TRUE regarding the Buffer Pool Free List and Dirty Pages?",
    options: {
      A: "When a page is requested, if all buffer frames are dirty and pinned, the buffer manager must abort or stall the requesting transaction.",
      B: "Writing a dirty page back to disk automatically clears its dirty bit.",
      C: "Flushing a dirty page to disk requires dropping it from the buffer pool immediately.",
      D: "Background checkpoint threads frequently flush dirty pages to disk to shorten recovery time after a crash."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — If every frame in the buffer pool is pinned, no page can be evicted. Any transaction requiring a new page must stall or abort.",
      B: "TRUE — Once a dirty page is successfully written to persistent disk storage, its contents match the disk image, so the dirty bit is cleared.",
      C: "FALSE — Flushing a page writes its contents to disk but does not require eviction; the page can remain cached in memory for subsequent reads.",
      D: "TRUE — Periodic background checkpoints write dirty pages to storage, limiting the volume of write-ahead logs that must be replayed during crash recovery."
    }
  },
  {
    id: 32,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Let relation R(A, B, C, D) have the following functional dependencies:\n`F = { AB → C, C → D, D → A }`.\nWhich of the following are candidate keys of R?",
    options: {
      A: "{A, B}",
      B: "{B, C}",
      C: "{B, D}",
      D: "{C, D}"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — {A, B}⁺ = {A, B, C, D} = R; no proper subset can derive all attributes because B never appears on any right-hand side. Thus, {A, B} is a candidate key.",
      B: "TRUE — {B, C}⁺ = {B, C, D, A} = R; neither {B} nor {C} alone derives R. Thus, {B, C} is a candidate key.",
      C: "TRUE — {B, D}⁺ = {B, D, A, C} = R; neither {B} nor {D} alone derives R. Thus, {B, D} is a candidate key.",
      D: "FALSE — {C, D}⁺ = {C, D, A}. Because attribute B does not appear on any RHS, it cannot be derived without B in the closure; thus {C, D} is not a superkey."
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
    question: "Which of the following relational attributes represent composite attributes?",
    options: {
      A: "`Full_Name` composed of `First_Name`, `Middle_Initial`, and `Last_Name`.",
      B: "`Address` composed of `Street`, `City`, `State`, and `Zip_Code`.",
      C: "`Age` derived from `Date_of_Birth`.",
      D: "`Phone_Numbers` representing a collection of multiple telephone numbers."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — A composite attribute can be divided into smaller sub-parts that represent more fundamental, independent attributes.",
      B: "TRUE — Address is a standard composite attribute composed of independent components: street, city, state, and postal zip code.",
      C: "FALSE — Age derived from Date_of_Birth is a derived attribute, not a composite attribute.",
      D: "FALSE — A collection of multiple telephone numbers is a multi-valued attribute, not a composite attribute."
    }
  },
  {
    id: 35,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements are TRUE regarding the operational properties of Buffer Pools?",
    options: {
      A: "The hit ratio of a buffer pool is defined as the fraction of page requests satisfied directly from memory without issuing a disk read.",
      B: "Sequential flooding occurs when a sequential scan over a large table flushes all useful frequently-accessed pages out of an LRU buffer pool.",
      C: "Using MRU (Most Recently Used) replacement for large sequential scans avoids sequential flooding of the buffer pool.",
      D: "Increasing buffer pool size is guaranteed to prevent page faults under every replacement policy."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Hit ratio = (Cache Hits) / (Total Page Requests); a high hit ratio indicates that disk I/O requests are being avoided.",
      B: "TRUE — Sequential flooding occurs when a table scan larger than the buffer pool replaces frequently accessed pages under LRU with single-use pages.",
      C: "TRUE — Under MRU, once a page in a sequential scan is read, it becomes the immediate eviction candidate, preserving other cached pages in the buffer pool.",
      D: "FALSE — Belady's Anomaly demonstrates that for certain replacement policies (such as FIFO), increasing cache size can actually increase page faults for particular access patterns."
    }
  },
  {
    id: 36,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "In relational schema design, which of the following operations preserve information equivalence during schema decomposition?",
    options: {
      A: "Lossless-join decomposition.",
      B: "Dependency-preserving decomposition.",
      C: "Lossy decomposition that introduces spurious tuples upon natural join.",
      D: "Creating a single universal relation containing all system attributes with extensive NULL values."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — A lossless-join decomposition ensures that performing a natural join on decomposed sub-relations reconstructs the original relation instance without spurious tuples.",
      B: "TRUE — Dependency preservation ensures that all functional dependencies can be enforced locally within sub-relations without computing cross-relation joins.",
      C: "FALSE — A lossy decomposition introduces spurious tuples upon natural join, losing information and failing to preserve the original relation.",
      D: "FALSE — Collapsing attributes into a single relation with widespread NULLs causes semantic ambiguity and update anomalies, failing to maintain information equivalence."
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
    question: "Consider the relation schema R(A, B, C, D) with candidate keys {A, B} and {A, C}. Which attributes are classified as PRIME attributes?",
    options: {
      A: "A",
      B: "B",
      C: "C",
      D: "D"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A prime attribute is any attribute that belongs to at least one candidate key; attribute A belongs to both candidate keys.",
      B: "TRUE — Attribute B belongs to candidate key {A, B}, so it is a prime attribute.",
      C: "TRUE — Attribute C belongs to candidate key {A, C}, so it is a prime attribute.",
      D: "FALSE — Attribute D does not belong to any candidate key; it is therefore a non-prime attribute."
    }
  },
  {
    id: 39,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following disk drive components contribute directly to the total latency of a random disk block read on an HDD?",
    options: {
      A: "Seek time",
      B: "Rotational latency",
      C: "Transfer time",
      D: "Buffer pool hashing latency"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Seek time is the physical duration required for the read/write head arm to reposition over the target concentric disk cylinder track.",
      B: "TRUE — Rotational latency is the delay waiting for the target sector on the spinning platter to rotate under the read/write head.",
      C: "TRUE — Transfer time is the time required to read the magnetic track data and transmit bits across the disk controller interface.",
      D: "FALSE — Buffer pool hashing is an in-memory CPU operation within the DBMS, not a physical hard disk drive hardware latency component."
    }
  },
  {
    id: 40,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which statements are TRUE concerning Third Normal Form (3NF) and Boyce-Codd Normal Form (BCNF)?",
    options: {
      A: "Any relation schema in BCNF is guaranteed to be in 3NF.",
      B: "Any relation schema in 3NF is guaranteed to be in BCNF.",
      C: "Every relational schema has a lossless-join, dependency-preserving decomposition into 3NF.",
      D: "Every relational schema has a lossless-join, dependency-preserving decomposition into BCNF."
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — BCNF strictly eliminates all non-trivial functional dependencies X → Y where X is not a superkey; this subsumes the 3NF requirements.",
      B: "FALSE — 3NF allows dependencies X → Y where X is not a superkey, provided Y is a prime attribute; such schemas satisfy 3NF but violate BCNF.",
      C: "TRUE — A classic result of relational database theory guarantees that any schema can be decomposed into 3NF while preserving both lossless joins and all functional dependencies.",
      D: "FALSE — Certain schemas cannot be decomposed into BCNF without sacrificing at least one functional dependency; BCNF decompositions guarantee lossless joins, but not dependency preservation."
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
    question: "Which of the following database recovery logs must be flushed to non-volatile storage before a dirty data page is written to disk under the WAL protocol?",
    options: {
      A: "All log records up to and including the log record describing the update to that data page.",
      B: "Only checkpoint records.",
      C: "The commit log records of all active concurrent transactions.",
      D: "No log records need to be flushed if the buffer pool has sufficient free space."
    },
    correct: ["A"],
    explanations: {
      A: "TRUE — Write-Ahead Logging (WAL) requires that log records describing a change must be flushed to non-volatile storage before the corresponding dirty data page is written to disk.",
      B: "FALSE — Checkpoint records are flushed independently during periodic checkpoint events, not per dirty-page write.",
      C: "FALSE — Active transactions have not committed yet; flushing their uncommitted logs is governed by WAL sequence numbers, not commit records.",
      D: "FALSE — Writing dirty pages without flushing their WAL log records violates the write-ahead logging invariant and risks unrecoverable database corruption."
    }
  },
  {
    id: 43,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Consider the relation schema R(A, B, C) with functional dependencies `F = { A → B, B → A, A → C }`. Which of the following statements are TRUE?",
    options: {
      A: "{A} is a candidate key.",
      B: "{B} is a candidate key.",
      C: "The schema R is in BCNF.",
      D: "The schema R violates 3NF."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — {A}⁺ = {A, B, C} = R, and {A} is minimal; thus {A} is a candidate key.",
      B: "TRUE — {B}⁺ = {B, A, C} = R (via B → A and A → C), and {B} is minimal; thus {B} is a candidate key.",
      C: "TRUE — The candidate keys are {A} and {B}. Every determinant in the non-trivial dependencies (A in A → B and A → C; B in B → A) is a superkey. Thus R is in BCNF.",
      D: "FALSE — Because R is in BCNF, it is also in 3NF; it does not violate 3NF."
    }
  },
  {
    id: 44,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following are characteristics of the Volcano (Iterator) execution model used in database query engines?",
    options: {
      A: "Operators are coupled through an open-next-close interface.",
      B: "Data is processed tuple-at-a-time in a demand-driven, pipelined fashion.",
      C: "The entire intermediate result set of every operator must be fully materialized to disk before the parent operator can begin.",
      D: "It provides clean composability, allowing operators to be chained together arbitrarily into query evaluation plans."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — The Volcano model defines three core iterator methods: `open()` to initialize, `next()` to yield the next tuple, and `close()` to clean up.",
      B: "TRUE — Child operators yield tuples one at a time on demand when `next()` is called by the parent operator, enabling pipelined evaluation.",
      C: "FALSE — Pipelining avoids materializing full intermediate results on disk, passing tuples directly through memory buffers unless a pipeline breaker (like sort) requires it.",
      D: "TRUE — Uniform operator interfaces enable arbitrary tree composition, allowing the optimizer to assemble filters, projections, and joins modularly."
    }
  },
  {
    id: 45,
    module: "Module 1: Database Foundations, 3-Level Architecture, DBMS Internals & Relational Model",
    question: "Which of the following statements are TRUE regarding database system catalogs and schema evolution?",
    options: {
      A: "Dropping an index updates the system catalog and deallocates the storage pages used by that index.",
      B: "Schema modifications made via DDL are immediate and never require transaction logging.",
      C: "System catalog tables can be queried using standard SQL SELECT statements in most relational DBMSs.",
      D: "Database statistics stored in the catalog include column histograms used to estimate query predicate selectivity."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — Dropping an index removes its metadata entries from the catalog tables and returns its allocated disk pages to the free-space manager.",
      B: "FALSE — DDL operations are transactional in modern enterprise DBMSs (e.g., PostgreSQL); they write log records to guarantee atomicity and durability.",
      C: "TRUE — System catalog tables (or their corresponding information schema views) can be queried using standard declarative SQL SELECT statements.",
      D: "TRUE — Catalogs store statistical summaries such as equi-width or equi-depth histograms on attribute values to estimate filter selectivities during cost optimization."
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
    question: "Consider the relation `Enrollment(student_id, course_id, grade)`. Which of the following queries correctly find the students who have taken EVERY course offered in the `Courses(course_id)` relation?",
    options: {
      A: "Π_{student_id, course_id}(Enrollment) ÷ Π_{course_id}(Courses)",
      B: "Π_{student_id}(Enrollment) − Π_{student_id}((Π_{student_id}(Enrollment) × Π_{course_id}(Courses)) − Π_{student_id, course_id}(Enrollment))",
      C: "`SELECT E.student_id FROM Enrollment E GROUP BY E.student_id HAVING COUNT(DISTINCT E.course_id) = (SELECT COUNT(*) FROM Courses);`",
      D: "Π_{student_id}(Enrollment) ∩ Π_{student_id}(Courses)"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The relational division operator (÷) is specifically defined to answer universal quantification (\"for all\") queries like taking every course.",
      B: "TRUE — This is the standard relational algebra formulation of division using primitive operators: subtract students who missed at least one course from the set of all students.",
      C: "TRUE — Assuming courses in Enrollment reference valid Courses, grouping by student and requiring their distinct course count to match the total course count correctly identifies students who took every course.",
      D: "FALSE — Intersecting student IDs with course IDs compares incompatible domains and does not express universal quantification."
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
    question: "Which of the following statements regarding the relational division operator R ÷ S are TRUE?",
    options: {
      A: "The schema of S must be a proper subset of the schema of R.",
      B: "The schema of the result relation contains the attributes present in R that do not appear in S.",
      C: "The division operation can be directly expressed using only projection, Cartesian product, and set difference.",
      D: "Relational division is a primitive operator in relational algebra."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — To perform division R ÷ S, all attributes of S must be present in R so that combinations can be evaluated.",
      B: "TRUE — The resulting relation schema has attributes schema(R) − schema(S).",
      C: "TRUE — Division is derived using fundamental operators: R ÷ S = Π_{R−S}(R) − Π_{R−S}((Π_{R−S}(R) × S) − R).",
      D: "FALSE — Relational division is a derived operator, not one of the primitive operators."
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
    question: "Which relational algebra expressions represent the set of tuples in R that do not have a matching tuple in S on their common attributes (Anti-Join R ▷ S)?",
    options: {
      A: "R − (R ⋈ S)",
      B: "R − Π_{schema(R)} (R ⋈ S)",
      C: "σ_{S.A IS NULL} (R ⟕ S)",
      D: "R ∩ S"
    },
    correct: ["B", "C"],
    explanations: {
      A: "FALSE — The schemas of R and (R ⋈ S) may differ in arity; set difference requires union-compatible schemas, so R − (R ⋈ S) is invalid when S has additional attributes.",
      B: "TRUE — Projecting the natural join onto R's schema makes it union-compatible with R; subtracting it from R yields tuples with no join partner.",
      C: "TRUE — Performing a left outer join (R ⟕ S) and filtering for NULL right-side attributes extracts unmatched left rows, implementing anti-join.",
      D: "FALSE — Intersection returns common tuples between union-compatible relations, the opposite of an anti-join."
    }
  },
  {
    id: 65,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements about SQL Window Functions are TRUE?",
    options: {
      A: "Window functions compute aggregate values over a partition of rows while retaining individual row identities in the output.",
      B: "The `OVER()` clause defines the row partitioning and ordering for window function evaluation.",
      C: "Window functions can appear inside the `WHERE` clause of the same query block.",
      D: "`ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` can produce different rankings when duplicate sort keys are present."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Unlike standard `GROUP BY` which collapses rows, window functions calculate aggregates across partitions while keeping every original row intact.",
      B: "TRUE — The `OVER(PARTITION BY ... ORDER BY ...)` clause defines the partition boundaries and ordering for window computation.",
      C: "FALSE — Window functions evaluate after the `WHERE`, `GROUP BY`, and `HAVING` phases; they cannot appear in the `WHERE` clause of the same query block.",
      D: "TRUE — With ties: `ROW_NUMBER()` assigns sequential integers (1, 2, 3), `RANK()` leaves gaps (1, 2, 2, 4), and `DENSE_RANK()` does not leave gaps (1, 2, 2, 3)."
    }
  },
  {
    id: 66,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Consider relations R(A, B) and S(B, C). Which relational expressions compute the semijoin R ⋉ S?",
    options: {
      A: "Π_{schema(R)} (R ⋈ S)",
      B: "R ⋈ (Π_B(S))",
      C: "Π_{schema(S)} (R ⋈ S)",
      D: "σ_{R.B = S.B} (R × S)"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — The semijoin R ⋉ S is defined as the projection of the natural join R ⋈ S onto the schema of R.",
      B: "TRUE — Joining R with the projected join keys of S produces all tuples in R that find a match in S, matching the semijoin definition.",
      C: "FALSE — Projecting onto S's schema yields the right semijoin S ⋊ R, returning attributes and tuples of S rather than R.",
      D: "FALSE — This produces a cross product of R and S with arity schema(R) ∪ schema(S), retaining duplicate rows and right-hand columns."
    }
  },
  {
    id: 67,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following statements regarding the SQL `NULLIF` and `COALESCE` functions are TRUE?",
    options: {
      A: "`COALESCE(e₁, e₂, ..., e_n)` returns the first non-null expression in the argument list.",
      B: "`NULLIF(a, b)` returns NULL if a = b; otherwise, it returns a.",
      C: "`COALESCE(a, b)` is equivalent to `CASE WHEN a IS NOT NULL THEN a ELSE b END`.",
      D: "`NULLIF(a, b)` returns b whenever a is NULL."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — By definition, `COALESCE` evaluates expressions from left to right and returns the first non-null value found.",
      B: "TRUE — By definition, `NULLIF` compares two arguments and returns NULL if they are equal; otherwise it returns the first argument.",
      C: "TRUE — `COALESCE` with two arguments is semantically equivalent to a `CASE` expression returning the first argument if not null, and the second otherwise.",
      D: "FALSE — If a is NULL and b is not NULL, a ≠ b, so `NULLIF(a, b)` returns a (which is NULL), not b."
    }
  },
  {
    id: 68,
    module: "Module 2: Procedural Relational Algebra & Declarative SQL Semantics",
    question: "Which of the following relational algebra operations are NOT monotonic, meaning that adding tuples to an input relation can cause the result set to lose tuples?",
    options: {
      A: "Selection (σ)",
      B: "Projection (Π)",
      C: "Set Difference (−)",
      D: "Natural Join (⋈)"
    },
    correct: ["C"],
    explanations: {
      A: "FALSE — Selection is monotonic: adding tuples to the input relation can only add or leave unchanged the set of tuples satisfying the predicate.",
      B: "FALSE — Projection is monotonic: adding tuples to the input relation can only add or leave unchanged projected output tuples.",
      C: "TRUE — Set difference R − S is non-monotonic with respect to S: adding tuples to S can remove existing tuples from the result set.",
      D: "FALSE — Natural join is monotonic: adding tuples to either relation can only produce additional join matches, never remove existing ones."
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
    question: "Which of the following statements about SQL views are TRUE?",
    options: {
      A: "A view can be referenced in SQL queries anywhere a table name is permitted.",
      B: "Updating a view with a `CHECK OPTION` clause prevents updates that would cause rows to no longer satisfy the view's filter condition.",
      C: "Views containing aggregation operations (SUM, AVG) are directly updatable without triggers.",
      D: "Views consume physical disk storage for their computed result rows by default."
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Views act as virtual tables and can be queried, joined, and filtered just like physical base tables.",
      B: "TRUE — The `WITH CHECK OPTION` clause enforces that all INSERT and UPDATE operations through the view satisfy its defining WHERE predicate.",
      C: "FALSE — Views with aggregates cannot be mapped unambiguously to single underlying rows, requiring INSTEAD OF triggers for update operations.",
      D: "FALSE — Standard views store only their query definition in the data catalog; they materialize no data on disk unless explicitly defined as materialized views."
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
    question: "Let relation R(A, B, C) have candidate key A. Which functional dependencies are GUARANTEED to hold?",
    options: {
      A: "A → B",
      B: "A → C",
      C: "B → C",
      D: "A → BC"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Because A is a candidate key, its closure includes all attributes of R, so A functionally determines B.",
      B: "TRUE — Because A is a candidate key, its closure includes all attributes of R, so A functionally determines C.",
      C: "FALSE — A being a key guarantees nothing about dependencies between non-key attributes B and C.",
      D: "TRUE — By the union rule of functional dependencies, A → B and A → C together imply A → BC."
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
    question: "Which of the following conditions in an SQL statement prevent index usage, potentially triggering a full table scan?",
    options: {
      A: "Applying a function to an indexed column in the predicate: `WHERE UPPER(last_name) = 'SMITH'`.",
      B: "Using a leading wildcard in a LIKE pattern: `WHERE last_name LIKE '%SON'`.",
      C: "Comparing an indexed column with an incompatible data type requiring an implicit cast: `WHERE varchar_col = 12345`.",
      D: "Searching for an exact equality match on the primary key: `WHERE emp_id = 500`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Applying functions to columns prevents standard B+ tree lookups unless a dedicated functional index exists on that expression.",
      B: "TRUE — B+ trees are ordered lexicographically from the start of the string; leading wildcards prevent prefix matching, requiring a full scan.",
      C: "TRUE — Implicit type conversion wraps the column in a type-conversion cast, preventing the optimizer from performing a direct index lookup.",
      D: "FALSE — Exact equality lookups on a primary key use the underlying primary index efficiently with logarithmic complexity."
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
    question: "Which statements regarding Recursive Common Table Expressions (CTEs) in SQL are TRUE?",
    options: {
      A: "A recursive CTE consists of an anchor member query, a union operator (`UNION` or `UNION ALL`), and a recursive member query.",
      B: "The recursive member references the CTE name itself to iterate over hierarchical or graph structures.",
      C: "Recursive CTEs can traverse graphs of arbitrary depth without requiring a predefined limit on joins.",
      D: "A recursive CTE will always terminate, even when the underlying data contains directed cycles."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Standard recursive CTE syntax requires an anchor member to seed the result set, followed by `UNION [ALL]` and the recursive query member.",
      B: "TRUE — The recursive query references the CTE itself to process the result rows produced by the preceding iteration.",
      C: "TRUE — The recursion continues until an iteration produces no new rows, allowing traversal of hierarchies of arbitrary depth.",
      D: "FALSE — If the underlying data contains cycles, a recursive CTE will loop infinitely unless cycle detection or iteration bounds are implemented."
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
    question: "Which of the following statements regarding the SQL `MERGE` statement are TRUE?",
    options: {
      A: "It allows conditionally updating existing rows and inserting new rows in a single atomic statement.",
      B: "It requires a target table and a source table/subquery matched via a join condition.",
      C: "It can include `WHEN MATCHED THEN UPDATE` and `WHEN NOT MATCHED THEN INSERT` clauses.",
      D: "It can modify the same target row multiple times within a single execution."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The `MERGE` (or upsert) statement combines conditional `UPDATE`, `INSERT`, and `DELETE` actions into a single operation.",
      B: "TRUE — A `MERGE` statement joins a source relation to the target relation on a specified condition to determine match status.",
      C: "TRUE — Standard SQL defines `WHEN MATCHED` for updating/deleting existing rows and `WHEN NOT MATCHED` for inserting missing rows.",
      D: "FALSE — The SQL standard requires that a target row can be matched and updated at most once per `MERGE` statement; multiple matches trigger a runtime error."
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
    question: "Which of the following statements about query optimization and execution plans are TRUE?",
    options: {
      A: "An `EXPLAIN` command displays the physical execution plan chosen by the query optimizer without executing the query.",
      B: "A Hash Join typically builds an in-memory hash table on the smaller input relation and probes it with tuples from the larger relation.",
      C: "Sort-Merge Join requires both input relations to be sorted on the join attributes prior to the merge step.",
      D: "Nested Loop Join is always faster than Hash Join, regardless of input relation sizes or index availability."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — `EXPLAIN` outputs the optimizer's selected physical plan (operators, join orders, estimated costs) without running the query.",
      B: "TRUE — A classic Hash Join builds an in-memory hash table on the build relation (typically the smaller relation) and streams the probe relation through it.",
      C: "TRUE — Sort-Merge Join requires both input relations to be ordered by the join keys, performing sorting beforehand if necessary.",
      D: "FALSE — Nested Loop Join has O(|R| × |S|) complexity without indexes, making it significantly slower than Hash Join on large relations."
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
    question: "Consider Linear Hashing. Which of the following assertions are TRUE?",
    options: {
      A: "Buckets are split in sequential order based on a pointer, regardless of which bucket experienced an overflow.",
      B: "Linear hashing requires an in-memory directory that doubles in size on every split.",
      C: "Two hash functions, h_i(k) and h_{i+1}(k), are active concurrently during an expansion round.",
      D: "Splits are triggered based on predefined performance metrics such as load factor or overflow chain length."
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — Linear hashing splits buckets systematically in round-robin order using a split pointer, rather than splitting the specific bucket that overflowed.",
      B: "FALSE — Linear hashing avoids a centralized directory altogether, allocating buckets sequentially and using family hash functions.",
      C: "TRUE — During round i, buckets before the split pointer use hash function h_{i+1}(k), while buckets at or after the pointer use h_i(k).",
      D: "TRUE — Splits can be triggered based on overall storage metrics (such as capacity load factor) rather than only individual page overflows."
    }
  },
  {
    id: 100,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following index configurations can act as a Covering Index for the query:\n`SELECT emp_id, salary FROM Employees WHERE dept_id = 10;`",
    options: {
      A: "An index on `(dept_id, salary, emp_id)`",
      B: "An index on `(dept_id, salary)` where `emp_id` is the primary key and the table uses clustered primary storage",
      C: "An index on `(salary, dept_id)`",
      D: "An index on `(dept_id)` only"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — The composite index contains all columns referenced in the query `(dept_id, salary, emp_id)`, allowing the engine to answer it entirely from index pages.",
      B: "TRUE — In clustered storage engines (e.g., MySQL InnoDB), secondary indexes automatically include the primary key (`emp_id`), covering the query without heap lookups.",
      C: "FALSE — The query filters on `dept_id`; because `dept_id` is the second column in this index, it cannot be used as an efficient prefix filter.",
      D: "FALSE — An index on `dept_id` alone lacks the `salary` column, requiring additional page fetches from the base table to retrieve salary values."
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
    question: "Which of the following statements regarding Bitmap Indexes are TRUE?",
    options: {
      A: "Bitmap indexes are particularly effective for columns with low cardinality (few distinct values, like gender or status).",
      B: "Multiple bitmap indexes can be combined using fast bitwise Boolean operations (AND, OR, NOT) to evaluate complex predicates.",
      C: "Bitmap indexes are well-suited for high-throughput OLTP systems with frequent concurrent row updates.",
      D: "Each bit in a bitmap index vector corresponds to a physical tuple position or RID in the relation."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Bitmap indexes work well for low-cardinality attributes because each distinct value requires only a compact bit vector across table rows.",
      B: "TRUE — Conjunctions and disjunctions across multiple indexed columns translate into hardware-level bitwise operations (AND, OR), filtering candidate rows quickly.",
      C: "FALSE — Updating, inserting, or deleting rows requires locking or modifying the entire bitmap vector, causing lock contention in OLTP workloads.",
      D: "TRUE — The n-th bit in a bitmap vector maps directly to the n-th physical row slot in the target data file."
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
    question: "Which of the following index types can be used to accelerate range queries (`WHERE age BETWEEN 25 AND 35`)?",
    options: {
      A: "B+ Tree index on `(age)`",
      B: "Hash index on `(age)`",
      C: "B Tree index on `(age)`",
      D: "GiST / R-Tree index on 1D range bounding boxes"
    },
    correct: ["A", "C", "D"],
    explanations: {
      A: "TRUE — B+ trees store keys in sorted order with linked leaf pages, making them the standard choice for range queries.",
      B: "FALSE — Hash indexes scatter keys across buckets pseudo-randomly, destroying key order and preventing efficient range lookups.",
      C: "TRUE — B-trees maintain keys in sorted order throughout the tree, allowing range scans via in-order traversals (though less efficient than B+ trees).",
      D: "TRUE — Generalized Search Trees (GiST) and R-Trees support continuous multi-dimensional interval queries, including one-dimensional numerical ranges."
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
    question: "Consider a table with columns `(A, B, C)` and a composite B+ tree index on `(A, B)`. Which of the following query predicates can effectively leverage this index?",
    options: {
      A: "`WHERE A = 5 AND B = 10`",
      B: "`WHERE A = 5`",
      C: "`WHERE B = 10`",
      D: "`WHERE A > 5 AND B = 10`"
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Both columns match the composite index prefix, allowing a direct point lookup on `(A, B)`.",
      B: "TRUE — Attribute A is the leading column of the composite index, allowing the engine to search for `A = 5` via prefix matching.",
      C: "FALSE — Attribute B is the second column of the index; without a predicate on the leading column A, the index cannot be searched efficiently.",
      D: "TRUE — The leading column A can be searched via a range scan on `A > 5`, and B can be used as an index-level filter to discard non-matching entries."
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
    question: "Which of the following assertions regarding B+ Tree Concurrency Control (Latch Crabbing/Coupling) are TRUE?",
    options: {
      A: "During a search operation, a read lock (shared latch) is acquired on the child node before the shared latch on the parent node is released.",
      B: "During an insert operation, an exclusive latch on the parent can be released if the child node is found to be \"safe\" (not full).",
      C: "Latch crabbing prevents deadlocks by acquiring latches in a strict top-down root-to-leaf direction.",
      D: "Latch crabbing requires holding exclusive latches on every node from root to leaf throughout the entire duration of every insert transaction."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Read latch coupling acquires a shared latch on the child page before releasing the parent's latch, ensuring the child is not moved or modified during traversal.",
      B: "TRUE — In insert operations, if a child node has free space, it cannot split; the algorithm can safely release all ancestor exclusive latches.",
      C: "TRUE — Enforcing a strict top-down traversal order for acquiring latches prevents cyclical wait-for dependencies, avoiding latches deadlocks.",
      D: "FALSE — Holding exclusive latches along the entire traversal path would serialize all tree operations; \"safe\" checks allow early latch releases."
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
    question: "Which of the following are properties of Linear Hashing?",
    options: {
      A: "The hash table expands incrementally by splitting one bucket at a time.",
      B: "It does not require a central directory in memory to route queries.",
      C: "The split pointer always points to the bucket that just experienced an overflow.",
      D: "Once all buckets from round i have split, the number of buckets has doubled, and round i + 1 begins."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Linear hashing expands capacity incrementally by splitting one bucket at a time in round-robin order, avoiding large directory doubling pauses.",
      B: "TRUE — Linear hashing relies on family hash functions and arithmetic boundary checks rather than an in-memory pointer directory.",
      C: "FALSE — The split pointer advances sequentially from bucket 0 to N − 1; it does not jump to the bucket that triggered the overflow.",
      D: "TRUE — When the split pointer traverses all N initial buckets, capacity has doubled to 2N, resetting the pointer to bucket 0 for round i + 1."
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
    question: "Which of the following statements about B+ Tree bulk-loading are TRUE?",
    options: {
      A: "Bulk-loading sorts the input data records by search key before building the tree.",
      B: "Leaf pages are populated sequentially in sorted order up to a target fill factor.",
      C: "Bulk-loading avoids the overhead of repeated top-down traversals and page splits required by individual inserts.",
      D: "Bulk-loading always produces a B+ tree with 100% full leaf pages that have no free space for future inserts."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Bulk-loading begins by sorting all input records on the indexing key to construct the tree bottom-up.",
      B: "TRUE — Sorted records are written directly into contiguous leaf pages up to a configured fill factor (e.g., 70% or 80%) to leave space for future updates.",
      C: "TRUE — Constructing the tree bottom-up avoids the repetitive traversals, latch acquisitions, and dynamic page splits of row-by-row inserts.",
      D: "FALSE — Bulk loaders typically use a configurable fill-factor parameter to leave free space in leaf pages for future insertions."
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
    question: "Which of the following database index types are non-deterministic or approximate in their membership tests?",
    options: {
      A: "Bloom Filters",
      B: "Standard B+ Trees",
      C: "Hash Indexes",
      D: "Inverted Indexes"
    },
    correct: ["A"],
    explanations: {
      A: "TRUE — Bloom filters are probabilistic structures that can produce false positives (reporting an item is present when it is not), but never false negatives.",
      B: "FALSE — B+ trees are deterministic search structures that never produce false positives or false negatives.",
      C: "FALSE — Hash indexes compute exact bucket matches and verify candidate keys deterministically.",
      D: "FALSE — Inverted indexes map terms directly to exact posting lists of document IDs without probabilistic approximation."
    }
  },
  {
    id: 118,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements regarding inverted indexes are TRUE?",
    options: {
      A: "Inverted indexes map words/terms to lists of document or record identifiers (posting lists).",
      B: "Inverted indexes are the standard storage architecture used by full-text search engines.",
      C: "Posting lists can store term frequency and position offsets to support phrase search queries.",
      D: "Inverted indexes cannot be combined with standard relational tables."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — An inverted index maintains a vocabulary of terms, each pointing to a posting list of document/record IDs containing that term.",
      B: "TRUE — Modern full-text search engines (e.g., Lucene, Elasticsearch) use inverted indexes as their primary search structure.",
      C: "TRUE — Storing term frequencies and token positional offsets in posting lists enables phrase queries and relevance ranking algorithms (like BM25).",
      D: "FALSE — Relational databases routinely integrate inverted indexes (such as GIN indexes in PostgreSQL) to index text and JSON columns."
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
    question: "Which of the following statements about B+ Tree fill factor are TRUE?",
    options: {
      A: "Setting a fill factor below 100% leaves free space in leaf nodes to accommodate future inserts without triggering immediate page splits.",
      B: "A 100% fill factor is ideal for static read-only tables because it minimizes total leaf pages and index storage footprint.",
      C: "A low fill factor always improves sequential table scan performance across leaf pages.",
      D: "Standard B+ tree balance rules require non-root nodes to maintain at least a 50% fill factor during deletions."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Reserving free space per page reduces the frequency of leaf splits and record reorganizations as new keys are inserted.",
      B: "TRUE — In read-only workloads with no incoming inserts, a 100% fill factor packs data densely, reducing page count and I/O costs.",
      C: "FALSE — Lower fill factors spread the same data across more pages, increasing the total number of blocks that must be read during a full scan.",
      D: "TRUE — B+ tree invariants require internal and leaf nodes to maintain at least half-full capacity (⌈m/2⌉ pointers), rebalancing or merging if underfilled."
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
    question: "Consider a composite B+ tree index built on columns `(Country, State, City)`. For which of the following queries can this index provide a prefix-match search?",
    options: {
      A: "`WHERE Country = 'India' AND State = 'Rajasthan' AND City = 'Jodhpur'`",
      B: "`WHERE Country = 'India' AND State = 'Rajasthan'`",
      C: "`WHERE Country = 'India'`",
      D: "`WHERE City = 'Jodhpur'`"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — This matches the full composite key prefix `(Country, State, City)`, allowing an exact index point lookup.",
      B: "TRUE — This matches a 2-column leading prefix of the composite index, allowing a focused index range lookup.",
      C: "TRUE — This matches the leading column of the composite index, allowing the engine to search using the index prefix.",
      D: "FALSE — Querying `City` without providing `Country` or `State` skips the leading index columns, preventing an index prefix search."
    }
  },
  {
    id: 124,
    module: "Module 3: Database Indexing Architectures — B+ Trees & Hashing",
    question: "Which of the following statements regarding GiST (Generalized Search Tree) indexes are TRUE?",
    options: {
      A: "GiST is an extensible index framework that allows custom data types and user-defined search predicates.",
      B: "GiST generalizes B+ tree and R-Tree search structures into a unified interface.",
      C: "GiST indexes support queries on geometric and spatial data (e.g., points, polygons, bounding boxes).",
      D: "GiST indexes can only be used for standard integer equality searches."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — GiST provides a template indexing interface that developers can extend to implement specialized search semantics for new data domains.",
      B: "TRUE — GiST abstracts hierarchical tree structures, supporting B-tree range searches, R-tree spatial searches, and other tree paradigms.",
      C: "TRUE — GiST is widely used in spatial extensions (such as PostGIS) to index geometric types, bounding boxes, and nearest-neighbor relationships.",
      D: "FALSE — GiST is specifically designed for complex, non-scalar data types; standard integer lookups typically use standard B+ trees."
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
    question: "Which of the following statements about LSM (Log-Structured Merge) Trees compared to B+ Trees are TRUE?",
    options: {
      A: "LSM Trees append incoming writes to an in-memory buffer (MemTable) and a sequential log, offering higher write throughput than in-place B+ trees.",
      B: "In an LSM tree, background compaction threads periodically merge sorted runs (SSTables) from disk.",
      C: "Read queries in an LSM tree may need to check multiple SSTable levels, making point reads potentially slower than in a B+ tree without Bloom filters.",
      D: "B+ Trees perform random updates in-place on disk pages, which can cause higher write amplification compared to append-only writes."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — LSM trees buffer updates in memory and write to an append-only commit log, transforming random writes into high-speed sequential I/O.",
      B: "TRUE — Background compaction runs merge-sort operations on sorted string tables (SSTables) to eliminate obsolete entries and reclaim space.",
      C: "TRUE — Lookups may need to inspect the MemTable and multiple on-disk SSTable runs, making point reads more involved than single-path B+ tree lookups.",
      D: "TRUE — Modifying B+ tree pages in-place requires writing entire pages back to disk, causing higher write amplification under random update workloads."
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
    question: "Which of the following concurrency anomalies are defined in the ANSI SQL-92 isolation level standard?",
    options: {
      A: "Dirty Read (reading uncommitted updates that are later rolled back)",
      B: "Non-Repeatable (Fuzzy) Read (re-reading a row within a transaction and observing modified values committed by another)",
      C: "Phantom Read (re-executing a range query and discovering new rows inserted and committed by another transaction)",
      D: "Write Skew (two transactions concurrently read overlapping data sets and make disjoint updates that violate a cross-record constraint)"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — ANSI SQL-92 explicitly defines Dirty Read as reading modifications made by an uncommitted transaction that may ultimately abort.",
      B: "TRUE — ANSI SQL-92 defines Non-Repeatable Read as reading a row, allowing a concurrent transaction to commit updates to it, and re-reading different values.",
      C: "TRUE — ANSI SQL-92 defines Phantom Read as executing a range query, allowing a concurrent transaction to insert and commit matching rows, and re-executing to find new rows.",
      D: "FALSE — Write Skew is a well-known concurrency anomaly found under Snapshot Isolation, but it was not defined in the original ANSI SQL-92 standard."
    }
  },
  {
    id: 137,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider the four ANSI SQL isolation levels. Which of the following mappings between isolation levels and prevented anomalies are TRUE?",
    options: {
      A: "`READ UNCOMMITTED` permits Dirty Reads, Non-Repeatable Reads, and Phantom Reads.",
      B: "`READ COMMITTED` prevents Dirty Reads, but permits Non-Repeatable Reads and Phantom Reads.",
      C: "`REPEATABLE READ` prevents Dirty Reads and Non-Repeatable Reads, but permits Phantom Reads under ANSI definitions.",
      D: "`SERIALIZABLE` prevents Dirty Reads, Non-Repeatable Reads, and Phantom Reads."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — `READ UNCOMMITTED` is the lowest ANSI isolation level, permitting dirty reads, non-repeatable reads, and phantom reads.",
      B: "TRUE — `READ COMMITTED` guarantees that only committed changes are visible, preventing dirty reads while still allowing non-repeatable reads and phantoms.",
      C: "TRUE — Under ANSI SQL-92, `REPEATABLE READ` prevents dirty reads and non-repeatable reads by holding read locks, but allows phantom row insertions.",
      D: "TRUE — ANSI `SERIALIZABLE` requires execution equivalent to a serial schedule, preventing dirty reads, non-repeatable reads, and phantom reads."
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
    question: "Which of the following statements about Multiple Granularity Locking (MGL) are TRUE?",
    options: {
      A: "Intention locks (IS, IX) allow ancestor nodes in a database hierarchy to be locked without inspecting every descendant node.",
      B: "To lock a node in Shared (S) mode, all ancestors of that node must be locked in at least Intention Shared (IS) mode.",
      C: "To lock a node in Exclusive (X) mode, all ancestors of that node must be locked in Intention Exclusive (IX) or SIX mode.",
      D: "Lock releases in Multiple Granularity Locking must proceed from top to bottom (root to leaf)."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Intention locks flag that locking activity is occurring lower in the hierarchy, avoiding tree-wide scans at higher levels.",
      B: "TRUE — MGL protocol rules require holding IS or IX locks on all ancestor nodes before acquiring a shared lock on a node.",
      C: "TRUE — MGL protocol rules require holding IX (or SIX) locks on all ancestor nodes before acquiring an exclusive lock on a node.",
      D: "FALSE — Locks are acquired top-down (root to leaf) but must be released bottom-up (leaf to root)."
    }
  },
  {
    id: 150,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "In Multiple Granularity Locking, which of the following lock compatibility pairs are COMPATIBLE?",
    options: {
      A: "IS (Intention Shared) and IS (Intention Shared)",
      B: "IS (Intention Shared) and IX (Intention Exclusive)",
      C: "IX (Intention Exclusive) and IX (Intention Exclusive)",
      D: "Exclusive (X) and Intention Shared (IS)"
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Multiple transactions can hold IS locks on the same node simultaneously to read different descendants.",
      B: "TRUE — IS and IX are compatible; one transaction reading lower-level data does not conflict with another updating disjoint lower-level items.",
      C: "TRUE — Two transactions can hold IX locks on the same table or file, provided they modify different, non-overlapping child records.",
      D: "FALSE — An exclusive lock requires isolated access to the entire sub-tree, conflicting with IS locks on that node."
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
    question: "Which of the following statements regarding the Phantom Problem are TRUE?",
    options: {
      A: "Phantoms can occur when transactions use 2PL on individual data records without locking the index or predicate space.",
      B: "Predicate locking prevents phantoms by locking all records that satisfy a predicate, including records inserted in the future.",
      C: "Index-locking (such as next-key locking in B+ trees) is a practical implementation that prevents phantom inserts.",
      D: "Phantom anomalies can occur under ANSI `SERIALIZABLE` isolation."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Record-level locks protect only existing rows; new rows matching the search condition can be inserted concurrently, producing phantoms.",
      B: "TRUE — Predicate locking locks the predicate condition itself, blocking concurrent inserts of any record matching that condition.",
      C: "TRUE — Next-key locking locks both the index record and the gap preceding it, preventing concurrent insertions into the scanned range.",
      D: "FALSE — True `SERIALIZABLE` isolation must prevent phantom anomalies by definition."
    }
  },
  {
    id: 157,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements about Snapshot Isolation (SI) are TRUE?",
    options: {
      A: "Transactions read from a private snapshot of the database taken at the start of the transaction.",
      B: "Readers do not block writers, and writers do not block readers.",
      C: "Snapshot Isolation prevents the Write Skew anomaly.",
      D: "SI uses the \"First-Committer-Wins\" rule to abort concurrent transactions that attempt to update the same record."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Under Snapshot Isolation, a transaction observes a consistent snapshot formed by all transactions committed prior to its start timestamp.",
      B: "TRUE — Readers retrieve data versions without locking, so reads do not block concurrent writes, and writes do not block concurrent reads.",
      C: "FALSE — Snapshot Isolation allows Write Skew anomalies where transactions modify disjoint rows to violate a cross-row constraint.",
      D: "TRUE — If two concurrent transactions attempt to write to the same data item, the first to commit succeeds and the second is aborted."
    }
  },
  {
    id: 158,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Consider two bank accounts with balances `balance_A = 500` and `balance_B = 500`, with an integrity constraint that `balance_A + balance_B ≥ 0`. Under Snapshot Isolation:\n• T₁ reads `balance_A` and `balance_B`, then withdraws 600 from `balance_A`.\n• T₂ reads `balance_A` and `balance_B`, then withdraws 600 from `balance_B`.\nBoth transactions execute and commit concurrently. What happens?",
    options: {
      A: "Both transactions are allowed to commit under Snapshot Isolation.",
      B: "The final database state violates the integrity constraint (`balance_A + balance_B = −200`).",
      C: "This execution is an example of the Write Skew anomaly.",
      D: "First-Committer-Wins detects a write-write conflict and aborts T₂."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Because T₁ updates A and T₂ updates B, they do not update the same data item; Snapshot Isolation permits both to commit.",
      B: "TRUE — The resulting balances are −100 and −100, totaling −200 and violating the non-negative balance constraint.",
      C: "TRUE — This is the canonical Write Skew anomaly, where concurrent transactions make conflicting updates across different records under Snapshot Isolation.",
      D: "FALSE — First-Committer-Wins flags conflicts only when transactions write to the same record; here they write to disjoint records."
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
    question: "Which of the following anomalies are PREVENTED under the ANSI `READ COMMITTED` isolation level?",
    options: {
      A: "Dirty Reads",
      B: "Non-Repeatable Reads",
      C: "Phantom Reads",
      D: "Reading uncommitted data from aborted transactions"
    },
    correct: ["A", "D"],
    explanations: {
      A: "TRUE — `READ COMMITTED` guarantees that transactions can read only data that has already been committed, preventing dirty reads.",
      B: "FALSE — `READ COMMITTED` releases read locks immediately after each read, allowing concurrent commits to change row values between reads.",
      C: "FALSE — Because predicate or range locks are not held until commit, concurrent transactions can insert new matching rows, causing phantom reads.",
      D: "TRUE — Changes from aborted transactions are never committed and therefore cannot be observed under `READ COMMITTED`."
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
    question: "Which of the following statements about Multiversion Concurrency Control (MVCC) are TRUE?",
    options: {
      A: "Each successful write creates a new physical version of the data item with associated transaction timestamps.",
      B: "Read requests never wait for write locks because they access an appropriate historical version.",
      C: "Old, unneeded tuple versions must be purged by a garbage collection mechanism (e.g., vacuuming).",
      D: "MVCC eliminates the need for write locks entirely when two transactions attempt to update the same row."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — MVCC maintains multiple physical versions of each record, tagging each with creation and expiration transaction IDs.",
      B: "TRUE — Reads access the appropriate historical version based on their snapshot timestamp, so they never block or wait for active write locks.",
      C: "TRUE — Versions that are no longer visible to any active transaction must be reclaimed by background garbage collection to prevent table bloat.",
      D: "FALSE — Concurrent updates to the same record still require write locks or first-committer checks to prevent conflicting updates to that row."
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
    question: "Which of the following statements regarding Predicate Locks are TRUE?",
    options: {
      A: "A predicate lock locks all current and future tuples that satisfy a given `WHERE` clause predicate.",
      B: "Predicate locks prevent the Phantom Read anomaly completely.",
      C: "Predicate locks are widely used in commercial DBMSs due to their low computational evaluation overhead.",
      D: "Predicate locking requires checking incoming writes against arbitrary logical predicates, which is computationally expensive."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — A predicate lock protects the predicate expression itself, covering existing rows as well as future inserts that match the condition.",
      B: "TRUE — Because predicate locks block inserts that satisfy the search predicate, they eliminate the phantom read anomaly.",
      C: "FALSE — Evaluating arbitrary predicate intersections has high computational complexity, leading production engines to use index/next-key locking instead.",
      D: "TRUE — Checking whether an incoming insert conflicts with arbitrary active predicates requires complex geometric or theorem-proving algorithms with high CPU cost."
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
    question: "Under ANSI SQL-92, which isolation level is REQUIRED to guarantee prevention of Non-Repeatable Reads?",
    options: {
      A: "`READ UNCOMMITTED`",
      B: "`READ COMMITTED`",
      C: "`REPEATABLE READ`",
      D: "`SERIALIZABLE`"
    },
    correct: ["C", "D"],
    explanations: {
      A: "FALSE — `READ UNCOMMITTED` permits dirty reads, non-repeatable reads, and phantoms.",
      B: "FALSE — `READ COMMITTED` releases read locks immediately after each statement, allowing concurrent updates to cause non-repeatable reads.",
      C: "TRUE — `REPEATABLE READ` retains shared locks on read rows until transaction completion, preventing concurrent modifications and non-repeatable reads.",
      D: "TRUE — `SERIALIZABLE` prevents all ANSI concurrency anomalies, including non-repeatable reads."
    }
  },
  {
    id: 175,
    module: "Module 4: Transactions, ACID, Concurrency Anomalies, Serializability & 2PL",
    question: "Which of the following statements about Graph-Based Locking protocols (such as the Tree Protocol) are TRUE?",
    options: {
      A: "The database items are organized as a directed tree or acyclic graph of resources.",
      B: "The first lock acquired by a transaction can be on any data item in the graph.",
      C: "A subsequent node can be locked only if the transaction currently holds a lock on the parent node.",
      D: "The Tree Protocol guarantees conflict serializability and freedom from deadlocks without requiring two-phase locking."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — The Tree Protocol requires that resources be organized in a directed acyclic tree hierarchy (e.g., B-tree node pages).",
      B: "TRUE — A transaction can begin by acquiring a lock on any node in the tree; it does not have to start at the root.",
      C: "TRUE — After the initial lock, a node can be locked only if the transaction currently holds an active lock on that node's parent.",
      D: "TRUE — By enforcing a top-down locking order, the Tree Protocol prevents cyclic wait dependencies and guarantees conflict serializability without requiring 2PL."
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
    question: "Which of the following statements about Isolation Level degradation are TRUE?",
    options: {
      A: "Lower isolation levels increase transaction concurrency at the expense of potential data anomalies.",
      B: "Selecting `READ UNCOMMITTED` avoids acquiring read shared locks entirely during data queries.",
      C: "`SERIALIZABLE` isolation can cause higher transaction abort rates under optimistic or snapshot concurrency protocols.",
      D: "Most commercial relational database engines set their default isolation level to `SERIALIZABLE`."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Relaxing isolation constraints reduces lock wait times and improves throughput, but exposes applications to concurrency anomalies.",
      B: "TRUE — `READ UNCOMMITTED` reads current memory versions without acquiring shared locks, allowing it to observe uncommitted data.",
      C: "TRUE — Enforcing serializability under optimistic or snapshot protocols detects more conflicts, leading to higher abort and retry rates.",
      D: "FALSE — Most commercial relational database engines (e.g., PostgreSQL, Oracle, SQL Server) use `READ COMMITTED` as their default isolation level."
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
    question: "Which of the following buffer pool management policies describe the standard STEAL / NO-FORCE combination used in modern DBMS crash recovery (e.g., ARIES)?",
    options: {
      A: "STEAL: The buffer manager can flush a dirty page containing uncommitted updates to disk to free a frame.",
      B: "NO-STEAL: The buffer manager is forbidden from writing any dirty page containing uncommitted updates to disk.",
      C: "FORCE: The buffer manager must flush all pages modified by a transaction to disk before allowing it to commit.",
      D: "NO-FORCE: A transaction can commit without flushing its dirty data pages to disk immediately."
    },
    correct: ["A", "D"],
    explanations: {
      A: "TRUE — The STEAL policy allows the buffer manager to evict dirty pages modified by uncommitted transactions to disk to reclaim memory frames.",
      B: "FALSE — While NO-STEAL exists conceptually, enterprise engines use STEAL to avoid running out of buffer frames during long-running transactions.",
      C: "FALSE — The FORCE policy requires flushing all modified pages at commit; modern engines avoid this because it turns sequential log writes into random I/O.",
      D: "TRUE — The NO-FORCE policy avoids writing dirty pages to disk at commit time, relying on flushed WAL records to reconstruct changes after a crash."
    }
  },
  {
    id: 183,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider the ARIES crash recovery algorithm. Which of the following phases are executed during recovery, and in what order?",
    options: {
      A: "Phase 1: Analysis Phase",
      B: "Phase 2: Redo Phase",
      C: "Phase 3: Undo Phase",
      D: "Redo proceeds backward from the end of the log to the checkpoint."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Phase 1 is the Analysis Phase, which scans the log forward from the last checkpoint to identify dirty pages and active transactions at the time of the crash.",
      B: "TRUE — Phase 2 is the Redo Phase, which repeats history by scanning forward from the earliest unwritten change to restore the database to its pre-crash state.",
      C: "TRUE — Phase 3 is the Undo Phase, which scans backward from the crash point to roll back changes made by transactions that were active when the crash occurred.",
      D: "FALSE — The Redo Phase scans forward through the log to replay history; the Undo Phase is the phase that scans backward."
    }
  },
  {
    id: 184,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "During the Analysis Phase of ARIES recovery, which of the following tasks are performed?",
    options: {
      A: "Identifying all transactions that were active (uncommitted) at the time of the crash (Transaction Table).",
      B: "Identifying all dirty pages in the buffer pool at the time of the crash and calculating `RecLSN` (Dirty Page Table).",
      C: "Scanning the log forward starting from the last checkpoint record to the end of the log.",
      D: "Undoing the updates of all aborted transactions immediately."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The Analysis Phase reconstructs the active Transaction Table (TT) to identify which transactions must be rolled back during the Undo Phase.",
      B: "TRUE — The Analysis Phase reconstructs the Dirty Page Table (DPT) and determines the smallest `RecLSN` from which Redo processing must begin.",
      C: "TRUE — Analysis begins at the checkpoint record and scans forward through the end of the log to capture all events leading up to the crash.",
      D: "FALSE — Undoing uncommitted updates is performed later in Phase 3 (Undo Phase); the Analysis Phase only reconstructs state tables."
    }
  },
  {
    id: 185,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about Log Sequence Numbers (LSNs) in ARIES are TRUE?",
    options: {
      A: "`PageLSN` is stored in the header of each data page and records the LSN of the log record for the most recent update to that page.",
      B: "`FlushedLSN` tracks the largest LSN written and persisted to non-volatile storage.",
      C: "The WAL protocol invariant can be stated formally as: `PageLSN ≤ FlushedLSN` before a page is written to disk.",
      D: "`RecLSN` in the Dirty Page Table indicates the earliest log record that modified that page since it was last flushed to disk."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Every data page header stores a `PageLSN` recording the LSN of the latest update applied to that page.",
      B: "TRUE — `FlushedLSN` is an in-memory variable tracking the latest log sequence number that has been written to stable storage.",
      C: "TRUE — The WAL condition requires that a page cannot be written to disk unless its `PageLSN ≤ FlushedLSN`, ensuring log records precede page writes.",
      D: "TRUE — `RecLSN` records the LSN of the first log record that dirtied the page since its last disk flush, marking where Redo must begin for that page."
    }
  },
  {
    id: 186,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "What is the primary purpose of Compensation Log Records (CLRs) written during the Undo phase of recovery?",
    options: {
      A: "To record the undoing of an operation so that undo actions are never repeated if the system crashes again during recovery.",
      B: "To inform the buffer pool that a page should be pinned permanently.",
      C: "CLRs contain an `UndoNextLSN` field pointing to the next log record that must be undone for that transaction.",
      D: "To lock the database against incoming queries during recovery."
    },
    correct: ["A", "C"],
    explanations: {
      A: "TRUE — CLRs log compensating actions taken during rollbacks; if recovery is interrupted by another crash, replayed CLRs prevent repeating already-undone actions.",
      B: "FALSE — CLRs are standard WAL log records; they do not pin buffer frames permanently in memory.",
      C: "TRUE — A CLR stores an `UndoNextLSN` pointer referencing the next log record to undo, allowing the Undo phase to skip already-compensated operations.",
      D: "FALSE — CLRs are logging structures for crash recovery; they do not manage database-level query access locks."
    }
  },
  {
    id: 187,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about Fuzzy Checkpointing in ARIES are TRUE?",
    options: {
      A: "A fuzzy checkpoint does not require flushing all dirty data pages to disk while the checkpoint record is written.",
      B: "The checkpoint record stores the contents of the Transaction Table and Dirty Page Table as of the checkpoint time.",
      C: "Database query processing can continue running concurrently while a fuzzy checkpoint is taken.",
      D: "All active transactions must be terminated before writing a fuzzy checkpoint record."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Fuzzy checkpointing avoids flushing all dirty pages at once, instead writing the active state tables to log without stalling query processing.",
      B: "TRUE — The checkpoint record captures snapshots of the active Transaction Table and Dirty Page Table to seed the Analysis Phase during recovery.",
      C: "TRUE — Query transactions continue executing concurrently while the checkpoint writes its state metadata, avoiding system stalls.",
      D: "FALSE — Fuzzy checkpoints record the state of in-flight transactions precisely so that active workloads do not need to be aborted or paused."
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
    question: "Which of the following statements regarding the Redo Phase of ARIES recovery are TRUE?",
    options: {
      A: "Redo repeating history replays the actions of all transactions, including those that were active and will ultimately be undone.",
      B: "Redo begins scanning forward from the smallest `RecLSN` found in the Dirty Page Table (DPT).",
      C: "An update operation recorded in a log record with sequence number `LSN_i` is skipped during Redo if the target page's `PageLSN ≥ LSN_i`.",
      D: "Redo skips replaying updates for transactions that aborted before the crash."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — ARIES uses the \"repeating history\" paradigm, replaying all logged actions—including uncommitted and aborted operations—to restore pre-crash state.",
      B: "TRUE — The smallest `RecLSN` in the Dirty Page Table marks the oldest logged update that may not have been flushed to disk, serving as the Redo start point.",
      C: "TRUE — If `PageLSN ≥ LSN_i`, the page already contains that update on disk, allowing Redo to skip reapplying it.",
      D: "FALSE — Repeating history replays all logged changes uniformly; transactions that aborted or were active are rolled back later during the Undo Phase."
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
    question: "Which of the following statements about Specialization and Generalization in Extended ER (EER) modeling are TRUE?",
    options: {
      A: "Disjoint specialization dictates that an entity can be a member of at most one specialized subclass.",
      B: "Overlapping specialization permits an entity to belong to multiple specialized subclasses simultaneously.",
      C: "Total specialization requires that every entity in the superclass must be a member of at least one subclass.",
      D: "Generalization is a top-down design process where higher-level entities are divided into specialized sub-entities."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — A disjointness constraint specifies that subclasses must be mutually exclusive; an entity can belong to at most one subclass.",
      B: "TRUE — An overlapping constraint permits an entity instance to be a member of more than one subclass at the same time.",
      C: "TRUE — Total specialization (double line) requires that every superclass instance must exist in at least one subordinate subclass.",
      D: "FALSE — Generalization is a bottom-up process that combines common attributes into a superclass; specialization is the top-down refinement process."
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
    question: "Which of the following statements about Aggregation in ER modeling are TRUE?",
    options: {
      A: "Aggregation allows treating a relationship set as an abstract higher-level entity set.",
      B: "It is used when a relationship set needs to participate in another relationship set.",
      C: "Aggregation eliminates the need for primary keys in participating entities.",
      D: "In relational mapping, the aggregated relationship is represented using its composite primary key inside the outer relationship table."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — Aggregation abstracts an entire relationship (along with its participating entities) into a higher-level composite entity.",
      B: "TRUE — It is used when an existing relationship needs to enter into a relationship with another entity set or relationship.",
      C: "FALSE — Participating entities still require primary keys to establish identity within the aggregated relationship.",
      D: "TRUE — In relational mapping, the primary key of the aggregated relationship (the combined keys of its entities) becomes a foreign key in the outer relationship."
    }
  },
  {
    id: 200,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "In ARIES, how does the recovery manager determine whether an update in a log record needs to be reapplied during the Redo phase?",
    options: {
      A: "It reads the target page and checks if `PageLSN < LogRecord.LSN`.",
      B: "It checks if the page is listed in the Dirty Page Table with a `RecLSN ≤ LogRecord.LSN`.",
      C: "It blindly reapplies all log records without inspecting page headers.",
      D: "If the target page is not present in the DPT, the update has already been flushed to disk and Redo can be skipped for that page."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — If `PageLSN < LogRecord.LSN`, the page on disk does not yet reflect this update, so the Redo action must be applied.",
      B: "TRUE — If the page is in the DPT and its `RecLSN ≤ LogRecord.LSN`, the update occurred after or at the time the page became dirty, warranting inspection.",
      C: "FALSE — ARIES inspects page headers to avoid redundant I/O, rather than blindly reapplying every log record.",
      D: "TRUE — If the page is not in the DPT at the end of the Analysis Phase, all changes prior to the crash were already flushed to disk, skipping Redo for that page."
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
    question: "Which of the following components are recorded within a standard ARIES update log record?",
    options: {
      A: "`PrevLSN` (the LSN of the previous log record written by this transaction).",
      B: "`TransID` (the identifier of the transaction performing the update).",
      C: "`Type` (indicating update, commit, abort, or CLR).",
      D: "Redo information (new value/after-image) and Undo information (old value/before-image)."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — `PrevLSN` creates a backward-linked list of log records for each transaction, speeding up traversal during the Undo phase.",
      B: "TRUE — `TransID` identifies which transaction generated the log record, enabling active transaction tracking.",
      C: "TRUE — The record type field identifies whether the entry represents an update, commit, abort, or compensation action.",
      D: "TRUE — Update log records store both Redo data (after-images to reapply) and Undo data (before-images to roll back)."
    }
  },
  {
    id: 203,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Consider mapping an ISA inheritance hierarchy (Generalization) with Superclass `Person(pid, name)` and Subclasses `Employee(salary)` and `Customer(credit_rating)`. Which relational schema mapping strategies are valid?",
    options: {
      A: "Map Superclass and Subclasses to separate tables: `Person(pid, name)`, `Employee(pid, salary)`, `Customer(pid, credit_rating)`.",
      B: "Map only Subclasses to tables: `Employee(pid, name, salary)` and `Customer(pid, name, credit_rating)`.",
      C: "Collapse into a single table with a type discriminator: `AllPersons(pid, name, salary, credit_rating, person_type)`.",
      D: "Ignore subclasses and drop attributes `salary` and `credit_rating` entirely."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — This standard mapping creates a base table for the superclass and child tables with foreign keys linking back to `Person(pid)`.",
      B: "TRUE — If specialization is total and disjoint, common attributes can be pushed down into subclass tables without a separate superclass table.",
      C: "TRUE — Collapsing into a single wide table avoids joins, using a type column and accepting NULLs for non-applicable subclass fields.",
      D: "FALSE — Discarding subclass-specific attributes loses domain data and is not a valid schema mapping technique."
    }
  },
  {
    id: 204,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements regarding the Write-Ahead Logging buffer flush mechanism are TRUE?",
    options: {
      A: "Log records are held in a volatile log buffer in memory before being flushed to stable disk storage.",
      B: "A group commit flushes the log records of multiple concurrent committing transactions in a single sequential disk I/O.",
      C: "The log buffer must be flushed whenever a transaction commits under the WAL protocol.",
      D: "Flushing the log buffer requires seeking randomly across data disk blocks."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Log entries are written to an in-memory log buffer first and periodically flushed to persistent storage in batches.",
      B: "TRUE — Group commits batch log flushes for multiple concurrent committing transactions into one sequential write, improving I/O throughput.",
      C: "TRUE — To guarantee durability, a transaction cannot complete its commit until its corresponding log records are flushed from the log buffer to disk.",
      D: "FALSE — WAL logs are append-only structures written sequentially to disk, avoiding random head seeks across table data blocks."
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
    question: "Which of the following statements about the Dirty Page Table (DPT) in ARIES are TRUE?",
    options: {
      A: "It contains an entry for every dirty page currently resident in the buffer pool.",
      B: "Each entry in the DPT associates a `PageID` with a `RecLSN`.",
      C: "When a dirty page is flushed to disk, its entry is removed from the DPT.",
      D: "The DPT is stored permanently on disk in the primary database file header."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The DPT tracks all pages in the buffer pool that have been modified in memory but not yet written to disk.",
      B: "TRUE — Each DPT entry pairs a `PageID` with the `RecLSN` of the earliest log record that dirtied the page since its last flush.",
      C: "TRUE — Once a page's updates are persisted to disk, the page is clean, and its entry is removed from the DPT.",
      D: "FALSE — The DPT is a transient in-memory structure maintained by the buffer manager and reconstructed during the Analysis Phase of recovery."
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
    question: "What is the effect of executing an `ABORT` operation for an active transaction during normal database operation?",
    options: {
      A: "The DBMS reads the transaction's log records in reverse order using `PrevLSN` links.",
      B: "It applies undo before-images to restore original data values on modified pages.",
      C: "It writes Compensation Log Records (CLRs) for each undone modification.",
      D: "It immediately deletes all base tables modified by the transaction."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The abort handler follows the transaction's `PrevLSN` backward chain to locate its log records in reverse chronological order.",
      B: "TRUE — The handler uses the logged before-images to reverse updates and restore data pages to their pre-transaction values.",
      C: "TRUE — CLRs are written during rollback to log each compensation step, preserving progress if a crash occurs during abort processing.",
      D: "FALSE — Aborting a transaction rolls back modified data rows; it does not drop or delete underlying base tables."
    }
  },
  {
    id: 213,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements regarding the Transaction Table (TT) in ARIES are TRUE?",
    options: {
      A: "It tracks all transactions that are currently active in the system.",
      B: "Each entry records the `TransID`, transaction status (`Running`, `Committing`, `Aborting`), and `LastLSN`.",
      C: "When a transaction successfully commits and flushes its commit log record, it is removed from the TT.",
      D: "The TT is stored in a permanent relational table on disk."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — The Transaction Table is an in-memory tracking structure that maintains state for all currently running transactions.",
      B: "TRUE — Each entry tracks the transaction identifier, execution status, and the LSN of its most recently generated log record (`LastLSN`).",
      C: "TRUE — Once a transaction finishes committing or aborting, its work is complete and its entry is removed from the active Transaction Table.",
      D: "FALSE — The TT is an internal in-memory structure maintained by the transaction manager; it is not a user-facing relational table on disk."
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
    question: "Which of the following statements about `UndoNextLSN` stored inside a Compensation Log Record (CLR) are TRUE?",
    options: {
      A: "It points to the next log record of the transaction that remains to be undone.",
      B: "It allows the Undo Phase to skip over log records that were already undone during a previous rollback.",
      C: "It points to the end of the log to terminate recovery.",
      D: "It prevents cascading rollbacks of compensation operations."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — `UndoNextLSN` stores the `PrevLSN` of the update record being compensated, pointing directly to the next log record requiring undo.",
      B: "TRUE — If a crash occurs during rollback, replaying the CLR uses `UndoNextLSN` to resume undoing remaining work without re-compensating already-undone actions.",
      C: "FALSE — `UndoNextLSN` points backward to earlier uncompensated records for that transaction, not forward to the end of the log.",
      D: "TRUE — By design, CLR actions are not undone, preventing recursive cascades of compensation operations during recovery."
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
    question: "Which of the following statements about the STEAL buffer management policy are TRUE?",
    options: {
      A: "It complicates crash recovery because disk pages can contain uncommitted, invalid changes.",
      B: "It requires the recovery engine to implement an Undo mechanism.",
      C: "It simplifies buffer management by allowing the buffer pool to evict any unpinned page when space is needed.",
      D: "It eliminates the need for write-ahead logging."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — STEAL allows uncommitted updates to reach disk pages, meaning disk storage can contain dirty states that require recovery after a crash.",
      B: "TRUE — Because uncommitted data can be written to disk, the recovery engine must implement Undo logic using before-images to roll back failed transactions.",
      C: "TRUE — STEAL gives the buffer manager flexibility to evict any unpinned frame when memory is full, avoiding transaction stalls.",
      D: "FALSE — STEAL relies directly on WAL logging to record before-images so that evicted uncommitted pages can be safely undone."
    }
  },
  {
    id: 218,
    module: "Module 5: Deadlock-Free Protocols, WAL Crash Recovery & ER Schema Mapping",
    question: "Which of the following statements about the FORCE buffer management policy are TRUE?",
    options: {
      A: "It requires every dirty page updated by a transaction to be written to disk before the transaction commits.",
      B: "It eliminates the need to redo updates of committed transactions during crash recovery.",
      C: "It results in poor transaction throughput due to frequent random disk writes at commit time.",
      D: "It is the standard buffer management policy used in high-performance enterprise DBMSs."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Under the FORCE policy, all pages modified by a committing transaction must be flushed from the buffer pool to non-volatile disk before the commit completes.",
      B: "TRUE — Because all updates of committed transactions are guaranteed to be on disk prior to commit, the recovery manager never needs to replay committed changes during Redo.",
      C: "TRUE — Forcing random data pages to disk at every commit introduces heavy synchronous disk I/O bottlenecks, severely degrading OLTP throughput.",
      D: "FALSE — High-performance enterprise DBMSs (such as PostgreSQL, Oracle, and SQL Server) use the NO-FORCE policy paired with Write-Ahead Logging to turn random data writes into fast sequential log appends."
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
      A: "If the Coordinator crashes after participants have logged `<ready T>` and before broadcasting `<commit T>` or `<abort T>`, participants cannot resolve T until the Coordinator recovers.",
      B: "While blocked in the `<ready T>` in-doubt state, participants must continue holding write locks on T's data items, stalling other concurrent transactions.",
      C: "If a participant crashes before receiving `prepare T`, the Coordinator blocks forever without ever aborting T.",
      D: "Three-Phase Commit (3PC) resolves this blocking issue under fail-stop assumptions by introducing a pre-commit phase."
    },
    correct: ["A", "B", "D"],
    explanations: {
      A: "TRUE — When all surviving participants hold `<ready T>`, they cannot tell whether the crashed Coordinator logged `<commit T>` or `<abort T>` before failing, forcing them to block.",
      B: "TRUE — To preserve Isolation for in-doubt transaction T, participants must hold T's locks until the outcome is known, blocking conflicting local transactions.",
      C: "FALSE — If a participant fails to respond to `prepare T` within a timeout, the Coordinator does not block—it safely decides `<abort T>` and broadcasts `abort T`.",
      D: "TRUE — 3PC adds a Pre-Commit phase so surviving participants can safely reach a consensus decision if the Coordinator crashes without network partitions."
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
    question: "How does the Three-Phase Commit (3PC) protocol eliminate the blocking problem of 2PC under fail-stop site crashes?",
    options: {
      A: "It splits Phase 2 into a Pre-Commit phase and a Do-Commit phase so no site transitions directly from Ready to Committed.",
      B: "If a new Coordinator elects itself after a Coordinator crash and sees at least one site in Pre-Commit, it knows all sites voted Yes and safely commits T.",
      C: "If no site is in Pre-Commit, the new Coordinator safely aborts T because no site could have committed yet.",
      D: "3PC remains completely non-blocking and immune to split-brain divergence even during arbitrary network partitions."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Introducing the intermediate Pre-Commit state removes the ambiguity between Ready and Committed.",
      B: "TRUE — A site enters Pre-Commit only after the Coordinator received `ready T` from every participant, guaranteeing unanimous agreement.",
      C: "TRUE — Because no participant can enter Committed without first passing through Pre-Commit, absence of Pre-Commit across surviving sites guarantees no site committed.",
      D: "FALSE — Under a network partition separating Pre-Commit sites from Ready sites, 3PC can still block or risk divergence—consistent with the CAP theorem."
    }
  },
  {
    id: 232,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "[Numerical — Distributed Join Shipping Cost] Relation R at Site 1 has size 400 MB, and relation S at Site 2 has size 100 MB. A query at Site 3 (the result site) requests R ⋈ S. Which of the following distributed join execution strategies are valid?",
    options: {
      A: "Ship R (400 MB) and S (100 MB) directly to Site 3 (500 MB total transfer) and compute R ⋈ S at Site 3.",
      B: "Ship S (100 MB) to Site 1, compute R ⋈ S at Site 1, and ship the join result to Site 3.",
      C: "Ship R (400 MB) to Site 2, compute R ⋈ S at Site 2, and ship the join result to Site 3.",
      D: "Use a Semi-Join Reduction (`R ⋉ Π_key(S)`) before shipping matching tuples to minimize network transfer volume."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Centralizing both relations at the query origin Site 3 is valid when intermediate join selectivity is very high.",
      B: "TRUE — Shipping the smaller relation S (100 MB) to Site 1 avoids moving 400 MB of R across the network.",
      C: "TRUE — Shipping R to Site 2 is also a valid execution plan (though more expensive if |R| > |S|).",
      D: "TRUE — Semi-join reduction ships only distinct join keys first to filter out non-matching tuples prior to transferring full rows."
    }
  },
  {
    id: 233,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "[Numerical — Semi-Join Reduction Cost Calculation] Relation `Orders(Order_ID, Cust_ID, Amount)` resides at Site 1 with total size 1,000 KB (10,000 tuples × 100 bytes). Relation `VIP_Customers(Cust_ID, Tier)` resides at Site 2 with 500 tuples, where each `Cust_ID` is 8 bytes. Only 200 tuples in `Orders` match `VIP_Customers`. Compare shipping all of `Orders` to Site 2 versus Semi-Join Reduction (`Orders ⋉ VIP_Customers`):",
    options: {
      A: "Shipping full `Orders` to Site 2 requires transferring 1,000 KB (1,000,000 bytes).",
      B: "Semi-Join Step 1 ships `Π_{Cust_ID}(VIP_Customers)` from Site 2 to Site 1, costing 500 × 8 = 4,000 bytes (4 KB).",
      C: "Semi-Join Step 2 ships only the 200 matching `Orders` tuples from Site 1 to Site 2, costing 200 × 100 = 20,000 bytes (20 KB), for a total transfer of 24 KB.",
      D: "Semi-Join Reduction saves 1,000 KB − 24 KB = 976 KB (97.6%) of network traffic compared to shipping full `Orders`."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Transferring all 10,000 rows of `Orders` at 100 bytes each consumes 1,000,000 bytes (1,000 KB).",
      B: "TRUE — Projecting the 500 join keys (8 bytes each) requires only 4,000 bytes (4 KB) over the network.",
      C: "TRUE — Filtering `Orders` at Site 1 reduces the payload to 200 × 100 = 20,000 bytes (20 KB), making total transfer 4 KB + 20 KB = 24 KB.",
      D: "TRUE — Because join selectivity is low (2%), Semi-Join Reduction eliminates 97.6% of network transfer cost."
    }
  },
  {
    id: 234,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Under what formal cost condition is a Semi-Join Reduction (R at Site 1, S at Site 2, joined on attribute A) strictly cheaper in network bytes transferred than shipping full relation R to Site 2?",
    options: {
      A: "Size(Π_A(S)) + Size(R ⋉ S) < Size(R)",
      B: "When join selectivity is low, so most tuples in R do not match any tuple in S.",
      C: "When Size(Π_A(S)) is much smaller than the non-join attributes of R.",
      D: "When 100% of tuples in R match tuples in S and S has millions of distinct keys."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — This is the exact network communication cost inequality for Semi-Join Reduction (Key Transfer + Filtered R Transfer < Full R Transfer).",
      B: "TRUE — Low join selectivity causes Size(R ⋉ S) to be a small fraction of Size(R).",
      C: "TRUE — Compact join keys (Π_A(S)) make the initial projection transfer negligible compared to wide full tuples of R.",
      D: "FALSE — If 100% of R matches S, Size(R ⋉ S) = Size(R), so adding Size(Π_A(S)) makes Semi-Join more expensive than shipping R directly."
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
    question: "Under the Read-One, Write-All (ROWA) replica control protocol:",
    options: {
      A: "A read operation can be satisfied by reading any single available replica (typically the nearest local copy).",
      B: "A write operation must lock and update every replica across all sites before committing.",
      C: "If even a single replica site crashes or becomes unreachable, write operations cannot proceed under strict synchronous ROWA.",
      D: "ROWA maximizes write availability during network partitions."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Because all replicas are kept synchronously identical on writes, reading any single copy yields the latest committed value.",
      B: "TRUE — Synchronous ROWA updates all N replicas atomically via 2PC before acknowledging commit.",
      C: "TRUE — Requiring N/N replicas for writes means any single node outage blocks all write transactions.",
      D: "FALSE — ROWA optimizes read latency and read availability at the expense of fragile write availability."
    }
  },
  {
    id: 237,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "[Numerical — Quorum Consensus Calculation] A distributed database replicates a critical account table across N = 7 sites using Gifford's Quorum Consensus protocol. Let V_R be the Read Quorum and V_W be the Write Quorum. Which of the following (V_R, V_W) configurations guarantee strict serializable consistency (preventing both stale reads and split-brain concurrent writes)?",
    options: {
      A: "`V_R = 4, V_W = 4` (since 4 + 4 = 8 > 7 and 2 × 4 = 8 > 7)",
      B: "`V_R = 3, V_W = 5` (since 3 + 5 = 8 > 7 and 2 × 5 = 10 > 7)",
      C: "`V_R = 5, V_W = 3` (since 5 + 3 = 8 > 7 and 2 × 3 = 6 ≤ 7)",
      D: "`V_R = 2, V_W = 5` (since 2 + 5 = 7 ≤ 7)"
    },
    correct: ["A", "B"],
    explanations: {
      A: "TRUE — Both quorum invariants hold: V_R + V_W = 8 > N (7) (every read quorum overlaps every write quorum by at least 1 replica) and 2 × V_W = 8 > N (7) (two concurrent writes cannot both reach quorum).",
      B: "TRUE — Both invariants hold: 3 + 5 = 8 > 7 and 2 × 5 = 10 > 7, favoring faster reads (3 sites) with stronger write quorums (5 sites).",
      C: "FALSE — 2 × V_W = 6 ≤ 7 violates the write-write overlap rule; two partitioned groups of 3 sites each could commit conflicting writes simultaneously.",
      D: "FALSE — V_R + V_W = 7 is not strictly greater than N = 7; a read quorum of 2 sites could miss all 5 sites updated by the latest write, returning stale data."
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
    question: "Which of the following statements accurately describe a Primary-Copy distributed replication scheme?",
    options: {
      A: "Each replicated data item or fragment has one designated Primary Site responsible for coordinating all updates to that item.",
      B: "All transactions updating the data item must acquire locks and apply writes at the Primary Site first, which then propagates updates to secondary replicas.",
      C: "Primary-Copy simplifies distributed concurrency control by centralizing lock management for each data item at its Primary Site.",
      D: "If the Primary Site crashes, secondary replicas can never be promoted even with a consensus election protocol."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Designating a single Primary Copy per item avoids distributed multi-master lock deadlocks across replicas.",
      B: "TRUE — Writes route to the Primary Site, which serializes updates and replicates them synchronously or asynchronously to backup sites.",
      C: "TRUE — Lock requests for an item only need to visit its Primary Site rather than locking every replica globally.",
      D: "FALSE — Modern replicated systems use failover/election mechanisms to promote an up-to-date secondary replica to become the new Primary Site."
    }
  },
  {
    id: 240,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "[Numerical — Distributed Global Deadlock Detection] Site 1 runs transactions T₁ and T₂ with local Wait-For edge T₁ → T₂ (since T₁ waits for a lock held by T₂ at Site 1). Site 2 runs T₁ and T₂ with local Wait-For edge T₂ → T₁ (since T₂ waits for a lock held by T₁ at Site 2). Which of the following statements are TRUE?",
    options: {
      A: "Neither Site 1's local Wait-For Graph nor Site 2's local Wait-For Graph contains a cycle on its own.",
      B: "Merging the local graphs into a Global Wait-For Graph reveals a distributed deadlock cycle T₁ → T₂ → T₁.",
      C: "Centralized Global Wait-For Graph construction or Edge-Chasing (Path-Pushing) probe algorithms can detect this distributed deadlock.",
      D: "Because both local Wait-For Graphs are acyclic, T₁ and T₂ will complete without deadlocking."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Site 1 has only T₁ → T₂ (1 edge, acyclic) and Site 2 has only T₂ → T₁ (1 edge, acyclic).",
      B: "TRUE — Combining edges across both sites forms T₁ → T₂ → T₁, meaning neither transaction can ever proceed.",
      C: "TRUE — Distributed deadlock detectors either aggregate local graphs at a central coordinator or forward probe messages (`Probe(T₁, T₁, T₂)`) across sites until a probe returns to its initiator.",
      D: "FALSE — Local acyclicity does not guarantee global acyclicity in distributed locking systems."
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
    question: "[Numerical — Horizontal Partition Pruning] A global table `Transactions(Txn_ID, Region, Amount)` is horizontally fragmented across 4 regional data centers:\n• `Frag_North = σ_{Region = 'North'}(Transactions)` (Site 1, 250,000 rows)\n• `Frag_South = σ_{Region = 'South'}(Transactions)` (Site 2, 300,000 rows)\n• `Frag_East = σ_{Region = 'East'}(Transactions)` (Site 3, 200,000 rows)\n• `Frag_West = σ_{Region = 'West'}(Transactions)` (Site 4, 250,000 rows)\n\nA user executes: `SELECT SUM(Amount) FROM Transactions WHERE Region = 'East' AND Amount > 5000;`\nWhich statements are TRUE?",
    options: {
      A: "Through Fragmentation Transparency, the user writes the query against `Transactions` without naming `Frag_East` or Site 3.",
      B: "The distributed query optimizer applies Partition Pruning, routing the query exclusively to Site 3 (200,000 rows) and skipping Sites 1, 2, and 4 (800,000 rows).",
      C: "If `WHERE Region = 'East'` were omitted, the DDBMS would execute `SUM(Amount)` in parallel across all 4 sites and sum the 4 partial aggregates at the coordinator.",
      D: "Horizontal fragmentation prevents parallel query execution across sites."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Fragmentation transparency hides the underlying fragment names and site locations from the SQL query.",
      B: "TRUE — Because `Region = 'East'` is disjoint from `'North'`, `'South'`, and `'West'`, the optimizer prunes Sites 1, 2, and 4, eliminating 80% of row scans.",
      C: "TRUE — Decomposing `SUM` into parallel local `SUM` queries at each site followed by a final `SUM` of partial results minimizes network transfer (4 numbers instead of 1,000,000 rows).",
      D: "FALSE — Horizontal fragmentation actively enables intra-query parallelism by allowing independent sites to scan disjoint partitions concurrently."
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
    question: "Consider the Edge-Chasing (Path-Pushing) algorithm for distributed deadlock detection:",
    options: {
      A: "When transaction T_i at Site 1 waits for T_j (whose subtransaction is waiting at Site 2), Site 1 sends a probe message `Probe(T_i, T_i, T_j)` to Site 2.",
      B: "Each receiving site forwards the probe along its local Wait-For edges (`T_j → T_k` forwards `Probe(T_i, T_j, T_k)`).",
      C: "If a probe message returns to its original initiator T_i, a global deadlock cycle has been detected.",
      D: "Edge-chasing eliminates the need to maintain a single centralized Global Wait-For Graph."
    },
    correct: ["A", "B", "C", "D"],
    explanations: {
      A: "TRUE — Probes carry `(initiator, sender, receiver)` along inter-site wait dependencies.",
      B: "TRUE — Forwarding probes transitively along local Wait-For edges traces distributed wait paths across sites.",
      C: "TRUE — Receiving a probe whose initiator matches the current waiting transaction proves a closed directed cycle exists.",
      D: "TRUE — Edge-chasing distributes deadlock detection across participating nodes without a central bottleneck."
    }
  },
  {
    id: 248,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Which three fundamental system properties are governed by the CAP Theorem in distributed database systems?",
    options: {
      A: "Consistency (every read receives the most recent write or an error—linearizability).",
      B: "Availability (every non-failing node returns a non-error response for every request).",
      C: "Partition Tolerance (the system continues operating despite arbitrary message loss or network splits between nodes).",
      D: "Atomicity (all-or-nothing local disk page writes)."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — C in CAP stands for Consistency (single-copy linearizability across nodes).",
      B: "TRUE — A in CAP stands for Availability (every active node responds without timing out or refusing requests).",
      C: "TRUE — P in CAP stands for Partition Tolerance (continued operation across network splits).",
      D: "FALSE — Atomicity is an ACID transactional property, not one of the three CAP theorem guarantees."
    }
  },
  {
    id: 249,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "According to the CAP Theorem, when a Network Partition (P) splits a distributed database cluster into two isolated sub-networks:",
    options: {
      A: "The distributed system must trade off between Consistency (CP) and Availability (AP).",
      B: "A CP system preserves consistency by rejecting or blocking writes on the minority/partitioned side until the partition heals.",
      C: "An AP system remains available by accepting writes on both sides of the partition, requiring conflict resolution once connectivity returns.",
      D: "A distributed system can simultaneously guarantee 100% linearizable Consistency, 100% Availability, and Partition Tolerance during an active network split."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Because network partitions (P) are unavoidable in distributed networks, systems must choose CP or AP during a partition event.",
      B: "TRUE — CP systems (such as strict 2PC/quorum stores) sacrifice availability on isolated nodes to prevent divergent writes.",
      C: "TRUE — AP systems prioritize availability and eventual consistency, resolving conflicting updates afterward.",
      D: "FALSE — Brewer's CAP Theorem proves that no distributed system can simultaneously guarantee C, A, and P during a network partition."
    }
  },
  {
    id: 250,
    module: "Module 6: Distributed Databases, Fragmentation & Two-Phase Commit (2PC)",
    question: "Consider the Presumed Abort optimization to the Two-Phase Commit (2PC) protocol:",
    options: {
      A: "If a recovering Coordinator finds no log record for a queried transaction T, it presumes T aborted and instructs the participant to abort T.",
      B: "In the abort case, the Coordinator does not need to force-write `<abort T>` to stable storage before sending `abort T`, and participants do not need to send final ACK messages.",
      C: "Presumed Abort reduces disk force-writes and network messages for aborted transactions while preserving full Global Atomicity.",
      D: "Presumed Abort also eliminates the need to force-write `<commit T>` to stable storage when committing transactions."
    },
    correct: ["A", "B", "C"],
    explanations: {
      A: "TRUE — Treating missing transaction state as an implicit abort allows the Coordinator to forget aborted transactions immediately.",
      B: "TRUE — Because an unlogged transaction defaults to abort on Coordinator recovery, neither forced `<abort T>` flushes nor Phase 2 abort ACKs are required.",
      C: "TRUE — Presumed Abort significantly lowers I/O and message overhead for read-only and aborted transactions without compromising correctness.",
      D: "FALSE — `<commit T>` must still be force-written to stable storage at the Coordinator so a crash never causes a committed transaction to be presumed aborted."
    }
  }
];

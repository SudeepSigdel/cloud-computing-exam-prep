# Model Answers — Unit 4: Cloud Programming Models ⭐⭐⭐

---

## A4.1 [10] Explain MapReduce programming model with an example.
**Intro:** MapReduce (Google) is a programming model and runtime for **processing huge datasets in parallel on clusters of commodity machines**. The programmer writes only **map** and **reduce**; the framework handles splitting, scheduling, communication and failures.

**Functions:**
- `map(k1,v1) → list(k2,v2)` — emits intermediate key/value pairs.
- `reduce(k2, list(v2)) → list(v3)` — aggregates values of each key.

```mermaid
flowchart LR
    I["Input split"] --> M1["Map"] & M2["Map"] & M3["Map"]
    M1 & M2 & M3 --> S["Shuffle & sort"]
    S --> R1["Reduce"] & R2["Reduce"] --> O["Output"]
```
**Steps:** input split → map → (combiner) → partition/shuffle/sort → reduce → output to distributed FS.

**Example — word count** (input "cat dog cat", "dog cat"):
Map → (cat,1)(dog,1)(cat,1)(dog,1)(cat,1); Shuffle → cat:[1,1,1], dog:[1,1]; Reduce → (cat,3)(dog,2).

**Architecture:** master (job tracker) assigns tasks to workers; **data locality** via GFS/HDFS; **fault tolerance** by re-executing failed tasks, speculative execution.
**Applications:** word count, inverted index, log analysis, distributed grep, PageRank.
**Limitation:** batch only, poor for iterative/real-time.

---

## A4.2 [5–10] Explain parallel efficiency of MapReduce.
**Speedup** S(p) = T₁/Tₚ; **Parallel efficiency** E = S(p)/p = T₁/(p·Tₚ). Ideal E = 100 %.
*Example:* T₁ = 100 min, T₁₀ = 12.5 min → S = 8, E = 80 %.
**Amdahl's law:** S = 1/(f + (1−f)/p) — serial fraction f limits speedup.
**Losses:** shuffle/network cost, stragglers & data skew, serial setup/merge, task start-up overhead, disk I/O, re-execution of failures.
**Improve:** combiner, good partitioner, data locality, speculative execution, correct number of tasks, compression, large splits.

---

## A4.3 [5–10] Explain thread programming. Mention its issues.
**Thread** = lightweight unit of execution within a process sharing memory. **Thread programming** = programmer explicitly creates, starts, synchronizes and joins threads to run code concurrently (Java Thread, pthreads, Aneka thread model for distributed threads).
**Life cycle:** New → Runnable → Running → Blocked/Waiting → Terminated.
**Issues:** race conditions, **deadlock**, starvation, need for synchronization (locks, semaphores, monitors), context-switch overhead, hard debugging; bounded by single machine's memory.
**Aneka Thread Model:** local thread API extended so threads run on remote nodes transparently.

---

## A4.4 [5–10] Explain task programming and task computing categories.
**Task** = independent unit of work with defined input/output, scheduled by runtime onto available resources; programmer does not manage threads.
**Categories:** **HPC** (tightly coupled, short), **HTC** (long-running bag-of-tasks), **MTC** (many small, possibly dependent tasks).
**Models:** bag-of-tasks, workflows (DAG), parameter sweep. **Tools:** Aneka Task model, Condor, Globus, Pegasus.
**Features:** independent, coarse-grained, scheduler-driven, fault tolerant by re-running.

---

## A4.5 [10] Compare Thread, Task and MapReduce programming models.
| | Thread | Task | MapReduce |
|---|---|---|---|
| Level | Low | Medium | High |
| Programmer does | Create, sync threads | Define tasks, deps | Write map & reduce |
| Memory | Shared (one node) | Distributed | Shared-nothing distributed |
| Granularity | Fine | Coarse | Data-parallel |
| Fault tolerance | Manual | Re-run task | Automatic |
| Scalability | Limited | Good | Very high |
| Difficulty | Hard | Moderate | Easy |
| Best for | Concurrency within a node | Scientific workflows | Big-data batch |
| Example | Java/Aneka threads | Condor/Aneka tasks | Hadoop |

---

## A4.6 [5–10] Explain enterprise batch processing using MapReduce.
**Batch processing** = non-interactive processing of large data volumes on schedule (billing, payroll, ETL, log/sales reports).
**Why MapReduce:** linear scalability on commodity clusters, fault tolerance, handles unstructured data, simple model, low cost, high throughput.
**Pipeline:** ingest to HDFS → chained MR jobs (clean → join → aggregate) → load to warehouse/BI → reports.
**Tools:** Hadoop, Hive/Pig, Oozie, Sqoop, Amazon EMR, Aneka MapReduce.
**Examples:** web-log analysis, ETL, fraud detection, recommendation, indexing.
**Limitations:** latency; not for real-time (use streaming engines).

---

## A4.7 [5] Short notes: Hadoop / HDFS.
**Hadoop** = open-source framework for distributed storage (**HDFS**) and processing (**MapReduce**) of big data on commodity clusters. **HDFS:** NameNode (metadata) + DataNodes (blocks, default 128 MB, replicated ×3). **MapReduce:** JobTracker/TaskTracker (YARN in v2). Ecosystem: Hive, Pig, HBase, Sqoop, Oozie, Spark.

---

## A4.8 [5] Write a MapReduce solution for another problem (inverted index / max temperature).
**Max temperature per year:** Map: for each record emit (year, temp). Reduce: for each year take max(temps). Combiner can also take max locally.
**Inverted index:** Map emits (word, docID); Reduce collects list of docIDs per word.

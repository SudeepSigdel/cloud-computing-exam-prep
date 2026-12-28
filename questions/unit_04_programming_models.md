## Explain MapReduce programming model with an example. | 10 | predicted
Keywords: map; reduce; key-value pairs; shuffle and sort; combiner; fault tolerance; data locality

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

## Explain parallel efficiency of MapReduce. | 5–10 | predicted
Keywords: speedup; efficiency; Amdahl's law; shuffle overhead; stragglers; data skew

**Speedup** S(p) = T₁/Tₚ; **Parallel efficiency** E = S(p)/p = T₁/(p·Tₚ). Ideal E = 100 %.
*Example:* T₁ = 100 min, T₁₀ = 12.5 min → S = 8, E = 80 %.
**Amdahl's law:** S = 1/(f + (1−f)/p) — serial fraction f limits speedup.
**Losses:** shuffle/network cost, stragglers & data skew, serial setup/merge, task start-up overhead, disk I/O, re-execution of failures.
**Improve:** combiner, good partitioner, data locality, speculative execution, correct number of tasks, compression, large splits.

## Explain thread programming. Mention its issues. | 5–10 | predicted
Keywords: thread; shared memory; synchronization; deadlock; race condition; Aneka thread model

**Thread** = lightweight unit of execution within a process sharing memory. **Thread programming** = programmer explicitly creates, starts, synchronizes and joins threads to run code concurrently (Java Thread, pthreads, Aneka thread model for distributed threads).
**Life cycle:** New → Runnable → Running → Blocked/Waiting → Terminated.
**Issues:** race conditions, **deadlock**, starvation, need for synchronization (locks, semaphores, monitors), context-switch overhead, hard debugging; bounded by single machine's memory.
**Aneka Thread Model:** local thread API extended so threads run on remote nodes transparently.

## Explain task programming and task computing categories. | 5–10 | predicted
Keywords: unit of work; scheduler; HPC; HTC; MTC; bag-of-tasks; workflow DAG

**Task** = independent unit of work with defined input/output, scheduled by runtime onto available resources; programmer does not manage threads.
**Categories:** **HPC** (tightly coupled, short), **HTC** (long-running bag-of-tasks), **MTC** (many small, possibly dependent tasks).
**Models:** bag-of-tasks, workflows (DAG), parameter sweep. **Tools:** Aneka Task model, Condor, Globus, Pegasus.
**Features:** independent, coarse-grained, scheduler-driven, fault tolerant by re-running.

## Compare Thread, Task and MapReduce programming models. | 10 | predicted
Keywords: abstraction level; memory model; granularity; fault tolerance; scalability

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

## Explain enterprise batch processing using MapReduce. | 5–10 | predicted
Keywords: batch; ETL; commodity cluster; HDFS; chained jobs; fault tolerance; latency

**Batch processing** = non-interactive processing of large data volumes on schedule (billing, payroll, ETL, log/sales reports).
**Why MapReduce:** linear scalability on commodity clusters, fault tolerance, handles unstructured data, simple model, low cost, high throughput.
**Pipeline:** ingest to HDFS → chained MR jobs (clean → join → aggregate) → load to warehouse/BI → reports.
**Tools:** Hadoop, Hive/Pig, Oozie, Sqoop, Amazon EMR, Aneka MapReduce.
**Examples:** web-log analysis, ETL, fraud detection, recommendation, indexing.
**Limitations:** latency; not for real-time (use streaming engines).

## Short notes: Hadoop / HDFS. | 5 | predicted
Keywords: HDFS; NameNode; DataNode; blocks; replication 3; MapReduce; YARN

**Hadoop** = open-source framework for distributed storage (**HDFS**) and processing (**MapReduce**) of big data on commodity clusters. **HDFS:** NameNode (metadata) + DataNodes (blocks, default 128 MB, replicated ×3). **MapReduce:** JobTracker/TaskTracker (YARN in v2). Ecosystem: Hive, Pig, HBase, Sqoop, Oozie, Spark.

## Write a MapReduce solution for another problem (inverted index / max temperature). | 5 | predicted
Keywords: map emits key-value; shuffle groups by key; reduce aggregates; combiner

**Max temperature per year:** Map: for each record emit (year, temp). Reduce: for each year take max(temps). Combiner can also take max locally.
**Inverted index:** Map emits (word, docID); Reduce collects list of docIDs per word.

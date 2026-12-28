> Heaviest unit (12 hrs). **MapReduce** is near-certain; know the word-count example with all phases, parallel efficiency, and the Thread vs Task vs MapReduce comparison. Source: Buyya et al., *Mastering Cloud Computing*.

## 4.1 Why Parallel Programming in the Cloud? | basic

> [!PLAIN] Many machines only help if the work is split into pieces.

> [!KEY] Three ways to split work, low to high level: ==threads, tasks, MapReduce==.

Cloud offers **many processors/VMs**. To exploit them, applications must be split into **concurrent units of work**. Three abstractions, from low- to high-level: **Threads → Tasks → MapReduce**.

## 4.2 Thread Programming | must

> [!PLAIN] You manage the workers yourself: create them, coordinate them, stop them.

> [!KEY] A thread is the ==smallest unit of execution in a process and shares its memory==; the programmer handles synchronization.

**Thread** = smallest unit of execution inside a **process**; threads of a process **share memory** (heap, code, data) but have own stack/registers.

**Thread programming:** the programmer **explicitly creates, starts, synchronizes and terminates threads** to achieve concurrency (Java `Thread`, POSIX pthreads, .NET `Thread`). In cloud (Aneka): *Aneka Thread Model* runs "distributed threads" on remote nodes.

**Thread life cycle:** New → Runnable → Running → Waiting/Blocked → Terminated.

**Issues:** race conditions, **deadlock**, starvation, **synchronization** (locks, semaphores, monitors, `synchronized`), overhead of context switch, shared-memory bound (one machine).

**Pros:** fine-grained control, efficient in shared memory. **Cons:** hard to write/debug, programmer handles all synchronization, does not scale naturally across machines.

## 4.3 Task Programming | must

> [!PLAIN] You describe jobs; the system decides who runs them and when.

> [!KEY] A task is an ==independent unit of work placed by a scheduler==: HPC, HTC or MTC.

**Task** = a **unit of work** (a piece of code/program with input and output) that can be **scheduled independently**. The programmer defines the tasks; a **runtime/scheduler** decides where and when to execute them (no explicit thread management).

**Task computing categories:**
| Category | Meaning |
|---|---|
| **High-Performance Computing (HPC)** | Tightly coupled, short, many CPUs (MPI) |
| **High-Throughput Computing (HTC)** | Long-running loosely coupled **bag of tasks** over long time |
| **Many-Task Computing (MTC)** | Many small/heterogeneous tasks, some dependencies, short time |

**Task models:** bag-of-tasks (independent), **workflow / DAG** (dependencies), parameter sweep.
**Frameworks:** Aneka Task Programming Model, Condor, Globus, Pegasus.
**Characteristics:** independent execution, scheduling by middleware, fault tolerance (re-run failed task), coarse-grained.

## 4.4 MapReduce Programming | must

> [!PLAIN] Many workers each count their own part, then results are added up by key.

> [!KEY] MapReduce processes large data in parallel with ==map(k1,v1) → list(k2,v2)== and ==reduce(k2,list(v2)) → list(v3)==.

**Definition:** A **programming model + runtime (Google, 2004)** for processing **very large data sets in parallel** on a cluster of commodity machines. The programmer writes only two functions — **Map** and **Reduce**; the framework handles partitioning, scheduling, fault tolerance and communication.

**Functions:**
- `map(k1, v1) → list(k2, v2)` — processes input records, emits intermediate key–value pairs.
- `reduce(k2, list(v2)) → list(v3)` — merges all values with same key.

**Execution flow:**
```mermaid
flowchart LR
    I["Input data<br/>(split into blocks)"] --> M1["Map 1"] & M2["Map 2"] & M3["Map 3"]
    M1 & M2 & M3 --> SH["Shuffle & Sort<br/>(group by key)"]
    SH --> R1["Reduce 1"] & R2["Reduce 2"]
    R1 & R2 --> O["Output files"]
```
**Phases:** 1) **Input split** 2) **Map** 3) (optional **Combiner** — local mini-reduce) 4) **Partition + Shuffle + Sort** 5) **Reduce** 6) **Output**.

**Word-count example** — input: `"cat dog cat"`, `"dog cat"`
| Phase | Result |
|---|---|
| Map | (cat,1)(dog,1)(cat,1) ; (dog,1)(cat,1) |
| Shuffle/sort | cat→[1,1,1] ; dog→[1,1] |
| Reduce | (cat,3) (dog,2) |
```
map(String key, String value):          reduce(String word, Iterator counts):
    for each word w in value:               sum = 0
        Emit(w, 1)                          for each c in counts: sum += c
                                            Emit(word, sum)
```
**Architecture (master–worker):** **Master (JobTracker)** schedules map/reduce tasks, tracks status, re-executes failed tasks; **Workers (TaskTrackers)** run tasks; data on **GFS / HDFS** (data locality — move computation to data).
**Fault tolerance:** worker heartbeat; failed task re-run on another node; **speculative execution** for stragglers; master checkpoint.
**Applications:** word count, inverted index, distributed grep, log analysis, PageRank, sorting, ML.
**Implementations:** **Hadoop**, Google MapReduce, Aneka MapReduce, Amazon EMR, Azure HDInsight.
**Limitations:** batch-oriented, not suitable for iterative/interactive/low-latency jobs, disk I/O heavy (Spark improves).

## 4.5 Parallel Efficiency of MapReduce | must

> [!PLAIN] Ten machines are rarely ten times faster. This measures how close you get.

> [!KEY] ==Speedup S = T₁ / Tₚ; efficiency E = S / p.==

Measures how well adding nodes speeds up a job.

- **Speedup** S(p) = T₁ / Tₚ (time on 1 processor ÷ time on p processors)
- **Parallel efficiency** E(p) = S(p) / p = T₁ / (p · Tₚ) → ideal = 1 (100 %).
- **Amdahl's law:** S(p) = 1 / (f + (1−f)/p), where f = serial fraction.

**Example:** job takes 100 min on 1 node, 12.5 min on 10 nodes → S = 8, **E = 8/10 = 80 %**.

**Factors reducing efficiency in MapReduce:** (1) **Shuffle/communication overhead** (network) (2) **Stragglers / load imbalance / data skew** (3) **Serial parts** — job setup, final merge, single reducer (4) **Task start-up / scheduling overhead** for small tasks (5) **Disk I/O** between phases (6) **Fault recovery** re-execution (7) Too many/few tasks vs slots.
**Improvements:** combiners, good partitioner, data locality, speculative execution, right number of map/reduce tasks, compress intermediate data, large input splits.

## 4.6 Enterprise Batch Processing Using MapReduce | imp

> [!PLAIN] Large jobs run in bulk on a schedule, like nightly reports.

> [!KEY] Batch processing is ==non-interactive bulk processing==; MapReduce fits because it is scalable and fault tolerant.

**Batch processing:** running large volumes of data **non-interactively, in bulk, on schedule** (nightly) — payroll, billing, ETL, log analysis, reports, data warehouse loading.

**Why MapReduce fits:** scales on commodity clusters, fault tolerant, handles huge **unstructured/semi-structured** data, simple model, low cost, high throughput.
**Typical enterprise uses:** web-log/clickstream analysis, **ETL**, recommendation & fraud analysis, **sales reports**, indexing/search, sensor data, data mining.
**Pipeline:** ingest (HDFS) → MapReduce jobs (chained) → aggregate → load to DW/BI → report.
**Tools:** Hadoop, Hive/Pig (SQL-like over MR), Oozie (job workflow), Sqoop (import RDBMS), Amazon EMR.
**Limits:** latency (not real-time), complexity for multi-step jobs.

## 4.7 Comparison: Thread vs Task vs MapReduce | must

> [!PLAIN] The three programming models side by side.

> [!KEY] Thread is ==low level, shared memory==; task is ==independent jobs==; MapReduce is ==data parallel and automatic==.

| Aspect | **Thread** | **Task** | **MapReduce** |
|---|---|---|---|
| Abstraction level | Low (execution unit) | Medium (unit of work) | High (data-parallel model) |
| Programmer controls | Creation, sync, lifecycle | Define tasks & dependencies | Only map & reduce functions |
| Memory model | **Shared memory** (one machine) | Distributed nodes | Distributed, shared-nothing |
| Parallelism | Fine-grained | Coarse-grained, independent jobs | Data parallel on huge datasets |
| Scheduling | Programmer/OS | Runtime scheduler | Framework (master) |
| Fault tolerance | Manual | Re-run failed tasks | Automatic |
| Scalability | Limited by machine | Good | Very high |
| Difficulty | Hardest | Moderate | Easiest |
| Best for | Concurrency in one node | Scientific workflows, bag of tasks | Big-data batch analytics |
| Examples | Java threads, Aneka threads | Aneka tasks, Condor | Hadoop, Aneka MapReduce |

## Which is which | must

> [!PLAIN] The pairs in this unit that are easiest to swap by mistake. Cover the middle columns and test yourself.

| Don't mix up | First one is | Second one is | Quick test |
|---|---|---|---|
| **Thread** / **Task** | You manage execution | A scheduler manages it | Who decides where it runs? |
| **HPC** / **HTC** / **MTC** | HPC: tightly coupled, short | HTC: long bag of tasks; MTC: many small linked tasks | Coupled, long or many? |
| **Map** / **Reduce** | Emits key-value pairs | Combines all values of one key | Splitting or summing? |
| **Combiner** / **Reducer** | Local mini-sum on one mapper | Final sum across all mappers | Before or after shuffle? |
| **Speedup** / **Efficiency** | How many times faster | Speedup divided by processors | Did you divide by p? |

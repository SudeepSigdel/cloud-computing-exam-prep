> Heaviest unit (12 hrs). **MapReduce** is near-certain; know the word-count example with all phases, parallel efficiency, and the Thread vs Task vs MapReduce comparison. Source: Buyya et al., *Mastering Cloud Computing*.

## 4.1 Why Parallel Programming in the Cloud? | basic

> [!PLAIN] Many machines only help if the work is split into pieces.

> [!KEY] Three ways to split work, low to high level: ==threads, tasks, MapReduce==.

> [!WHY]
> If one person counts a million votes, it takes weeks. With a hundred people it can be done in a day, but only if somebody **divides the ballots, coordinates the counting and adds the results**. Programs have the same problem. Renting a hundred machines does not make a program faster by itself; it must be written so that parts can run at the same time. A **programming model** is a ready pattern for doing this.

Cloud offers **many processors/VMs**. To exploit them, applications must be split into **concurrent units of work**. Three abstractions, from low- to high-level: **Threads → Tasks → MapReduce**.

> [!POINTS]
> - **Concurrent units of work:** parts of a program that can make progress at the same time.
> - **Thread model (low level):** you create and control each worker yourself. Most control, most work.
> - **Task model (middle level):** you describe the jobs, and a scheduler chooses the machines.
> - **MapReduce model (high level):** you write two functions, and the framework does the rest. Least control, least work.
> - **Reasons for parallel programming:** results come *faster*, *larger data* can be handled than one machine can store, and the rented machines are *fully used*.

## 4.2 Thread Programming | must

> [!PLAIN] You manage the workers yourself: create them, coordinate them, stop them.

> [!KEY] A thread is the ==smallest unit of execution in a process and shares its memory==; the programmer handles synchronization.

> [!WHY]
> A **process** is a running program with its own memory. A **thread** is one worker inside it. When you type in a word processor, one thread shows the letters, another checks spelling and a third saves the file. All of them see the same document because they **share memory**.
>
> Sharing makes threads quick, and also dangerous: two threads changing the same value at the same moment can spoil it. So the programmer must make them take turns, which is called **synchronization**.

**Thread** = smallest unit of execution inside a **process**; threads of a process **share memory** (heap, code, data) but have own stack/registers.

**Thread programming:** the programmer **explicitly creates, starts, synchronizes and terminates threads** to achieve concurrency (Java `Thread`, POSIX pthreads, .NET `Thread`). In cloud (Aneka): *Aneka Thread Model* runs "distributed threads" on remote nodes.

> [!POINTS]
> **Life cycle of a thread:**
> - **New:** the thread object is created but not started.
> - **Runnable:** it is ready and waiting for the CPU.
> - **Running:** the CPU is executing it.
> - **Waiting / blocked:** it has paused, for example until a file is read or a lock is free.
> - **Terminated:** its work is finished.
>
> **Problems to handle:**
> - **Race condition:** the result depends on which thread happens to run first. *Example:* two threads read a balance of 100, both add 50, and the final value is 150 instead of 200.
> - **Synchronization:** controlling access so that only one thread uses shared data at a time. The tools are **locks**, **semaphores** and **monitors**.
> - **Deadlock:** two threads wait for each other for ever. A holds lock 1 and wants lock 2; B holds lock 2 and wants lock 1.
> - **Starvation:** a thread never gets its turn, because others are always preferred.
> - **Context-switch overhead:** time is lost whenever the CPU changes from one thread to another.
>
> **Advantages:** quick communication through shared memory, and fine control over execution.
>
> **Disadvantages:** hard to write and debug, all synchronization is the programmer's job, and ordinary threads cannot go beyond one machine.
>
> **In the cloud:** Aneka's *Thread Model* offers "distributed threads". They are written like normal threads but run on remote nodes, so they do not share memory as local threads do.

## 4.3 Task Programming | must

> [!PLAIN] You describe jobs; the system decides who runs them and when.

> [!KEY] A task is an ==independent unit of work placed by a scheduler==: HPC, HTC or MTC.

> [!WHY]
> With threads you manage workers. With tasks you only write a **to-do list**. Imagine giving a courier office 500 parcels: you say what must be delivered, and the office decides which rider takes which parcel. If a rider falls ill, the parcel goes to another. A task carries its own input, program and output, so it can run on any machine, and it can be run again if it fails.

**Task** = a **unit of work** (a piece of code/program with input and output) that can be **scheduled independently**. The programmer defines the tasks; a **runtime/scheduler** decides where and when to execute them (no explicit thread management).

**Task computing categories:**
| Category | Meaning |
|---|---|
| **High-Performance Computing (HPC)** | Tightly coupled, short, many CPUs (MPI) |
| **High-Throughput Computing (HTC)** | Long-running loosely coupled **bag of tasks** over long time |
| **Many-Task Computing (MTC)** | Many small/heterogeneous tasks, some dependencies, short time |

> [!POINTS]
> **Categories of task computing:**
> - **HPC (High-Performance Computing):** one big problem solved as fast as possible by processors that communicate constantly (*tightly coupled*). *Example:* weather simulation using **MPI** (Message Passing Interface).
> - **HTC (High-Throughput Computing):** a very large number of independent jobs completed over weeks or months. What matters is how many jobs finish, not the speed of one. *Example:* analysing thousands of gene sequences.
> - **MTC (Many-Task Computing):** between the two: a great many short tasks, some depending on others, finished in a short time.
>
> **Task models:**
> - **Bag of tasks:** independent tasks that may run in any order.
> - **Workflow (DAG):** tasks with dependencies, drawn as a *directed acyclic graph*: arrows show which task must finish first, and there are no loops.
> - **Parameter sweep:** the same program run many times with different input values.
>
> **Characteristics:**
> - **Independent execution:** each task carries what it needs.
> - **Automatic scheduling:** middleware chooses the machine and the time.
> - **Fault tolerance:** a failed task is simply run again on another node.
> - **Coarse-grained:** each task is fairly large, so little time is lost in communication.
>
> **Frameworks:** Aneka Task Model, Condor (uses idle computers), Globus (grid toolkit) and Pegasus (scientific workflows).

## 4.4 MapReduce Programming | must

> [!PLAIN] Many workers each count their own part, then results are added up by key.

> [!KEY] MapReduce processes large data in parallel with ==map(k1,v1) → list(k2,v2)== and ==reduce(k2,list(v2)) → list(v3)==.

> [!WHY]
> You want to count how often each word appears in a whole library. Give each friend one shelf. Each friend writes a slip for every word: "cat, 1" (**Map**). The slips are then sorted into piles, one pile per word (**Shuffle**). Finally, someone counts each pile (**Reduce**). Nobody had to read the whole library, and if a friend goes home, their shelf is given to somebody else.
>
> That is all of MapReduce. Google published it in 2004 because writing parallel programs by hand for thousands of machines was too difficult. With MapReduce, the programmer writes only the map and reduce functions, and the framework does the hard part.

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

> [!POINTS]
> **Phases:**
> 1. **Input split:** the big file is cut into pieces, commonly 64 or 128 MB, and each piece goes to one map task.
> 2. **Map:** your function reads each record and gives out intermediate **key-value pairs**, such as (cat, 1).
> 3. **Combiner (optional):** adds up values on the same machine before sending them, so less data crosses the network.
> 4. **Partition:** decides which reducer receives which key, usually by *hash(key) mod number of reducers*.
> 5. **Shuffle and sort:** pairs are moved across the network, so that all values of one key arrive together, in sorted order.
> 6. **Reduce:** your function receives a key with all its values and combines them, for example by adding.
> 7. **Output:** the results are written to the distributed file system.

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

> [!POINTS]
> **Architecture (master and workers):**
> - **Master (JobTracker in Hadoop 1):** gives map and reduce tasks to machines, watches progress and restarts failed tasks.
> - **Workers (TaskTrackers):** run the tasks and report back regularly.
> - **Distributed file system (GFS or HDFS):** stores the data in blocks on many machines, with copies.
> - **Data locality:** the program is sent to the machine that already holds the data, because moving a small program is cheaper than moving a large file.
>
> **Fault tolerance:**
> - **Heartbeat:** each worker sends a regular "I am alive" signal. If it stops, the worker is considered dead.
> - **Re-execution:** its tasks are run again on another machine.
> - **Speculative execution:** a very slow task (*straggler*) is also started on a second machine, and the result that finishes first is used.
>
> **Applications:** word count, building a search index, searching log files (*distributed grep*), sorting, and PageRank.
>
> **Implementations:** Hadoop, Google MapReduce, Aneka MapReduce, Amazon EMR, Azure HDInsight.
>
> **Limitations:**
> - **Batch only:** answers take minutes or hours, so it does not suit live queries.
> - **Poor for iterative work:** machine learning repeats steps many times, and each round reads the disk again.
> - **Heavy disk use:** intermediate results are written to disk. **Spark** is faster because it keeps data in memory.

## 4.5 Parallel Efficiency of MapReduce | must

> [!PLAIN] Ten machines are rarely ten times faster. This measures how close you get.

> [!KEY] ==Speedup S = T₁ / Tₚ; efficiency E = S / p.==

> [!WHY]
> If one worker builds a wall in 10 days, will 10 workers build it in 1 day? No: they wait for each other, share tools and some steps cannot be split. Computers behave the same way. **Speedup** tells you how many times faster the job became. **Efficiency** tells you how much of the added power was really used. An efficiency of 80 % means that 20 % of the power went on waiting, moving data and starting tasks.

Measures how well adding nodes speeds up a job.

> [!POINTS]
> **Terms and formulas:**
> - **Speedup, S(p) = T₁ / Tₚ:** time on one processor divided by time on p processors.
> - **Parallel efficiency, E(p) = S(p) / p:** speedup divided by the number of processors. The ideal is 1, or 100 %.
> - **Amdahl's law, S(p) = 1 / (f + (1 − f)/p):** here f is the *serial fraction*, the part that cannot be parallel. It shows that this part limits the speedup however many machines you add. *Example:* if f = 0.1, the speedup can never pass 10.
>
> **Worked example:** a job takes 100 minutes on 1 node and 12.5 minutes on 10 nodes.
> - S = 100 / 12.5 = **8**, so it is 8 times faster.
> - E = 8 / 10 = 0.8 = **80 %**, so one fifth of the power is lost as overhead.
>
> **What reduces efficiency:**
> - **Shuffle cost:** moving intermediate data across the network is often the slowest step.
> - **Data skew:** one key has far more data than others, so one reducer works long after the rest have finished.
> - **Stragglers:** one slow machine delays the whole job, because reduce must wait for every map.
> - **Serial parts:** job set-up and the final merge cannot be divided.
> - **Start-up overhead:** with many tiny tasks, more time goes on starting them than on working.
> - **Disk I/O:** results are written to disk between the phases.
> - **Failure recovery:** repeated tasks use extra time.
>
> **How to improve it:**
> - **Use a combiner:** less data to shuffle.
> - **Use a good partitioner:** work is spread evenly over the reducers.
> - **Keep data locality:** run each map where its data is.
> - **Use speculative execution:** a second copy of a slow task removes the wait.
> - **Compress intermediate data** and **use reasonably large splits**, to reduce transfer and start-up costs.

## 4.6 Enterprise Batch Processing Using MapReduce | imp

> [!PLAIN] Large jobs run in bulk on a schedule, like nightly reports.

> [!KEY] Batch processing is ==non-interactive bulk processing==; MapReduce fits because it is scalable and fault tolerant.

> [!WHY]
> A bank does not calculate interest each time a customer looks at the screen. It collects the whole day's transactions and processes them together at night. That is **batch processing**: work is gathered and run in bulk, with nobody waiting at the keyboard. When the nightly data grows to terabytes, one machine cannot finish before morning, so companies use MapReduce to spread the job over many cheap machines.

**Batch processing:** running large volumes of data **non-interactively, in bulk, on schedule** (nightly) — payroll, billing, ETL, log analysis, reports, data warehouse loading.

> [!POINTS]
> **Why MapReduce suits batch work:**
> - **Scalable:** if data doubles, add machines and leave the program unchanged.
> - **Fault tolerant:** a failed machine does not ruin the whole night's run, because only its tasks are repeated.
> - **Handles any format:** logs, text and JSON can be processed, not only neat tables.
> - **Low cost:** it runs on ordinary (*commodity*) machines with free software.
> - **High throughput:** it is designed to process a large total amount, even if each job is not instant.
>
> **Typical uses:**
> - **ETL (extract, transform, load):** take data from many systems, clean it, and load it into a data warehouse.
> - **Log and clickstream analysis:** find which pages visitors open and where they leave.
> - **Fraud detection and recommendation:** study millions of past records to find patterns.
> - **Reports, billing and payroll:** scheduled summaries for the business.
>
> **Steps of a typical pipeline:**
> 1. **Ingest:** copy raw data into HDFS.
> 2. **Process:** run one or more MapReduce jobs, each using the output of the last (*job chaining*).
> 3. **Aggregate:** calculate totals and summaries.
> 4. **Load:** put the results in a data warehouse.
> 5. **Report:** show them in charts for managers.
>
> **Tools:** **Hive** (SQL-like queries turned into jobs), **Pig** (data-flow scripts), **Oozie** (runs jobs in order), **Sqoop** (moves data between databases and Hadoop).
>
> **Limits:** results are not real-time, and a process with many steps becomes complicated to manage.

## 4.7 Comparison: Thread vs Task vs MapReduce | must

> [!PLAIN] The three programming models side by side.

> [!KEY] Thread is ==low level, shared memory==; task is ==independent jobs==; MapReduce is ==data parallel and automatic==.

> [!WHY]
> The three models form a ladder. As you climb from thread to task to MapReduce, **you write less and control less, and the system does more**. For cooking: threads are cooking while controlling every hand movement; tasks are giving recipes to several cooks; MapReduce is a food factory that asks you only for the "cut" and "mix" instructions.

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

> [!POINTS]
> - **Level of abstraction:** how much detail is hidden from you. Threads hide almost nothing; MapReduce hides nearly everything.
> - **Memory model:** threads share one memory. Tasks and MapReduce run on separate machines (*shared-nothing*), so data is passed through files or messages.
> - **Granularity:** the size of each unit of work. Threads are *fine-grained* (small pieces, frequent communication); tasks are *coarse-grained* (large pieces, little communication).
> - **Fault tolerance:** in threads you must handle failure yourself; a task is run again; MapReduce recovers automatically.
> - **Scalability:** threads stop at the size of one machine, while MapReduce can use thousands.
> - **When to choose which:** *threads* for responsive or shared-memory work on one machine; *tasks* for many independent jobs or scientific workflows; *MapReduce* for one simple operation over a huge amount of data.

## Which is which | must

> [!PLAIN] The pairs in this unit that are easiest to swap by mistake. Cover the middle columns and test yourself.

| Don't mix up | First one is | Second one is | Quick test |
|---|---|---|---|
| **Thread** / **Task** | You manage execution | A scheduler manages it | Who decides where it runs? |
| **HPC** / **HTC** / **MTC** | HPC: tightly coupled, short | HTC: long bag of tasks; MTC: many small linked tasks | Coupled, long or many? |
| **Map** / **Reduce** | Emits key-value pairs | Combines all values of one key | Splitting or summing? |
| **Combiner** / **Reducer** | Local mini-sum on one mapper | Final sum across all mappers | Before or after shuffle? |
| **Speedup** / **Efficiency** | How many times faster | Speedup divided by processors | Did you divide by p? |

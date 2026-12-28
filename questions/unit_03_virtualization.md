## What is virtualization? Explain its benefits. | 5 | predicted
Keywords: virtual version of resource; VM; hypervisor; utilization; isolation; consolidation

**Virtualization** is creating a **virtual version of physical resources** (server, storage, network, OS) so that **one physical machine runs several isolated VMs**, each with own OS and applications, managed by a **hypervisor**.
**Benefits:** (1) higher hardware utilization/server consolidation (2) lower cost — hardware, power, cooling, space (3) isolation and security between VMs (4) rapid provisioning, scalability (5) easy backup, snapshots, DR, **live migration** (6) run multiple OS on one machine; test/dev (7) hardware independence/portability (8) high availability, green IT.
**Drawbacks:** performance overhead, host = single point of failure, VM sprawl, licensing, hypervisor security.

## Explain different types of virtualization. | 5–10 | predicted
Keywords: server; OS-level; storage; network; desktop; application

Intro: virtualization can be applied at different resource levels.
1. **Server (hardware) virtualization** — physical server → many VMs (VMware ESXi, KVM).
2. **OS-level virtualization** — containers share host kernel (Docker, LXC).
3. **Storage virtualization** — many storage devices pooled as one logical store (SAN, RAID).
4. **Network virtualization** — virtual networks over physical (VLAN, VPN, SDN).
5. **Desktop virtualization (VDI)** — desktops hosted on central server.
6. **Application virtualization** — apps run without install (App-V).
7. **Data / memory virtualization** — unified data view; pooled RAM.

## What is a hypervisor? Explain its types with diagram. | 10 | predicted
Keywords: VMM; Type 1 bare-metal; Type 2 hosted; host OS; ESXi; VirtualBox

**Hypervisor / Virtual Machine Monitor (VMM)** = software layer that **creates, runs and manages VMs** and **allocates CPU, memory, storage and I/O** to them while keeping them isolated.

```mermaid
flowchart TB
    subgraph T1["Type 1 — Bare-metal"]
      a1["VM"] & a2["VM"] --> h1["Hypervisor"] --> hw1["Hardware"]
    end
    subgraph T2["Type 2 — Hosted"]
      b1["VM"] & b2["VM"] --> h2["Hypervisor"] --> os["Host OS"] --> hw2["Hardware"]
    end
```
**Type 1 (native/bare-metal):** installed **directly on hardware**; best performance and security; used in data centres/cloud. *VMware ESXi, Hyper-V, Xen, KVM.*
**Type 2 (hosted):** runs **as an application on a host OS**; easy to install, lower performance; for desktops/testing. *VirtualBox, VMware Workstation.*
| | Type 1 | Type 2 |
|---|---|---|
| Runs on | Hardware | Host OS |
| Speed | Faster | Slower |
| Security | Better | Weaker |
| Use | Production/cloud | Dev/test |

## Explain implementation levels of virtualization. | 10 | predicted
Keywords: ISA; hardware abstraction; operating system; library; application level

Five levels (hardware → application):
1. **ISA level** — emulate one instruction set on another using interpretation/dynamic translation (QEMU, Bochs). Flexible, slow.
2. **Hardware abstraction level (HAL)** — hypervisor virtualizes CPU, memory, I/O directly over hardware (VMware, Xen, KVM). Best performance; base of cloud IaaS.
3. **Operating-system level** — multiple isolated containers on one kernel (Docker, OpenVZ). Lightweight; same OS only.
4. **Library (user-API) level** — virtualize API/library calls (WINE, vCUDA). Light, compatibility issues.
5. **Application level** — process-level VM runs bytecode (JVM, .NET CLR). Portability.


| Level | Idea | Pros / Cons |
|---|---|---|
| **ISA** | Software interprets guest instructions on host ISA | Runs any ISA, **very slow** |
| **Hardware (HAL)** | Hypervisor virtualizes CPU, memory, I/O | Good performance; most used in cloud |
| **OS level** | Isolated containers on same kernel | Fast, light; same OS only, weaker isolation |
| **Library** | Intercepts API calls (WINE runs Windows apps on Linux) | Light; compatibility issues |
| **Application** | Language VM executes bytecode | Portable apps |



## Explain server virtualization and its approaches. | 5–10 | predicted
Keywords: full virtualization; para-virtualization; hypercalls; hardware-assisted; consolidation

**Server virtualization** partitions a physical server into **multiple isolated virtual servers** using a hypervisor.
- **Full virtualization:** unmodified guest OS; hypervisor traps privileged instructions (binary translation / hardware-assist VT-x, AMD-V) — VMware ESXi, KVM.
- **Para-virtualization:** guest OS **modified** to use **hypercalls** — faster; Xen.
- **Hardware-assisted:** CPU features support virtualization.
- **OS-level:** containers.
Needs **CPU, memory and I/O virtualization**. Gives consolidation, isolation, migration, HA.

## What is load balancing? Explain its algorithms and importance. | 5–10 | predicted
Keywords: distribute requests; round robin; least connections; IP hash; health checks; availability

**Load balancing** = distributing incoming requests/workload **across multiple servers or VMs** to avoid overload and improve **response time, throughput, availability, scalability**.
**Algorithms:** round robin, weighted round robin, **least connections**, least response time, IP-hash, random.
**Working:** client → load balancer (health checks) → chosen server; failed server removed automatically.
**Importance in cloud:** supports **elasticity** (auto-scaling adds servers behind balancer), **fault tolerance**, even resource use, SLA compliance. **Issue:** balancer can be single point of failure → redundant balancers.


```mermaid
flowchart LR
    C["Clients"] --> LB{{"Load balancer"}}
    LB --> S1["Server 1"]
    LB --> S2["Server 2"]
    LB --> S3["Server 3"]
```



## Infrastructure requirements for virtualization. | 5 | predicted
Keywords: VT-x/AMD-V; RAM; shared storage; network bandwidth; management software

Hardware with **VT-x/AMD-V**, multi-core CPU, large RAM; **shared storage (SAN/NAS)**; high-bandwidth redundant network (VLANs); hypervisor + management software (vCenter, OpenStack); power, cooling, UPS; backup/DR; security tools; licenses; skilled staff; monitoring.

## Differentiate virtual machines and containers. | 5 | predicted
Keywords: guest OS; shared kernel; hypervisor; lightweight; isolation; start-up time

| | VM | Container |
|---|---|---|
| Isolation | Full OS per VM, hypervisor | Share host kernel |
| Size/boot | GBs, minutes | MBs, seconds |
| Overhead | Higher | Low |
| OS variety | Any guest OS | Same kernel family |
| Security | Stronger isolation | Weaker |
| Example | VMware, KVM | Docker |

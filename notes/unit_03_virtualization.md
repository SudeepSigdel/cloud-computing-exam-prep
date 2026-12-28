> Hypervisor types, types of virtualization and benefits are the staple questions. Draw the Type-1 vs Type-2 diagram every time.

## 3.1 Introduction to Virtualization | must

> [!PLAIN] Making one physical computer behave like several separate ones.

> [!KEY] Virtualization creates ==software versions of physical resources== so one machine runs many ==isolated VMs==.

**Definition:** Virtualization is the technique of creating a **virtual (software-based) version of a physical resource** — server, OS, storage, network — so that **one physical machine can run multiple isolated virtual machines (VMs)**, each with its own OS and apps.

**Why needed:** better hardware utilization (servers idle at 10–15 %), lower cost, isolation, easy backup/migration, fast provisioning → the **technical foundation of cloud computing** (enables multi-tenancy & elasticity).

**Key terms:** **Host** (physical machine/OS) · **Guest** (VM/OS) · **VM** · **Hypervisor / VMM** (software that creates & runs VMs).

```mermaid
flowchart TB
    subgraph Physical Server
      VM1["VM1 : Linux + App"]
      VM2["VM2 : Windows + App"]
      VM3["VM3 : Linux + App"]
      HV["Hypervisor (VMM)"]
      HW["Hardware (CPU, RAM, disk, NIC)"]
      VM1 --> HV
      VM2 --> HV
      VM3 --> HV
      HV --> HW
    end
```

## 3.2 Types of Virtualization | must

> [!PLAIN] The different things that can be made virtual.

> [!KEY] ==Server, OS, storage, network, desktop, application, data and memory== virtualization.

| Type | What is virtualized | Example |
|---|---|---|
| **Hardware / Server virtualization** | Physical server → many VMs | VMware ESXi, KVM |
| **Operating-system virtualization** | One kernel, many isolated containers | Docker, LXC |
| **Storage virtualization** | Multiple physical storage → one logical pool | SAN, RAID, vSAN |
| **Network virtualization** | Physical network → virtual networks (VLAN, SDN, VPN) | VMware NSX |
| **Desktop virtualization (VDI)** | Desktop environment hosted centrally | Citrix, VMware Horizon |
| **Application virtualization** | App runs without installation on client | Microsoft App-V |
| **Data virtualization** | Unified view over data from many sources | Denodo |
| **Memory virtualization** | Pool RAM across servers | — |

## 3.3 Implementation Levels of Virtualization | must

> [!PLAIN] At which layer the pretending happens.

> [!KEY] Five levels, bottom to top: ==ISA, hardware (HAL), operating system, library, application==.

From bottom (closest to hardware) to top:
```mermaid
flowchart BT
    A["1 ISA level — emulate one instruction set on another (Bochs, QEMU)"] --> B["2 Hardware abstraction level (HAL) — virtual hardware via hypervisor (Xen, VMware, KVM)"]
    B --> C["3 Operating-system level — containers share host kernel (Docker, OpenVZ)"]
    C --> D["4 Library (user-API) level — API hooking e.g. WINE"]
    D --> E["5 Application level — process VM e.g. JVM, .NET CLR"]
```
| Level | Idea | Pros / Cons |
|---|---|---|
| **ISA** | Software interprets guest instructions on host ISA | Runs any ISA, **very slow** |
| **Hardware (HAL)** | Hypervisor virtualizes CPU, memory, I/O | Good performance; most used in cloud |
| **OS level** | Isolated containers on same kernel | Fast, light; same OS only, weaker isolation |
| **Library** | Intercepts API calls (WINE runs Windows apps on Linux) | Light; compatibility issues |
| **Application** | Language VM executes bytecode | Portable apps |

## 3.4 Benefits of Virtualization | must

> [!PLAIN] Why anyone bothers: fewer machines, safer separation, easy copying.

> [!KEY] ==Better utilization, lower cost, isolation, fast provisioning, easy backup and migration.==

1. **Better resource utilization** (consolidation of servers)
2. **Cost reduction** — fewer machines, power, cooling, space
3. **Isolation** and security between VMs; fault containment
4. **Rapid provisioning & scalability**
5. **Easy backup, snapshot, disaster recovery, live migration**
6. **Testing/dev environments**; run multiple OSs on one box
7. **Hardware independence** (portability)
8. **High availability**, easier management; **green IT**

**Drawbacks:** overhead/performance loss, single point of failure (host), VM sprawl, licensing, security of hypervisor, needs skills.

## 3.5 Server Virtualization | must

> [!PLAIN] Cutting one server into several virtual servers.

> [!KEY] ==Full (guest unchanged), para (guest modified, hypercalls), hardware-assisted and OS-level== virtualization.

Partitioning one physical server into **multiple isolated virtual servers** with a hypervisor.
Approaches:
| Approach | How | Example |
|---|---|---|
| **Full virtualization** | Guest OS unmodified; hypervisor traps & emulates privileged instructions (binary translation or hardware-assist Intel VT-x/AMD-V) | VMware ESXi, KVM |
| **Para-virtualization** | Guest OS **modified** to make **hypercalls** to hypervisor; faster | Xen (PV) |
| **Hardware-assisted** | CPU extensions handle virtualization | KVM, Hyper-V |
| **OS-level (containers)** | Shared kernel | Docker |

**Advantages:** server consolidation, isolation, migration. **Technique details:** **CPU virtualization** (trap & emulate), **memory virtualization** (shadow page tables / EPT), **I/O virtualization** (virtual devices).

## 3.6 Hypervisor & Its Types | must

> [!PLAIN] The manager program that creates virtual machines and shares out the hardware.

> [!KEY] ==Type 1 runs directly on hardware; Type 2 runs on top of a host operating system.==

**Hypervisor (VMM):** software/firmware layer that **creates, runs and manages VMs** and allocates physical resources to them.

```mermaid
flowchart TB
    subgraph T1["Type 1 — Bare-metal (native)"]
      a1["VM"] & a2["VM"] --> h1["Hypervisor"] --> hw1["Hardware"]
    end
    subgraph T2["Type 2 — Hosted"]
      b1["VM"] & b2["VM"] --> h2["Hypervisor"] --> os["Host OS"] --> hw2["Hardware"]
    end
```
| | **Type 1 (bare-metal)** | **Type 2 (hosted)** |
|---|---|---|
| Runs on | Directly on hardware | On a host OS |
| Performance | **High**, low overhead | Lower (extra OS layer) |
| Security | More secure, smaller attack surface | Less (host OS vulnerabilities) |
| Use | Data centres, cloud | Desktops, testing, learning |
| Examples | **VMware ESXi, Microsoft Hyper-V, Xen, KVM** | **VirtualBox, VMware Workstation, Parallels** |

## 3.7 Virtualization Software | imp

> [!PLAIN] The products you can name in the exam.

> [!KEY] ==VMware, Hyper-V, Xen, KVM, VirtualBox==; Docker for containers.

| Software | Notes |
|---|---|
| **VMware** (ESXi, vSphere, Workstation) | Market leader, Type 1 & 2 |
| **Microsoft Hyper-V** | Type 1, Windows Server |
| **Xen** | Open source, para-virtualization; used by early AWS |
| **KVM** | Linux kernel module, hardware-assisted; used by many clouds |
| **Oracle VirtualBox** | Free Type 2 |
| **Docker / LXC** | Containers |
| **OpenStack** | Open-source cloud management platform |

## 3.8 Load Balancing | must

> [!PLAIN] Sharing incoming work between servers so none is swamped.

> [!KEY] Load balancing ==distributes requests evenly across servers== for throughput, response time and availability.

**Definition:** Distributing incoming requests/workload **evenly across multiple servers/VMs** so no single resource is overloaded → better **throughput, response time, availability, scalability**.

```mermaid
flowchart LR
    C["Clients"] --> LB{{"Load balancer"}}
    LB --> S1["Server 1"]
    LB --> S2["Server 2"]
    LB --> S3["Server 3"]
```
**Algorithms:** **Round robin** · **Weighted round robin** · **Least connections** · **Least response time** · **IP hash** · **Random**.
**Types:** static vs dynamic; hardware vs software (HAProxy, Nginx, AWS ELB); centralized vs distributed.
**Benefits:** high availability (health checks, failover), scalability, avoids hotspots, efficient resource use.
**Challenges:** the balancer itself can be a single point of failure (use redundant LBs), session persistence, overhead.
**In virtualization:** **VM migration / live migration** moves VMs from overloaded hosts to underloaded hosts.

## 3.9 Infrastructure Requirement for Virtualization | imp

> [!PLAIN] What you need to own before you can virtualize.

> [!KEY] ==CPU with VT-x/AMD-V, large RAM, shared storage, fast network, hypervisor and management tools.==

- **Hardware:** multi-core CPU with **VT-x / AMD-V**, large RAM, fast disk/SAN, multiple NICs.
- **Shared storage** (SAN/NAS) for VM migration and HA.
- **High-bandwidth network**, VLAN, redundancy.
- **Hypervisor** + **management software** (vCenter, OpenStack).
- **Power, cooling, UPS**, data-centre space; **backup & DR**.
- **Security** tools; **licenses**; **skilled staff**; monitoring.

## Which is which | must

> [!PLAIN] The pairs in this unit that are easiest to swap by mistake. Cover the middle columns and test yourself.

| Don't mix up | First one is | Second one is | Quick test |
|---|---|---|---|
| **Type 1** / **Type 2 hypervisor** | On bare hardware (ESXi, Xen) | On a host OS (VirtualBox) | Is there an OS underneath? |
| **Full** / **Para-virtualization** | Guest OS unchanged | Guest OS modified, uses hypercalls | Was the guest changed? |
| **Virtual machine** / **Container** | Has its own OS | Shares the host kernel | Own kernel? |
| **Server** / **Desktop virtualization** | One server becomes many | Desktops hosted centrally | Servers or user screens? |
| **Static** / **Dynamic load balancing** | Fixed rule (round robin) | Looks at current load (least connections) | Does it check load? |

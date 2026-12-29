> Hypervisor types, types of virtualization and benefits are the staple questions. Draw the Type-1 vs Type-2 diagram every time.

## 3.1 Introduction to Virtualization | must

> [!PLAIN] Making one physical computer behave like several separate ones.

> [!KEY] Virtualization creates ==software versions of physical resources== so one machine runs many ==isolated VMs==.

> [!WHY]
> Most physical servers used to run one application each and stay idle for much of the time. Virtualization fixes that waste. A thin layer of software, the **hypervisor**, sits between the hardware and the operating systems and gives each one the illusion that it has a whole computer. It is like dividing one large house into separate flats: the same building, but each family has its own door, kitchen and lock.
>
> If you have run Linux inside VirtualBox on a Windows laptop, you have already used virtualization.

**Definition:** Virtualization is the technique of creating a **virtual (software-based) version of a physical resource** — server, OS, storage, network — so that **one physical machine can run multiple isolated virtual machines (VMs)**, each with its own OS and apps.

> [!POINTS]
> **Terms to define:**
> - **Host:** the physical machine (and its operating system, if it has one) that supplies the real resources.
> - **Guest:** the operating system that runs inside a virtual machine.
> - **Virtual machine (VM):** a software computer with its own virtual CPU, memory, disk and operating system. It is stored as files, so it can be copied and moved.
> - **Hypervisor, or VMM (virtual machine monitor):** the software that creates VMs, shares the hardware among them and keeps them apart.
>
> **Why it is needed:**
> - **Better utilization:** several VMs use one server fully, where a single application would leave it mostly idle.
> - **Lower cost:** fewer physical machines, so less power, cooling and space.
> - **Isolation:** if one VM crashes or is infected, the others keep running.
> - **Fast provisioning:** a new VM is created from a template in minutes.
> - **Easy backup and migration:** a VM is a set of files, so it can be saved, or moved to another server.
> - **Base of cloud computing:** it makes *multi-tenancy* (many customers on one machine) and *elasticity* (adding and removing capacity) possible.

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

> [!WHY]
> The basic trick is always the same: put a software layer over something physical, and show users a cleaner, more flexible version. What changes is **the thing being hidden**: a server, an operating system, disks, a network, a desktop or an application. For each type in the exam, write what is virtualized, what the user sees, one benefit and one example.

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

> [!POINTS]
> - **Server (hardware) virtualization:** one physical server is divided into many virtual servers, each with its own operating system. *Benefit:* fewer machines do the same work. *Example:* VMware ESXi.
> - **Operating-system virtualization:** one operating-system kernel runs many isolated environments called **containers**. There is no separate OS in each, so they start in seconds and use little memory. *Example:* Docker.
> - **Storage virtualization:** many physical disks are combined and shown as one large logical disk. *Benefit:* you can add disks without users noticing. *Example:* SAN (storage area network).
> - **Network virtualization:** one physical network is divided into separate logical networks, or several are joined into one, by software. *Benefit:* departments are kept apart without separate cables. *Examples:* VLAN, VPN, VMware NSX.
> - **Desktop virtualization (VDI):** the user's desktop runs on a central server and only the screen is sent to the user. *Benefit:* the same desktop from any device, and data stays in the office. *Example:* Citrix.
> - **Application virtualization:** an application runs without being installed on the user's computer. *Benefit:* no conflicts between programs. *Example:* Microsoft App-V.
> - **Data virtualization:** data from many sources is shown as one view, without copying it to one place. *Example:* one report over a database, a file and a web service.
> - **Memory virtualization:** the RAM of several servers is pooled, so an application can use more than one machine has.

## 3.3 Implementation Levels of Virtualization | must

> [!PLAIN] At which layer the pretending happens.

> [!KEY] Five levels, bottom to top: ==ISA, hardware (HAL), operating system, library, application==.

> [!WHY]
> A computer is built in layers: hardware instructions at the bottom, then the operating system, then libraries, then applications. You can insert the "pretend" layer between any two of them, and each choice gives a level of virtualization. **Lower levels** can imitate a completely different machine, but translating is slow or complex. **Higher levels** are light, but isolate less or support only certain programs.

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

> [!POINTS]
> - **1. Instruction set architecture (ISA) level:** software reads each instruction meant for one kind of CPU and carries it out on another. This is called **emulation**. *Good:* runs old or foreign programs on any machine. *Bad:* very slow, since every instruction is translated. *Examples:* Bochs, QEMU.
> - **2. Hardware abstraction layer (HAL) level:** a hypervisor creates virtual CPU, memory and devices directly on the hardware, so each VM can run a full operating system. *Good:* fast, with strong isolation. *Bad:* harder to build. This is the main level used in clouds. *Examples:* Xen, VMware, KVM.
> - **3. Operating-system level:** the kernel creates isolated containers that share it. *Good:* starts quickly and uses few resources. *Bad:* all containers must use the same kernel type, and isolation is weaker. *Examples:* Docker, OpenVZ.
> - **4. Library (user-level API) level:** calls that a program makes to its libraries are caught and translated into calls that the host understands. *Good:* no full guest OS is needed. *Bad:* not every program works. *Example:* WINE runs Windows programs on Linux.
> - **5. Application level:** a program is compiled to an intermediate code (*bytecode*), and a small virtual machine for that language runs it. *Good:* the same program runs on any system. *Bad:* only for programs of that platform. *Examples:* Java Virtual Machine, .NET CLR.

## 3.4 Benefits of Virtualization | must

> [!PLAIN] Why anyone bothers: fewer machines, safer separation, easy copying.

> [!KEY] ==Better utilization, lower cost, isolation, fast provisioning, easy backup and migration.==

> [!WHY]
> Take a college with ten servers, each about 10 % busy. With virtualization the same ten systems can run on two or three machines. The college saves electricity and space, and when one machine needs repair, its virtual servers are simply moved to another. All the benefits below follow from two facts: **many VMs share one machine**, and **a VM is just a set of files**.

> [!POINTS]
> **Benefits:**
> 1. **Better resource utilization:** idle capacity is used, because several VMs share one server. Putting many servers onto few is called **server consolidation**.
> 2. **Cost reduction:** fewer machines mean less money for hardware, power, cooling and space.
> 3. **Isolation:** each VM is separate, so a crash or virus in one does not spread directly to the others.
> 4. **Rapid provisioning:** a new server is made by copying a template, in minutes instead of days.
> 5. **Backup and recovery:** a **snapshot** saves the exact state of a VM at one moment. If an update fails, you go back to it.
> 6. **Live migration:** a running VM is moved to another physical server with almost no interruption, so hardware can be repaired without stopping the service.
> 7. **Testing and development:** Windows and several Linux versions can run on one computer, and a broken test machine is simply deleted.
> 8. **Hardware independence:** a VM sees standard virtual hardware, so it runs on different physical machines.
> 9. **Green IT:** fewer machines use less energy.
>
> **Drawbacks:**
> - **Performance overhead:** the hypervisor itself uses some CPU and memory.
> - **Single point of failure:** if the physical host fails, all its VMs stop, unless they can restart elsewhere.
> - **VM sprawl:** VMs are so easy to create that many are forgotten, wasting resources and missing security updates.
> - **Licensing and skills:** software licences can be costly, and trained staff are needed.

## 3.5 Server Virtualization | must

> [!PLAIN] Cutting one server into several virtual servers.

> [!KEY] ==Full (guest unchanged), para (guest modified, hypercalls), hardware-assisted and OS-level== virtualization.

> [!WHY]
> An operating system expects to be the boss of the hardware. When several run on one machine, only the hypervisor can be the boss, so the sensitive (*privileged*) instructions of each guest must be controlled somehow. The approaches differ in **how that is done**: catch the instructions secretly (full), ask the guest to cooperate (para), get help from the CPU (hardware-assisted), or avoid separate kernels altogether (OS-level).

Partitioning one physical server into **multiple isolated virtual servers** with a hypervisor.
Approaches:
| Approach | How | Example |
|---|---|---|
| **Full virtualization** | Guest OS unmodified; hypervisor traps & emulates privileged instructions (binary translation or hardware-assist Intel VT-x/AMD-V) | VMware ESXi, KVM |
| **Para-virtualization** | Guest OS **modified** to make **hypercalls** to hypervisor; faster | Xen (PV) |
| **Hardware-assisted** | CPU extensions handle virtualization | KVM, Hyper-V |
| **OS-level (containers)** | Shared kernel | Docker |

> [!POINTS]
> **Approaches:**
> - **Full virtualization:** the guest OS is not changed and does not know that it is virtual. The hypervisor catches privileged instructions (*trap*) and imitates them (*emulate*), or rewrites them while running (*binary translation*). *Good:* any OS works. *Bad:* extra work slows it down.
> - **Para-virtualization:** the guest OS is modified and knows that it is virtual. Instead of a privileged instruction, it makes a **hypercall**, which is a direct request to the hypervisor. *Good:* faster. *Bad:* the OS source must be changed, so closed systems are difficult.
> - **Hardware-assisted virtualization:** the CPU has special features (Intel **VT-x**, AMD **AMD-V**) that let guests run directly and pass control to the hypervisor when needed. *Good:* fast, with an unmodified guest. This is the normal method today.
> - **OS-level virtualization:** no hypervisor and no guest OS; containers share the host's kernel. *Good:* very light. *Bad:* weaker isolation, and the same kernel type only.
>
> **What has to be virtualized:**
> - **CPU virtualization:** sharing processor time among VMs and controlling privileged instructions.
> - **Memory virtualization:** mapping each VM's "own" memory to real memory, using *shadow page tables* or the CPU's *extended page tables* (EPT).
> - **I/O virtualization:** giving each VM virtual disks and network cards that share the real ones.
>
> **Advantages:** server consolidation, isolation between applications, and easy migration of servers.

## 3.6 Hypervisor & Its Types | must

> [!PLAIN] The manager program that creates virtual machines and shares out the hardware.

> [!KEY] ==Type 1 runs directly on hardware; Type 2 runs on top of a host operating system.==

> [!WHY]
> The hypervisor is like the manager of a building: it decides who gets which flat, how much water and power each receives, and makes sure nobody enters another's flat. The two types differ by one question: **is there an ordinary operating system underneath it?** Type 1 replaces the operating system. Type 2 is installed like any other program, as VirtualBox is on your laptop.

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

> [!POINTS]
> **Jobs of a hypervisor:**
> - **Create and control VMs:** start, stop, pause, copy and delete them.
> - **Allocate resources:** divide CPU time, memory, disk and network among the VMs.
> - **Isolate VMs:** make sure that one cannot read or disturb another.
> - **Support migration and snapshots:** move a running VM, or save its state.
>
> **The two types:**
> - **Type 1 (bare-metal or native):** installed directly on the hardware, with no host OS. Requests go straight from hypervisor to hardware, so it is **fast**, and with less software underneath there is less to attack, so it is **more secure**. Used in data centres and clouds. *Examples:* VMware ESXi, Hyper-V, Xen.
> - **Type 2 (hosted):** runs as an application on a normal OS such as Windows. Each request passes through the host OS, so it is **slower**, and if the host OS fails, all VMs fail. It is **easy to install**, so it suits learning and testing. *Examples:* VirtualBox, VMware Workstation.
>
> **About KVM:** it is part of the Linux kernel and turns Linux itself into a hypervisor, so it is usually classed as Type 1.

## 3.7 Virtualization Software | imp

> [!PLAIN] The products you can name in the exam.

> [!KEY] ==VMware, Hyper-V, Xen, KVM, VirtualBox==; Docker for containers.

> [!WHY]
> **Virtualization software** is the actual product that creates and manages virtual machines. If a question says "explain virtualization software", define the term, name four or five products, and say for each its type, who makes it and where it is used. The names fall into three groups: **hypervisors** (make VMs), **container tools** (make containers) and **management platforms** (control many hypervisors together).

| Software | Notes |
|---|---|
| **VMware** (ESXi, vSphere, Workstation) | Market leader, Type 1 & 2 |
| **Microsoft Hyper-V** | Type 1, Windows Server |
| **Xen** | Open source, para-virtualization; used by early AWS |
| **KVM** | Linux kernel module, hardware-assisted; used by many clouds |
| **Oracle VirtualBox** | Free Type 2 |
| **Docker / LXC** | Containers |
| **OpenStack** | Open-source cloud management platform |

> [!POINTS]
> - **VMware:** the best-known commercial family. **ESXi** is the Type 1 hypervisor for servers, **vSphere** manages many of them, and **Workstation** is the Type 2 product for desktops.
> - **Microsoft Hyper-V:** a Type 1 hypervisor that comes with Windows Server; a natural choice for companies already using Windows.
> - **Xen:** an open-source Type 1 hypervisor known for para-virtualization. Amazon's early cloud was built on it.
> - **KVM (Kernel-based Virtual Machine):** an open-source module inside the Linux kernel. It needs a CPU with VT-x or AMD-V, and many clouds use it.
> - **Oracle VirtualBox:** a free Type 2 hypervisor for Windows, Linux and macOS, popular with students.
> - **Docker and LXC:** container tools. They package an application with everything it needs, without a separate operating system.
> - **OpenStack:** not a hypervisor, but open-source software that controls many hypervisors, storage and networks to build a private or public cloud.

## 3.8 Load Balancing | must

> [!PLAIN] Sharing incoming work between servers so none is swamped.

> [!KEY] Load balancing ==distributes requests evenly across servers== for throughput, response time and availability.

> [!WHY]
> Think of a bank with five counters. If everyone stands at counter 1, that clerk is overloaded while four sit idle. A person at the door who sends each customer to a free counter is a **load balancer**. In the cloud it stands in front of a group of servers, receives every request, picks a server by some rule, and stops using any server that has failed.

**Definition:** Distributing incoming requests/workload **evenly across multiple servers/VMs** so no single resource is overloaded → better **throughput, response time, availability, scalability**.

```mermaid
flowchart LR
    C["Clients"] --> LB{{"Load balancer"}}
    LB --> S1["Server 1"]
    LB --> S2["Server 2"]
    LB --> S3["Server 3"]
```

> [!POINTS]
> **Algorithms (how a server is chosen):**
> - **Round robin:** requests go to the servers in turn: 1, 2, 3, 1, 2, 3. Simple, and fine when servers and requests are similar.
> - **Weighted round robin:** a stronger server has a higher weight and receives more turns.
> - **Least connections:** the next request goes to the server with the fewest active connections. Good when requests take different times.
> - **Least response time:** the request goes to the server that is answering fastest.
> - **IP hash:** the user's IP address is used to calculate the server, so the same user always reaches the same one.
> - **Random:** a server is picked at random; it works well enough with many similar servers.
>
> **Types:**
> - **Static:** follows a fixed rule and does not look at the current load. *Example:* round robin.
> - **Dynamic:** checks the current load before deciding. *Example:* least connections.
> - **Hardware or software:** a special device, or a program such as Nginx or HAProxy.
> - **Centralized or distributed:** one balancer decides for all, or several share the decision.
>
> **Benefits:**
> - **High availability:** regular **health checks** find dead servers and send traffic to healthy ones (*failover*).
> - **Scalability:** new servers can be added behind the balancer without users noticing.
> - **Better performance:** no server becomes a hotspot, so replies are quicker.
>
> **Challenges:**
> - **Single point of failure:** if the only balancer fails, everything stops, so a spare one is kept.
> - **Session persistence:** a user's login or cart may be stored on one server, so that user must keep returning to it (*sticky session*).
>
> **In virtualization:** load is also balanced by **live migration**, which moves running VMs from an overloaded host to a less busy one.

## 3.9 Infrastructure Requirement for Virtualization | imp

> [!PLAIN] What you need to own before you can virtualize.

> [!KEY] ==CPU with VT-x/AMD-V, large RAM, shared storage, fast network, hypervisor and management tools.==

> [!WHY]
> Virtualization puts many servers on one machine, so that machine must be stronger and safer than an ordinary one. If it fails, ten servers fail together. That single thought explains the whole list: enough CPU and memory for everyone, storage that other hosts can also reach, a fast network, and a plan for failure.

> [!POINTS]
> - **CPU:** a multi-core processor with **Intel VT-x or AMD-V**, the features that let guest systems run directly and quickly. More cores allow more VMs.
> - **Memory (RAM):** usually the first resource to run out, because each VM needs its own share.
> - **Storage:** fast disks with enough space for all the VM files. **Shared storage** (SAN or NAS) can be reached by every host, so a VM can move to another host or restart there.
> - **Network:** several network cards, high bandwidth and spare links, with **VLANs** (separate logical networks) to keep traffic apart.
> - **Hypervisor:** the software that creates and runs the VMs.
> - **Management software:** one console to control many hosts and VMs, such as vCenter or OpenStack.
> - **Power and cooling:** a **UPS** (battery backup) and cooling, since a dense server uses more power and heats up.
> - **Backup and disaster recovery:** copies of the VMs in another place.
> - **Security, licences and skilled staff:** protection for the hypervisor, legal licences, and people trained to run it.

## Which is which | must

> [!PLAIN] The pairs in this unit that are easiest to swap by mistake. Cover the middle columns and test yourself.

| Don't mix up | First one is | Second one is | Quick test |
|---|---|---|---|
| **Type 1** / **Type 2 hypervisor** | On bare hardware (ESXi, Xen) | On a host OS (VirtualBox) | Is there an OS underneath? |
| **Full** / **Para-virtualization** | Guest OS unchanged | Guest OS modified, uses hypercalls | Was the guest changed? |
| **Virtual machine** / **Container** | Has its own OS | Shares the host kernel | Own kernel? |
| **Server** / **Desktop virtualization** | One server becomes many | Desktops hosted centrally | Servers or user screens? |
| **Static** / **Dynamic load balancing** | Fixed rule (round robin) | Looks at current load (least connections) | Does it check load? |

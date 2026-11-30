# 02 — Cheat Sheet (final-hour revision)

## UNIT 1 — Intro
- **Cloud** = on-demand network access to shared pool of configurable resources, rapidly provisioned, pay-per-use (NIST).
- **5 characteristics:** on-demand self-service · broad network access · resource pooling · rapid elasticity · measured service.
- **Evolution:** mainframe → cluster → grid → utility → virtualization/SOA → cloud.
- **Benefits:** cost, scalability, agility, reliability, accessibility. **Challenges:** security, lock-in, downtime, compliance, control.
- **Storage types:** object (S3) · block (EBS) · file (EFS).
- **Adoption steps:** assess → choose → plan → pilot → migrate → optimize.
- **Dynamic infrastructure:** virtualized + automated + policy-driven, scales with workload.

## UNIT 2 — Architecture
| Model | Gives | User | Eg |
|---|---|---|---|
| IaaS | VM, storage, network | admin | EC2 |
| PaaS | dev platform | developer | App Engine |
| SaaS | application | end user | Gmail |

| Deployment | Key point |
|---|---|
| Public | provider-owned, shared, cheap |
| Private | one org, secure, costly |
| Community | orgs with common concerns |
| Hybrid | private + public, **cloud bursting** |

- **SOA:** loosely coupled services; provider → registry (UDDI) ← consumer; SOAP/REST/WSDL.
- **Security / Trust / Privacy:** CIA; SLA & audits; data location & law; shared responsibility.

## UNIT 3 — Virtualization
- **Virtualization** = many VMs on one physical machine via hypervisor.
- **Types:** server · OS-level · storage · network · desktop · application · data.
- **Levels:** ISA → HAL → OS → Library → Application.
- **Hypervisor:** **Type 1 bare-metal** (ESXi, Hyper-V, Xen, KVM) · **Type 2 hosted** (VirtualBox, VMware Workstation).
- **Full vs para:** unmodified guest + trap/emulate vs modified guest + hypercalls (Xen).
- **Benefits:** utilization, cost, isolation, fast provisioning, backup/migration.
- **Load balancing:** round robin, weighted RR, least connections, least response time, IP hash.

## UNIT 4 — Programming models
- **Thread:** shared memory, one machine, programmer syncs. **Task:** independent unit scheduled by runtime (HPC / HTC / MTC). **MapReduce:** map + reduce, data-parallel, fault tolerant.
- **MapReduce flow:** split → **map** → combiner → **shuffle & sort** → **reduce** → output.
- **Word count:** map (w,1) → group → reduce sum.
- **Efficiency:** S = T₁/Tₚ ; **E = S/p** ; Amdahl S = 1/(f+(1−f)/p).
- **Efficiency loss:** shuffle, stragglers, skew, serial part, startup, disk I/O.
- **Batch:** ETL, logs, billing; Hadoop + Hive/Pig + Oozie.

## UNIT 5 — Security
- **CIA.** Risks: data breach, insecure API, account hijack, insider, multi-tenancy, DoS, VM escape, lock-in, compliance.
- **SaaS sec:** data seg/encryption, app (OWASP), IAM/SSO/MFA, SLA, compliance.
- **Monitoring:** SIEM, IDS/IPS, logs, audit trails.
- **Architecture:** layered defence-in-depth, least privilege.
- **VM security:** VM escape, hyperjacking, sprawl, side-channel; fix: patch hypervisor, isolate, sign images, encrypt snapshots.
- **Legal:** jurisdiction, GDPR, ownership, SLA liability, e-discovery.
- **Multi-tenancy:** leakage, co-residency, noisy neighbour; isolate + encrypt + quota.

## UNIT 6 — Platforms
- **Web services:** XML, SOAP, WSDL, UDDI; REST = lightweight JSON/HTTP.
- **GAE:** PaaS, sandbox, Datastore/Memcache/Task queue, auto-scale, lock-in.
- **Azure:** compute (web/worker roles, VMs), storage (blob/table/queue), SQL DB, Fabric Controller, Service Bus.
- **Aneka:** .NET PaaS; Thread/Task/MapReduce models; Container; 3 layers; dynamic provisioning/bursting.
- **Open challenges:** interoperability, SLA/QoS, security, energy, data movement.
- **Apps:** scientific (genomics, geoscience), business (CRM/ERP), consumer (Gmail, Dropbox, Netflix).

## 6 diagrams to redraw
1. Service-model stack (SaaS/PaaS/IaaS) 2. Type-1 vs Type-2 hypervisor 3. MapReduce flow 4. SOA triangle 5. Load balancer 6. Aneka 3-layer architecture.

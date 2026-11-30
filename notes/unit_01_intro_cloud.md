# Unit 1 — Introduction to Cloud Computing (6 hrs) ⭐⭐⭐

> Foundation unit. Definitions, characteristics, benefits/challenges and deployment/service types are asked almost every year in some form.

---

## 1.1 What is Cloud Computing? ⭐⭐⭐
**Simple idea:** Instead of buying and running your own servers, you **rent computing (servers, storage, software) over the Internet** and pay only for what you use — like electricity from the grid instead of owning a generator.

**Definition (NIST):** Cloud computing is a model for enabling **ubiquitous, convenient, on-demand network access** to a **shared pool of configurable computing resources** (networks, servers, storage, applications, services) that can be **rapidly provisioned and released with minimal management effort** or service-provider interaction.

**Key words to write:** on-demand · shared pool · Internet · pay-per-use · rapid provisioning · minimal management.

---

## 1.2 Evolution of Cloud Computing ⭐⭐
```mermaid
flowchart LR
    A["1960s<br/>Mainframes<br/>Time-sharing"] --> B["1970s<br/>Virtual Machines<br/>(IBM VM/370)"]
    B --> C["1990s<br/>Internet, Grid computing<br/>ASP / Utility computing"]
    C --> D["2000s<br/>Web 2.0, SOA<br/>AWS (2006)"]
    D --> E["2008+<br/>Cloud: Azure, GAE,<br/>SaaS/PaaS/IaaS"]
```
| Stage | Idea | Contribution to cloud |
|---|---|---|
| **Mainframe / time-sharing** | Many users share one big computer via dumb terminals | Origin of *shared resources* |
| **Cluster computing** | Many PCs linked to act as one | Cheap scalable power |
| **Grid computing** | Geographically spread resources work on one big task | Resource sharing across domains |
| **Utility computing** | Computing sold like a metered utility (pay per use) | Billing model of cloud |
| **Virtualization** | One physical machine → many virtual machines | Technical base of cloud |
| **SOA / Web services** | Software exposed as network services | Service-oriented delivery |
| **Cloud computing** | All of the above delivered on demand over Internet | Today |

**Distributed → Grid → Cloud:** cloud = grid + utility billing + virtualization + easy self-service.

---

## 1.3 Characteristics of Cloud Computing ⭐⭐⭐ (NIST essential 5)
1. **On-demand self-service** — user provisions resources (server time, storage) automatically, no human help from provider.
2. **Broad network access** — available over the network via standard devices (phone, laptop, tablet).
3. **Resource pooling (multi-tenancy)** — provider's resources serve many customers using a multi-tenant model; resources dynamically assigned.
4. **Rapid elasticity** — capacity scales **out/in quickly**, often automatically; appears unlimited.
5. **Measured service (pay-per-use)** — usage metered, monitored, controlled and billed.

*Extra:* agility, reliability/high availability, cost reduction, location independence, maintenance by provider, security, API/automation.

---

## 1.4 Types of Cloud (Deployment) and Cloud Services (Service) — overview ⭐⭐⭐
Detail is in Unit 2. Quick table:

| Service model | You get | Example | Who manages the rest |
|---|---|---|---|
| **IaaS** | Virtual machines, storage, network | AWS EC2, Azure VMs | You manage OS & above |
| **PaaS** | Platform to build/deploy apps | Google App Engine, Azure App Service | You manage app & data |
| **SaaS** | Ready-to-use software | Gmail, Salesforce, Office 365 | Provider manages everything |

| Deployment model | Owned/used by |
|---|---|
| **Public** | Provider, shared by general public |
| **Private** | Single organization |
| **Community** | Several orgs with common concerns |
| **Hybrid** | Mix of two or more |

---

## 1.5 Benefits and Challenges ⭐⭐⭐
| Benefits | Challenges |
|---|---|
| **Cost saving** — no capital expense (CapEx→OpEx) | **Security & privacy** of data on shared infrastructure |
| **Scalability & elasticity** | **Vendor lock-in** — hard to move between providers |
| **Pay-per-use** | **Downtime / dependence on Internet**; outages |
| **Fast deployment** (minutes) | **Compliance & legal** issues, data location |
| **Reliability, backup, disaster recovery** | **Limited control** over infrastructure |
| **Accessibility** from anywhere | **Performance / latency**, bandwidth cost |
| **Automatic updates & maintenance** | **Interoperability / standards** lacking |
| **Focus on core business** | Hidden costs; loss of in-house skills |

---

## 1.6 Applications of Cloud Computing ⭐⭐
- **Storage & backup** (Google Drive, Dropbox, S3)
- **Email & collaboration** (Gmail, Office 365, Google Docs)
- **Web hosting & app development/testing**
- **Big-data analytics**, machine learning
- **E-commerce, CRM, ERP** (Salesforce)
- **Education (e-learning)**, **healthcare** (EHR), **banking**, **government**
- **Gaming / video streaming** (Netflix on AWS), **IoT backends**, **disaster recovery**

---

## 1.7 Cloud Storage ⭐⭐
**Definition:** Data stored on **remote servers managed by a provider**, accessed over the Internet, usually **replicated across multiple machines/data centres** and billed by capacity/usage.

| Type | Meaning | Example |
|---|---|---|
| **Object storage** | Data as objects + metadata, flat namespace, via HTTP API | Amazon S3 |
| **Block storage** | Raw volumes attached to VMs like disks | Amazon EBS |
| **File storage** | Shared file system (NFS/SMB) | Amazon EFS, Azure Files |

**Advantages:** scalable, durable (replication), accessible, no hardware to buy. **Concerns:** security, privacy, latency, lock-in.
**Storage-as-a-Service (StaaS)** = renting storage on demand.

---

## 1.8 Cloud Services Requirements ⭐
What a cloud service must provide: **scalability**, **high availability / reliability**, **performance (SLA)**, **security & privacy**, **interoperability / portability**, **multi-tenancy isolation**, **metering & billing**, **self-service portal / API**, **monitoring & management**, **compliance**.
**SLA (Service Level Agreement):** contract that states guaranteed availability (e.g., 99.9 %), performance and penalties.

---

## 1.9 Cloud and Dynamic Infrastructure ⭐
**Dynamic infrastructure** = IT infrastructure that **automatically adapts** to changing workloads: resources are **virtualized, pooled, provisioned/de-provisioned on demand**, and managed by **automation & orchestration** based on policies.
- Traditional: static, over-provisioned, manual, silo servers.
- Cloud/dynamic: **virtualization + automation + service management + self-service** → right-size capacity, lower cost, quicker response.
- Elements: virtualized servers/storage/network · resource pools · monitoring · policy-driven automation · service catalogue.

---

## 1.10 Cloud Adoption ⭐⭐
**Steps / phases of adopting cloud:**
1. **Assess** business needs, workloads, cost–benefit (TCO/ROI).
2. **Choose** deployment model (public/private/hybrid) & service model (IaaS/PaaS/SaaS) and provider.
3. **Plan** security, compliance, migration strategy, SLA, exit plan.
4. **Pilot** with a non-critical workload.
5. **Migrate** (rehost "lift-and-shift", replatform, refactor, replace).
6. **Operate & optimize** — monitor, govern, control costs, train staff.

**Drivers:** cost, agility, scalability, innovation. **Barriers:** security, compliance, skills, legacy integration, lock-in.
**Good first candidates:** dev/test, backup, email, web apps. **Keep on-premises (or private):** highly sensitive/regulated data.

---

## 1.11 Cloud vs Related Concepts ⭐⭐
| | Cloud | Grid | Cluster | Utility |
|---|---|---|---|---|
| Purpose | On-demand services | Big shared task across domains | One system image, high performance | Metered computing |
| Control | Provider-managed | Distributed/federated | Single owner | Provider |
| Resources | Virtualized, elastic | Heterogeneous, loosely coupled | Homogeneous, tightly coupled | — |
| Billing | Pay-per-use | Usually none | None | Pay-per-use |

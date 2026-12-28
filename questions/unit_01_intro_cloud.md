## What is cloud computing? Explain its characteristics. | 5 | predicted
Keywords: on-demand; shared pool; configurable resources; rapid provisioning; pay-per-use; five characteristics

**Definition:** Cloud computing is a model for enabling **on-demand network access to a shared pool of configurable computing resources** (servers, storage, networks, applications, services) that can be **rapidly provisioned and released with minimal management effort** (NIST). Users **pay only for what they use**.

**Characteristics (NIST essential five):**
1. **On-demand self-service** — users provision resources automatically without provider staff.
2. **Broad network access** — available over the Internet from any device.
3. **Resource pooling** — multi-tenant model; resources dynamically assigned to many users.
4. **Rapid elasticity** — scale up/down quickly; appears unlimited.
5. **Measured service** — usage metered, controlled, reported and billed (pay-per-use).

*Others:* cost-effective, high availability/reliability, location independence, automatic maintenance, agility.

## Explain the evolution of cloud computing. | 5–10 | predicted
Keywords: mainframe time-sharing; virtual machines; cluster; grid; utility computing; SOA; AWS 2006

Intro: Cloud is the result of several decades of evolution toward sharing and delivering computing as a utility.
1. **Mainframes / time-sharing (1960s)** — many users share a central computer.
2. **Virtual machines (1970s)** — IBM VM/370 partitions one machine.
3. **Client–server, Internet (1980–90s)**; **cluster** computing.
4. **Grid computing** — resources of many organizations work on one big task.
5. **Utility computing** — metered, pay-per-use computing.
6. **Web 2.0, SOA, virtualization (2000s)** — services over web; x86 virtualization.
7. **Cloud era (2006→)** — AWS EC2/S3 (2006), Google App Engine (2008), Azure (2010); SaaS/PaaS/IaaS become mainstream.


```mermaid
flowchart LR
    A["1960s<br/>Mainframes<br/>Time-sharing"] --> B["1970s<br/>Virtual Machines<br/>(IBM VM/370)"]
    B --> C["1990s<br/>Internet, Grid computing<br/>ASP / Utility computing"]
    C --> D["2000s<br/>Web 2.0, SOA<br/>AWS (2006)"]
    D --> E["2008+<br/>Cloud: Azure, GAE,<br/>SaaS/PaaS/IaaS"]
```



## Discuss benefits and challenges of cloud computing. | 5 | predicted
Keywords: CapEx to OpEx; elasticity; pay-per-use; security and privacy; vendor lock-in; downtime

**Benefits:** cost saving (no CapEx), scalability/elasticity, pay-per-use, fast deployment, reliability & backup/DR, accessibility anywhere, automatic updates, focus on core business.
**Challenges:** security & privacy; vendor lock-in; downtime/Internet dependence; compliance & legal issues (data location); limited control; performance/latency; interoperability/standards; hidden costs.
*Conclusion:* benefits outweigh risks if provider, SLA and architecture are chosen carefully.

## What is cloud storage? Types and advantages. | 5 | predicted
Keywords: remote servers; replication; object storage; block storage; file storage; pay-per-use

**Cloud storage** = storing data on **remote servers managed by a provider**, accessed via Internet and **replicated** across machines/data centres; billed by usage.
**Types:** **Object** (S3), **Block** (EBS), **File** (EFS/Azure Files).
**Advantages:** scalable, durable (replication), accessible anywhere, no hardware cost, automatic backup, pay-as-you-go.
**Disadvantages:** security/privacy, Internet dependence/latency, lock-in, recurring cost.

## Cloud services requirements / dynamic infrastructure. | 5 | predicted
Keywords: scalability; availability; SLA; metering; automation; policy-based orchestration; virtualization

**Requirements:** scalability, availability/reliability, SLA-backed performance, security & privacy, interoperability/portability, multi-tenancy isolation, metering/billing, self-service portal & APIs, monitoring, compliance.
**Dynamic infrastructure:** IT infrastructure that **automatically adjusts to workload** — virtualized & pooled resources, **provisioned/de-provisioned on demand** via automation and policy-based orchestration. Cloud provides this by **virtualization + automation + self-service**, replacing static, over-provisioned, manually managed servers → lower cost, faster response, better utilization.

## Explain cloud adoption. What are the drivers and barriers? | 5–10 | predicted
Keywords: assess; TCO/ROI; service and deployment model; pilot; migrate; drivers; barriers

**Cloud adoption** = process by which an organization **moves applications, data and operations to the cloud**.
**Steps:** assess needs & cost (TCO/ROI) → choose service/deployment model & provider → plan security, compliance, SLA, exit → pilot → migrate (rehost / replatform / refactor / replace) → operate, monitor & optimize.
**Drivers:** cost reduction, agility, scalability, innovation, DR.
**Barriers:** security & privacy fears, compliance, legacy integration, lock-in, skills shortage, loss of control.

## List applications of cloud computing. | 5 | predicted
Keywords: storage and backup; email and collaboration; hosting; analytics; CRM/ERP; e-learning; healthcare

Storage & backup (Drive, S3) · email & collaboration (Gmail, Office 365) · web hosting & app dev/test · big-data analytics & ML · CRM/ERP (Salesforce) · e-learning · healthcare records · banking & e-government · streaming & gaming (Netflix on AWS) · IoT · disaster recovery.

## Differentiate cloud, grid and cluster computing. | 5 | predicted
Keywords: cluster; grid; cloud; coupling; ownership; heterogeneous; elastic; pay-per-use

| | Cluster | Grid | Cloud |
|---|---|---|---|
| Coupling | Tight, one site | Loose, many domains | Loose, virtualized data centres |
| Ownership | Single org | Many orgs share | Provider, rented |
| Resources | Homogeneous | Heterogeneous | Virtual, elastic |
| Billing | None | Rare | Pay-per-use |
| Access | Local | Via middleware | Internet, self-service |

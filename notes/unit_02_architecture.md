> **IaaS / PaaS / SaaS** and **public / private / community / hybrid** are the most repeated topics in the whole subject. Know definitions, examples, advantages, disadvantages and the comparison table.

## 2.1 Cloud Reference Architecture | imp

> [!PLAIN] The big picture: your device on one side, the provider's layers on the other.

> [!KEY] A ==front end== (client) connects over the Internet to a ==back end== built as SaaS on PaaS on IaaS on hardware.

```mermaid
flowchart TB
    U["Cloud consumers (browser / app)"] --> SaaS
    subgraph Cloud
      SaaS["SaaS — Applications (Gmail, Salesforce)"] --> PaaS["PaaS — Runtime, DB, middleware (App Engine, Azure)"]
      PaaS --> IaaS["IaaS — VMs, storage, network (EC2, S3)"]
      IaaS --> HW["Physical hardware / Data centre + virtualization layer"]
    end
```
- **Front end:** client devices, browser, interface. **Back end:** servers, storage, VMs, management, security. Connected through the **Internet**.
- **NIST actors:** Cloud **consumer**, **provider**, **auditor**, **broker**, **carrier**.

## 2.2 Service Models | must

> [!PLAIN] How much the provider does for you: a little, more, or everything.

> [!KEY] ==IaaS gives infrastructure, PaaS gives a development platform, SaaS gives finished software.==

### Infrastructure as a Service (IaaS)
- Provider offers **virtualized compute, storage, networking** on demand. User installs OS, middleware, apps.
- **Examples:** Amazon EC2/S3, Azure Virtual Machines, Google Compute Engine, Rackspace.
- **+** full control, no hardware cost, scale fast. **−** user must manage OS/patching, needs expertise, security shared.
- **Use:** hosting websites, test/dev, storage/backup, high-performance computing.

### Platform as a Service (PaaS)
- Provider offers a **development & deployment platform** (OS, runtime, database, web server) — developer writes only code.
- **Examples:** Google App Engine, Microsoft Azure App Service, Heroku, AWS Elastic Beanstalk.
- **+** faster development, no server management, auto-scaling. **−** less control, **vendor lock-in**, language/runtime limits.

### Software as a Service (SaaS)
- Provider hosts a **complete application** accessed through browser/thin client; subscription based.
- **Examples:** Gmail, Google Docs, Office 365, Salesforce, Dropbox, Zoom.
- **+** no install/maintenance, accessible anywhere, auto-updates. **−** little customization, data security/privacy, depends on Internet.

### Comparison ⭐⭐⭐
| | **IaaS** | **PaaS** | **SaaS** |
|---|---|---|---|
| Provides | Infrastructure (VM, storage, net) | Platform for developing apps | Finished application |
| Target user | Sys-admin / IT | **Developers** | **End users** |
| User manages | OS, middleware, runtime, app, data | App & data | Nothing (only usage) |
| Provider manages | Hardware, virtualization | + OS, runtime, middleware | Everything |
| Control | Highest | Medium | Lowest |
| Example | AWS EC2 | Google App Engine | Gmail |

**Pizza analogy:** IaaS = bring your own dough & toppings (kitchen provided); PaaS = pizza base provided, add toppings; SaaS = eat ready pizza at restaurant.

*Others:* **XaaS** — DaaS (Desktop), StaaS (Storage), **FaaS / Serverless** (Lambda), DBaaS, Security-as-a-Service.

## 2.3 Deployment Models | must

> [!PLAIN] Who is allowed to use the cloud: anyone, one organisation, a group, or a mix.

> [!KEY] ==Public is shared by all, private by one organisation, community by similar organisations, hybrid combines two or more.==

| Model | Definition | Examples | + | − |
|---|---|---|---|---|
| **Public cloud** | Infrastructure owned by a provider and offered to **general public** over Internet; shared by many tenants | AWS, Azure, GCP | Cheap, scalable, no maintenance | Less control, security/compliance concerns |
| **Private cloud** | Dedicated to **one organization**; on-premises or hosted | VMware vSphere, OpenStack, bank's own cloud | Max security, control, customization | Costly, needs in-house staff, limited scale |
| **Community cloud** | Shared by **several organizations with common concerns** (mission, security, compliance); managed by them or a third party | Government cloud, healthcare/university consortium | Cost shared, compliance-oriented | Limited users; shared bandwidth, costly vs public |
| **Hybrid cloud** | **Composition of two or more** (private+public) bound by technology enabling data/app portability | Sensitive data in private, peak load bursts to public (**cloud bursting**) | Flexibility, cost-optimal, security + scale | Complex to manage, integration & security issues |

```mermaid
flowchart LR
    P["Private cloud<br/>(sensitive data)"] <--> H(("Hybrid<br/>link")) <--> PU["Public cloud<br/>(burst / web)"]
```

## 2.4 Cloud Design and Implementation using SOA | imp

> [!PLAIN] Build software as small services that find and call each other, then run them on the cloud.

> [!KEY] SOA is ==loosely coupled, reusable services== with three roles: ==provider, registry, consumer== (publish, find, bind).

**SOA (Service-Oriented Architecture):** design style in which software is built as **loosely coupled, reusable services** that communicate via standard protocols (SOAP/REST, WSDL, UDDI, HTTP/XML).

**SOA roles:** **Service provider** (publishes) · **Service registry/broker** (UDDI) · **Service consumer** (finds & binds).
```mermaid
flowchart LR
    SP["Service Provider"] -- "1 publish (WSDL)" --> R["Service Registry"]
    SC["Service Consumer"] -- "2 find" --> R
    SC -- "3 bind / invoke (SOAP/REST)" --> SP
```
**Relation to cloud:** cloud = **delivery/infrastructure**, SOA = **design/architecture**. Cloud services (SaaS/PaaS) are exposed as web services; SOA gives **loose coupling, reusability, interoperability, composition (orchestration)**; cloud gives elasticity & pay-per-use. *Cloud + SOA* → "everything as a service".

**Implementation steps:** identify business services → define interfaces (WSDL/REST API) → implement as stateless services → deploy on cloud (IaaS/PaaS) → register in registry → compose/orchestrate (BPEL) → secure, monitor, bill.

| SOA | Cloud |
|---|---|
| Architecture/design approach | Computing delivery model |
| Focus: reuse & integration of services | Focus: scalable on-demand resources |
| Not necessarily Internet-based | Internet-based |

## 2.5 Security, Trust and Privacy | imp

> [!PLAIN] Is it protected, can you rely on the provider, and who sees your personal data?

> [!KEY] ==Security protects data, trust is confidence in the provider, privacy is control over personal data.==

- **Security:** protect confidentiality, integrity, availability (CIA) — authentication, authorization, encryption (at rest & in transit), firewalls, IDS, isolation of VMs, backups.
- **Trust:** confidence that provider will behave as promised — built through **SLAs, audits/certifications (ISO 27001, SOC 2), transparency, reputation, third-party assessment**.
- **Privacy:** control over personal data — where stored, who accesses, retention, **legal jurisdiction**, data-protection laws (GDPR); risks: data breaches, insider access, data remanence, cross-border storage.
- **Shared responsibility model:** provider secures *the cloud* (hardware, hypervisor); customer secures *what's in the cloud* (data, access, config).
- Measures: encryption, IAM + MFA, data masking, audit logs, compliance, contract terms.

## 2.6 Cloud Architecture Layers | basic

> [!PLAIN] The stack from the machines at the bottom to the app you see at the top.

> [!KEY] ==Hardware → virtualization → infrastructure → platform → application.==

| Layer | Role |
|---|---|
| Application | End-user apps (SaaS) |
| Platform | Dev/runtime (PaaS) |
| Infrastructure | VM, storage, network (IaaS) |
| Virtualization | Hypervisor abstracts hardware |
| Hardware / Data centre | Servers, power, cooling |

## Which is which | must

> [!PLAIN] The pairs in this unit that are easiest to swap by mistake. Cover the middle columns and test yourself.

| Don't mix up | First one is | Second one is | Quick test |
|---|---|---|---|
| **IaaS** / **PaaS** | You manage the operating system | You manage only app and data | Do you patch the OS? |
| **PaaS** / **SaaS** | You write the application | You just use it | Developer or end user? |
| **Private** / **Community cloud** | One organisation | Several with shared concerns | How many organisations? |
| **Hybrid** / **Community cloud** | Mix of cloud types | One cloud shared by a group | Two clouds joined? |
| **SOA** / **Cloud** | How software is designed | How computing is delivered | Design or delivery? |
| **Security** / **Privacy** | Stopping attacks and loss | Who may see personal data | Protection or permission? |

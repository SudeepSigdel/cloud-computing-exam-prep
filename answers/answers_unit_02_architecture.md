# Model Answers — Unit 2: Cloud Computing Architecture ⭐⭐⭐

---

## A2.1 [10] Explain the cloud service models (IaaS, PaaS, SaaS) with examples and compare them.
**Intro:** Cloud services are delivered in three layered models, each giving the consumer a different level of control.

**1. IaaS** — provides **virtualized computing infrastructure** (VMs, storage, network) on demand. User manages OS, middleware, apps, data. *Eg: Amazon EC2/S3, Azure VM, Google Compute Engine.* Used for hosting, test/dev, storage, HPC.
**2. PaaS** — provides a **platform (OS, runtime, DB, web server)** to develop, test and deploy apps without managing servers. *Eg: Google App Engine, Azure App Service, Heroku.* Used by developers.
**3. SaaS** — provides **complete software over the Internet** on subscription. *Eg: Gmail, Office 365, Salesforce, Zoom.* Used by end users.

```mermaid
flowchart TB
    SaaS["SaaS — end users"] --> PaaS["PaaS — developers"] --> IaaS["IaaS — IT admins"] --> HW["Hardware"]
```
| | IaaS | PaaS | SaaS |
|---|---|---|---|
| Provides | Infrastructure | Platform | Application |
| User | Admin | Developer | End user |
| Control | Highest | Medium | Lowest |
| User manages | OS → app | App + data | Nothing |
| Example | EC2 | App Engine | Gmail |

**Advantages/disadvantages:** IaaS flexible but needs admin skills; PaaS fast development but lock-in; SaaS zero maintenance but limited customization and data-security concerns.

---

## A2.2 [10] Explain the deployment models (public, private, community, hybrid).
- **Public cloud:** owned by provider, open to general public; multi-tenant. *AWS, Azure, GCP.* + cheap, scalable, no maintenance; − less control, security/compliance concerns.
- **Private cloud:** operated for **single organization**, on- or off-premises. *OpenStack/VMware private cloud, bank cloud.* + control, security, customization; − costly, limited scalability, needs staff.
- **Community cloud:** shared by **organizations with common concerns** (policy, security, compliance, mission). *Government/healthcare/university consortia.* + cost sharing, compliance; − limited capacity, governance complexity.
- **Hybrid cloud:** **two or more clouds** (private + public) linked by technology for data/app portability; supports **cloud bursting**. + flexibility, cost-optimal, secure for sensitive data; − complex integration and management, security of links.
*(Table + hybrid diagram from notes §2.3.)*

---

## A2.3 [5] Differentiate public and private cloud.
| | Public | Private |
|---|---|---|
| Owner | Provider | Single organization |
| Users | Many tenants | One organization |
| Cost | Pay-per-use, low | High CapEx |
| Security / control | Lower | Higher |
| Scalability | Virtually unlimited | Limited by own hardware |
| Maintenance | Provider | Organization |
| Example | AWS | OpenStack in-house |

---

## A2.4 [5–10] Explain cloud design and implementation using SOA.
**SOA** = architecture in which applications are built from **loosely coupled, reusable, interoperable services** communicating via standard protocols (SOAP/REST, WSDL, UDDI).
**Roles:** provider publishes service description in **registry**; consumer finds it and **binds/invokes** it. *(Diagram: notes §2.4.)*
**Cloud + SOA:** cloud services (IaaS/PaaS/SaaS) are exposed as web services; SOA gives **loose coupling, reuse, standard interfaces, service composition (BPEL)**; cloud adds **elasticity, pay-per-use**.
**Design steps:** identify business services → define contracts (WSDL/REST) → implement stateless services → deploy on cloud (PaaS/IaaS) → register → orchestrate → secure, monitor, meter.
**Benefits:** reusability, interoperability, scalability, faster development, platform independence. **Challenges:** service governance, performance overhead of XML/SOAP, security across services.

---

## A2.5 [5] Explain security, trust and privacy in cloud.
- **Security:** CIA — authentication, authorization, encryption (rest/transit), firewalls/IDS, VM isolation, backup.
- **Trust:** confidence in provider — built by SLAs, audits & certifications (ISO 27001, SOC 2), transparency, reputation.
- **Privacy:** control of personal data — location, access, retention, jurisdiction; laws like GDPR; risks: breach, insider access, cross-border storage.
- **Shared responsibility:** provider secures the cloud; customer secures data, identities and configuration within it.
**Measures:** encryption, IAM + MFA, audit logs, contractual SLAs, compliance checks.

---

## A2.6 [5] Write short note on community and hybrid cloud / cloud bursting.
See A2.2. **Cloud bursting:** an application normally runs in private cloud and **"bursts" into public cloud when demand exceeds capacity**, then returns — pay for extra capacity only during peaks.

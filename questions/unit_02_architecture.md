## Explain the cloud service models (IaaS, PaaS, SaaS) with examples and compare them. | 10 | predicted
Keywords: IaaS; PaaS; SaaS; who manages what; control; examples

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

## Explain the deployment models (public, private, community, hybrid). | 10 | predicted
Keywords: public; private; community; hybrid; cloud bursting; ownership; multi-tenant

- **Public cloud:** owned by provider, open to general public; multi-tenant. *AWS, Azure, GCP.* + cheap, scalable, no maintenance; − less control, security/compliance concerns.
- **Private cloud:** operated for **single organization**, on- or off-premises. *OpenStack/VMware private cloud, bank cloud.* + control, security, customization; − costly, limited scalability, needs staff.
- **Community cloud:** shared by **organizations with common concerns** (policy, security, compliance, mission). *Government/healthcare/university consortia.* + cost sharing, compliance; − limited capacity, governance complexity.
- **Hybrid cloud:** **two or more clouds** (private + public) linked by technology for data/app portability; supports **cloud bursting**. + flexibility, cost-optimal, secure for sensitive data; − complex integration and management, security of links.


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



## Differentiate public and private cloud. | 5 | predicted
Keywords: general public; single organization; control; cost; security; scalability

| | Public | Private |
|---|---|---|
| Owner | Provider | Single organization |
| Users | Many tenants | One organization |
| Cost | Pay-per-use, low | High CapEx |
| Security / control | Lower | Higher |
| Scalability | Virtually unlimited | Limited by own hardware |
| Maintenance | Provider | Organization |
| Example | AWS | OpenStack in-house |

## Explain cloud design and implementation using SOA. | 5–10 | predicted
Keywords: loosely coupled services; provider; registry; consumer; publish, find, bind; WSDL; reusability

**SOA** = architecture in which applications are built from **loosely coupled, reusable, interoperable services** communicating via standard protocols (SOAP/REST, WSDL, UDDI).
**Roles:** provider publishes service description in **registry**; consumer finds it and **binds/invokes** it. 

```mermaid
flowchart LR
    SP["Service Provider"] -- "1 publish (WSDL)" --> R["Service Registry"]
    SC["Service Consumer"] -- "2 find" --> R
    SC -- "3 bind / invoke (SOAP/REST)" --> SP
```


**Cloud + SOA:** cloud services (IaaS/PaaS/SaaS) are exposed as web services; SOA gives **loose coupling, reuse, standard interfaces, service composition (BPEL)**; cloud adds **elasticity, pay-per-use**.
**Design steps:** identify business services → define contracts (WSDL/REST) → implement stateless services → deploy on cloud (PaaS/IaaS) → register → orchestrate → secure, monitor, meter.
**Benefits:** reusability, interoperability, scalability, faster development, platform independence. **Challenges:** service governance, performance overhead of XML/SOAP, security across services.

## Explain security, trust and privacy in cloud. | 5 | predicted
Keywords: CIA; authentication; encryption; SLA; audits; data location; shared responsibility

- **Security:** CIA — authentication, authorization, encryption (rest/transit), firewalls/IDS, VM isolation, backup.
- **Trust:** confidence in provider — built by SLAs, audits & certifications (ISO 27001, SOC 2), transparency, reputation.
- **Privacy:** control of personal data — location, access, retention, jurisdiction; laws like GDPR; risks: breach, insider access, cross-border storage.
- **Shared responsibility:** provider secures the cloud; customer secures data, identities and configuration within it.
**Measures:** encryption, IAM + MFA, audit logs, contractual SLAs, compliance checks.

## Write short note on community and hybrid cloud / cloud bursting. | 5 | predicted
Keywords: shared concerns; composition of clouds; portability; cloud bursting

See A2.2. **Cloud bursting:** an application normally runs in private cloud and **"bursts" into public cloud when demand exceeds capacity**, then returns — pay for extra capacity only during peaks.

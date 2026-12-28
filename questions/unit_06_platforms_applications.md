## What are web services? Explain SOAP, WSDL, UDDI and compare SOAP with REST. | 5–10 | predicted
Keywords: XML; SOAP; WSDL; UDDI; REST; HTTP verbs; interoperability

**Web service** = software component accessible over network via standard Internet protocols with a machine-readable interface, enabling platform-independent communication.
- **XML** — data format. **SOAP** — XML messaging protocol (envelope: header + body). **WSDL** — describes operations, messages and endpoints. **UDDI** — registry to publish/discover services.
**Flow:** provider publishes WSDL to UDDI → consumer finds → sends SOAP request over HTTP → gets SOAP response. 

```mermaid
flowchart LR
    P["Provider"] -- "publish WSDL" --> U["UDDI registry"]
    C["Consumer"] -- "find" --> U
    C -- "SOAP request over HTTP" --> P
    P -- "SOAP response" --> C
```


| | SOAP | REST |
|---|---|---|
| Nature | Protocol | Architectural style |
| Format | XML | JSON/XML/text |
| Contract | WSDL | URI + HTTP verbs |
| Weight | Heavy | Light |
| Use | Enterprise, WS-Security | Web/mobile/cloud APIs |
**Role in cloud:** cloud services are exposed as web services; foundation of SOA.

## Explain Google App Engine — architecture and features. | 10 | predicted
Keywords: PaaS; sandbox; auto-scaling; Datastore; Memcache; task queues; lock-in

**GAE** = Google's **PaaS** for building and hosting scalable web apps on Google infrastructure with automatic scaling.
**Supported languages:** Python, Java, Go, PHP, Node.js, Ruby.
**Architecture:** user request → Google front end/load balancer → app instance in a **sandbox** → services: **Datastore (NoSQL)**, **Memcache**, **Task queues**, URL Fetch, Mail, Blobstore, Cron, Users API. 

```mermaid
flowchart LR
    U["Users"] --> FE["Google front end / load balancer"] --> A["App instances (sandbox)"]
    A --> D[("Datastore")] & M["Memcache"] & Q["Task queue"]
```


**Features:** auto scaling & load balancing, versioning & traffic splitting, integrated monitoring, local SDK, free quota then pay-per-use, built-in security.
**Limitations:** sandbox restrictions (no file write, request time limits), **vendor lock-in**.

## Explain the Microsoft Azure platform. | 10 | predicted
Keywords: web role; worker role; blob, table, queue; Azure SQL; Fabric Controller; IaaS/PaaS/SaaS

**Azure** = Microsoft's cloud platform offering IaaS, PaaS and SaaS.
**Components:** **Compute** (web roles, worker roles, VMs, App Service, Functions) · **Storage** (Blob, Table, Queue, File) · **Database** (SQL Database, Cosmos DB) · **Networking** (Virtual Network, Load balancer, CDN) · **Fabric Controller** (deploys and monitors VMs, handles faults) · **Service Bus** (messaging) · **Azure AD** (identity) · AI/IoT/DevOps.
**Typical design:** Web role → Queue → Worker role (decoupled).
**Features:** multi-language, hybrid cloud, auto-scaling, SLA, global data centres.

## Explain Aneka and its architecture. | 10 | predicted
Keywords: .NET; PaaS; container; fabric, foundation, application services; thread, task, MapReduce; cloud bursting

**Aneka** = .NET-based **PaaS framework** (Manjrasoft) for developing and deploying applications on private, public or hybrid clouds.
**Features:** supports **Thread, Task, MapReduce** programming models; **dynamic provisioning** and **cloud bursting** to Amazon/Azure; **QoS/SLA-based scheduling**, accounting and billing.
**Architecture (3 layers):**
1. **Application development & management layer** — SDK, APIs, management console.
2. **Middleware layer** — Aneka **Container** hosting services: scheduling, execution, storage, accounting, reservation, security; **master & worker** nodes.
3. **Infrastructure layer** — desktops, clusters, data centres, public clouds.


```mermaid
flowchart TB
    A["Application development & management layer — SDK, APIs, Management Studio/Console"]
    B["Middleware (PaaS) layer — Container, Scheduling, Execution, Storage, Accounting, Reservation, Security services"]
    C["Infrastructure layer — physical/virtual machines (desktop grid, cluster, public cloud)"]
    A --> B --> C
```

 **Uses:** scientific, enterprise, bioinformatics, finance.

## Compare Google App Engine, Azure and Aneka. | 5 | predicted
Keywords: PaaS; languages; storage; scaling; deployment; lock-in

| | **Google App Engine** | **Azure** | **Aneka** |
|---|---|---|---|
| Model | PaaS | IaaS+PaaS+SaaS | PaaS framework |
| Languages | Python, Java, Go… | .NET, Java, Python… | .NET |
| Storage | Datastore | Blob/Table/SQL | pluggable |
| Scaling | Automatic | Automatic/manual | Dynamic provisioning |
| Deployment | Google only | Microsoft cloud + hybrid | Private/public/hybrid |
| Lock-in | High | Medium | Lower |

**Conclusion:** choose App Engine for quick web apps, Azure for a full Microsoft stack, and Aneka to build on your own or mixed infrastructure.



## Discuss open challenges in cloud computing. | 5–10 | predicted
Keywords: interoperability; security; SLA; energy efficiency; data management; billing

Interoperability & standards (lock-in) · scalability, fault tolerance & performance unpredictability · security, privacy & trust · legal/regulatory compliance · SLA & QoS management · energy efficiency · data management & bandwidth/latency · pricing/billing models · resource scheduling · legacy migration · skills; emerging: edge/fog, serverless, multi-cloud.

## Describe cloud applications in science, business and consumer areas. | 5–10 | predicted
Keywords: bioinformatics; healthcare; geoscience; CRM; ERP; social networking; streaming

**Scientific:** healthcare/bioinformatics (genome analysis, drug discovery, imaging), geoscience (earthquake, satellite imagery, climate), astronomy/physics (CERN) — need elastic compute, storage, collaboration, workflows (Pegasus).
**Business:** CRM (Salesforce), ERP, productivity (Office 365/Workspace), accounting, HR, e-commerce, analytics, collaboration (Teams/Slack), video conferencing, backup/DR.
**Consumer:** social networks, Gmail, Dropbox/Google Drive/iCloud, streaming (Netflix, YouTube), games, online office, e-learning.

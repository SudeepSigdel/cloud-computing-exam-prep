> Frequent: **Google App Engine, Windows Azure, Aneka** architecture/features, **web services** (SOAP vs REST), applications (scientific, business, consumer).

## 6.1 Web Services | must

> [!PLAIN] Programs talking to other programs over the web in an agreed format.

> [!KEY] A web service is ==software reached over standard Internet protocols with a machine-readable interface== (SOAP, WSDL, UDDI, or REST).

**Definition:** A **web service** is a **software component accessible over the network via standard Internet protocols** (HTTP) with machine-readable interface, enabling **interoperable machine-to-machine communication** regardless of platform/language.

**Core standards (SOAP stack):**
| Standard | Role |
|---|---|
| **XML** | Data format |
| **SOAP** | Messaging protocol (XML envelope: header + body) |
| **WSDL** | Describes service interface (operations, messages, endpoint) |
| **UDDI** | Registry for publishing/discovering services |
```mermaid
flowchart LR
    P["Provider"] -- "publish WSDL" --> U["UDDI registry"]
    C["Consumer"] -- "find" --> U
    C -- "SOAP request over HTTP" --> P
    P -- "SOAP response" --> C
```
**SOAP vs REST:**
| | SOAP | REST |
|---|---|---|
| Type | Protocol | Architectural style |
| Format | XML only | JSON, XML, text |
| Interface | WSDL contract | URIs + HTTP verbs (GET/POST/PUT/DELETE) |
| Weight | Heavy | Light, fast |
| State | Can be stateful | Stateless |
| Use | Enterprise, security (WS-Security) | Web/mobile APIs, cloud |

**Role in cloud:** cloud services (S3, Azure) exposed as web services/REST APIs; basis of SOA & mash-ups.

## 6.2 Google App Engine | must

> [!PLAIN] Google runs your web app and scales it; you only write the code.

> [!KEY] App Engine is Google's ==PaaS for scalable web applications==, running them in a sandbox.

**What:** Google's **PaaS** to build and host **scalable web applications** on Google's infrastructure; no server management; **auto-scaling**; pay for resources used (free quota).
- **Languages:** Python, Java, Go, PHP, Node.js, Ruby (runtimes).
- **Services:** **Datastore** (NoSQL / Firestore), **Memcache**, **Task queues**, **URL Fetch**, **Mail**, **Blobstore**, **Cron**, **Users API / authentication**, **Images**.
- **Architecture:** requests → **front end / load balancer** → **app servers (sandbox instances)** → services (datastore, memcache…). Apps run in a **sandbox** (restrictions: no file writes, no long-running threads, request timeout).
- **Features:** automatic scaling & load balancing, versioning/traffic splitting, built-in security, integrated monitoring, SDK for local testing.
- **Pros:** easy, scalable, cheap start. **Cons:** **vendor lock-in**, sandbox restrictions, limited control.

```mermaid
flowchart LR
    U["Users"] --> FE["Google front end / load balancer"] --> A["App instances (sandbox)"]
    A --> D[("Datastore")] & M["Memcache"] & Q["Task queue"]
```

## 6.3 Microsoft Azure Platform | must

> [!PLAIN] Microsoft's cloud: machines, platforms and software in one place.

> [!KEY] Azure offers ==IaaS, PaaS and SaaS==; classic core: compute roles, storage, SQL database, Fabric Controller.

**What:** Microsoft's cloud platform providing **IaaS + PaaS + SaaS** via global data centres.
**Core components (classic Windows Azure):**
| Component | Function |
|---|---|
| **Compute** | **Web roles** (front-end, IIS), **Worker roles** (background processing), **VM role**; Azure VMs, App Service, Functions |
| **Storage** | **Blob** (unstructured), **Table** (NoSQL), **Queue** (messaging), **File**, Disk |
| **Database** | **Azure SQL Database**, Cosmos DB |
| **Networking** | Virtual Network, Load balancer, Traffic Manager, CDN |
| **Fabric Controller** | Brain: manages/ monitors VMs, deploys, fault handling |
| **Service Bus / Messaging** | Reliable communication between services |
| **Identity** | **Azure Active Directory**, Access Control |
| **Others** | Azure ML, IoT Hub, DevOps, Monitor |
**Features:** supports .NET, Java, Python, Node; hybrid (Azure Stack); auto-scale; high availability (SLA); global reach.
**Role model:** Web role ↔ queue ↔ Worker role = typical decoupled design.

## 6.4 Aneka | must

> [!PLAIN] A .NET toolkit that turns your own or rented machines into a cloud platform.

> [!KEY] Aneka is a ==.NET PaaS framework== supporting ==thread, task and MapReduce== models on private, public or hybrid clouds.

**What:** **Aneka** (Manjrasoft, University of Melbourne — Buyya) is a **.NET-based PaaS / cloud application development framework** that lets you build and deploy applications on **private, public or hybrid clouds** using multiple programming models.

**Key features:** multiple **programming models** (Thread, Task, MapReduce), **dynamic provisioning**, **SLA/QoS-based scheduling & accounting**, runs on desktops, clusters, data centres and public clouds (Amazon, Azure) — **cloud bursting**.

**Architecture (three layers):**
```mermaid
flowchart TB
    A["Application development & management layer — SDK, APIs, Management Studio/Console"]
    B["Middleware (PaaS) layer — Container, Scheduling, Execution, Storage, Accounting, Reservation, Security services"]
    C["Infrastructure layer — physical/virtual machines (desktop grid, cluster, public cloud)"]
    A --> B --> C
```
- **Container** = Aneka's runtime hosted on each node, runs services. **Master** (scheduling, management) and **Worker** (execution) nodes.
- **Fabric services:** resource provisioning, hardware profiling. **Foundation services:** storage, accounting, resource reservation, billing. **Application services:** scheduling & execution per programming model.

**Use:** scientific computing, enterprise batch, bioinformatics, finance.

## 6.5 Comparison: GAE vs Azure vs Aneka | imp

> [!PLAIN] The three platforms side by side.

> [!KEY] ==App Engine is pure PaaS, Azure does all three, Aneka is a framework you can run on your own machines.==

| | **Google App Engine** | **Azure** | **Aneka** |
|---|---|---|---|
| Model | PaaS | IaaS+PaaS+SaaS | PaaS framework |
| Languages | Python, Java, Go… | .NET, Java, Python… | .NET |
| Storage | Datastore | Blob/Table/SQL | pluggable |
| Scaling | Automatic | Automatic/manual | Dynamic provisioning |
| Deployment | Google only | Microsoft cloud + hybrid | Private/public/hybrid |
| Lock-in | High | Medium | Lower |

## 6.6 Open Challenges | imp

> [!PLAIN] Problems the cloud has not fully solved yet.

> [!KEY] ==Interoperability, security, SLAs, performance, energy, data movement and billing.==

- **Cloud interoperability & standards** (portability, lock-in)
- **Scalability & fault tolerance**; **performance unpredictability**
- **Security, privacy, trust**; **legal/regulatory** compliance
- **Service Level Agreements** (SLA) management, QoS, **energy efficiency / green computing**
- **Data management** — latency, bandwidth cost, big-data movement
- **Billing/pricing models**; **resource management** and scheduling
- **Network dependency**; **skills gap**; **migration of legacy apps**
- Emerging: **edge/fog computing, serverless, multi-cloud, containers**.

## 6.7 Scientific Applications | imp

> [!PLAIN] How researchers use rented computing power.

> [!KEY] Used in ==bioinformatics, healthcare, geoscience and astronomy== for large, bursty computations.

- **Healthcare/ bioinformatics:** gene sequencing, drug discovery, medical imaging (ECG analysis, protein folding).
- **Geoscience:** earthquake modelling, satellite image processing, weather/climate simulation, GIS.
- **Astronomy / physics:** telescope data, CERN LHC data analysis.
- **Biology:** genome analysis (BLAST), cancer research (BLAST on cloud).
- **Why cloud:** elastic compute for bursty large simulations, cheap storage, **collaboration**, reproducibility, workflow engines (Pegasus, Kepler), HTC/MTC models.

## 6.8 Business and Consumer Applications | imp

> [!PLAIN] Cloud services used by companies and by ordinary people.

> [!KEY] Business: ==CRM, ERP, productivity==. Consumer: ==social media, email, storage, streaming==.

**Business:** **CRM** (Salesforce), **ERP** (SAP/Oracle Cloud, NetSuite), **Productivity** (Office 365, Google Workspace), **Accounting** (QuickBooks Online), **HR/payroll**, **e-commerce**, **business analytics**, **supply chain**, **collaboration** (Slack, Teams), video conferencing (Zoom), **backup/DR**.
**Consumer:** **Social networking** (Facebook), **email** (Gmail), **file storage** (Dropbox, Google Drive, iCloud), **media streaming** (Netflix, Spotify, YouTube), **online games**, **photo sharing**, **online office** (Google Docs), **e-learning**, **mobile apps** back-ends.
**Benefits:** accessibility, low cost, no installation, automatic updates, collaboration.

## Which is which | must

> [!PLAIN] The pairs in this unit that are easiest to swap by mistake. Cover the middle columns and test yourself.

| Don't mix up | First one is | Second one is | Quick test |
|---|---|---|---|
| **SOAP** / **REST** | Protocol, XML only, WSDL | Style, usually JSON, HTTP verbs | Heavy contract or light URLs? |
| **WSDL** / **UDDI** | Describes a service | Registry to find services | Manual or phone book? |
| **Web role** / **Worker role** | Front end, handles requests | Background processing | Does a user talk to it? |
| **Blob** / **Table** / **Queue** | Blob: files | Table: NoSQL rows; Queue: messages | File, record or message? |
| **App Engine** / **Aneka** | Google hosts it | You deploy it where you like | Whose machines? |

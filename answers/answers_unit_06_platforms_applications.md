# Model Answers — Unit 6: Cloud Platforms and Applications ⭐⭐⭐

---

## A6.1 [5–10] What are web services? Explain SOAP, WSDL, UDDI and compare SOAP with REST.
**Web service** = software component accessible over network via standard Internet protocols with a machine-readable interface, enabling platform-independent communication.
- **XML** — data format. **SOAP** — XML messaging protocol (envelope: header + body). **WSDL** — describes operations, messages and endpoints. **UDDI** — registry to publish/discover services.
**Flow:** provider publishes WSDL to UDDI → consumer finds → sends SOAP request over HTTP → gets SOAP response. *(Diagram: notes §6.1.)*
| | SOAP | REST |
|---|---|---|
| Nature | Protocol | Architectural style |
| Format | XML | JSON/XML/text |
| Contract | WSDL | URI + HTTP verbs |
| Weight | Heavy | Light |
| Use | Enterprise, WS-Security | Web/mobile/cloud APIs |
**Role in cloud:** cloud services are exposed as web services; foundation of SOA.

---

## A6.2 [10] Explain Google App Engine — architecture and features.
**GAE** = Google's **PaaS** for building and hosting scalable web apps on Google infrastructure with automatic scaling.
**Supported languages:** Python, Java, Go, PHP, Node.js, Ruby.
**Architecture:** user request → Google front end/load balancer → app instance in a **sandbox** → services: **Datastore (NoSQL)**, **Memcache**, **Task queues**, URL Fetch, Mail, Blobstore, Cron, Users API. *(Diagram: notes §6.2.)*
**Features:** auto scaling & load balancing, versioning & traffic splitting, integrated monitoring, local SDK, free quota then pay-per-use, built-in security.
**Limitations:** sandbox restrictions (no file write, request time limits), **vendor lock-in**.

---

## A6.3 [10] Explain the Microsoft Azure platform.
**Azure** = Microsoft's cloud platform offering IaaS, PaaS and SaaS.
**Components:** **Compute** (web roles, worker roles, VMs, App Service, Functions) · **Storage** (Blob, Table, Queue, File) · **Database** (SQL Database, Cosmos DB) · **Networking** (Virtual Network, Load balancer, CDN) · **Fabric Controller** (deploys and monitors VMs, handles faults) · **Service Bus** (messaging) · **Azure AD** (identity) · AI/IoT/DevOps.
**Typical design:** Web role → Queue → Worker role (decoupled).
**Features:** multi-language, hybrid cloud, auto-scaling, SLA, global data centres.

---

## A6.4 [10] Explain Aneka and its architecture.
**Aneka** = .NET-based **PaaS framework** (Manjrasoft) for developing and deploying applications on private, public or hybrid clouds.
**Features:** supports **Thread, Task, MapReduce** programming models; **dynamic provisioning** and **cloud bursting** to Amazon/Azure; **QoS/SLA-based scheduling**, accounting and billing.
**Architecture (3 layers):**
1. **Application development & management layer** — SDK, APIs, management console.
2. **Middleware layer** — Aneka **Container** hosting services: scheduling, execution, storage, accounting, reservation, security; **master & worker** nodes.
3. **Infrastructure layer** — desktops, clusters, data centres, public clouds.
*(Diagram: notes §6.4.)* **Uses:** scientific, enterprise, bioinformatics, finance.

---

## A6.5 [5] Compare Google App Engine, Azure and Aneka. → see table in notes §6.5.

---

## A6.6 [5–10] Discuss open challenges in cloud computing.
Interoperability & standards (lock-in) · scalability, fault tolerance & performance unpredictability · security, privacy & trust · legal/regulatory compliance · SLA & QoS management · energy efficiency · data management & bandwidth/latency · pricing/billing models · resource scheduling · legacy migration · skills; emerging: edge/fog, serverless, multi-cloud.

---

## A6.7 [5–10] Describe cloud applications in science, business and consumer areas.
**Scientific:** healthcare/bioinformatics (genome analysis, drug discovery, imaging), geoscience (earthquake, satellite imagery, climate), astronomy/physics (CERN) — need elastic compute, storage, collaboration, workflows (Pegasus).
**Business:** CRM (Salesforce), ERP, productivity (Office 365/Workspace), accounting, HR, e-commerce, analytics, collaboration (Teams/Slack), video conferencing, backup/DR.
**Consumer:** social networks, Gmail, Dropbox/Google Drive/iCloud, streaming (Netflix, YouTube), games, online office, e-learning.

> Frequent: **Google App Engine, Windows Azure, Aneka** architecture/features, **web services** (SOAP vs REST), applications (scientific, business, consumer).

## 6.1 Web Services | must

> [!PLAIN] Programs talking to other programs over the web in an agreed format.

> [!KEY] A web service is ==software reached over standard Internet protocols with a machine-readable interface== (SOAP, WSDL, UDDI, or REST).

> [!WHY]
> A travel website shows flights from many airlines. It does not own that data; its program **asks each airline's program** over the Internet. The airline may use Java and the travel site Python, yet they understand each other because both follow the same standards. That is a web service: a website for programs instead of people.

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

> [!POINTS]
> **The SOAP family of standards:**
> - **XML:** a text format that marks data with tags, so that any system can read it.
> - **SOAP:** the rules for the message. Each message is an XML *envelope* with a *header* (extra information, such as security) and a *body* (the actual request or reply).
> - **WSDL (Web Services Description Language):** a document that describes the service: what operations it has, what they need, and its address. Like an instruction manual.
> - **UDDI:** a directory where services are published and found. Like a phone book.
>
> **How a call works:**
> 1. **Publish:** the provider puts the service description in the registry.
> 2. **Find:** the consumer searches the registry and gets the description.
> 3. **Bind and invoke:** the consumer sends a request to the provider and gets a reply.
>
> **REST explained:**
> - **REST (Representational State Transfer):** a simpler style. Everything is a *resource* with its own address (URI), such as `/students/5`.
> - **HTTP verbs do the work:** GET reads, POST creates, PUT updates and DELETE removes.
> - **Stateless:** each request carries all the information needed, so any server can answer it.
> - **JSON:** the usual reply format, shorter and lighter than XML.
>
> **Benefits of web services:** *interoperability* (different languages and platforms work together), *reuse* (one service for many applications) and *loose coupling* (each side can change inside without breaking the other).
>
> **Role in the cloud:** almost every cloud service, such as Amazon S3, is controlled through a web API. Web services are also the building blocks of SOA and of *mash-ups*, which combine several services, such as a map with hotel prices.

## 6.2 Google App Engine | must

> [!PLAIN] Google runs your web app and scales it; you only write the code.

> [!KEY] App Engine is Google's ==PaaS for scalable web applications==, running them in a sandbox.

> [!WHY]
> You have written a web application. Normally you must now rent a server, install the operating system, set up a database, and worry about what happens if a million people arrive. With App Engine you upload the code, and Google does the rest: it starts more copies of your app when traffic grows and stops them when it falls. In return, you must follow the platform's rules.

**What:** Google's **PaaS** to build and host **scalable web applications** on Google's infrastructure; no server management; **auto-scaling**; pay for resources used (free quota).

> [!POINTS]
> **How a request travels:**
> 1. **Front end / load balancer:** receives the user's request and chooses an instance.
> 2. **App instance:** a running copy of your application. More are started as traffic grows.
> 3. **Services:** the instance uses ready services for data, caching and background work.
> 4. **Response:** the result returns to the user.
>
> **Sandbox:** a restricted, isolated space where the application runs. In the classic (standard) environment it cannot freely write to the local disk or run without a time limit. This keeps applications from harming each other, and lets Google move or copy them easily.
>
> **Main services:**
> - **Datastore (now Firestore):** a NoSQL database that grows automatically.
> - **Memcache:** keeps frequently used data in memory, so that pages load faster.
> - **Task queue:** holds slow work, such as sending many emails, to be done in the background.
> - **Cron:** runs jobs at fixed times.
> - **URL Fetch, Mail, Images, Blobstore, Users:** for calling other sites, sending mail, editing pictures, storing large files and logging in with a Google account.
>
> **Features:**
> - **Automatic scaling and load balancing:** no manual work when traffic changes.
> - **Versioning and traffic splitting:** several versions stay online, and a new one can first be shown to a few users.
> - **Several languages:** Python, Java, Go, PHP, Node.js and Ruby.
> - **Local SDK:** the application can be tested on your own computer first.
>
> **Advantages:** easy to start, no servers to manage, a free quota, and scaling without effort.
>
> **Disadvantages:** **vendor lock-in**, because the code depends on Google's services; **sandbox limits**; and **less control** over the system.

```mermaid
flowchart LR
    U["Users"] --> FE["Google front end / load balancer"] --> A["App instances (sandbox)"]
    A --> D[("Datastore")] & M["Memcache"] & Q["Task queue"]
```

## 6.3 Microsoft Azure Platform | must

> [!PLAIN] Microsoft's cloud: machines, platforms and software in one place.

> [!KEY] Azure offers ==IaaS, PaaS and SaaS==; classic core: compute roles, storage, SQL database, Fabric Controller.

> [!WHY]
> App Engine gives one thing: a platform for web apps. Azure is more like a supermarket: virtual machines (IaaS), application platforms (PaaS) and finished software (SaaS) from one provider. Companies already using Windows, .NET or Office often choose it because these connect easily.
>
> A useful picture is a photo website. The **web role** receives the upload, puts a message in a **queue**, and replies at once. A **worker role** takes the message later and resizes the photo. The user never waits.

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

> [!POINTS]
> **Components explained:**
> - **Web role:** a machine prepared to run the website and answer users. It uses **IIS**, Microsoft's web server.
> - **Worker role:** a machine that does background processing, with no direct contact with users.
> - **VM role / Virtual Machines:** a full machine that you control yourself (IaaS).
> - **Blob storage:** for large unstructured files such as images, video and backups.
> - **Table storage:** a simple NoSQL store for large amounts of structured records.
> - **Queue storage:** holds messages between parts of an application, so that they can work at different speeds.
> - **Azure SQL Database:** a relational database that Microsoft maintains for you.
> - **Fabric Controller:** the "brain" of the data centre. It allocates machines, starts applications, watches their health and replaces those that fail.
> - **Service Bus:** passes messages reliably between separate applications.
> - **Azure Active Directory (now Microsoft Entra ID):** manages users and logins.
> - **Traffic Manager and CDN:** direct users to the best location, and keep copies of content near them.
>
> **Features:**
> - **Many languages:** .NET, Java, Python and Node.js.
> - **Hybrid support:** **Azure Stack** runs Azure services in your own data centre.
> - **Auto-scaling and high availability:** backed by an SLA.
> - **Global reach:** data centres in many regions.
>
> **Web role ↔ queue ↔ worker role** is called a *decoupled design*: if one part is slow or fails, the message waits safely, and the other part continues.

## 6.4 Aneka | must

> [!PLAIN] A .NET toolkit that turns your own or rented machines into a cloud platform.

> [!KEY] Aneka is a ==.NET PaaS framework== supporting ==thread, task and MapReduce== models on private, public or hybrid clouds.

> [!WHY]
> App Engine runs only on Google's machines. **Aneka** is different: it is software that you install on **your own** machines to turn them into a cloud. A university can join its laboratory PCs, idle at night, into one computing platform, and rent extra machines from Amazon when a deadline is near. Aneka hides where the work really runs. It was developed by Manjrasoft from research led by Rajkumar Buyya at the University of Melbourne.

**What:** **Aneka** (Manjrasoft, University of Melbourne — Buyya) is a **.NET-based PaaS / cloud application development framework** that lets you build and deploy applications on **private, public or hybrid clouds** using multiple programming models.

> [!POINTS]
> **Key features:**
> - **Multiple programming models:** the same platform supports Thread, Task and MapReduce applications.
> - **Dynamic provisioning:** it adds machines when there is much work, and releases them afterwards.
> - **Cloud bursting:** when the private machines are full, extra work goes to a public cloud.
> - **SLA and QoS-based scheduling:** it considers the user's deadline and budget when placing work.
> - **Accounting and billing:** it records who used how much.
> - **Runs anywhere:** desktops, clusters, data centres and public clouds.

**Architecture (three layers):**
```mermaid
flowchart TB
    A["Application development & management layer — SDK, APIs, Management Studio/Console"]
    B["Middleware (PaaS) layer — Container, Scheduling, Execution, Storage, Accounting, Reservation, Security services"]
    C["Infrastructure layer — physical/virtual machines (desktop grid, cluster, public cloud)"]
    A --> B --> C
```

> [!POINTS]
> **Parts of the architecture:**
> - **Container:** the Aneka software running on each machine. It is the basic unit of the Aneka cloud, and it hosts all the services. (This is not a Docker container.)
> - **Master node:** schedules the work and manages the other nodes.
> - **Worker nodes:** execute the work.
>
> **Services inside the middleware layer:**
> - **Fabric services:** deal with the machines themselves: finding hardware details, monitoring, and adding or removing nodes.
> - **Foundation services:** support all applications: storage, accounting, billing, licensing and resource reservation.
> - **Application (execution) services:** schedule and run the work of each programming model.
>
> **Top layer:** the **SDK** (software development kit) for programmers and the **Management Studio** for administrators.

**Use:** scientific computing, enterprise batch, bioinformatics, finance.

## 6.5 Comparison: GAE vs Azure vs Aneka | imp

> [!PLAIN] The three platforms side by side.

> [!KEY] ==App Engine is pure PaaS, Azure does all three, Aneka is a framework you can run on your own machines.==

> [!WHY]
> The fastest way to separate the three is to ask **whose machines run it and how much is included**. App Engine: Google's machines, platform only. Azure: Microsoft's machines, everything from VMs to software. Aneka: any machines, as it is a framework you install. Nearly every other difference follows from this.

| | **Google App Engine** | **Azure** | **Aneka** |
|---|---|---|---|
| Model | PaaS | IaaS+PaaS+SaaS | PaaS framework |
| Languages | Python, Java, Go… | .NET, Java, Python… | .NET |
| Storage | Datastore | Blob/Table/SQL | pluggable |
| Scaling | Automatic | Automatic/manual | Dynamic provisioning |
| Deployment | Google only | Microsoft cloud + hybrid | Private/public/hybrid |
| Lock-in | High | Medium | Lower |

> [!POINTS]
> - **Service model:** App Engine is PaaS only; Azure covers IaaS, PaaS and SaaS; Aneka is a PaaS framework.
> - **Deployment:** App Engine runs only on Google's cloud. Azure runs on Microsoft's cloud, and can extend to your data centre. Aneka runs on private, public or hybrid clouds.
> - **Languages:** App Engine and Azure support many; Aneka is for .NET.
> - **Scaling:** automatic in App Engine; automatic or manual in Azure; by adding nodes in Aneka (*dynamic provisioning*).
> - **Lock-in:** highest in App Engine because of its special services, and lowest in Aneka because you choose the machines.
> - **Best use:** App Engine for web applications with changing traffic; Azure for companies needing a full range, especially with Microsoft products; Aneka for research and heavy computing on existing machines.

## 6.6 Open Challenges | imp

> [!PLAIN] Problems the cloud has not fully solved yet.

> [!KEY] ==Interoperability, security, SLAs, performance, energy, data movement and billing.==

> [!WHY]
> The cloud is successful but not finished. These are areas where researchers and companies are still looking for good solutions. In an exam, write each one as **problem, then why it is hard**, and close with the new directions such as edge computing and serverless.

> [!POINTS]
> - **Interoperability and standards:** providers use different interfaces, so moving or combining services is difficult. Common standards exist, but not everybody follows them.
> - **Scalability and fault tolerance:** with thousands of machines, something is always broken. The system must grow and still hide failures.
> - **Unpredictable performance:** resources are shared, so speed changes with what the neighbours are doing.
> - **Security, privacy and trust:** data is on shared machines controlled by others, and laws differ between countries.
> - **SLA management:** it is hard to measure promised quality accurately, and to agree on who is at fault.
> - **Energy efficiency (green computing):** data centres use a great deal of electricity for machines and cooling. The aim is the same work with less power.
> - **Data movement:** sending terabytes over the Internet is slow and costly, so data tends to stay where it is.
> - **Resource management and pricing:** deciding which VM runs on which machine, at what price, while keeping everybody satisfied.
> - **Legacy migration and skills gap:** old applications were not designed for the cloud, and trained people are few.
>
> **New directions:**
> - **Edge and fog computing:** processing is done near the user or sensor to reduce delay. *Edge* is on or beside the device; *fog* is the local network between the device and the cloud.
> - **Serverless:** you supply functions, and the provider runs them only when needed.
> - **Multi-cloud:** using several providers together, to avoid depending on one.
> - **Containers:** light packages that run the same on any cloud.

## 6.7 Scientific Applications | imp

> [!PLAIN] How researchers use rented computing power.

> [!KEY] Used in ==bioinformatics, healthcare, geoscience and astronomy== for large, bursty computations.

> [!WHY]
> Scientific computing comes in bursts. A researcher may need 500 machines for three days and none for the rest of the month. Buying 500 machines is impossible for most laboratories, and booking a supercomputer can mean a long wait. The cloud lets them rent the power for those three days and share the data with colleagues elsewhere.

> [!POINTS]
> **Application areas:**
> - **Healthcare:** heart signals (**ECG**) from a patient's wearable device are sent to the cloud, analysed at once, and the doctor is alerted if something is wrong.
> - **Biology:** *protein structure prediction* finds the 3D shape of a protein, which helps in designing medicines. It needs huge computation.
> - **Genomics:** *gene sequencing* reads DNA, and tools such as **BLAST** compare a sequence with millions of known ones. Many comparisons can run in parallel.
> - **Geoscience:** satellite images are processed to study land, floods and weather; earthquakes and climate are simulated.
> - **Physics and astronomy:** telescopes and particle experiments, such as CERN's LHC, produce more data than one laboratory can handle.
>
> **Why the cloud suits science:**
> - **Elastic power:** hundreds of machines for a short time, paid by the hour.
> - **Large, cheap storage:** for images, sequences and results.
> - **Collaboration:** teams in different countries use the same data and tools.
> - **Reproducibility:** the exact environment can be saved, so others can repeat the experiment.
> - **Workflow engines:** tools such as **Pegasus** and **Kepler** run long chains of steps in the right order.

## 6.8 Business and Consumer Applications | imp

> [!PLAIN] Cloud services used by companies and by ordinary people.

> [!KEY] Business: ==CRM, ERP, productivity==. Consumer: ==social media, email, storage, streaming==.

> [!WHY]
> **Business applications** help an organisation run its work; **consumer applications** serve individuals in daily life. Businesses choose the cloud to avoid buying servers and to connect branches. Consumers mostly do not even notice that they use it: they only see that their photos are on every device. In an answer, define each type, then give the purpose with every example.

> [!POINTS]
> **Business applications:**
> - **CRM (customer relationship management):** stores customer details, sales and complaints, so that every employee sees the same history. *Example:* Salesforce.
> - **ERP (enterprise resource planning):** joins finance, stock, purchasing and staff in one system, so that departments share the same data. *Examples:* SAP, Oracle Cloud, NetSuite.
> - **Productivity and collaboration:** documents, meetings and chat used by a team together. *Examples:* Office 365, Google Workspace, Slack, Zoom.
> - **Accounting, HR and payroll:** salaries, bills and attendance without local servers. *Example:* QuickBooks Online.
> - **E-commerce and analytics:** online shops that handle festival crowds, and reports that show sales trends.
> - **Backup and disaster recovery:** a safe copy of business data in another location.
>
> **Consumer applications:**
> - **Social networking:** billions of posts and photos are stored and shown quickly. *Example:* Facebook.
> - **Email and file storage:** reached from any device. *Examples:* Gmail, Google Drive, Dropbox, iCloud.
> - **Media streaming:** video and music are played without downloading the full file first. *Examples:* Netflix, YouTube, Spotify.
> - **Online games:** the game world and scores are kept on servers, so players everywhere meet in one place.
> - **E-learning and online office:** classes and documents in the browser. *Example:* Google Docs.
>
> **Common benefits:**
> - **Accessibility:** use it from any place and device.
> - **Low cost:** free or a small subscription, with no server to buy.
> - **No installation, automatic updates:** always the latest version.
> - **Collaboration:** many people work on the same thing together.

## Which is which | must

> [!PLAIN] The pairs in this unit that are easiest to swap by mistake. Cover the middle columns and test yourself.

| Don't mix up | First one is | Second one is | Quick test |
|---|---|---|---|
| **SOAP** / **REST** | Protocol, XML only, WSDL | Style, usually JSON, HTTP verbs | Heavy contract or light URLs? |
| **WSDL** / **UDDI** | Describes a service | Registry to find services | Manual or phone book? |
| **Web role** / **Worker role** | Front end, handles requests | Background processing | Does a user talk to it? |
| **Blob** / **Table** / **Queue** | Blob: files | Table: NoSQL rows; Queue: messages | File, record or message? |
| **App Engine** / **Aneka** | Google hosts it | You deploy it where you like | Whose machines? |

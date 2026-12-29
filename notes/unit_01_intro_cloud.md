> Foundation unit. Definitions, characteristics, benefits/challenges and deployment/service types are asked almost every year in some form.

## 1.1 What is Cloud Computing? | must

> [!PLAIN] Renting computers over the Internet instead of buying your own, and paying for what you use.

> [!KEY] Cloud computing is ==on-demand network access to a shared pool of configurable resources==, rapidly provisioned and released with minimal management effort.

> [!WHY]
> Think of electricity. You do not build a power plant to run a fan; you plug in, and the meter bills you. Before the cloud, a company had to do the opposite with computers: buy servers, find a room, hire staff, and still pay when the machines sat idle.
>
> Cloud computing turns computing into a service like electricity. A provider such as Amazon or Google owns huge data centres. You ask for a server, storage or software through a website, get it in minutes, use it over the Internet, and stop paying when you stop using it.

**Definition (NIST):** Cloud computing is a model for enabling **ubiquitous, convenient, on-demand network access** to a **shared pool of configurable computing resources** (networks, servers, storage, applications, services) that can be **rapidly provisioned and released with minimal management effort** or service-provider interaction.

> [!POINTS]
> - **On-demand:** you get resources the moment you ask, without waiting for hardware to be bought or for staff to set it up.
> - **Shared pool:** the provider keeps one large collection of servers, storage and networks, and many customers draw from it. Sharing is what makes it cheap.
> - **Configurable:** you choose what you need, for example how much memory, how much disk and which operating system.
> - **Network access:** everything is reached over the Internet, so your location and device do not matter.
> - **Rapid provisioning and release:** *provisioning* means making a resource ready for use. It takes minutes, and giving it back is just as quick.
> - **Minimal management effort:** the provider repairs hardware, replaces disks and maintains the building, so you do not.
> - **Pay-per-use:** usage is measured, and you pay only for the hours, storage or data you actually used.

## 1.2 Evolution of Cloud Computing | imp

> [!PLAIN] How we went from one big shared computer to today's rented services.

> [!KEY] ==Mainframe → virtual machines → cluster and grid → utility computing → SOA and web → cloud.==

> [!WHY]
> The cloud was not invented in one day. Each stage solved one problem and left one behind. Mainframes showed that many people can share one computer. Virtual machines showed that one computer can act like many. Grids joined computers across organisations. Utility computing added the meter and the bill. Once fast Internet arrived, these ideas came together as the cloud. In the exam, tell it as this story and say **what each stage added**.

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

> [!POINTS]
> - **Mainframe and time-sharing (1960s):** one very expensive computer was used by many people through simple terminals. The machine gave each user a small slice of time in turn. *It gave the cloud:* sharing of resources.
> - **Virtual machines (1970s):** IBM's VM/370 let one mainframe run several separate operating systems at once. *It gave the cloud:* isolation between users on the same hardware.
> - **Cluster computing:** many ordinary computers in one place are connected by a fast network and work as a single system. *It gave the cloud:* cheap power that grows by adding machines.
> - **Grid computing:** computers owned by different organisations in different places cooperate on one large problem, such as scientific simulation. *It gave the cloud:* sharing across locations.
> - **Utility computing:** computing is sold like water or electricity, by the amount used. *It gave the cloud:* pay-per-use billing.
> - **SOA and web services:** software is offered as services that other programs call over the network. *It gave the cloud:* a standard way to deliver services.
> - **Cloud computing (from about 2006, when AWS launched S3 and EC2):** all of the above, offered on demand to anyone with an Internet connection.
>
> **One line to remember:** cloud = grid + utility billing + virtualization + easy self-service.

## 1.3 Characteristics of Cloud Computing | must

> [!PLAIN] The five things a service must do to be called cloud.

> [!KEY] ==On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.==

> [!WHY]
> Not everything on the Internet is a cloud. A rented server that takes two days and three phone calls to arrive is only hosting. NIST, the US standards body, listed five characteristics, and a service must show **all five** to be called cloud. Picture an online shop during Dashain: it adds servers by itself in minutes, its customers arrive from phones and laptops, it shares the provider's machines with other companies, it shrinks again after the festival, and it pays only for the busy days.

> [!POINTS]
> 1. **On-demand self-service:** a user can get server time or storage automatically, through a web page or API, without talking to anyone at the provider. *Example:* starting an EC2 server at 2 a.m. with a few clicks.
> 2. **Broad network access:** services are available over the network and work through standard methods on phones, tablets, laptops and workstations. *Example:* opening the same Google Drive file on a phone and a laptop.
> 3. **Resource pooling (multi-tenancy):** the provider's resources are combined and shared by many customers. They are assigned and reassigned according to demand, and the customer usually does not know the exact machine or location. *Example:* two companies' virtual machines running on one physical server without seeing each other.
> 4. **Rapid elasticity:** capacity grows and shrinks quickly, often automatically, to match demand. To the user it looks unlimited. *Example:* an exam-result website going from 2 servers to 50 for one day.
> 5. **Measured service:** the system meters usage (storage, processing, bandwidth, active accounts). The meter is used for billing, control and reports, so both sides can see what was used. *Example:* paying per GB stored per month.
>
> **Extra characteristics you can add:**
> - **High availability:** copies in several places keep the service running when one machine fails.
> - **Agility:** a new idea can be tried in hours, because no hardware has to be bought.
> - **Location independence:** users work from anywhere, and need not know where the servers are.
> - **Provider maintenance:** updates and repairs are done by the provider.

## 1.4 Types of Cloud (Deployment) and Cloud Services (Service) — overview | must

> [!PLAIN] Two separate questions: what do you get (service), and who is it for (deployment)?

> [!KEY] Service models are ==IaaS, PaaS, SaaS==; deployment models are ==public, private, community, hybrid==.

> [!WHY]
> Students often mix these two lists because both are called "types of cloud". They answer different questions. **Service model** asks *how much does the provider do for me?* **Deployment model** asks *who is allowed to use this cloud?* Every cloud has one answer to each question: Gmail, for example, is SaaS (service) on a public cloud (deployment).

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

> [!POINTS]
> **Service models (what you get):**
> - **IaaS, Infrastructure as a Service:** you rent the raw computer: virtual machines, storage and network. You install and manage everything from the operating system upwards.
> - **PaaS, Platform as a Service:** you rent a ready environment for building and running applications. You bring only code and data; the provider handles the operating system and servers.
> - **SaaS, Software as a Service:** you use a finished application in a browser. The provider manages everything.
>
> **Deployment models (who uses it):**
> - **Public cloud:** owned by a provider and open to anyone who pays.
> - **Private cloud:** used by one organisation only, inside its own building or hosted for it.
> - **Community cloud:** shared by several organisations with the same needs, such as hospitals that follow the same health rules.
> - **Hybrid cloud:** two or more of these joined together, so that data and applications can move between them.

## 1.5 Benefits and Challenges | must

> [!PLAIN] What you gain by using the cloud, and what worries come with it.

> [!KEY] Main benefit: ==no upfront cost and elastic scaling==. Main challenges: ==security, lock-in and downtime==.

> [!WHY]
> The cloud is a trade. You give up owning and controlling the machines, and in return you avoid the cost and work of running them. Almost every **benefit** comes from not owning the hardware, and almost every **challenge** comes from the same fact: your data and service now depend on somebody else. Keep that in mind and both lists are easy to rebuild.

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

> [!POINTS]
> **Benefits:**
> - **Cost saving:** there is no large purchase at the start. Spending moves from **CapEx** (capital expense: buying equipment) to **OpEx** (operating expense: monthly bills).
> - **Scalability and elasticity:** resources can be increased for a busy period and reduced afterwards, so you neither run out nor pay for idle machines.
> - **Fast deployment:** a server is ready in minutes instead of the weeks needed to order and install one.
> - **Reliability and disaster recovery:** data is copied to several machines or data centres, so a fire or disk failure in one place does not destroy it.
> - **Accessibility:** staff can work from any place and device with an Internet connection.
> - **Automatic updates:** the provider installs patches and new versions.
> - **Focus on core business:** a bank can spend its effort on banking instead of on running a server room.
>
> **Challenges:**
> - **Security and privacy:** sensitive data sits on shared machines owned by another company, so a breach or a dishonest employee there affects you.
> - **Vendor lock-in:** each provider has its own tools and formats, so moving to another provider later is difficult and expensive.
> - **Downtime and Internet dependence:** if the provider or your connection fails, your work stops.
> - **Compliance and legal issues:** laws may say where data must be kept, but the provider may store it in another country.
> - **Limited control:** you cannot change the provider's hardware, and you must accept its rules and maintenance times.
> - **Latency:** data travels a long distance, so responses can be slower than from a local server.
> - **Lack of standards (interoperability):** services from different providers may not work together easily.
> - **Hidden costs:** charges for moving data out or for forgotten servers can make the bill larger than expected.

## 1.6 Applications of Cloud Computing | imp

> [!PLAIN] Everyday things that already run on the cloud.

> [!KEY] Cloud is used for ==storage, email, app hosting, analytics, CRM/ERP, e-learning, health, banking and streaming==.

> [!WHY]
> You already use the cloud every day: Gmail, Google Drive, YouTube and eSewa-style mobile apps all keep their data and processing on remote servers. In an exam answer, do more than list names. For each area write **what is done in the cloud and why the cloud suits it**, usually because the load changes, the data is large or many people share it.

> [!POINTS]
> - **Storage and backup:** files are kept on the provider's servers with extra copies, so a lost laptop does not mean lost data. *Examples:* Google Drive, Dropbox, Amazon S3.
> - **Email and collaboration:** many people read and edit the same document at the same time, because there is only one copy, on the server. *Examples:* Gmail, Google Docs, Office 365.
> - **Web hosting, development and testing:** developers create servers for a test and delete them the same day, paying only for those hours.
> - **Big-data analytics and machine learning:** hundreds of machines are rented for a few hours to process huge data, which would be too costly to own.
> - **E-commerce, CRM and ERP:** online shops need to handle sale-day traffic. **CRM** (customer relationship management) keeps customer records; **ERP** (enterprise resource planning) joins finance, stock and staff data. *Example:* Salesforce.
> - **Education:** online classes, recorded lectures and assignments are available to students anywhere. *Example:* Google Classroom.
> - **Healthcare:** **electronic health records (EHR)** let authorised doctors in different hospitals see the same patient history.
> - **Banking and government:** online services reach citizens everywhere and can handle rush periods such as tax deadlines.
> - **Streaming and gaming:** video is stored in many locations and sent from the nearest one. *Example:* Netflix runs on AWS.
> - **IoT back-ends:** millions of sensors send small readings, and the cloud collects and analyses them.
> - **Disaster recovery:** a copy of the whole system waits in the cloud and starts if the main office fails.

## 1.7 Cloud Storage | imp

> [!PLAIN] Your files live on the provider's machines, with copies, and you reach them over the Internet.

> [!KEY] Cloud storage is ==data kept on provider-managed remote servers, replicated and billed by usage==: object, block or file.

> [!WHY]
> When you save a photo to Google Drive, it does not go to "one computer". The service cuts it up or copies it, stores the copies on several machines, and remembers where they are. If one disk dies, another copy is used and you never notice. You see only a simple folder; the provider handles disks, copies and failures.
>
> The three types differ in **how you reach the data**: as whole files with a web address (object), as a raw disk (block), or as a shared folder (file).

**Definition:** Data stored on **remote servers managed by a provider**, accessed over the Internet, usually **replicated across multiple machines/data centres** and billed by capacity/usage.

| Type | Meaning | Example |
|---|---|---|
| **Object storage** | Data as objects + metadata, flat namespace, via HTTP API | Amazon S3 |
| **Block storage** | Raw volumes attached to VMs like disks | Amazon EBS |
| **File storage** | Shared file system (NFS/SMB) | Amazon EFS, Azure Files |

> [!POINTS]
> **Types:**
> - **Object storage:** each file is kept as an *object*: the data, its metadata (information about it) and a unique ID. There are no real folders, and you read or write it with web requests. Best for photos, videos and backups.
> - **Block storage:** data is cut into fixed-size blocks and offered as a raw disk that you attach to a virtual machine. It is fast, so databases and operating systems use it.
> - **File storage:** a normal shared folder that several machines open at once over the network. Best for shared office files.
>
> **Advantages:**
> - **Scalable:** the space grows as you add data; you never buy a new disk.
> - **Durable:** *durability* means data is not lost. It comes from **replication**, which is keeping several copies in different places.
> - **Accessible:** you can reach your data from any device with Internet.
> - **Economical:** you pay for the space used, not for the disks.
>
> **Concerns:**
> - **Security and privacy:** the provider holds your files, so encryption and access control matter.
> - **Latency:** reading over the Internet is slower than reading a local disk.
> - **Lock-in:** moving many terabytes to another provider takes time and costs money.
>
> **Storage as a Service (StaaS)** means renting storage on demand in this way.

## 1.8 Cloud Services Requirements | basic

> [!PLAIN] The promises a cloud service has to keep.

> [!KEY] A cloud service must be ==scalable, available, secure, metered and self-service==, with promises written in an ==SLA==.

> [!WHY]
> If a company moves its whole business to a cloud service, it needs promises: that the service stays up, stays safe, and bills correctly. Those promises are the **requirements** of a cloud service, and they are written down in a contract called the **SLA**. For scale, 99.9 % availability still allows about 8.8 hours of downtime in a year.

> [!POINTS]
> - **Scalability:** it must handle more users or data by adding resources, without being redesigned.
> - **High availability and reliability:** it must keep running, and give correct results, even when some parts fail.
> - **Performance:** it must respond within the agreed time.
> - **Security and privacy:** it must keep data safe from attackers, and personal data hidden from people with no right to see it.
> - **Interoperability and portability:** *interoperability* means working together with other systems. *Portability* means being able to move your application or data to another provider.
> - **Multi-tenancy isolation:** customers share the hardware, but none of them can see or disturb another.
> - **Metering and billing:** usage is measured accurately, so the bill is fair and can be checked.
> - **Self-service portal and API:** users can request and control resources themselves, by web page or by program.
> - **Monitoring and management:** the health and use of resources can be watched, and problems raise an alert.
> - **Compliance:** it must follow the laws and industry rules that apply to the data.
> - **SLA (Service Level Agreement):** the contract between provider and customer. It states the promised availability and performance, how they are measured, and the penalty or credit if the promise is broken.

## 1.9 Cloud and Dynamic Infrastructure | basic

> [!PLAIN] Infrastructure that grows and shrinks by itself as the work changes.

> [!KEY] Dynamic infrastructure ==provisions and releases virtualized, pooled resources automatically by policy==.

> [!WHY]
> Imagine a restaurant that must keep the same number of tables and waiters every day. On quiet days it wastes money, and on festivals people are turned away. Traditional IT works like that: servers are bought for the busiest day and sit mostly idle. **Dynamic infrastructure** is a restaurant whose tables and waiters appear and disappear as guests arrive. It is IT infrastructure that adjusts itself to the changing workload, and it is what makes cloud elasticity possible.

> [!POINTS]
> **Traditional and dynamic compared:**
> - **Traditional (static):** each application has its own fixed server (a *silo*), changes are made by hand, and extra capacity is bought "just in case" (*over-provisioning*).
> - **Dynamic (cloud):** applications share pooled resources, and software adjusts them automatically.
>
> **Elements of a dynamic infrastructure:**
> - **Virtualization:** servers, storage and networks are turned into software versions, so they can be created, moved or removed in minutes.
> - **Resource pool:** all capacity is kept together and given to whichever application needs it.
> - **Monitoring:** the system continuously measures load, such as CPU use and number of requests.
> - **Policy-driven automation:** rules decide what happens. *Example:* "if CPU stays above 70 % for five minutes, add one server".
> - **Orchestration:** many automatic steps are arranged in the right order. *Example:* create the server, install the app, then connect it to the load balancer.
> - **Service catalogue and self-service:** users choose from a menu of ready services instead of sending requests to the IT department.
>
> **Result:** the right amount of capacity at every moment, lower cost, and a quicker response to change.

## 1.10 Cloud Adoption | imp

> [!PLAIN] How an organisation actually moves to the cloud, step by step.

> [!KEY] ==Assess → choose → plan → pilot → migrate → operate and optimize.==

> [!WHY]
> **Cloud adoption** is the process by which an organisation decides to use cloud services and moves its applications and data there. It is like shifting house. You first check what you own, choose the new place, plan the move, take a few boxes first, then move everything, and finally settle in and control the bills. Moving everything in one night is how things get broken, so adoption is done in phases.

> [!POINTS]
> **Phases of adoption:**
> 1. **Assess:** list the current applications and find which ones suit the cloud. Compare the **TCO** (total cost of ownership: hardware, power, staff, licences) with cloud cost, and estimate the **ROI** (return on investment).
> 2. **Choose:** select the service model (IaaS, PaaS or SaaS), the deployment model (public, private or hybrid) and the provider.
> 3. **Plan:** decide security, legal compliance, the order of migration, the SLA, and an **exit plan** in case you leave the provider later.
> 4. **Pilot:** move one small, low-risk application first, and learn from the problems.
> 5. **Migrate:** move the rest, by one of the methods below.
> 6. **Operate and optimize:** monitor performance and cost, turn off unused resources, apply rules (governance) and train staff.
>
> **Ways to migrate:**
> - **Rehost ("lift and shift"):** move the application as it is. Fast, but it gains little from the cloud.
> - **Replatform:** make small changes, such as switching to a managed database.
> - **Refactor:** redesign the application for the cloud. Most effort, most benefit.
> - **Replace:** drop the old application and use a SaaS product.
>
> **Drivers (reasons to adopt):** lower cost, *agility* (acting quickly), easy scaling and access to new technology.
>
> **Barriers (reasons to hesitate):** security worries, legal compliance, lack of skilled staff, old (*legacy*) systems that are hard to connect, and vendor lock-in.
>
> **Good first candidates:** development and testing, backup, email and websites, because a failure there does little harm. **Keep private:** highly sensitive or regulated data, such as core banking records.

## 1.11 Cloud vs Related Concepts | imp

> [!PLAIN] Four names that sound alike: cluster, grid, utility and cloud.

> [!KEY] ==Cluster is many machines as one, grid is shared across organisations, utility is metered billing, cloud is elastic services on demand.==

> [!WHY]
> All four mean "using computing power that is not one single PC", so they are easy to mix. Compare them with vehicles. A **cluster** is one company's fleet of identical buses. A **grid** is many owners lending different vehicles for one big job. **Utility** is only the taxi meter. The **cloud** is the whole ride-hailing service: request it on your phone, get it at once, pay for the distance.

| | Cloud | Grid | Cluster | Utility |
|---|---|---|---|---|
| Purpose | On-demand services | Big shared task across domains | One system image, high performance | Metered computing |
| Control | Provider-managed | Distributed/federated | Single owner | Provider |
| Resources | Virtualized, elastic | Heterogeneous, loosely coupled | Homogeneous, tightly coupled | — |
| Billing | Pay-per-use | Usually none | None | Pay-per-use |

> [!POINTS]
> - **Cluster computing:** a group of similar computers in one place, joined by a fast network and controlled by one owner, that behave as a single powerful system. Used for speed and for backup when one machine fails.
> - **Grid computing:** different kinds of computers, belonging to different organisations and places, that cooperate on one large task. The machines are *loosely coupled*, meaning each stays independent.
> - **Utility computing:** a **business model** in which computing is metered and paid for by use. It describes billing and not a technology.
> - **Cloud computing:** virtualized, elastic resources delivered as services over the Internet, with self-service and pay-per-use billing.
> - **Main difference to state:** a grid collects resources *for one big problem*, while a cloud divides resources *among many customers*, each with their own needs.

## Which is which | must

> [!PLAIN] The pairs in this unit that are easiest to swap by mistake. Cover the middle columns and test yourself.

| Don't mix up | First one is | Second one is | Quick test |
|---|---|---|---|
| **Service** / **Deployment model** | What you get: IaaS, PaaS, SaaS | Who uses it: public, private... | What or who? |
| **Scalability** / **Elasticity** | Can grow to handle more | Grows and shrinks quickly by itself | Is shrinking automatic? |
| **Cluster** / **Grid** | Similar machines, one owner | Mixed machines, many organisations | One owner or many? |
| **Utility** / **Cloud computing** | Only the pay-per-use billing idea | Billing plus self-service and elasticity | Just the meter, or the whole service? |
| **Object** / **Block** / **File storage** | Object: files with metadata over HTTP | Block: raw disk; File: shared folders | API, disk or folder? |

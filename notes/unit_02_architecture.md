> **IaaS / PaaS / SaaS** and **public / private / community / hybrid** are the most repeated topics in the whole subject. Know definitions, examples, advantages, disadvantages and the comparison table.

## 2.1 Cloud Reference Architecture | imp

> [!PLAIN] The big picture: your device on one side, the provider's layers on the other.

> [!KEY] A ==front end== (client) connects over the Internet to a ==back end== built as SaaS on PaaS on IaaS on hardware.

> [!WHY]
> A **reference architecture** is a standard picture that everyone can use to talk about cloud systems. Think of a restaurant. The dining room, menu and waiter are what you see (front end); the kitchen, cooks and store room do the work (back end). You never enter the kitchen, and you do not need to. In the cloud, the browser on your phone is the dining room, and the provider's data centre is the kitchen.

```mermaid
flowchart TB
    U["Cloud consumers (browser / app)"] --> SaaS
    subgraph Cloud
      SaaS["SaaS — Applications (Gmail, Salesforce)"] --> PaaS["PaaS — Runtime, DB, middleware (App Engine, Azure)"]
      PaaS --> IaaS["IaaS — VMs, storage, network (EC2, S3)"]
      IaaS --> HW["Physical hardware / Data centre + virtualization layer"]
    end
```

> [!POINTS]
> **Two sides:**
> - **Front end:** everything the user touches: the device, the browser or app, and the interface it shows.
> - **Back end:** everything the provider runs: servers, storage, virtual machines, management software and security.
> - **Network (Internet):** carries requests and replies between the two.
>
> **Back-end layers, bottom to top:**
> - **Hardware and virtualization:** physical servers, divided into virtual ones by a hypervisor.
> - **IaaS layer:** offers those virtual servers, storage and networks to customers.
> - **PaaS layer:** adds operating system, runtime and database, so that developers can deploy code.
> - **SaaS layer:** finished applications that people use directly.
>
> **Five actors named by NIST:**
> - **Cloud consumer:** the person or organisation that uses the service.
> - **Cloud provider:** the company that owns and runs it, such as AWS.
> - **Cloud auditor:** an independent examiner who checks security, privacy and performance.
> - **Cloud broker:** a middleman who helps consumers choose, combine or manage services from several providers.
> - **Cloud carrier:** the telecom company whose network connects consumer and provider.

## 2.2 Service Models | must

> [!PLAIN] How much the provider does for you: a little, more, or everything.

> [!KEY] ==IaaS gives infrastructure, PaaS gives a development platform, SaaS gives finished software.==

> [!WHY]
> Running an application needs a stack of things: building, servers, operating system, database, and finally the application. The three service models only differ in **where the line is drawn** between what the provider manages and what you manage. As you go from IaaS to PaaS to SaaS, your work decreases, and so does your control. In an exam, write the definition of each, who uses it, what each side manages, two examples, and one advantage and one disadvantage.

### Infrastructure as a Service (IaaS)

**Definition:** IaaS gives virtual machines, storage and networks on demand over the Internet. It is like renting an empty flat: the building is ready, and you bring the furniture.

- **You manage:** operating system, middleware, runtime, application and data.
- **Provider manages:** buildings, physical servers, storage, network and the virtualization layer.
- **Used by:** system administrators and IT teams.
- **Examples:** Amazon EC2 (servers) and S3 (storage), Azure Virtual Machines, Google Compute Engine.
- **Advantage, full control:** you can install any operating system or software you like.
- **Advantage, no hardware cost:** you scale up or down in minutes and buy nothing.
- **Disadvantage, more work:** you must patch and secure the operating system yourself, which needs skilled staff.
- **Used for:** website hosting, testing, backup, and heavy computing for a short time.

### Platform as a Service (PaaS)

**Definition:** PaaS gives a ready platform (operating system, language runtime, database, web server) on which developers build, test and deploy applications. It is like a furnished kitchen: you come and cook.

- **You manage:** only your application code and data.
- **Provider manages:** everything below, including the operating system, updates and scaling.
- **Used by:** developers.
- **Examples:** Google App Engine, Azure App Service, Heroku, AWS Elastic Beanstalk.
- **Advantage, faster development:** no time is spent installing or maintaining servers.
- **Advantage, automatic scaling:** the platform adds capacity when traffic increases.
- **Disadvantage, vendor lock-in:** code written for one platform's special services is hard to move elsewhere.
- **Disadvantage, limited choice:** you can use only the languages and versions that the platform supports.

### Software as a Service (SaaS)

**Definition:** SaaS gives a complete application that users open in a browser, usually by subscription. It is like eating in a restaurant: you only enjoy the meal.

- **You manage:** nothing technical; only your accounts, settings and the data you enter.
- **Provider manages:** the application and everything beneath it.
- **Used by:** ordinary end users.
- **Examples:** Gmail, Google Docs, Office 365, Salesforce, Dropbox, Zoom.
- **Advantage, no installation or maintenance:** it opens in a browser, and updates arrive automatically.
- **Advantage, access anywhere:** your work is on the server, not on one computer.
- **Disadvantage, little customization:** everyone uses nearly the same software.
- **Disadvantage, data is with the provider:** you depend on its security and on your Internet connection.

### Comparison ⭐⭐⭐
| | **IaaS** | **PaaS** | **SaaS** |
|---|---|---|---|
| Provides | Infrastructure (VM, storage, net) | Platform for developing apps | Finished application |
| Target user | Sys-admin / IT | **Developers** | **End users** |
| User manages | OS, middleware, runtime, app, data | App & data | Nothing (only usage) |
| Provider manages | Hardware, virtualization | + OS, runtime, middleware | Everything |
| Control | Highest | Medium | Lowest |
| Example | AWS EC2 | Google App Engine | Gmail |

**Pizza analogy:** IaaS = the kitchen is provided and you bring dough and toppings; PaaS = the base is provided and you add toppings; SaaS = you eat a ready pizza.

**Other "as a service" names (XaaS, anything as a service):**
- **DaaS (Desktop):** your whole desktop runs in the cloud and is shown on your screen.
- **StaaS (Storage):** storage space rented on demand.
- **DBaaS (Database):** a database that the provider installs, backs up and patches.
- **FaaS (Function), or serverless:** you upload one small function; it runs only when an event calls it, and you pay per run. *Example:* AWS Lambda.

## 2.3 Deployment Models | must

> [!PLAIN] Who is allowed to use the cloud: anyone, one organisation, a group, or a mix.

> [!KEY] ==Public is shared by all, private by one organisation, community by similar organisations, hybrid combines two or more.==

> [!WHY]
> This is about **who shares the cloud with you**. Compare it with transport. A public cloud is a city bus: cheap and open to all. A private cloud is your own car: costly, but only yours. A community cloud is a school bus: shared by people with the same purpose. A hybrid cloud is using your own car every day and booking a taxi when many guests come.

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

> [!POINTS]
> - **Public cloud:** owned and run by a provider, and offered to the general public over the Internet. Many customers share the same hardware. It is *cheap* because the cost is spread over many users, and *easy* because the provider maintains it. The weak point is *less control* over where the data is and how it is protected.
> - **Private cloud:** built for one organisation only. It can be in the organisation's own building (*on-premises*) or hosted by another company. It gives the *best control and security*, but the organisation pays for hardware and skilled staff, and it can grow only up to the hardware owned.
> - **Community cloud:** shared by several organisations with common needs, such as banks under the same regulations or a group of universities. The *cost is shared* and the rules suit everyone, but the members must agree on how it is managed.
> - **Hybrid cloud:** two or more clouds that stay separate but are connected, so data and applications can move between them. Sensitive data stays private and public power is used when needed. It is *flexible*, but harder to connect, manage and secure.
> - **Cloud bursting:** the best-known hybrid use. An application normally runs in the private cloud, and the extra load "bursts" to a public cloud at peak time. *Example:* an exam board during result day.

## 2.4 Cloud Design and Implementation using SOA | imp

> [!PLAIN] Build software as small services that find and call each other, then run them on the cloud.

> [!KEY] SOA is ==loosely coupled, reusable services== with three roles: ==provider, registry, consumer== (publish, find, bind).

> [!WHY]
> Suppose a ticket-booking website is one huge program. Changing the payment part may break the search part. With **SOA** (Service-Oriented Architecture), it is split into small services (search, payment, email), each doing one business job and offering a clear interface. Other programs can use the same payment service. SOA tells you **how to design** the software, and the cloud gives you **the place to run it** and grow each service separately.

**SOA (Service-Oriented Architecture):** design style in which software is built as **loosely coupled, reusable services** that communicate via standard protocols (SOAP/REST, WSDL, UDDI, HTTP/XML).

**SOA roles:** **Service provider** (publishes) · **Service registry/broker** (UDDI) · **Service consumer** (finds & binds).
```mermaid
flowchart LR
    SP["Service Provider"] -- "1 publish (WSDL)" --> R["Service Registry"]
    SC["Service Consumer"] -- "2 find" --> R
    SC -- "3 bind / invoke (SOAP/REST)" --> SP
```
**Relation to cloud:** cloud = **delivery/infrastructure**, SOA = **design/architecture**. Cloud services (SaaS/PaaS) are exposed as web services; SOA gives **loose coupling, reusability, interoperability, composition (orchestration)**; cloud gives elasticity & pay-per-use. *Cloud + SOA* → "everything as a service".

> [!POINTS]
> **The three roles and three actions:**
> - **Service provider:** creates the service and **publishes** its description.
> - **Service registry (broker):** a directory of services, like a phone book. Consumers **find** services here. The older standard for it is UDDI.
> - **Service consumer:** the program that needs the service. It **binds** to the provider, meaning it connects and calls the service.
>
> **Principles of SOA:**
> - **Loose coupling:** services depend on each other as little as possible, so one can be changed without breaking the rest.
> - **Reusability:** one service, such as login, is used by many applications.
> - **Interoperability:** services written in different languages can work together, because they use standard protocols.
> - **Composition (orchestration):** small services are joined to make a bigger process. *Example:* booking = check seat + take payment + send ticket.
> - **Statelessness:** a service does not remember earlier requests, so any copy of it can answer. This makes scaling easy.
>
> **Steps to implement SOA on the cloud:**
> 1. **Identify services:** find the separate business jobs, such as payment or billing.
> 2. **Define interfaces:** write what each service accepts and returns, using WSDL or a REST API.
> 3. **Build:** write each one as an independent, stateless service.
> 4. **Deploy:** run them on IaaS or PaaS.
> 5. **Register:** list them so that others can find them.
> 6. **Compose:** connect services into complete business processes. BPEL is a language for this.
> 7. **Secure, monitor and bill:** control access, watch performance and measure use.

| SOA | Cloud |
|---|---|
| Architecture/design approach | Computing delivery model |
| Focus: reuse & integration of services | Focus: scalable on-demand resources |
| Not necessarily Internet-based | Internet-based |

## 2.5 Security, Trust and Privacy | imp

> [!PLAIN] Is it protected, can you rely on the provider, and who sees your personal data?

> [!KEY] ==Security protects data, trust is confidence in the provider, privacy is control over personal data.==

> [!WHY]
> These three words sound similar but ask different questions. Suppose you keep your gold in a bank locker. **Security** is the lock, guard and camera. **Trust** is your belief that the bank is honest and will still be there next year. **Privacy** is that nobody at the bank tells others what you keep. A cloud can be very secure and still break your privacy, for example by using your data for advertising. Good answers define all three separately and then give the measures for each.

> [!POINTS]
> **Security** means protecting data and services from unauthorised access, change and loss.
> - **Confidentiality, integrity, availability (CIA):** only allowed people see the data, nobody alters it secretly, and it is reachable when needed.
> - **Authentication and authorization:** *authentication* checks who you are; *authorization* decides what you may do.
> - **Encryption:** data is turned into unreadable code, both *at rest* (on disk) and *in transit* (on the network).
> - **Firewall and IDS:** a *firewall* blocks unwanted traffic; an *intrusion detection system* raises an alarm on suspicious activity.
>
> **Trust** is the customer's confidence that the provider will behave as promised. It is built by:
> - **SLA:** a written promise with penalties.
> - **Audits and certificates:** independent proof of good practice, such as ISO 27001 or SOC 2.
> - **Transparency and reputation:** the provider openly reports its methods and incidents, and has a good record.
>
> **Privacy** is a person's control over their own personal data: what is collected, who sees it, and how long it is kept. The main risks are:
> - **Unknown location:** data may be stored in a country with different laws (*jurisdiction*).
> - **Insider access:** the provider's staff may be able to see it.
> - **Data remanence:** traces of data stay on the disk after deletion.
>
> **Shared responsibility model:** the provider protects the cloud itself (buildings, hardware, hypervisor), and the customer protects what they put in it (data, passwords, settings). Many real leaks happen because the customer left a setting open.
>
> **Measures to write:** encryption, identity management with **MFA** (multi-factor authentication: password plus a second proof such as a phone code), data masking, audit logs, and clear contract terms.

## 2.6 Cloud Architecture Layers | basic

> [!PLAIN] The stack from the machines at the bottom to the app you see at the top.

> [!KEY] ==Hardware → virtualization → infrastructure → platform → application.==

> [!WHY]
> A cloud is built in layers, like a building: foundation, structure, rooms, and then people living in them. Each layer uses the one below and serves the one above, without knowing its inner details. This separation is useful, because the provider can replace a broken server without any application noticing.

| Layer | Role |
|---|---|
| Application | End-user apps (SaaS) |
| Platform | Dev/runtime (PaaS) |
| Infrastructure | VM, storage, network (IaaS) |
| Virtualization | Hypervisor abstracts hardware |
| Hardware / Data centre | Servers, power, cooling |

> [!POINTS]
> - **Hardware / data-centre layer:** the real machines: servers, disks, network switches, power supply and cooling. Everything else depends on it.
> - **Virtualization layer:** a hypervisor divides the physical machines into many virtual ones and pools them. This layer makes sharing and elasticity possible.
> - **Infrastructure layer (IaaS):** offers virtual machines, storage and networks as a service.
> - **Platform layer (PaaS):** adds operating system, programming runtime and database, so that developers can deploy applications directly.
> - **Application layer (SaaS):** the finished software that the end user sees.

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

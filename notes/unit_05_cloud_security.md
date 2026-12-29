> Typical questions: security issues/challenges/risks, SaaS security, VM security, multi-tenancy, legal issues. Use CIA triad + numbered lists.

## 5.1 Security Issues, Challenges and Risks | must

> [!PLAIN] What can go wrong with your data on someone else's machines.

> [!KEY] Organise risks around ==CIA: confidentiality, integrity, availability==.

> [!WHY]
> When data was in your own office, you controlled the door. In the cloud it sits in someone else's building, on machines shared with strangers, and is reached over a public network. Those three facts (**not your building, shared machines, open network**) create almost every risk in the list. A good answer defines CIA first, and then explains each risk as one line on what it is and one line on the harm it does.

> [!POINTS]
> **The three goals (CIA triad):**
> - **Confidentiality:** only authorised people can see the data. *Broken when* a customer list leaks.
> - **Integrity:** data is not changed wrongly or secretly. *Broken when* someone alters a bank balance.
> - **Availability:** data and services are reachable when needed. *Broken when* an attack brings the site down.
>
> **Security issues and risks:**
> 1. **Data breach and data loss:** a *breach* is data seen or stolen by outsiders; *loss* is data deleted or damaged with no backup.
> 2. **Unknown data location:** you may not know in which country the data is stored, so you may not know whose law applies.
> 3. **Insecure interfaces and APIs:** the cloud is controlled through APIs. A weak one gives an attacker the same control as you.
> 4. **Account hijacking:** an attacker obtains a password, often by *phishing* (fake messages), and acts as the real user.
> 5. **Insider threat:** a dishonest or careless employee, at the provider or in your own company, misuses access.
> 6. **Multi-tenancy risk:** a neighbour on the same machine may break the separation, or learn secrets from shared hardware (*side-channel attack*).
> 7. **Denial of service (DoS/DDoS):** the service is flooded with fake requests, so real users cannot get in.
> 8. **Malware and VM escape:** harmful software enters the cloud, or an attacker breaks out of a virtual machine into the host.
> 9. **Vendor lock-in and loss of control:** you cannot easily leave or inspect the provider.
> 10. **Insufficient due diligence:** a company moves to the cloud without studying the risks or the contract.
> 11. **Data remanence:** deleted data still remains on the disk, and could be read by the next user.
> 12. **Abuse of cloud services:** criminals rent cloud machines to send spam or attack others.
>
> **Challenges in handling them:**
> - **Lack of visibility:** the customer cannot see inside the provider's systems.
> - **Confused responsibility:** each side believes the other one is protecting something.
> - **Identity management at scale:** thousands of users and devices need the correct permissions.
> - **Protecting data in every state:** at rest, in transit and in use.
>
> **Types of risk:** *technical* (attacks), *operational* (outages), *legal* (breaking data laws) and *organizational* (lock-in, or the provider closing down).

## 5.2 Software-as-a-Service (SaaS) Security | must

> [!PLAIN] The provider runs the app, so what must the customer still check?

> [!KEY] SaaS security covers ==data, application, identity, availability, privacy and network==.

> [!WHY]
> With SaaS, such as Gmail or Salesforce, you own neither the server nor the software, so you cannot install your own firewall or fix a bug. Your security depends on two things: **the provider doing its part** and **you using the service safely**. This is why the answer covers both what to check in the provider and what remains the customer's duty.

> [!POINTS]
> **Areas of SaaS security:**
> - **Data security:** data must be encrypted when stored and when sent. *Data segregation* keeps each customer's records separate, though they may share a database. Backups protect against loss, and data must be fully removed when you leave.
> - **Application security:** the software must resist common web attacks. The **OWASP Top 10** is a well-known list of these. *SQL injection* sends database commands through a form; *XSS* (cross-site scripting) runs harmful script in another user's browser; *CSRF* tricks a logged-in user's browser into sending a request.
> - **Identity and access management (IAM):** controls who can log in and what they can do. **SSO** (single sign-on) is one login for many applications. **MFA** adds a second proof. **RBAC** (role-based access control) gives permissions by job role.
> - **Availability:** the SLA should state the uptime, and there should be a disaster-recovery plan.
> - **Network security:** **TLS** encrypts traffic between browser and server, and firewalls and DDoS protection guard the service.
> - **Privacy and compliance:** the service must follow laws such as GDPR and keep *audit logs*, which record who did what and when.
>
> **What the customer must still do:**
> - Use strong passwords and MFA, and remove accounts of people who leave.
> - Decide which data is sensitive (*data classification*) and what may be uploaded.
> - Check sharing settings, because a wrong setting can make files public.
>
> **Measures when choosing a provider:** check its certificates, read the contract and SLA, prefer encryption with your own keys, monitor activity, and have an exit plan.

## 5.3 Security Monitoring | imp

> [!PLAIN] Watching logs and traffic all the time to catch trouble early.

> [!KEY] Security monitoring is ==continuous collection, analysis and alerting of security events== (SIEM, IDS/IPS).

> [!WHY]
> Locks can fail, so buildings also have cameras and guards. **Security monitoring** is the camera system of the cloud: it records what happens, looks for unusual behaviour and calls someone. *Example:* a user logs in from Kathmandu and, five minutes later, from another continent. No lock was broken, but monitoring notices that this is impossible and raises an alert.

> [!POINTS]
> **What is monitored:**
> - **Logs:** automatic records from systems, networks and applications, showing who did what and when.
> - **Network traffic:** unusual amounts or destinations may mean an attack or stolen data.
> - **VM activity and configuration changes:** new machines or changed settings that nobody approved.
> - **User behaviour:** strange login times, places or downloads.
>
> **Tools and techniques:**
> - **SIEM (Security Information and Event Management):** collects logs from everywhere, connects related events and raises alerts.
> - **IDS (Intrusion Detection System):** detects suspicious activity and **warns**.
> - **IPS (Intrusion Prevention System):** detects it and also **blocks** it.
> - **Vulnerability scanning:** regularly looks for known weaknesses before attackers find them.
> - **File-integrity monitoring:** warns when important files change.
> - **Anomaly detection:** learns what is normal and reports anything different.
> - **Cloud examples:** AWS CloudTrail (records account activity), AWS GuardDuty (detects threats), Azure Monitor.
>
> **Goals:**
> - **Early detection:** stop an attack before it spreads.
> - **Incident response and forensics:** react quickly, then use the records to find out what happened.
> - **Compliance and SLA checking:** prove that rules and promises were kept.
>
> **Challenge:** customers cannot see the provider's own layers, so they depend on the logs that the provider supplies.

## 5.4 Security Architecture Design | imp

> [!PLAIN] Several layers of defence, so one failure does not expose everything.

> [!KEY] ==Defence in depth: governance, identity, application, data, virtualization, network, physical.==

> [!WHY]
> A castle does not rely on one gate. It has a moat, a wall, guards and a locked treasury, so an enemy who passes one still meets the next. **Security architecture** plans the cloud in the same way; the idea is called **defence in depth**. In an exam, draw the layers, write one line for each, and then explain the principles.

Layered ("defence in depth") design:
```mermaid
flowchart TB
    A["Governance, risk, compliance, policies"] --> B["Identity & access management (IAM)"]
    B --> C["Application security"]
    C --> D["Data security (encryption, key mgmt, DLP)"]
    D --> E["Virtualization / VM & hypervisor security"]
    E --> F["Network security (firewall, IDS/IPS, VPN, segmentation)"]
    F --> G["Physical security (data centre)"]
```

> [!POINTS]
> **The layers:**
> - **Governance and compliance:** the rules: policies, risk assessment and legal requirements.
> - **Identity and access management:** decides who may enter and what they may do.
> - **Application security:** safe code, testing and protection from web attacks.
> - **Data security:** encryption, careful handling of keys, and **DLP** (data loss prevention: stopping sensitive data from leaving).
> - **Virtualization security:** protecting the hypervisor and keeping VMs separate.
> - **Network security:** firewalls, IDS/IPS, **VPN** (an encrypted private tunnel) and *segmentation* (dividing the network, so an attacker cannot move freely).
> - **Physical security:** guards, cameras and locked doors at the data centre.
>
> **Design principles:**
> - **Least privilege:** give each user only the access needed for their work.
> - **Separation of duties:** no single person controls a whole critical process; one requests and another approves.
> - **Secure by default:** the original settings are the safe ones, and access must be opened deliberately.
> - **Zero trust:** trust nobody automatically, even inside the network; check every request.
> - **Fail-safe defaults:** if something breaks, access is denied, not allowed.
> - **Audit everything:** keep records of all important actions.
>
> **Trust boundary:** the line where the provider's responsibility ends and the customer's begins. In **IaaS** the customer secures the operating system and everything above it. In **PaaS** the customer secures the application and data. In **SaaS** the provider secures nearly everything, and the customer looks after accounts and data use.

## 5.5 Data and Application Security | must

> [!PLAIN] Protecting the information itself and the program that handles it.

> [!KEY] ==Data: encryption, access control, DLP, backup. Application: secure coding, input validation, WAF.==

> [!WHY]
> Data security protects **the valuables**; application security protects **the door that leads to them**. You need both. Perfect encryption does not help if a login page lets an attacker in as administrator, and perfect code does not help if the backup disk is stored unencrypted. Data also needs protection through its whole life, from the moment it is created until it is destroyed.

> [!POINTS]
> **Life cycle of data:** create → store → use → share → archive → destroy. Each stage needs its own protection.
>
> **Data security measures:**
> - **Encryption at rest:** stored data is unreadable without the key, so a stolen disk is useless. *Common method:* AES.
> - **Encryption in transit:** data moving over the network is protected from listeners. *Common method:* TLS.
> - **Key management:** encryption is only as safe as its keys. Keys are stored separately, often in an **HSM** (hardware security module: a protected device for keys).
> - **Access control:** only permitted roles can open the data (RBAC), after proving who they are (MFA).
> - **Masking and tokenization:** *masking* hides part of a value, as in **** 1234. *Tokenization* replaces the real value with a meaningless substitute.
> - **DLP (data loss prevention):** tools that detect and stop sensitive data being sent outside.
> - **Backup and recovery:** extra copies, tested regularly, so that data can be restored.
> - **Integrity checks:** a *hash* is a short fingerprint of data; if the data changes, the fingerprint changes.
> - **Secure deletion:** data is overwritten, or its key destroyed, so nobody can recover it.
>
> **Application security measures:**
> - **Secure coding and testing:** *SAST* examines the source code; *DAST* attacks the running application to find weaknesses.
> - **Input validation:** never trust what a user types; check it first. This prevents SQL injection and XSS.
> - **Patching:** install fixes quickly, because attackers use known holes.
> - **WAF (web application firewall):** filters harmful web requests before they reach the application.
> - **API gateway and rate limiting:** checks every API call, and limits how many one user can make.
> - **Secrets management:** passwords and keys are kept in a secure store, never inside the code.
> - **DevSecOps:** security is checked at every stage of development, not only at the end.

## 5.6 Virtual Machine Security | must

> [!PLAIN] Keeping virtual machines from being attacked or attacking each other.

> [!KEY] Key threats: ==VM escape, VM sprawl, hyperjacking, side-channel attacks==.

> [!WHY]
> Virtual machines are flats in one building, and the hypervisor is the caretaker with the master key. This gives two special dangers that a normal server does not have: a **neighbour** may attack through the shared wall, and anyone who controls the **caretaker** controls every flat. Also, a VM is just a file, so it can be copied, stolen or forgotten.

> [!POINTS]
> **Threats:**
> - **VM escape:** an attacker breaks out of a guest VM into the hypervisor or host, and from there can reach the other VMs. The most serious threat.
> - **Hyperjacking:** the attacker takes control of the hypervisor itself, or puts a false one beneath the system.
> - **VM sprawl:** many VMs are created and forgotten. Nobody updates them, so they become easy targets.
> - **Side-channel attack:** a VM on the same host learns secrets indirectly, for example by measuring the timing of the shared cache.
> - **Image tampering:** a template contains malware or old software, and every VM made from it has the same problem.
> - **Snapshot and migration exposure:** a snapshot contains memory, perhaps with passwords, and a migrating VM sends its memory across the network.
> - **Hidden inter-VM traffic:** VMs on one host talk to each other without passing the physical firewall, so it sees nothing.
> - **Resource hogging:** one VM uses so much CPU or disk that the others suffer (a form of DoS).
>
> **Countermeasures:**
> - **Harden and patch the hypervisor:** *hardening* means removing unneeded features and closing weak settings, which leaves less to attack.
> - **Isolate VMs:** use VLANs and virtual firewalls, which can see traffic inside the host.
> - **Secure the images:** use only checked and digitally signed templates, and keep them updated.
> - **Encrypt snapshots and migration traffic:** a stolen copy is then useless.
> - **Protect the management console:** allow few administrators, and require MFA.
> - **Set resource limits:** no VM can take everything.
> - **Monitor and clean up:** watch VM activity and delete unused VMs.
> - **Separate by trust level:** keep highly sensitive VMs on different hosts from ordinary ones.

## 5.7 Legal Issues and Aspects | imp

> [!PLAIN] Whose laws apply to your data, and who is responsible when something fails.

> [!KEY] Main legal issues: ==data location, privacy law, ownership, contracts/SLA, compliance and liability==.

> [!WHY]
> Suppose a Nepali company uses an American provider that stores the data in Singapore, and the data leaks. Which country's law applies, and who pays? This is the heart of the topic: **the cloud crosses borders, but laws do not**. The safest protection is to settle these questions in the contract before moving any data.

> [!POINTS]
> - **Data location and jurisdiction:** *jurisdiction* means whose law has authority. Data stored abroad may be opened under that country's law, even without your agreement.
> - **Data protection and privacy laws:** rules for handling personal data. **GDPR** protects people in the European Union, **HIPAA** covers health data in the USA, and **PCI-DSS** is an industry standard for payment cards. In Nepal, the **Electronic Transactions Act 2063** and the **Individual Privacy Act 2075** apply.
> - **Ownership of data and intellectual property:** the contract should say that the data remains yours, and that the provider may not use it for its own purposes.
> - **E-discovery and lawful access:** a court or the police may order that data be handed over (a *subpoena*). The provider should tell you when the law allows it.
> - **Contracts and SLAs:** these fix the promised service, *liability* (who pays for damage), how soon a breach must be reported, and how data is returned and deleted at the end.
> - **Compliance and audit rights:** you may have to prove to a regulator that rules are followed, so you need the right to inspect the provider or see its audit reports.
> - **Sub-contractors:** your provider may use other companies. The contract should make it responsible for them.
> - **Licensing and cybercrime:** software licences must allow use in the cloud, and hacking or misuse is punished under cybercrime law.

## 5.8 Multi-tenancy Issues | must

> [!PLAIN] Many customers share the same system, like tenants in one building.

> [!KEY] Multi-tenancy is ==one shared instance serving many customers with logical isolation==.

> [!WHY]
> A block of flats is cheaper than separate houses, because the land, roof and lift are shared. But noise passes through the walls, one tenant may use all the water, and a fire affects everyone. **Multi-tenancy** gives the cloud its low price in the same way, and brings the same kind of problems. The word to keep repeating is **isolation**: tenants share the system, but must feel as if they are alone.

**Multi-tenancy:** one instance/infrastructure **serves multiple customers (tenants)** with logical isolation of their data and config.
| Issue | Description |
|---|---|
| **Data isolation/leakage** | One tenant sees another's data (bad query/config) |
| **Co-residency attacks** | Malicious tenant on same host uses side channels |
| **Noisy neighbour** | One tenant hogs CPU/IO, degrading others |
| **Customization limits** | Hard to tailor shared app per tenant |
| **Compliance/audit** | Different regulatory needs on shared platform |
| **Fault propagation** | Failure/attack affects all tenants |
| **Security of shared stack** | One flaw impacts everyone |

> [!POINTS]
> **Issues explained:**
> - **Data leakage:** a mistake in a query or setting shows one tenant's data to another. *Example:* a programmer forgets to filter by tenant ID.
> - **Co-residency attack:** an attacker deliberately gets a VM on the victim's host and spies through shared hardware.
> - **Noisy neighbour:** one tenant uses so much CPU or disk that others become slow.
> - **Limited customization:** a change for one tenant may affect all, so only settings can differ.
> - **Different compliance needs:** a hospital and a game company share the platform, but the law asks far more of the hospital.
> - **Fault propagation:** one failure or attack can reach every tenant at once.
>
> **Three ways to store tenants' data:**
> - **Shared database, shared schema:** all tenants' rows are in the same tables, marked with a tenant ID. Cheapest, but weakest isolation.
> - **Shared database, separate schema:** one database, but each tenant has its own tables. Medium cost and isolation.
> - **Separate database per tenant:** strongest isolation and easiest backup, but the most expensive.
>
> **Solutions:**
> - **Strong isolation:** separate tenants with hypervisors, containers and separate networks.
> - **Encryption per tenant:** each has its own key, so leaked data stays unreadable.
> - **Quotas and QoS (quality of service):** limits on use stop noisy neighbours.
> - **RBAC and tenant-aware monitoring:** check the tenant on every request, and watch each one separately.
> - **Dedicated hosts:** very sensitive tenants get hardware of their own.

## Which is which | must

> [!PLAIN] The pairs in this unit that are easiest to swap by mistake. Cover the middle columns and test yourself.

| Don't mix up | First one is | Second one is | Quick test |
|---|---|---|---|
| **Confidentiality** / **Integrity** / **Availability** | Confidentiality: no one unauthorised sees it | Integrity: not altered; Availability: reachable | Seen, changed or unreachable? |
| **Authentication** / **Authorization** | Who are you? | What may you do? | Login or permission? |
| **IDS** / **IPS** | Detects and alerts | Detects and blocks | Does it stop traffic? |
| **Encryption at rest** / **in transit** | Stored data | Data moving on the network | Disk or wire? |
| **VM escape** / **VM sprawl** | Guest breaks out to the host | Too many forgotten VMs | Attack or neglect? |

# Unit 5 — Cloud Security (6 hrs) ⭐⭐⭐

> Typical questions: security issues/challenges/risks, SaaS security, VM security, multi-tenancy, legal issues. Use CIA triad + numbered lists.

---

## 5.1 Security Issues, Challenges and Risks ⭐⭐⭐
**CIA triad:** **Confidentiality** (only authorized see data) · **Integrity** (data not altered) · **Availability** (data/service accessible).

**Security issues / risks:**
1. **Data breach / data loss** (leak, deletion, corruption)
2. **Data privacy & location** — unknown storage location, cross-border law
3. **Insecure interfaces & APIs**
4. **Account / service hijacking**, weak authentication, credential theft
5. **Insider threat** (malicious provider/customer employee)
6. **Multi-tenancy** — co-resident attack, side-channel, isolation failure
7. **Denial of Service (DoS/DDoS)**
8. **Malware injection, VM escape**, hypervisor attacks
9. **Vendor lock-in & loss of control**
10. **Insufficient due diligence, shared-technology vulnerabilities**
11. **Compliance / audit** difficulty; **data remanence**
12. **Abuse of cloud services** (use for attacks)

**Challenges:** lack of visibility/control, shared responsibility confusion, standards absent, integrating with on-prem security, securing data in transit/at rest/in use, identity management at scale.

**Risk types:** technical (attacks) · operational (outage) · legal/compliance · organizational (lock-in, provider bankruptcy).

---

## 5.2 Software-as-a-Service (SaaS) Security ⭐⭐⭐
Provider controls the app, so customer must **trust and verify**. Key concerns:
- **Data security** — encryption at rest/in transit, data segregation between tenants, backup, **data remanence/deletion**.
- **Application security** — web vulns (**OWASP Top 10**: SQL injection, XSS, CSRF), secure SDLC, patching, **API security**.
- **Identity & access management** — authentication, **SSO, federation (SAML/OAuth)**, MFA, RBAC.
- **Availability** — SLA, DR, uptime.
- **Privacy & compliance** — GDPR, HIPAA; audit logs.
- **Network security** — TLS, firewalls, DDoS protection.
- **Customer responsibility:** user accounts, passwords, data classification, config.
**Measures:** vet provider (certifications), contract/SLA, encryption with customer-held keys, monitoring, exit plan.

---

## 5.3 Security Monitoring ⭐⭐
Continuous **collection, analysis and alerting** of security events to detect threats early.
- **What:** logs (system, network, application, access), traffic flows, VM activity, configuration changes, user behavior.
- **Tools/techniques:** **SIEM** (log correlation), **IDS/IPS**, vulnerability scanning, file-integrity monitoring, **audit trails**, anomaly detection, security dashboards (e.g., AWS CloudTrail/GuardDuty, Azure Monitor).
- **Goals:** detect breaches, ensure compliance, incident response/forensics, SLA verification.
- **Challenge:** multi-tenant visibility — customers cannot see provider's layers; need provider-supplied logs/APIs.

---

## 5.4 Security Architecture Design ⭐⭐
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
**Principles:** least privilege · defence in depth · separation of duties · secure by default · zero trust · fail-safe defaults · audit everything.
**Components:** IAM, encryption & key management, firewalls/WAF, IDS/IPS, SIEM, backup/DR, secure APIs, VM isolation, compliance management.
**Trust boundaries:** provider vs consumer responsibilities per service model (IaaS: customer secures OS & up; SaaS: provider secures nearly all).

---

## 5.5 Data and Application Security ⭐⭐⭐
**Data security (lifecycle: create → store → use → share → archive → destroy):**
- **Encryption** at rest (AES), in transit (TLS/SSL), key management (HSM, customer-managed keys).
- **Access control** (RBAC), authentication/MFA.
- **Data segregation**, masking/tokenization, **DLP**.
- **Backup & recovery**, **secure deletion**, data classification, integrity checks (hash/signature).
**Application security:**
- Secure coding & testing (SAST/DAST), patching, **input validation**.
- Protect against injection, XSS, CSRF, broken authentication.
- **WAF**, API gateways, rate limiting, secrets management, DevSecOps.

---

## 5.6 Virtual Machine Security ⭐⭐⭐
**Threats:** **VM escape** (guest breaks into hypervisor/host), **VM sprawl** (forgotten insecure VMs), **hypervisor compromise (hyperjacking)**, **co-resident / side-channel attacks**, **VM image tampering/ vulnerable templates**, **snapshot/ migration exposure** (memory in transit), **inter-VM traffic invisible** to physical firewalls, **DoS** by resource hogging.
**Countermeasures:** harden & patch hypervisor, minimize its attack surface; **isolate** VMs (VLAN, virtual firewalls); secure/sign VM images; encrypt snapshots & live-migration traffic; **access control** on management console; monitor VMs (introspection, IDS); anti-malware; resource limits; delete unused VMs; separate trust levels onto different hosts.

---

## 5.7 Legal Issues and Aspects ⭐⭐
- **Data location / jurisdiction** — data stored abroad falls under foreign laws (e.g., US PATRIOT Act).
- **Data protection & privacy laws** — **GDPR**, HIPAA, PCI-DSS; Nepal's **Electronic Transactions Act 2063 / Privacy Act 2075**.
- **Ownership of data & IP**; **e-discovery**, subpoenas, law-enforcement access.
- **Contracts & SLAs** — liability, penalties, breach notification, termination & data return/deletion, **exit/lock-in**.
- **Compliance & audit** rights; **third-party / sub-contractor** liability.
- **Cybercrime laws**; copyright/licensing.

---

## 5.8 Multi-tenancy Issues ⭐⭐⭐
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
**Models:** shared DB+shared schema (cheap, weakest isolation) → shared DB + separate schema → separate DB per tenant (strong isolation, costly).
**Mitigation:** strong isolation (hypervisor/containers), encryption per tenant, quotas/QoS, RBAC, tenant-aware monitoring, dedicated hosts for sensitive tenants.

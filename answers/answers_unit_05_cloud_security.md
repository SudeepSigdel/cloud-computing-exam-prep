# Model Answers — Unit 5: Cloud Security ⭐⭐⭐

---

## A5.1 [10] Explain cloud security issues, challenges and risks.
**Intro:** Moving data and services to third-party shared infrastructure reduces the customer's control and creates new threats to **CIA — Confidentiality, Integrity, Availability**.

**Issues / risks:**
1. Data breach, loss or leakage
2. Data location and privacy/jurisdiction
3. Insecure interfaces/APIs
4. Account and service hijacking; weak authentication
5. Insider threats
6. Multi-tenancy risks — co-residency, side-channel attacks
7. DoS / DDoS
8. VM escape, hypervisor attacks, malware injection
9. Vendor lock-in; loss of control
10. Compliance and audit difficulty; data remanence

**Challenges:** lack of visibility, shared-responsibility confusion, no uniform standards, identity management at scale, protecting data in transit/at rest/in use.
**Mitigation:** encryption, IAM + MFA, SLAs, audit logs, secure APIs, monitoring, regular patching, backups.

---

## A5.2 [5–10] Explain SaaS security.
In SaaS the provider owns app + infrastructure, so customers depend on provider controls.
- **Data security:** encryption, tenant data segregation, backup, secure deletion.
- **Application security:** OWASP Top-10 (SQLi, XSS, CSRF), secure SDLC, patching, API security.
- **Identity & access:** SSO, federation (SAML/OAuth), MFA, RBAC.
- **Availability:** SLA, DR, redundancy.
- **Privacy/compliance:** GDPR/HIPAA, audit logs.
- **Network:** TLS, firewalls, DDoS protection.
**Customer duty:** manage users, passwords, classification and configuration. **Best practice:** vet provider certifications, contractual SLA, customer-held keys, exit plan.

---

## A5.3 [5] Explain security monitoring.
Continuous **collection, correlation and analysis of logs and events** (system, network, application, access, configuration) to **detect, alert and respond** to threats. Tools: **SIEM, IDS/IPS**, vulnerability scanners, file-integrity monitoring, audit trails (CloudTrail), anomaly detection. Goals: early detection, compliance, forensics, SLA checking. **Challenge:** limited visibility into provider's layers in multi-tenant clouds.

---

## A5.4 [5–10] Explain security architecture design for cloud.
Layered **defence-in-depth** architecture: governance & policy → IAM → application security → data security (encryption, key management, DLP) → virtualization/VM security → network security (firewall, IDS/IPS, VPN, segmentation) → physical security. *(Diagram: notes §5.4.)*
**Principles:** least privilege, separation of duties, defence in depth, secure defaults, zero trust, auditing.
**Components:** IAM, encryption/HSM, WAF, SIEM, backup/DR, secure APIs.
**Responsibility split** depends on IaaS/PaaS/SaaS.

---

## A5.5 [5] Explain data and application security in cloud.
**Data:** encryption (AES at rest, TLS in transit), key management, RBAC, MFA, tenant segregation, masking/tokenization, DLP, backup/recovery, secure deletion, integrity checks.
**Application:** secure coding, SAST/DAST testing, input validation, patching, protection from injection/XSS/CSRF, WAF, API gateway, secrets management, DevSecOps.

---

## A5.6 [5–10] Explain virtual machine security.
**Threats:** VM escape, hyperjacking, VM sprawl, co-resident/side-channel attacks, tampered VM images, exposure of snapshots/live-migration traffic, unmonitored inter-VM traffic, resource-exhaustion DoS.
**Countermeasures:** harden/patch hypervisor; VM isolation (VLANs, virtual firewalls); signed, scanned images; encrypt snapshots & migration; strict access control on management console; VM-level IDS/introspection; resource quotas; remove unused VMs; separate workloads by trust level.

---

## A5.7 [5] Explain legal issues in cloud computing.
Data **location & jurisdiction** (foreign laws such as US PATRIOT Act) · **privacy/data-protection laws** (GDPR, HIPAA, PCI-DSS; Nepal's Electronic Transactions Act, Privacy Act) · **data ownership & IP** · **e-discovery and law-enforcement access** · **SLA/contract** liability, breach notification, termination and data return · **compliance & audit** rights · third-party/sub-contractor liability · cybercrime laws.

---

## A5.8 [5–10] What is multi-tenancy? Explain its issues.
**Multi-tenancy:** a single software/infrastructure instance serves **multiple customers (tenants)** with logically isolated data.
**Issues:** data leakage between tenants; co-residency/side-channel attacks; **noisy neighbour** performance impact; limited per-tenant customization; differing compliance needs; fault/attack propagation; shared-stack vulnerabilities.
**Models:** shared DB & schema (cheapest, weakest isolation) → shared DB separate schema → separate DB per tenant (strongest, costly).
**Mitigation:** strong isolation (hypervisor/containers), per-tenant encryption, quotas/QoS, RBAC, tenant-aware monitoring, dedicated hosts for sensitive tenants.

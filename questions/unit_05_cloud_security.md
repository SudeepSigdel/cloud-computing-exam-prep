## Explain cloud security issues, challenges and risks. | 10 | predicted
Keywords: confidentiality; integrity; availability; data breach; multi-tenancy; insider; compliance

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

## Explain SaaS security. | 5–10 | predicted
Keywords: encryption; data segregation; OWASP; IAM and SSO; MFA; SLA; compliance

In SaaS the provider owns app + infrastructure, so customers depend on provider controls.
- **Data security:** encryption, tenant data segregation, backup, secure deletion.
- **Application security:** OWASP Top-10 (SQLi, XSS, CSRF), secure SDLC, patching, API security.
- **Identity & access:** SSO, federation (SAML/OAuth), MFA, RBAC.
- **Availability:** SLA, DR, redundancy.
- **Privacy/compliance:** GDPR/HIPAA, audit logs.
- **Network:** TLS, firewalls, DDoS protection.
**Customer duty:** manage users, passwords, classification and configuration. **Best practice:** vet provider certifications, contractual SLA, customer-held keys, exit plan.

## Explain security monitoring. | 5 | predicted
Keywords: logs; SIEM; IDS/IPS; vulnerability scanning; audit trail; incident response

Continuous **collection, correlation and analysis of logs and events** (system, network, application, access, configuration) to **detect, alert and respond** to threats. Tools: **SIEM, IDS/IPS**, vulnerability scanners, file-integrity monitoring, audit trails (CloudTrail), anomaly detection. Goals: early detection, compliance, forensics, SLA checking. **Challenge:** limited visibility into provider's layers in multi-tenant clouds.

## Explain security architecture design for cloud. | 5–10 | predicted
Keywords: defence in depth; least privilege; separation of duties; zero trust; IAM; encryption

Layered **defence-in-depth** architecture: governance & policy → IAM → application security → data security (encryption, key management, DLP) → virtualization/VM security → network security (firewall, IDS/IPS, VPN, segmentation) → physical security. 

```mermaid
flowchart TB
    A["Governance, risk, compliance, policies"] --> B["Identity & access management (IAM)"]
    B --> C["Application security"]
    C --> D["Data security (encryption, key mgmt, DLP)"]
    D --> E["Virtualization / VM & hypervisor security"]
    E --> F["Network security (firewall, IDS/IPS, VPN, segmentation)"]
    F --> G["Physical security (data centre)"]
```


**Principles:** least privilege, separation of duties, defence in depth, secure defaults, zero trust, auditing.
**Components:** IAM, encryption/HSM, WAF, SIEM, backup/DR, secure APIs.
**Responsibility split** depends on IaaS/PaaS/SaaS.

## Explain data and application security in cloud. | 5 | predicted
Keywords: encryption at rest and in transit; key management; DLP; input validation; WAF; secure coding

**Data:** encryption (AES at rest, TLS in transit), key management, RBAC, MFA, tenant segregation, masking/tokenization, DLP, backup/recovery, secure deletion, integrity checks.
**Application:** secure coding, SAST/DAST testing, input validation, patching, protection from injection/XSS/CSRF, WAF, API gateway, secrets management, DevSecOps.

## Explain virtual machine security. | 5–10 | predicted
Keywords: VM escape; VM sprawl; hyperjacking; side-channel; hardening; isolation; image security

**Threats:** VM escape, hyperjacking, VM sprawl, co-resident/side-channel attacks, tampered VM images, exposure of snapshots/live-migration traffic, unmonitored inter-VM traffic, resource-exhaustion DoS.
**Countermeasures:** harden/patch hypervisor; VM isolation (VLANs, virtual firewalls); signed, scanned images; encrypt snapshots & migration; strict access control on management console; VM-level IDS/introspection; resource quotas; remove unused VMs; separate workloads by trust level.

## Explain legal issues in cloud computing. | 5 | predicted
Keywords: jurisdiction; GDPR; data ownership; SLA; liability; e-discovery; Privacy Act 2075

Data **location & jurisdiction** (foreign laws such as US PATRIOT Act) · **privacy/data-protection laws** (GDPR, HIPAA, PCI-DSS; Nepal's Electronic Transactions Act, Privacy Act) · **data ownership & IP** · **e-discovery and law-enforcement access** · **SLA/contract** liability, breach notification, termination and data return · **compliance & audit** rights · third-party/sub-contractor liability · cybercrime laws.

## What is multi-tenancy? Explain its issues. | 5–10 | predicted
Keywords: shared instance; tenant isolation; noisy neighbour; co-residency; shared schema; quotas

**Multi-tenancy:** a single software/infrastructure instance serves **multiple customers (tenants)** with logically isolated data.
**Issues:** data leakage between tenants; co-residency/side-channel attacks; **noisy neighbour** performance impact; limited per-tenant customization; differing compliance needs; fault/attack propagation; shared-stack vulnerabilities.
**Models:** shared DB & schema (cheapest, weakest isolation) → shared DB separate schema → separate DB per tenant (strongest, costly).
**Mitigation:** strong isolation (hypervisor/containers), per-tenant encryption, quotas/QoS, RBAC, tenant-aware monitoring, dedicated hosts for sensitive tenants.

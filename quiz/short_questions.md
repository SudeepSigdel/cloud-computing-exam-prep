# Rapid-Fire Short Questions (click to reveal)

Answer aloud or in writing **before** opening.

## Unit 1
<details><summary>1. List the five NIST characteristics of cloud.</summary>

On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
</details>

<details><summary>2. What is utility computing?</summary>

Providing computing resources as a metered service, paying per use like electricity.
</details>

<details><summary>3. Name three benefits and three challenges of cloud.</summary>

Benefits: cost saving, scalability, accessibility. Challenges: security, vendor lock-in, downtime/compliance.
</details>

<details><summary>4. Name three types of cloud storage.</summary>

Object (S3), block (EBS), file (EFS).
</details>

## Unit 2
<details><summary>5. Which model targets developers? admins? end users?</summary>

PaaS; IaaS; SaaS.
</details>

<details><summary>6. Give one example each of IaaS, PaaS, SaaS.</summary>

EC2 (IaaS), Google App Engine (PaaS), Gmail (SaaS).
</details>

<details><summary>7. What is a hybrid cloud? What is cloud bursting?</summary>

Two or more clouds (private + public) linked for portability; bursting = overflowing to public cloud during peak load.
</details>

<details><summary>8. What is a community cloud?</summary>

Cloud shared by several organizations with common concerns (policy, compliance, mission).
</details>

<details><summary>9. Give the three roles of SOA.</summary>

Service provider, service registry (broker), service consumer.
</details>

## Unit 3
<details><summary>10. Difference between Type 1 and Type 2 hypervisor?</summary>

Type 1 runs directly on hardware (ESXi, Xen); Type 2 runs on a host OS (VirtualBox).
</details>

<details><summary>11. Full vs para-virtualization?</summary>

Full: unmodified guest, hypervisor traps instructions. Para: guest modified to use hypercalls; faster (Xen).
</details>

<details><summary>12. List the implementation levels of virtualization.</summary>

ISA, hardware abstraction, OS, library (user-API), application.
</details>

<details><summary>13. Name four load-balancing algorithms.</summary>

Round robin, weighted round robin, least connections, IP hash (also least response time).
</details>

<details><summary>14. Why is virtualization the foundation of cloud?</summary>

It enables resource pooling, multi-tenancy, isolation, rapid provisioning and elasticity.
</details>

## Unit 4
<details><summary>15. What do the map and reduce functions do?</summary>

Map emits intermediate (key,value) pairs from input; reduce merges all values of each key.
</details>

<details><summary>16. What is the role of the combiner?</summary>

Local aggregation on map output to reduce shuffle traffic.
</details>

<details><summary>17. Compute parallel efficiency: T₁ = 120 min, T₈ = 20 min.</summary>

Speedup = 6; efficiency = 6/8 = 75 %.
</details>

<details><summary>18. What are HPC, HTC and MTC?</summary>

HPC = tightly coupled short jobs; HTC = long-running bag of independent tasks; MTC = many small, possibly dependent tasks.
</details>

<details><summary>19. How does MapReduce handle failures?</summary>

Heartbeats; failed tasks re-executed on other nodes; speculative execution for stragglers.
</details>

## Unit 5
<details><summary>20. What is the CIA triad?</summary>

Confidentiality, Integrity, Availability.
</details>

<details><summary>21. Define multi-tenancy and one risk.</summary>

One infrastructure/app serves multiple isolated customers; risk: data leakage or co-residency attack.
</details>

<details><summary>22. What is VM escape?</summary>

An attacker in a guest VM breaks isolation and gains access to the hypervisor/host or other VMs.
</details>

<details><summary>23. Give two legal issues of cloud.</summary>

Data location/jurisdiction and data-protection compliance (also ownership, SLA liability, e-discovery).
</details>

## Unit 6
<details><summary>24. Expand and explain SOAP, WSDL, UDDI.</summary>

Simple Object Access Protocol (XML messaging); Web Services Description Language (interface); Universal Description, Discovery and Integration (registry).
</details>

<details><summary>25. Name services offered by Google App Engine.</summary>

Datastore, Memcache, Task queues, URL Fetch, Mail, Blobstore, Cron, Users API.
</details>

<details><summary>26. What are Azure web role and worker role?</summary>

Web role hosts front-end web apps (IIS); worker role runs background processing.
</details>

<details><summary>27. Name the layers of Aneka.</summary>

Application development & management layer, middleware (container & services) layer, infrastructure layer.
</details>

<details><summary>28. Name the three programming models Aneka supports.</summary>

Thread, Task, MapReduce.
</details>

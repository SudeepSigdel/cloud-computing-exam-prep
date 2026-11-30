# Flashcards — Term → Definition

## Unit 1
| Term | Definition |
|---|---|
| **Cloud computing** | On-demand network access to a shared pool of configurable resources, rapidly provisioned, pay-per-use |
| **On-demand self-service** | User provisions resources without provider interaction |
| **Rapid elasticity** | Scale out/in quickly, seems unlimited |
| **Measured service** | Usage metered and billed |
| **Resource pooling** | Multi-tenant sharing of dynamically assigned resources |
| **Utility computing** | Computing sold like a metered utility |
| **Object / Block / File storage** | S3-style objects / raw disk volumes / shared file system |
| **SLA** | Contract guaranteeing availability/performance with penalties |
| **Dynamic infrastructure** | Virtualized, automated infrastructure that adapts to workload |
| **Vendor lock-in** | Difficulty moving away from a provider |

## Unit 2
| Term | Definition |
|---|---|
| **IaaS** | Virtualized infrastructure on demand (EC2) |
| **PaaS** | Platform to build/deploy apps (App Engine) |
| **SaaS** | Ready-made software via browser (Gmail) |
| **Public cloud** | Provider-owned, open to public, shared |
| **Private cloud** | Dedicated to one organization |
| **Community cloud** | Shared by orgs with common concerns |
| **Hybrid cloud** | Private + public linked together |
| **Cloud bursting** | Overflow from private to public at peak load |
| **SOA** | Architecture of loosely coupled reusable services |
| **WSDL / UDDI / SOAP** | Interface description / service registry / XML messaging protocol |
| **Shared responsibility** | Provider secures cloud; customer secures what is in it |

## Unit 3
| Term | Definition |
|---|---|
| **Virtualization** | Many isolated virtual machines on one physical machine |
| **Hypervisor / VMM** | Software that creates and runs VMs |
| **Type 1 hypervisor** | Bare-metal, runs on hardware (ESXi, Xen, KVM, Hyper-V) |
| **Type 2 hypervisor** | Hosted on an OS (VirtualBox, VMware Workstation) |
| **Full virtualization** | Unmodified guest OS; trap & emulate |
| **Para-virtualization** | Modified guest OS using hypercalls (Xen) |
| **Container** | OS-level virtualization sharing host kernel (Docker) |
| **Live migration** | Moving a running VM between hosts |
| **Load balancing** | Spreading requests across servers |
| **Round robin** | Requests sent to servers in turn |
| **Least connections** | Send to server with fewest active connections |
| **VT-x / AMD-V** | CPU hardware support for virtualization |

## Unit 4
| Term | Definition |
|---|---|
| **Thread** | Lightweight execution unit sharing process memory |
| **Task** | Independent unit of work scheduled by runtime |
| **HPC / HTC / MTC** | Tightly coupled short / long bag-of-tasks / many small tasks |
| **MapReduce** | Map + reduce data-parallel model for big data |
| **Map** | (k1,v1) → list(k2,v2) |
| **Reduce** | (k2, list(v2)) → output |
| **Shuffle & sort** | Group intermediate values by key |
| **Combiner** | Local mini-reduce to cut network traffic |
| **Speedup** | T₁ / Tₚ |
| **Parallel efficiency** | Speedup ÷ number of processors |
| **Straggler** | Slow task delaying the job |
| **HDFS** | Hadoop distributed file system (NameNode + DataNodes) |

## Unit 5
| Term | Definition |
|---|---|
| **CIA triad** | Confidentiality, Integrity, Availability |
| **Multi-tenancy** | One instance serves many isolated customers |
| **Noisy neighbour** | Tenant that hogs shared resources |
| **VM escape** | Guest breaks out to hypervisor/host |
| **Hyperjacking** | Taking control of the hypervisor |
| **VM sprawl** | Uncontrolled growth of forgotten VMs |
| **SIEM** | Log collection and correlation for security monitoring |
| **IAM / SSO / MFA** | Identity mgmt / single sign-on / multi-factor auth |
| **Data remanence** | Residual data after deletion |
| **OWASP Top 10** | Most common web-app vulnerabilities |

## Unit 6
| Term | Definition |
|---|---|
| **Web service** | Network-accessible component with standard interface |
| **REST** | Lightweight HTTP-verb based architectural style |
| **Google App Engine** | Google's PaaS; sandbox, Datastore, auto-scale |
| **Azure web role / worker role** | Front-end role / background-processing role |
| **Fabric Controller** | Azure component that manages VMs & deployment |
| **Blob / Table / Queue** | Azure unstructured / NoSQL / messaging storage |
| **Aneka** | .NET PaaS framework with Thread, Task, MapReduce models |
| **Aneka Container** | Runtime on each node hosting Aneka services |

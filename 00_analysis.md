# 00 — Analysis: Syllabus, Exam Pattern, Priorities & Predictions

> ⚠️ **Important limitation:** `past year questions.txt` in this folder is **empty (0 bytes)**, so **no frequency table could be built from real papers**. Everything below is based on the **syllabus (CSC481)**, **hours per unit**, and the standard **TU BSc CSIT Semester VIII** paper pattern. Predictions are *informed estimates*, not counts. **If you paste the past questions into that file, tell me and I'll add a real frequency table.**

---

## 1. Syllabus breakdown (Full marks 60 theory + 20 + 20 lab; 3 credit hrs; 45 hrs)

| Unit | Title | Hours | Sub-topics |
|---|---|---|---|
| **1** | Introduction to Cloud Computing | **6** | Evolution · characteristics · types of cloud & services · benefits & challenges · applications · cloud storage · service requirements · cloud & dynamic infrastructure · adoption |
| **2** | Cloud Computing Architecture | **6** | PaaS, SaaS, IaaS · public, private, community, hybrid · design & implementation using SOA · security, trust, privacy |
| **3** | Cloud Virtualization Technology | **10** | Virtualization intro · types · implementation levels · benefits · server virtualization · virtualization software · hypervisor types · load balancing · infrastructure requirement |
| **4** | Cloud Programming Models | **12** | Thread · Task · **Map-Reduce** · parallel efficiency of MR · enterprise batch processing using MR · comparison thread/task/MR |
| **5** | Cloud Security | **6** | Issues, challenges, risks · SaaS security · monitoring · architecture design · data & application security · **VM security** · legal issues · multi-tenancy |
| **6** | Cloud Platforms and Applications | **12** | Web services · **App Engine** · **Azure** · **Aneka** · open challenges · scientific apps · business & consumer apps |

**Weight by hours:** U4 (12) = U6 (12) > U3 (10) > U1 = U2 = U5 (6 each).

---

## 2. Exam pattern (standard TU Semester VIII)

| Item | Detail |
|---|---|
| Theory marks | **60** (pass 24) + 20 internal + 20 lab (pass 8 + 8) |
| Time | 3 hours |
| **Section A** (long) | 3 questions, **attempt any 2** → 2 × **10** = 20 |
| **Section B** (short) | 9 questions, **attempt any 8** → 8 × **5** = 40 |
| Style | Often 2–3 linked parts per question; Q12-type "short notes on a) … b) …" |

*(Pattern assumed from other TU Sem-VIII papers in this repo; the marks split 2×10 + 8×5 = 60. Verify against your own paper.)*

---

## 3. Priority ranking (by typical TU emphasis + hours)

### ⭐⭐⭐ MUST-KNOW
1. **Service models IaaS / PaaS / SaaS** — definitions, examples, comparison (U2)
2. **Deployment models** public / private / community / hybrid (U2)
3. **MapReduce** — model, phases, word-count, parallel efficiency (U4)
4. **Hypervisor types**, types of virtualization, benefits, implementation levels (U3)
5. **Cloud security issues/risks; multi-tenancy; VM security; SaaS security** (U5)
6. **Characteristics, benefits & challenges of cloud** (U1)
7. **Google App Engine / Azure / Aneka** (U6)
8. **Thread vs Task vs MapReduce comparison** (U4)
9. **SOA + cloud**, **load balancing** (U2, U3)

### ⭐⭐ IMPORTANT
- Cloud adoption, dynamic infrastructure, cloud storage, evolution (U1)
- Trust & privacy, shared responsibility (U2)
- Server virtualization (full vs para), virtualization software (U3)
- Enterprise batch processing with MR, task computing HPC/HTC/MTC (U4)
- Security monitoring, security architecture, data/app security, legal issues (U5)
- Web services (SOAP/REST/WSDL/UDDI), open challenges, scientific/business/consumer apps (U6)

### ⭐ GOOD TO KNOW
- Grid vs cloud vs cluster, VM vs container, infrastructure requirements, SLA details.

---

## 4. Predicted questions (reasoning: syllabus keywords + usual TU style)

| # | Predicted question | Marks | Confidence |
|---|---|---|---|
| 1 | **Explain IaaS, PaaS, SaaS with examples; compare** | 10 | very high |
| 2 | **Explain public/private/community/hybrid cloud** | 5/10 | very high |
| 3 | **Explain MapReduce with example (word count)** | 10/5 | very high |
| 4 | **What is hypervisor? Types with diagram** | 5/10 | very high |
| 5 | **Cloud characteristics; benefits & challenges** | 5 | high |
| 6 | **Types/benefits of virtualization; implementation levels** | 5/10 | high |
| 7 | **Cloud security issues & risks** / multi-tenancy | 5/10 | high |
| 8 | **VM security / SaaS security** | 5 | high |
| 9 | **Compare Thread, Task and MapReduce** | 5/10 | high |
| 10 | **Google App Engine / Azure / Aneka** (short notes) | 5 | high |
| 11 | **Cloud and SOA** | 5/10 | medium |
| 12 | **Load balancing** | 5 | medium |
| 13 | **Parallel efficiency of MapReduce** | 5 | medium |
| 14 | **Cloud adoption / dynamic infrastructure / cloud storage** | 5 | medium |
| 15 | **Legal issues; data & application security** | 5 | medium |
| 16 | **Web services; open challenges; cloud applications** | 5 | medium |

> 🔥 **Short-note (Q12) candidates:** Hypervisor · Load balancing · Cloud storage · Multi-tenancy · Aneka · Google App Engine · Web services · Cloud bursting · Virtualization benefits · Task computing.

---

## 5. Study depth decision
| Order | What | Why |
|---|---|---|
| 1 | U2 + U3 | biggest question families (service/deployment models, hypervisor) |
| 2 | U4 | 12 hrs, MapReduce near-certain |
| 3 | U6 | 12 hrs, platform short notes |
| 4 | U5 | security — easy marks with bulleted lists |
| 5 | U1 | definitions, characteristics, benefits |

---

## 6. Syllabus coverage check
| Sub-topic | Where | |
|---|---|---|
| Evolution, characteristics, types, benefits/challenges, applications, storage, requirements, dynamic infrastructure, adoption | U1 §1.1–1.10 | ✅ |
| PaaS/SaaS/IaaS, public/private/community/hybrid, SOA, security-trust-privacy | U2 §2.2–2.5 | ✅ |
| Virtualization, types, levels, benefits, server virtualization, software, hypervisor, load balancing, infrastructure | U3 §3.1–3.9 | ✅ |
| Thread, task, MapReduce, parallel efficiency, batch processing, comparison | U4 §4.2–4.7 | ✅ |
| Issues/risks, SaaS sec, monitoring, architecture, data/app sec, VM sec, legal, multi-tenancy | U5 §5.1–5.8 | ✅ |
| Web services, App Engine, Azure, Aneka, open challenges, scientific, business/consumer | U6 §6.1–6.8 | ✅ |

**No syllabus gaps.** *Notes:* service names/features reflect the textbook-era platforms (Buyya; Saurabh); modern product names differ (e.g., Firestore replaces classic App Engine Datastore). If your lecturer's slides use older names, write those.

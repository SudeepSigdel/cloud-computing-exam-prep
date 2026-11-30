# 01 — How to Score More (Answer-Writing Strategy)

## 1. Know the paper
- **Section A:** 3 questions → do **2** → **10 marks each** (~25 min each).
- **Section B:** 9 questions → do **8** → **5 marks each** (~9 min each).
- 60 marks, 3 hours, pass = 24 — **24/60 is very achievable** with U2, U3, U4 alone.

## 2. Time plan (180 min)
| Block | Time | Action |
|---|---|---|
| Read paper, choose | 5 min | Mark your 2 + 8 questions |
| **Section B** (8 × 9) | 72 min | Easy marks first |
| **Section A** (2 × 28) | 56 min | Diagrams + tables + examples |
| Spare / finishing | 30 min | Add diagrams, examples |
| Final review | 10 min | Numbering, all parts answered |
| Buffer | 7 min | |

**Choosing Section A:** pick **service/deployment models**, **MapReduce**, and **hypervisor/virtualization** if offered; they have fixed templates.
**Section B:** pick "define + list + example" questions (characteristics, benefits/challenges, multi-tenancy, load balancing, Aneka, GAE).

## 3. Answer templates
| Type | Formula |
|---|---|
| **Define** | 1-line definition → 4–5 bullet points → example |
| **Explain** | Intro → numbered points (bold keywords) → diagram → example → conclusion |
| **Differentiate** | **Table** with ≥ 6 rows (aspect-wise) + 1 example row |
| **Short note** | Definition + 4 points + example/diagram |
| **Types of X** | Name → one-line meaning → example for **each** |

## 4. Marks boosters specific to Cloud Computing
1. **Always give a real example:** IaaS = EC2, PaaS = App Engine, SaaS = Gmail, Hypervisor = ESXi/VirtualBox, Private = OpenStack.
2. **Draw** : service-model stack, Type-1/Type-2 hypervisor, MapReduce flow, SOA triangle, load balancer, Aneka layers. Neat boxes + arrows are enough.
3. **Use the numbers/words examiners expect:** NIST *5 characteristics*; *3 service models*; *4 deployment models*; *CIA triad*; *Map → Shuffle → Reduce*; *Type 1 = bare-metal, Type 2 = hosted*.
4. **Pros AND cons** whenever asked about a model/technology.
5. **Compare in a table** — tables are scanned quickly and score well.
6. Tie topics together in the conclusion line ("virtualization is the foundation of IaaS").

## 5. Common mistakes
- Mixing IaaS and PaaS (remember: *developers → PaaS; admins → IaaS; end users → SaaS*).
- Calling VirtualBox Type 1 (it's **Type 2**) or Xen/ESXi Type 2 (they're **Type 1**).
- Writing MapReduce without the **shuffle/sort** step or without an example.
- Forgetting **community cloud** (the fourth model).
- Leaving a sub-part of a multi-part question unanswered.

## 6. 30-second memory hooks
- **SPI**: SaaS · PaaS · IaaS (top → bottom of stack).
- **PPCH**: Public · Private · Community · Hybrid.
- **NIST 5**: **O**n-demand self-service, **B**road access, **R**esource pooling, rapid **E**lasticity, **M**easured service → *"OBREM"*.
- **CIA**: Confidentiality, Integrity, Availability.
- **Hypervisor**: *1 = Bare metal, 2 = Hosted*.

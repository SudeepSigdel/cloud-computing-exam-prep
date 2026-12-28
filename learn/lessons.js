// Guided lessons. Order matters: each lesson builds on the one before it.
// visual = HTML (classes defined in assets/learn.css). must = included in "Fast track".
window.LESSONS = [
{ id:1, unit:1, must:false, mins:6, title:"What is cloud computing?", kw:"definition nist characteristics on-demand elasticity pooling measured pay per use utility",
  big:"Cloud computing means <b>renting computing power over the Internet</b> instead of buying and running your own machines, and paying only for what you use.",
  analogy:"Electricity. You do not build a power plant to run a fan. You plug in and the meter bills you. Cloud does that for servers, storage and software.",
  visual:`<div class="v-compare"><div class="cmp bad"><h5>Before: own it</h5><div class="v-flow col"><span>Buy servers</span><i>↓</i><span>Install and maintain</span><i>↓</i><span>Mostly idle, still paying</span></div></div>
<div class="cmp good"><h5>Cloud: rent it</h5><div class="v-flow col"><span>Click to get a server</span><i>↓</i><span>Use it, scale it</span><i>↓</i><span>Pay only for usage</span></div></div></div>`,
  remember:["<b>NIST definition:</b> on-demand access to a <b>shared pool</b> of configurable resources, rapidly provisioned, minimal management.","<b>Five characteristics</b> (NIST): the exam asks for these constantly.","Cost model shifts from <b>CapEx</b> (buy) to <b>OpEx</b> (rent)."],
  hook:{label:"Memory hook: O · B · P · S · M", text:"<b>O</b>rder it yourself (on-demand self-service) · <b>B</b>rowse from anywhere (broad network access) · <b>P</b>ool shared across customers (resource pooling) · <b>S</b>tretch up and down (rapid elasticity) · <b>M</b>eter and bill (measured service)."},
  checks:[{q:"A customer provisions a server at 2 a.m. with no call to the provider. Which characteristic is this?",o:["Resource pooling","On-demand self-service","Measured service","Broad network access"],c:1,w:"Self-service means users provision resources automatically, with no human help from the provider."},
          {q:"Switching from buying servers to renting cloud capacity moves spending from:",o:["OpEx to CapEx","CapEx to OpEx","Fixed to zero","Variable to fixed"],c:1,w:"You stop making large capital purchases and pay operating costs as you use resources."}],
  exam:"Predicted 5 marks: <i>define cloud computing and explain its characteristics.</i> Write the definition, then the five points with one line each.", notes:"unit_01_intro_cloud.html" },

{ id:2, unit:2, must:true, mins:8, title:"Service models: IaaS, PaaS, SaaS", kw:"iaas paas saas service models stack ec2 app engine gmail xaas",
  big:"Cloud is sold in three layers. The higher you go, the <b>less you manage</b> and the <b>less control</b> you have.",
  analogy:"Pizza. <b>IaaS</b>: you bring dough and toppings, the kitchen is provided. <b>PaaS</b>: base is ready, you add toppings. <b>SaaS</b>: you just eat the finished pizza.",
  visual:`<table class="v-grid"><thead><tr><th></th><th>On-premises</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr></thead><tbody>
<tr><th>Application</th><td class="y">You</td><td class="y">You</td><td class="y">You</td><td class="p">Provider</td></tr>
<tr><th>Data</th><td class="y">You</td><td class="y">You</td><td class="y">You</td><td class="p">Provider</td></tr>
<tr><th>Runtime / middleware</th><td class="y">You</td><td class="y">You</td><td class="p">Provider</td><td class="p">Provider</td></tr>
<tr><th>Operating system</th><td class="y">You</td><td class="y">You</td><td class="p">Provider</td><td class="p">Provider</td></tr>
<tr><th>Virtualization</th><td class="y">You</td><td class="p">Provider</td><td class="p">Provider</td><td class="p">Provider</td></tr>
<tr><th>Servers, storage, network</th><td class="y">You</td><td class="p">Provider</td><td class="p">Provider</td><td class="p">Provider</td></tr>
</tbody></table><p class="cap"><span class="dot y"></span> you manage &nbsp; <span class="dot p"></span> provider manages. Read each column top to bottom: the provider's share grows from IaaS to SaaS.</p>
<div class="v-eg"><div><b>IaaS</b>Amazon EC2, Azure VMs<small>for IT admins</small></div><div><b>PaaS</b>Google App Engine, Heroku<small>for developers</small></div><div><b>SaaS</b>Gmail, Office 365, Salesforce<small>for end users</small></div></div>`,
  remember:["<b>IaaS</b> = infrastructure (VMs, storage, network). You install OS and up.","<b>PaaS</b> = platform to build and deploy apps. You write only code and manage data.","<b>SaaS</b> = finished software in a browser. You manage nothing.","Trade-off: more control means more work. PaaS risk: <b>vendor lock-in</b>."],
  hook:{label:"Memory hook: who is it for?", text:"<b>I</b>T admins → IaaS · <b>P</b>rogrammers (developers) → PaaS · <b>S</b>imple end users → SaaS. Top of stack is SaaS, bottom is IaaS: <b>S-P-I</b> from top to bottom."},
  checks:[{q:"A developer deploys Python code to Google App Engine without managing any server. This is:",o:["IaaS","PaaS","SaaS","Private cloud"],c:1,w:"A managed platform for building and deploying code is PaaS."},
          {q:"Which model gives the customer the MOST control?",o:["SaaS","PaaS","IaaS","They are equal"],c:2,w:"With IaaS you control the OS, middleware, runtime and applications."}],
  exam:"Almost certain: <i>explain IaaS, PaaS, SaaS with examples and compare them.</i> Draw this table (it scores a diagram mark and a comparison mark).", notes:"unit_02_architecture.html" },

{ id:3, unit:2, must:true, mins:6, title:"Deployment models: public, private, community, hybrid", kw:"public private community hybrid cloud bursting deployment",
  big:"Service models say <b>what</b> you rent. Deployment models say <b>who owns and shares</b> the cloud.",
  analogy:"Housing. Public cloud is a <b>hotel</b> (anyone can book). Private is your <b>own house</b>. Community is a <b>club house</b> shared by members. Hybrid is living at home and renting a hotel room when guests overflow.",
  visual:`<div class="v-cards four"><div class="c"><h5>Public</h5><p>Provider owns, <b>everyone</b> shares</p><small>AWS, Azure, GCP</small><em>cheap · scalable · less control</em></div>
<div class="c"><h5>Private</h5><p><b>One organization</b> only</p><small>OpenStack, bank cloud</small><em>secure · costly</em></div>
<div class="c"><h5>Community</h5><p>Orgs with <b>common concerns</b></p><small>government, healthcare group</small><em>cost shared · limited scale</em></div>
<div class="c"><h5>Hybrid</h5><p><b>Private + public</b> linked</p><small>cloud bursting</small><em>flexible · complex</em></div></div>
<div class="v-flow row big"><span>Private cloud<br><small>normal load</small></span><i>⇄</i><span>Peak traffic<br><small>burst</small></span><i>→</i><span>Public cloud<br><small>extra capacity, pay for peak only</small></span></div>`,
  remember:["Four models: <b>Public, Private, Community, Hybrid</b>. Students often forget community.","<b>Cloud bursting</b> = overflow from private to public at peak load.","Sensitive data stays private, bursty or public-facing work goes public."],
  hook:{label:"Memory hook: P-P-C-H", text:"<b>P</b>ublic = <b>P</b>ay-as-you-go for everyone · <b>P</b>rivate = <b>P</b>roperty of one org · <b>C</b>ommunity = <b>C</b>lub of similar orgs · <b>H</b>ybrid = <b>H</b>alf and half."},
  checks:[{q:"A company keeps customer records in its own data centre but uses AWS for seasonal traffic spikes. This is:",o:["Public cloud","Community cloud","Hybrid cloud","Private cloud"],c:2,w:"A mix of private and public clouds working together is hybrid."},
          {q:"Several universities share one cloud built around common research policies. This is:",o:["Public","Community","Private","Edge"],c:1,w:"Shared by organizations with common concerns: community cloud."}],
  exam:"Very likely 5 or 10 marks. For each model give definition, example, one advantage, one disadvantage.", notes:"unit_02_architecture.html" },

{ id:4, unit:3, must:false, mins:7, title:"Virtualization: the engine behind cloud", kw:"virtualization vm virtual machine benefits types server storage network desktop containers",
  big:"Virtualization lets <b>one physical machine act like many separate computers</b> (virtual machines). It is what makes pooling, sharing and elasticity possible.",
  analogy:"One large building split into apartments. Each tenant has a private flat with their own lock, but they share the walls, plumbing and electricity.",
  visual:`<div class="v-compare"><div class="cmp bad"><h5>Before</h5><div class="v-boxes"><div class="srv">Server<br><small>App A · 12% used</small></div><div class="srv">Server<br><small>App B · 9% used</small></div><div class="srv">Server<br><small>App C · 15% used</small></div></div><p class="cap">3 machines, mostly idle</p></div>
<div class="cmp good"><h5>After</h5><div class="v-stackbox"><div class="vms"><span>VM A</span><span>VM B</span><span>VM C</span></div><div class="layer hv">Hypervisor</div><div class="layer hw">One physical server · ~70% used</div></div><p class="cap">1 machine, well used</p></div></div>`,
  remember:["<b>Benefits:</b> higher utilization, lower cost, isolation, fast provisioning, backup and <b>live migration</b>, run many OS on one box.","<b>Drawbacks:</b> overhead, host is a single point of failure, VM sprawl, hypervisor security.","<b>Types:</b> server, OS-level (containers), storage, network, desktop, application."],
  hook:{label:"Memory hook: SOS-NDA", text:"<b>S</b>erver · <b>O</b>S-level · <b>S</b>torage · <b>N</b>etwork · <b>D</b>esktop · <b>A</b>pplication. Say it as one word: <b>SOS-NDA</b>."},
  checks:[{q:"Which is a main reason virtualization lowers cost?",o:["Servers run at higher utilization, so fewer are needed","VMs never fail","It removes the need for networks","It makes CPUs faster"],c:0,w:"Consolidating many lightly used servers onto fewer machines saves hardware, power and space."},
          {q:"Docker containers are an example of:",o:["Storage virtualization","OS-level virtualization","ISA emulation","Network virtualization"],c:1,w:"Containers share the host kernel: OS-level virtualization."}],
  exam:"Common 5 marks: <i>what is virtualization? explain benefits.</i> And 5-10 marks: <i>types of virtualization.</i>", notes:"unit_03_virtualization.html" },

{ id:5, unit:3, must:true, mins:7, title:"Hypervisors: Type 1 vs Type 2", kw:"hypervisor vmm type 1 type 2 bare metal hosted esxi xen kvm virtualbox hyper-v full para virtualization",
  big:"The <b>hypervisor</b> is the software that creates and runs VMs. Where it sits decides its type.",
  analogy:"Type 1 is the <b>building manager</b> who owns the building (hardware). Type 2 is a <b>tenant who sub-lets</b> rooms inside their own flat (the host OS).",
  visual:`<div class="v-compare"><div class="cmp good"><h5>Type 1: bare-metal</h5><div class="v-stackbox"><div class="vms"><span>VM</span><span>VM</span></div><div class="layer hv">Hypervisor</div><div class="layer hw">Hardware</div></div><p class="cap"><b>ESXi · Hyper-V · Xen · KVM</b><br>fast, secure, used in data centres</p></div>
<div class="side"><h5>Type 2: hosted</h5><div class="v-stackbox"><div class="vms"><span>VM</span><span>VM</span></div><div class="layer hv">Hypervisor</div><div class="layer os">Host OS (Windows / Linux)</div><div class="layer hw">Hardware</div></div><p class="cap"><b>VirtualBox · VMware Workstation</b><br>easy, slower, for desktops and testing</p></div></div>`,
  remember:["<b>Type 1 (native/bare-metal)</b> runs directly on hardware. Better performance and security. Used by cloud providers.","<b>Type 2 (hosted)</b> runs as an app on a host OS. One more layer, so slower.","<b>Full virtualization:</b> unmodified guest OS, hypervisor traps instructions. <b>Para-virtualization:</b> guest OS modified to use <b>hypercalls</b> (Xen)."],
  hook:{label:"Memory hook: count the layers", text:"Type <b>1</b>: hypervisor sits <b>1</b> step above hardware. Type <b>2</b>: there is an <b>OS</b> in between, so one extra layer. Always draw it with the OS box missing or present."},
  checks:[{q:"Which of these is a Type 2 hypervisor?",o:["VMware ESXi","Xen","Oracle VirtualBox","Microsoft Hyper-V"],c:2,w:"VirtualBox is installed like an application on a host OS."},
          {q:"In para-virtualization the guest OS is:",o:["Unmodified","Modified to make hypercalls","Not used","Run directly on hardware"],c:1,w:"Para-virtualization changes the guest OS so it cooperates with the hypervisor."}],
  exam:"Near certain: <i>what is a hypervisor? explain its types with diagram.</i> The two-stack diagram is worth most of the marks.", notes:"unit_03_virtualization.html" },

{ id:6, unit:3, must:false, mins:5, title:"Implementation levels of virtualization", kw:"implementation levels isa hal hardware abstraction os library application jvm wine qemu",
  big:"Virtualization can be done at <b>five different depths</b> in the computer. Closer to the hardware is more powerful, higher up is more portable.",
  analogy:"Translating a book: word by word (ISA, slow but works for any language), through a professional interpreter service (hardware level, fast), or just handing over a ready translation of one chapter (application level).",
  visual:`<div class="v-ladder"><div class="rung r5"><b>5 · Application</b><span>Process VM runs bytecode: JVM, .NET CLR</span></div><div class="rung r4"><b>4 · Library (API)</b><span>Intercepts API calls: WINE</span></div><div class="rung r3"><b>3 · Operating system</b><span>Containers share a kernel: Docker, LXC</span></div><div class="rung r2"><b>2 · Hardware abstraction (HAL)</b><span>Hypervisor virtualizes CPU, memory, I/O: VMware, Xen, KVM</span></div><div class="rung r1"><b>1 · ISA</b><span>Emulates another instruction set: QEMU, Bochs (slowest)</span></div></div><p class="cap">Level 1 is closest to hardware. The cloud mostly uses <b>level 2 (HAL)</b> and <b>level 3 (containers)</b>.</p>`,
  remember:["Five levels from hardware upward: <b>ISA → HAL → OS → Library → Application</b>.","ISA emulation is the slowest, HAL gives the best performance for cloud IaaS.","Examples: QEMU, VMware/Xen/KVM, Docker, WINE, JVM."],
  hook:{label:"Memory hook", text:"<b>I</b> <b>H</b>ave <b>O</b>ld <b>L</b>ittle <b>A</b>pples → <b>I</b>SA · <b>H</b>ardware · <b>O</b>S · <b>L</b>ibrary · <b>A</b>pplication."},
  checks:[{q:"WINE, which runs Windows programs on Linux by translating API calls, works at which level?",o:["ISA","Hardware","Library (API)","OS"],c:2,w:"It intercepts and translates library/API calls."},
          {q:"Which level is typically slowest because instructions are interpreted?",o:["ISA","HAL","OS","Application"],c:0,w:"ISA-level emulation translates every guest instruction in software."}],
  exam:"Likely 5 marks: <i>explain implementation levels of virtualization.</i> One line per level plus an example each.", notes:"unit_03_virtualization.html" },

{ id:7, unit:3, must:false, mins:5, title:"Load balancing: sharing the work", kw:"load balancing round robin least connections ip hash elasticity auto scaling live migration",
  big:"A <b>load balancer</b> spreads incoming requests across many servers so none is overloaded and the service stays up even if one fails.",
  analogy:"A supermarket manager directing shoppers to the shortest checkout queue.",
  visual:`<div class="v-flow row big"><span>Clients</span><i>→</i><span class="hl">Load balancer<br><small>health checks</small></span><i>→</i><div class="v-boxes tight"><div class="srv">Server 1</div><div class="srv">Server 2</div><div class="srv dead">Server 3 ✗</div></div></div><p class="cap">Server 3 fails its health check, so traffic goes only to servers 1 and 2.</p>
<table class="v-grid slim"><thead><tr><th>Algorithm</th><th>How it picks</th></tr></thead><tbody><tr><th>Round robin</th><td>next server in turn</td></tr><tr><th>Weighted round robin</th><td>bigger servers get more turns</td></tr><tr><th>Least connections</th><td>server with the fewest active connections</td></tr><tr><th>IP hash</th><td>same client always goes to same server</td></tr></tbody></table>`,
  remember:["Goals: <b>availability, scalability, response time, even use</b> of resources.","Cloud auto-scaling adds servers <b>behind</b> the balancer. Live migration moves VMs off busy hosts.","Risk: the balancer itself is a <b>single point of failure</b>, so use redundant balancers."],
  hook:{label:"Memory hook: RW-LC-IP", text:"<b>R</b>ound robin · <b>W</b>eighted · <b>L</b>east connections · <b>I</b>P hash. Say: <i>Robin Waits, Lazily Idle, Politely</i>."},
  checks:[{q:"Which algorithm adapts best when some requests take much longer than others?",o:["Round robin","Least connections","Random","None"],c:1,w:"Least connections sends new work to the least busy server."},
          {q:"A weakness of a single load balancer is that it can be:",o:["A single point of failure","Too secure","A hypervisor","A tenant"],c:0,w:"If it fails, all traffic fails. Use redundancy."}],
  exam:"5-mark short note candidate: definition, diagram, algorithms, benefits.", notes:"unit_03_virtualization.html" },

{ id:8, unit:2, must:false, mins:6, title:"SOA and web services", kw:"soa service oriented architecture web services soap rest wsdl uddi xml registry",
  big:"<b>SOA</b> builds software from small, reusable <b>services</b> that talk through standard interfaces. Cloud services are exposed as web services in exactly this way.",
  analogy:"A restaurant ordering system. The kitchen (provider) publishes a menu (WSDL) at a counter (registry). Customers find the menu and place orders (SOAP/REST).",
  visual:`<svg class="v-svg" viewBox="0 0 640 270" role="img" aria-label="SOA triangle: provider publishes to registry, consumer finds in registry, consumer binds to provider">
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--accent)"/></marker></defs>
<g class="nd"><rect x="230" y="8" width="180" height="56" rx="10"/><text x="320" y="33">Service registry</text><text x="320" y="52" class="s">UDDI</text></g>
<g class="nd"><rect x="10" y="196" width="180" height="56" rx="10"/><text x="100" y="221">Service provider</text><text x="100" y="240" class="s">publishes the service</text></g>
<g class="nd"><rect x="450" y="196" width="180" height="56" rx="10"/><text x="540" y="221">Service consumer</text><text x="540" y="240" class="s">needs the service</text></g>
<line x1="100" y1="196" x2="250" y2="66" class="ln" marker-end="url(#ar)"/><text x="82" y="122" class="lb">1 · publish (WSDL)</text>
<line x1="540" y1="196" x2="390" y2="66" class="ln" marker-end="url(#ar)"/><text x="558" y="122" class="lb">2 · find</text>
<line x1="450" y1="224" x2="192" y2="224" class="ln" marker-end="url(#ar)"/><text x="320" y="214" class="lb">3 · bind and invoke</text><text x="320" y="246" class="lb s">SOAP or REST over HTTP</text>
</svg><table class="v-grid slim"><thead><tr><th></th><th>SOAP</th><th>REST</th></tr></thead><tbody><tr><th>What</th><td>protocol, XML envelope</td><td>architectural style</td></tr><tr><th>Data</th><td>XML only</td><td>JSON, XML, text</td></tr><tr><th>Contract</th><td>WSDL</td><td>URLs + GET/POST/PUT/DELETE</td></tr><tr><th>Weight</th><td>heavy</td><td>light, fast</td></tr></tbody></table>`,
  remember:["Three roles: <b>provider, registry, consumer</b>. Actions: <b>publish, find, bind</b>.","Standards: <b>XML, SOAP, WSDL, UDDI</b>. REST is the lightweight modern alternative.","SOA = <b>design style</b>, cloud = <b>delivery model</b>. They complement each other."],
  hook:{label:"Memory hook: S-W-U", text:"<b>S</b>OAP carries the message · <b>W</b>SDL describes it · <b>U</b>DDI lists it. <b>S → W → U</b> is the order a consumer needs: find (U), read (W), call (S)."},
  checks:[{q:"Which technology describes the interface of a SOAP web service?",o:["UDDI","WSDL","HTML","CSS"],c:1,w:"WSDL describes operations, messages and endpoints."},
          {q:"REST differs from SOAP mainly because REST is:",o:["An architectural style using HTTP verbs and URLs","Always XML","Heavier","A registry"],c:0,w:"REST is lightweight and stateless, often with JSON."}],
  exam:"5 or 10 marks: <i>cloud design and implementation using SOA</i>; short note on web services.", notes:"unit_02_architecture.html" },

{ id:9, unit:4, must:false, mins:6, title:"Thread, Task and MapReduce: three ways to go parallel", kw:"thread task mapreduce programming models hpc htc mtc parallel comparison",
  big:"To use many processors you split work. There are <b>three styles</b>, from hands-on to fully managed.",
  analogy:"<b>Threads</b> = several cooks sharing one kitchen, who must not bump into each other. <b>Tasks</b> = separate orders sent to whichever kitchen is free. <b>MapReduce</b> = an assembly line built for a mountain of the same ingredient.",
  visual:`<div class="v-cards three"><div class="c"><h5>Thread</h5><p>Execution units that <b>share memory</b> in one machine</p><em>you handle locks and sync</em><small>Java threads</small></div>
<div class="c"><h5>Task</h5><p>Independent <b>units of work</b> scheduled by a runtime across nodes</p><em>HPC · HTC · MTC</em><small>Aneka tasks, Condor</small></div>
<div class="c"><h5>MapReduce</h5><p><b>Data-parallel</b> model: write only map and reduce</p><em>framework does the rest</em><small>Hadoop</small></div></div><p class="cap">Level of abstraction rises left to right: you do less work and the framework does more.</p>`,
  remember:["Thread: fine-grained, one machine, risks are <b>race conditions and deadlock</b>.","Task: <b>HPC</b> tightly coupled short · <b>HTC</b> long bag of tasks · <b>MTC</b> many small tasks.","MapReduce: highest abstraction, automatic <b>fault tolerance</b>, best for big-data batch."],
  hook:{label:"Memory hook", text:"<b>T</b>hread = <b>T</b>ight control, one machine · <b>T</b>ask = <b>T</b>eam of independent jobs · <b>M</b>apReduce = <b>M</b>assive data, framework does it."},
  checks:[{q:"Which model is limited to the shared memory of a single machine?",o:["Threads","Tasks","MapReduce","Hadoop"],c:0,w:"Threads in a process share memory, so they live on one node."},
          {q:"A long-running collection of many independent jobs is called:",o:["HPC","HTC","Deadlock","Shuffle"],c:1,w:"High-Throughput Computing: many independent tasks over a long period."}],
  exam:"Likely 5-10 marks: <i>compare Thread, Task and MapReduce</i> in a 7-8 row table.", notes:"unit_04_programming_models.html" },

{ id:10, unit:4, must:true, mins:9, title:"MapReduce, step by step", kw:"mapreduce map reduce shuffle sort combiner word count hadoop hdfs fault tolerance",
  big:"MapReduce processes huge data by <b>mapping</b> every piece into (key, value) pairs, <b>shuffling</b> equal keys together, then <b>reducing</b> each group to an answer.",
  analogy:"Counting votes: many clerks tally their own bundle (map), all tallies for each candidate are brought to one desk (shuffle), and each desk adds them up (reduce).",
  visual:`<div class="v-mr"><div class="col"><h6>Input</h6><div class="chip">cat dog cat</div><div class="chip">dog cat</div></div><i>→</i>
<div class="col"><h6>Map</h6><div class="chip">(cat,1) (dog,1) (cat,1)</div><div class="chip">(dog,1) (cat,1)</div></div><i>→</i>
<div class="col"><h6>Shuffle &amp; sort</h6><div class="chip k1">cat → [1,1,1]</div><div class="chip k2">dog → [1,1]</div></div><i>→</i>
<div class="col"><h6>Reduce</h6><div class="chip k1">(cat, 3)</div><div class="chip k2">(dog, 2)</div></div></div>
<p class="cap">Worked example: word count. A <b>combiner</b> can add up counts on each map node first to reduce network traffic.</p>`,
  remember:["<code>map(k1,v1) → list(k2,v2)</code> and <code>reduce(k2, list(v2)) → output</code>.","Order: <b>split → map → (combiner) → shuffle/sort → reduce → output</b>.","Master (JobTracker) schedules tasks. <b>Data locality</b>: send code to the data (HDFS).","<b>Fault tolerance:</b> re-run failed tasks, <b>speculative execution</b> for slow ones (stragglers)."],
  hook:{label:"Memory hook: M-S-R", text:"<b>M</b>ake pairs → <b>S</b>ort into groups → <b>R</b>oll up to a total. If you can write the cat/dog table above from memory, you can answer any MapReduce question."},
  checks:[{q:"What does the shuffle and sort phase do?",o:["Reads input from disk","Groups all values with the same key","Writes final output","Starts the job"],c:1,w:"It collects intermediate pairs by key so each reducer gets all values for its keys."},
          {q:"A combiner is used to:",o:["Cut network traffic by aggregating map output locally","Replace the reducer","Split the input","Schedule jobs"],c:0,w:"It is a local mini-reduce before the shuffle."}],
  exam:"The single most predictable 10-mark topic: definition, flow diagram, word-count example, architecture, fault tolerance, applications.", notes:"unit_04_programming_models.html" },

{ id:11, unit:4, must:false, mins:6, title:"Parallel efficiency and batch processing", kw:"parallel efficiency speedup amdahl batch processing enterprise etl hadoop hive",
  big:"Adding machines does not give perfect speed-up. <b>Efficiency</b> tells you how much of the extra hardware was really useful.",
  analogy:"Ten people painting one wall do not finish ten times faster: they get in each other's way and someone must buy the paint first.",
  visual:`<div class="v-formula"><div class="f"><b>Speedup</b> S = T₁ / Tₚ</div><div class="f"><b>Efficiency</b> E = S / p</div><div class="f"><b>Amdahl</b> S = 1 / ( f + (1−f)/p )</div></div>
<div class="v-work"><b>Worked example</b><br>1 node: 100 min · 10 nodes: 20 min<br>S = 100 / 20 = <b>5</b> → E = 5 / 10 = <b>50%</b></div>
<div class="v-cards three"><div class="c"><h5>What lowers it</h5><p>shuffle traffic · stragglers and skew · serial setup and merge · task start-up · disk I/O</p></div><div class="c"><h5>How to improve</h5><p>combiners · good partitioner · data locality · speculative execution · right task count</p></div><div class="c"><h5>Batch processing</h5><p>bulk, scheduled, non-interactive: billing, ETL, log analysis</p><small>Hadoop · Hive · Pig · Oozie</small></div></div>`,
  remember:["<b>E = Speedup ÷ processors</b>. Ideal is 100%.","<b>Amdahl:</b> the serial fraction f caps the speed-up.","MapReduce suits <b>batch</b> work, not real-time or interactive queries."],
  hook:{label:"Memory hook", text:"<b>S</b>peedup = <b>S</b>ingle time ÷ parallel time. <b>E</b>fficiency = speedup <b>E</b>ach processor, i.e. divide by p."},
  checks:[{q:"A job takes 120 min on 1 node and 20 min on 8 nodes. The parallel efficiency is:",o:["75%","60%","100%","6%"],c:0,w:"Speedup = 6, efficiency = 6/8 = 75%."},
          {q:"MapReduce is least suited to:",o:["Nightly log analysis","Large ETL","Interactive low-latency queries","Inverted index building"],c:2,w:"It is batch oriented with disk I/O between phases."}],
  exam:"Possible 5 marks with a numerical: write the formulas, then substitute. Also <i>enterprise batch processing using MapReduce</i>.", notes:"unit_04_programming_models.html" },

{ id:12, unit:5, must:true, mins:7, title:"Cloud security: the big picture", kw:"security cia confidentiality integrity availability risks threats data breach iam encryption saas shared responsibility monitoring siem",
  big:"Every cloud security problem attacks one of three goals: keep data <b>secret</b>, keep it <b>correct</b>, keep it <b>available</b>.",
  analogy:"A bank vault: only authorized people open it (confidentiality), nobody can quietly alter the ledger (integrity), and it opens on business days (availability).",
  visual:`<div class="v-cia"><div class="t"><h5>Confidentiality</h5><p>only authorized access</p><small>encryption · IAM · MFA</small></div><div class="t"><h5>Integrity</h5><p>data not altered</p><small>hashes · signatures · audit logs</small></div><div class="t"><h5>Availability</h5><p>service stays up</p><small>redundancy · backup · DDoS defence</small></div></div>
<table class="v-grid slim"><thead><tr><th>Top risks</th><th>Hits</th></tr></thead><tbody><tr><td>Data breach / loss</td><td>C, I</td></tr><tr><td>Insecure APIs, account hijacking</td><td>C, I</td></tr><tr><td>Insider threat</td><td>C, I</td></tr><tr><td>DoS / DDoS</td><td>A</td></tr><tr><td>Multi-tenancy, VM escape</td><td>C</td></tr><tr><td>Lock-in, compliance</td><td>A, legal</td></tr></tbody></table>`,
  remember:["<b>CIA triad:</b> Confidentiality, Integrity, Availability.","<b>Shared responsibility:</b> provider secures <i>the cloud</i>, you secure <i>what you put in it</i>.","<b>SaaS security:</b> data segregation, OWASP flaws (SQLi, XSS), SSO/MFA, SLA, compliance.","<b>Monitoring:</b> logs + SIEM + IDS/IPS + audit trails."],
  hook:{label:"Memory hook", text:"Defence in depth: <b>People → Identity → Application → Data → VM → Network → Physical</b>. Least privilege everywhere."},
  checks:[{q:"A DDoS attack mainly threatens which goal?",o:["Confidentiality","Integrity","Availability","Authorship"],c:2,w:"It floods the service so legitimate users cannot reach it."},
          {q:"Under the shared responsibility model, the customer is responsible for:",o:["Physical data centre security","The hypervisor","Their data, identities and configuration","Provider's network cables"],c:2,w:"The customer secures what they put in the cloud."}],
  exam:"Likely 10 marks: <i>explain cloud security issues, challenges and risks</i>. List 8-10 risks, then mitigation.", notes:"unit_05_cloud_security.html" },

{ id:13, unit:5, must:true, mins:7, title:"Multi-tenancy, VM security and legal issues", kw:"multi-tenancy tenant noisy neighbour vm escape hyperjacking sprawl legal jurisdiction gdpr data location co-residency",
  big:"Cloud works because many customers <b>share</b> the same hardware. That sharing is also where the special risks come from.",
  analogy:"An apartment building. Thin walls leak sound (data leakage), a loud neighbour disturbs everyone (noisy neighbour), and whoever steals the building's master key (the hypervisor) can enter every flat.",
  visual:`<div class="v-building"><div class="roof">Hypervisor = master key</div><div class="flats"><div class="flat">Tenant A</div><div class="flat">Tenant B</div><div class="flat bad">Attacker VM</div><div class="flat">Tenant D</div></div><div class="base">Shared physical hardware</div></div>
<div class="v-cards three"><div class="c"><h5>Multi-tenancy issues</h5><p>data leakage · co-residency / side-channel · noisy neighbour · fault propagation</p></div><div class="c"><h5>VM threats</h5><p>VM escape · hyperjacking · VM sprawl · exposed snapshots and migration</p></div><div class="c"><h5>Legal</h5><p>jurisdiction · GDPR and local laws · data ownership · e-discovery · SLA liability</p></div></div>`,
  remember:["<b>Isolation</b> is the answer: hypervisor/container isolation, per-tenant encryption, quotas, RBAC.","<b>Fix VM risks:</b> patch the hypervisor, sign and scan images, encrypt snapshots and migration traffic, delete unused VMs.","Database models: shared schema (cheapest, weakest) → separate DB per tenant (strongest, costly).","Data stored abroad follows <b>that country's law</b>."],
  hook:{label:"Memory hook: the building", text:"Walls = isolation · Noise = noisy neighbour · Master key = hypervisor · Visitors' log = audit · Lease = SLA/legal."},
  checks:[{q:"A guest VM breaking out to reach the hypervisor or host is called:",o:["VM sprawl","VM escape","Live migration","Snapshotting"],c:1,w:"VM escape defeats the isolation between guest and host."},
          {q:"Which multi-tenant database model gives the strongest isolation?",o:["Shared schema","Shared DB with tenant ID","Separate database per tenant","No isolation"],c:2,w:"A separate database per tenant isolates best, at higher cost."}],
  exam:"Frequent short notes: <i>multi-tenancy issues</i>, <i>VM security</i>, <i>legal issues</i>.", notes:"unit_05_cloud_security.html" },

{ id:14, unit:6, must:true, mins:9, title:"Platforms: App Engine, Azure, Aneka", kw:"app engine google azure aneka platform paas datastore memcache web role worker role fabric controller container",
  big:"Three real platforms show how the ideas fit together: Google's <b>App Engine</b>, Microsoft's <b>Azure</b>, and the research platform <b>Aneka</b>.",
  analogy:"Three kinds of workshop: App Engine is a fully managed factory line (you drop in code), Azure is a whole industrial park with many services, Aneka is a toolkit that builds a workshop on whatever machines you have.",
  visual:`<div class="v-cards three"><div class="c"><h5>Google App Engine</h5><p><b>PaaS</b>. Auto-scaling web apps in a sandbox.</p><em>Datastore · Memcache · Task queue · Cron</em><small>lock-in, sandbox limits</small></div>
<div class="c"><h5>Microsoft Azure</h5><p><b>IaaS + PaaS + SaaS</b>.</p><em>Web role → Queue → Worker role · Blob / Table / SQL · Fabric Controller</em><small>hybrid, many languages</small></div>
<div class="c"><h5>Aneka</h5><p><b>.NET PaaS framework</b> for private, public, hybrid clouds.</p><em>Thread · Task · MapReduce models</em><small>container, dynamic provisioning</small></div></div>
<div class="v-ladder compact"><div class="rung r5"><b>Application layer</b><span>SDK, APIs, management console</span></div><div class="rung r3"><b>Middleware layer</b><span>Aneka Container: scheduling, execution, storage, accounting, security</span></div><div class="rung r1"><b>Infrastructure layer</b><span>desktops, clusters, data centres, public clouds</span></div></div><p class="cap">Aneka architecture in three layers.</p>`,
  remember:["<b>GAE:</b> Python, Java, Go, PHP; Datastore, Memcache, task queues; sandboxed; automatic scaling.","<b>Azure:</b> <b>web role</b> serves pages, <b>worker role</b> does background jobs, joined by a <b>queue</b>. Fabric Controller manages VMs.","<b>Aneka:</b> three layers, <b>Container</b> on each node, three programming models, bursts to Amazon/Azure.","Compare on: model, languages, storage, scaling, lock-in."],
  hook:{label:"Memory hook", text:"<b>G</b>oogle = <b>G</b>et code running (PaaS) · <b>A</b>zure = <b>A</b>ll-in-one · <b>A</b>neka = <b>A</b>ny machines, <b>.NET</b>, three models."},
  checks:[{q:"In Azure, which role runs background processing?",o:["Web role","Worker role","Fabric role","Queue role"],c:1,w:"Worker roles process queue messages and long-running jobs."},
          {q:"Aneka's three programming models are:",o:["SQL, NoSQL, Graph","Thread, Task, MapReduce","REST, SOAP, RPC","Batch, Stream, Graph"],c:1,w:"Aneka supports Thread, Task and MapReduce."}],
  exam:"High probability short notes (5 marks each) or a 10-mark question on one platform. Know features, architecture, one pro and one con.", notes:"unit_06_platforms_applications.html" },

{ id:15, unit:1, must:false, mins:6, title:"Storage, adoption, challenges and applications", kw:"cloud storage object block file adoption migration challenges open challenges applications scientific business consumer dynamic infrastructure sla lock-in",
  big:"The last piece: what you <b>store</b>, how you <b>move</b> to the cloud, what is still <b>hard</b>, and where it is <b>used</b>.",
  analogy:"Moving house: decide what to keep (adoption plan), how to pack (migration strategy), where to put things (storage type), and what can go wrong (challenges).",
  visual:`<div class="v-flow row big wrap"><span>1 Assess</span><i>→</i><span>2 Choose model and provider</span><i>→</i><span>3 Plan security, SLA, exit</span><i>→</i><span>4 Pilot</span><i>→</i><span>5 Migrate</span><i>→</i><span>6 Optimize</span></div><p class="cap">Cloud adoption steps. Migration styles: rehost (lift and shift), replatform, refactor, replace.</p>
<div class="v-cards four"><div class="c"><h5>Object</h5><p>objects + metadata, HTTP API</p><small>Amazon S3</small></div><div class="c"><h5>Block</h5><p>raw volumes for VMs</p><small>Amazon EBS</small></div><div class="c"><h5>File</h5><p>shared file system</p><small>EFS, Azure Files</small></div><div class="c"><h5>Applications</h5><p>science · business · consumer</p><small>genomics · CRM · Gmail</small></div></div>`,
  remember:["<b>Adoption:</b> assess → choose → plan → pilot → migrate → optimize.","<b>Open challenges:</b> interoperability, SLA/QoS, security and privacy, energy, data movement, legal.","<b>Dynamic infrastructure:</b> virtualized, automated, policy-driven, scales with load.","Apps: scientific (genome, climate), business (CRM, ERP), consumer (Gmail, Dropbox, Netflix)."],
  hook:{label:"Memory hook", text:"Adoption: <b>A-C-P-P-M-O</b> → <b>A</b>ssess, <b>C</b>hoose, <b>P</b>lan, <b>P</b>ilot, <b>M</b>igrate, <b>O</b>ptimize."},
  checks:[{q:"Amazon S3 is which storage type?",o:["Block","Object","File","Tape"],c:1,w:"S3 stores objects with metadata, accessed through HTTP APIs."},
          {q:"Moving an application to the cloud with no changes is called:",o:["Refactor","Rehost","Replace","Retire"],c:1,w:"Rehost = lift and shift."}],
  exam:"Mixed 5-mark questions: cloud storage, adoption, open challenges, applications.", notes:"unit_01_intro_cloud.html" }
];

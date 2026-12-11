# Chapter 1: Cloud Computing Fundamentals, Deployment Models, and Economics

- **Exam Domain:** Domain 1 — Describe Cloud Concepts
- **Exam Domain Weight:** 25–30% (Chapter 1 covers Part 1 of Domain 1)
- **Topics Covered:**
  - Topic 1.1: Cloud Computing and the Shared Responsibility Model
  - Topic 1.2: Cloud Deployment Models (Public, Private, Hybrid, and Multi-Cloud)
  - Topic 1.3: Cloud Economics (Consumption-Based Pricing, CapEx vs. OpEx, and Serverless Concepts)
- **Learning Objectives:**
  - Define cloud computing and explain how economies of scale enable faster innovation and flexible resource allocation.
  - Map security and operational responsibilities across On-Premises, IaaS, PaaS, and SaaS using the Microsoft Shared Responsibility Model.
  - Distinguish between Public, Private, Hybrid, and Multi-Cloud deployment models and select the right model for business requirements.
  - Contrast Capital Expenditure (CapEx) and Operational Expenditure (OpEx) and explain how consumption-based pricing and serverless billing work in Azure.

---

## Detailed Lectures

### Topic 1.1: Cloud Computing and the Shared Responsibility Model

#### What Is Cloud Computing?
**Cloud computing** is the delivery of computing services—including servers, storage, databases, networking, software, analytics, and intelligence—over the internet ("the cloud") to offer faster innovation, flexible resources, and **economies of scale**. Instead of buying, owning, and maintaining physical datacenters and servers, you rent access to computing power and services from a cloud provider such as **Microsoft Azure** and typically pay only for what you use.

- **Real-World Analogy — The Electrical Grid vs. a Private Generator:** Think of traditional on-premises IT like owning and operating a diesel generator behind your house. You must buy the generator upfront, build a shed for it, store fuel, perform oil changes, and guess your peak power needs years in advance. Cloud computing is like plugging into the municipal electrical grid: a utility company operates massive power plants at enormous scale, and you simply flip a switch, consume the exact kilowatt-hours you need, and receive a metered bill.
- **Economies of Scale:** Because Microsoft operates hundreds of global datacenters containing millions of servers, it purchases hardware, electricity, cooling, and network capacity at bulk prices no single enterprise could match. Microsoft passes those cost efficiencies—along with automated management and specialized security engineering—on to customers.

#### Concrete Azure Examples Across Service Categories
Even before diving deeply into IaaS, PaaS, and SaaS in Chapter 2, understanding how responsibility shifts requires seeing real examples in the Microsoft ecosystem:
- **Infrastructure as a Service (IaaS):** **Azure Virtual Machines (VMs)** give you virtualized servers where you control the operating system (Windows or Linux), middleware, and applications, while Microsoft manages the underlying physical hardware and datacenter.
- **Platform as a Service (PaaS):** **Azure App Service** and **Azure SQL Database** let you deploy web apps or host relational databases without managing or patching the underlying operating system or physical servers.
- **Software as a Service (SaaS):** **Microsoft 365** (Exchange Online, SharePoint, Teams) and **Dynamics 365** provide complete, ready-to-use applications accessed over the internet—you manage your users, settings, and data, while Microsoft runs the application and infrastructure.

#### The Shared Responsibility Model
When you move from an on-premises datacenter to the cloud, you do **not** hand off 100% of security and management to Microsoft. Security and operations are a **shared responsibility** between you (the customer) and the cloud provider (Microsoft). Exactly where the boundary falls depends on the cloud service model you choose.

- **Real-World Analogy — Owning a House vs. Renting an Apartment vs. Staying in a Hotel:**
  - **On-Premises** is like owning a house: you fix the roof, mow the lawn, lock the doors, and protect your valuables inside.
  - **IaaS** is like leasing an unfurnished apartment: the landlord maintains the building structure, plumbing, and exterior security, while you manage the interior locks, furniture, and your belongings.
  - **PaaS** is like renting a furnished corporate suite with utilities and building maintenance included: you bring your personal work and manage who has a key to your suite, while most infrastructure upkeep is handled for you.
  - **SaaS** is like staying in a hotel: the hotel maintains the building, rooms, and utilities, yet **you are still responsible for locking your door, guarding your passport, and not giving your keycard to strangers**.

#### Microsoft Shared Responsibility Matrix

| Responsibility Layer | On-Premises | IaaS (e.g., Azure VMs) | PaaS (e.g., Azure App Service) | SaaS (e.g., Microsoft 365) |
| :--- | :--- | :--- | :--- | :--- |
| **Information and data** | Customer | Customer | Customer | Customer |
| **Devices (Mobile and PCs)** | Customer | Customer | Customer | Customer |
| **Accounts and identities** | Customer | Customer | Customer | Customer |
| **Identity and directory infrastructure** | Customer | Customer | **Shared** | **Shared** |
| **Applications** | Customer | Customer | **Shared** | Microsoft |
| **Network controls** | Customer | Customer | **Shared** | Microsoft |
| **Operating system** | Customer | Customer | Microsoft | Microsoft |
| **Physical hosts** | Customer | Microsoft | Microsoft | Microsoft |
| **Physical network** | Customer | Microsoft | Microsoft | Microsoft |
| **Physical datacenter** | Customer | Microsoft | Microsoft | Microsoft |

> **Exam Tip:** Three layers are **ALWAYS** the customer's responsibility across every model—On-Premises, IaaS, PaaS, and even SaaS: **Information and data**, **Devices (endpoints)**, and **Accounts and identities**. Conversely, the three physical layers—**Physical datacenter**, **Physical network**, and **Physical hosts**—are **ALWAYS** Microsoft's responsibility in any cloud model (IaaS, PaaS, or SaaS).

> **Exam Tip:** Watch for the **Operating System (OS)** boundary! In **IaaS** (such as an Azure Virtual Machine), **the customer** is responsible for patching, updating, and securing the guest OS. In **PaaS** and **SaaS**, **Microsoft** manages and patches the underlying OS. Also remember the three **Shared** layers in PaaS (*Identity and directory infrastructure*, *Applications*, and *Network controls*): for example, in Azure App Service, Microsoft patches the runtime platform while you configure app authentication, firewall/IP restrictions, and your own application code.

---

### Topic 1.2: Cloud Deployment Models (Public, Private, Hybrid, and Multi-Cloud)

A **cloud deployment model** defines where your computing infrastructure resides, who owns or operates it, and who has access to the underlying physical environment.

#### 1. Public Cloud
In a **Public Cloud**, cloud resources (servers, storage, networking) are owned and operated by a third-party cloud service provider (such as Microsoft Azure) and delivered over the public internet. Hardware is shared across multiple organizations (**multi-tenancy**), while each customer's workloads and data remain logically isolated.
- **Real-World Analogy:** Taking a commercial airline or public rapid transit—the infrastructure is owned by a carrier and shared securely by many passengers who pay for the seats or trips they use.
- **Azure Example:** Hosting customer-facing web apps, analytics pipelines, and virtual machines directly in Microsoft Azure regions.

#### 2. Private Cloud
A **Private Cloud** provides cloud computing capabilities—virtualization, self-service provisioning, and automated resource pooling—exclusively for a **single organization**. It is **not** shared with external tenants.
- **Real-World Analogy:** Owning your own private vehicle. You have complete control over who rides in it, when it departs, and how it is maintained, but you bear the full cost of purchase, maintenance, and garage space.
- **Key Nuance:** A private cloud is usually hosted in the organization's own on-premises datacenter, **or** it can be hosted in a dedicated third-party datacenter exclusively for that single organization.
- **Azure Example:** Running private virtualization or **Azure Local** (formerly Azure Stack HCI) on dedicated on-premises hardware.

#### 3. Hybrid Cloud
A **Hybrid Cloud** combines a **Public Cloud** and a **Private Cloud** (or on-premises datacenter), connected together so data and applications can be shared between them. This gives organizations the flexibility to keep sensitive or legacy workloads on-premises while bursting or modernizing into the public cloud.
- **Real-World Analogy:** Owning a compact car for your daily commute while renting a moving truck from a fleet company whenever you need extra cargo capacity.
- **Azure Examples:**
  - Connecting an on-premises datacenter to Azure via **Azure VPN Gateway** or **Azure ExpressRoute** so on-premises apps query an Azure SQL database.
  - Using **Azure Arc** to extend Azure management, governance, and security policies to on-premises servers and Kubernetes clusters.
  - Migrating or extending VMware environments seamlessly with **Azure VMware Solution**.

#### 4. Multi-Cloud (Extended Scenario)
A **Multi-Cloud** strategy uses **two or more public cloud providers** simultaneously (for example, running workloads on both Microsoft Azure and Amazon Web Services or Google Cloud). Organizations adopt multi-cloud to avoid vendor lock-in, leverage best-of-breed services from different providers, or meet regional/regulatory availability needs.
- **Azure Example:** Using **Azure Arc** to manage Kubernetes clusters and servers running across Azure, AWS, and GCP from a single Azure control plane.

#### Comparison Table: Cloud Deployment Models

| Dimension | Public Cloud | Private Cloud | Hybrid Cloud | Multi-Cloud |
| :--- | :--- | :--- | :--- | :--- |
| **Ownership & Hosting** | Owned & operated by cloud provider (multi-tenant) | Dedicated to a single organization (on-prem or 3rd-party facility) | Combination of private/on-prem and public cloud | Two or more distinct public cloud providers |
| **Upfront Cost (CapEx)** | None / minimal | High (hardware, facility, licensing) | Mixed (existing on-prem + cloud OpEx) | None / minimal |
| **Scalability & Agility** | High, virtually on-demand | Limited by owned physical hardware capacity | High for cloud workloads; bounded on-prem | Very high across multiple providers |
| **Control & Compliance** | Provider-managed physical security; shared controls | Maximum physical and logical control | Sensitive data stays on-prem; flexible placement | Distributed; requires unified governance |
| **Hardware Maintenance** | Handled by cloud provider | Handled by customer (or dedicated hoster) | Customer manages on-prem; provider manages cloud | Handled by each respective cloud provider |
| **Azure Context** | Standard Azure Regions & Services | On-prem datacenter / **Azure Local** | **Azure Arc**, **ExpressRoute**, **VPN Gateway** | **Azure Arc** managing Azure + AWS/GCP |
| **Ideal Use Case** | Rapid growth, global reach, variable traffic, startups | Strict data sovereignty, specialized legacy hardware | Phased cloud migration, burst capacity, regulatory split | Avoiding single-vendor lock-in, best-of-breed services |

> **Exam Tip:** Do **not** confuse **Private Cloud** with simple non-virtualized legacy IT—a private cloud still uses cloud concepts like self-service and resource pooling, just on dedicated single-tenant hardware. Also remember that a private cloud does **not** have to sit inside the company's own building; it can be hosted in a **third-party datacenter** as long as the hardware is dedicated solely to one organization.

> **Exam Tip:** **Hybrid Cloud vs. Multi-Cloud** is a classic AZ-900 exam distinction. **Hybrid Cloud** = On-Premises/Private Cloud + Public Cloud (e.g., your local datacenter + Azure). **Multi-Cloud** = Multiple Public Clouds (e.g., Azure + AWS). If a scenario asks how to manage servers across on-premises datacenters and multiple public clouds from one pane of glass, think **Azure Arc**.

---

### Topic 1.3: Cloud Economics (Consumption-Based Pricing, CapEx vs. OpEx, and Serverless Concepts)

Moving to the cloud transforms how an organization funds, budgets, and accounts for technology.

#### CapEx vs. OpEx
- **Capital Expenditure (CapEx):** Spending money **upfront** on physical infrastructure (servers, storage arrays, racks, networking gear, datacenter construction) and deducting that cost from your tax bill over time (depreciation). Once purchased, the asset sits on your balance sheet—even if your needs change.
  - **Capacity Planning Risk:** If you underestimate demand, your application slows down or crashes because new servers take weeks or months to procure and install. If you overestimate demand, you waste capital on idle hardware sitting in a rack.
- **Operational Expenditure (OpEx):** Spending money on services or products **as you use them** and deducting the expense in the **same year**. There is no upfront hardware purchase; costs scale up and down with actual business consumption.
- **Real-World Analogy — Buying a Fleet vs. Using a Courier:** Buying 20 delivery vans upfront is **CapEx**—you pay immediately, depreciate the vans over 5 years, and absorb the loss if holiday orders are slower than expected. Paying a courier company per package delivered is **OpEx**—you pay only when you ship, and during quiet months your bill drops accordingly.

#### Comparison Table: CapEx vs. OpEx

| Attribute | Capital Expenditure (CapEx) | Operational Expenditure (OpEx) |
| :--- | :--- | :--- |
| **Payment Timing** | High upfront investment | Pay-as-you-go (monthly/usage billing) |
| **Accounting / Tax Treatment** | Depreciated over several years | Deducted immediately in the same tax year |
| **Capacity Risk** | High (over-provisioning wastes money; under-provisioning hurts performance) | Low (scale resources up or down as demand changes) |
| **Agility & Speed** | Slow (hardware procurement takes weeks/months) | Fast (provision resources in minutes) |
| **Typical IT Model** | Traditional On-Premises Datacenter | Public Cloud (Microsoft Azure) |

#### The Consumption-Based Model
Cloud providers predominantly use a **consumption-based (pay-as-you-go) pricing model**, meaning customers pay only for the computing resources they actually consume rather than a flat fee for idle capacity.

Key benefits of a consumption-based model include:
1. **No upfront infrastructure cost:** You can launch workloads immediately without purchasing physical servers.
2. **No wasted capacity:** You avoid paying for and maintaining hardware that sits idle outside peak hours.
3. **Pay for more when needed:** When traffic spikes, you provision additional resources and pay only for that burst period.
4. **Stop paying when no longer needed:** Once a project ends or traffic drops, you deallocate or delete resources and billing stops.
5. **Better cost predictability:** Usage metrics and pricing calculators make forecasting and attributing costs to departments straightforward.

#### Concrete Azure Examples & Serverless Billing
- **Metered VM Compute (IaaS):** An Azure Virtual Machine is billed per second/hour while running. If you shut down dev/test VMs every evening and weekend using automation, your compute bill drops dramatically.
- **Serverless Concepts (Azure Functions Consumption Plan):** Serverless takes consumption pricing to the finest granularity. With **Azure Functions** on the Consumption plan, you do not reserve VMs at all—you pay **only for the exact number of executions and execution duration (GB-seconds)** when your code runs, and you pay **$0 for compute when no code is executing** (scaling to zero).
- **Predictable Discounts within OpEx:** Even inside an OpEx cloud model, organizations with steady-state workloads can commit to 1-year or 3-year **Azure Reservations** or **Azure Savings Plans** to cut costs significantly compared to standard pay-as-you-go rates.

> **Exam Tip:** A favorite AZ-900 billing trap is **Stopped vs. Stopped (Deallocated)** for an Azure Virtual Machine! If you shut down an Azure VM from *inside* the Windows or Linux operating system, the VM enters the **Stopped** state—Microsoft keeps the physical compute hardware reserved for you, so **compute charges continue**. To stop paying for compute, you must stop the VM from the Azure Portal, CLI, or PowerShell so it reaches **Stopped (deallocated)**. Even when deallocated, **you still pay for attached storage (managed disks) and reserved static public IP addresses**.

> **Exam Tip:** When a question emphasizes *"no upfront hardware costs"*, *"deductible in the same tax year"*, or *"paying only for what is consumed"*, the answer is **OpEx** and the **consumption-based model**. When it describes *"buying physical servers upfront"* and *"deducting the expense over time"*, it is **CapEx**.

---

## Chapter 1 Summary: High-Yield Cheat Sheet

- **Cloud Computing Definition:** On-demand delivery of compute, storage, databases, networking, and software over the internet with **economies of scale** and consumption-based pricing.
- **Shared Responsibility Golden Rules:**
  - **Customer ALWAYS owns:** Information & Data, Devices (Endpoints), and Accounts & Identities (even in SaaS).
  - **Microsoft ALWAYS owns (in Cloud):** Physical Datacenter, Physical Network, and Physical Hosts.
  - **OS Patching Line:** Customer patches OS in **IaaS**; Microsoft patches OS in **PaaS** and **SaaS**.
  - **Shared in PaaS:** Identity & directory infrastructure, Applications, and Network controls. (In SaaS, Identity & directory infrastructure is Shared.)
- **Deployment Models Quick Decisions:**
  - **Public Cloud:** Multi-tenant, provider-owned, lowest upfront cost, highest agility.
  - **Private Cloud:** Single-tenant dedicated hardware (on-prem or 3rd-party facility), maximum control, high CapEx.
  - **Hybrid Cloud:** Connects Private/On-Premises + Public Cloud (e.g., ExpressRoute, VPN Gateway, Azure Arc).
  - **Multi-Cloud:** Uses 2+ Public Cloud providers (e.g., Azure + AWS).
- **Cloud Economics Quick Rules:**
  - **CapEx:** Upfront physical purchases, depreciated over years, risky capacity forecasting (On-Premises).
  - **OpEx:** Pay-as-you-go operational costs, deducted in the same year, high flexibility (Cloud).
  - **Consumption-Based Model:** Pay only for resources used; stop paying when deallocated/deleted.
  - **Serverless (Azure Functions Consumption Plan):** Billed per execution and duration; scales to zero compute cost when idle.
  - **VM Billing Trap:** *Stopped (deallocated)* stops VM compute billing, whereas *Stopped (OS shutdown)* still bills compute; disk storage always bills until deleted.

---

## Topic-by-Topic Q&A (Active Recall)

### Topic 1.1 Q&A

**Q1.1.1:** Why is a cloud provider like Microsoft able to offer computing resources at a lower per-unit cost than most companies can achieve in their own datacenters?

<details><summary>Show Answer</summary>

Microsoft benefits from **economies of scale**—the ability to do things more efficiently and at a lower cost per unit when operating at massive scale. Because Microsoft purchases servers, storage, power, cooling, and network bandwidth in huge quantities across hundreds of global datacenters, its unit costs are much lower than an individual company buying hardware for one or two local server rooms. Microsoft passes those savings—along with automated operations—to Azure customers.

</details>

**Q1.1.2:** A company migrates its email system from an on-premises Exchange Server to Microsoft 365 (SaaS). Why does the company's security team still have work to do after the migration?

<details><summary>Show Answer</summary>

Under the **Shared Responsibility Model**, moving to SaaS shifts physical hardware, OS, and application maintenance to Microsoft, but the **customer remains 100% responsible for Information and Data, Devices (endpoints), and Accounts and Identities**, and shares responsibility for **Identity and directory infrastructure**. The security team must still manage user provisioning, enforce Multi-Factor Authentication (MFA), classify sensitive emails, prevent accidental data sharing, and secure employee laptops/phones.

</details>

**Q1.1.3:** How does responsibility for patching the operating system and configuring network controls differ between an Azure Virtual Machine (IaaS) and Azure App Service (PaaS)?

<details><summary>Show Answer</summary>

- **Operating System:** In an **Azure VM (IaaS)**, the **customer** is solely responsible for patching, updating, and hardening the guest OS. In **Azure App Service (PaaS)**, **Microsoft** manages and patches the underlying OS.
- **Network Controls:** In **IaaS**, the **customer** manages all guest/virtual network controls (e.g., OS firewalls, NSGs). In **PaaS**, **network controls are Shared**—Microsoft secures the underlying platform network while the customer configures application-level access rules such as IP restrictions or private endpoints.

</details>

**Q1.1.4:** In the Microsoft Shared Responsibility Matrix, which layers are the customer's responsibility in **every** cloud model, and which layers are Microsoft's responsibility in **every** cloud model?

<details><summary>Show Answer</summary>

- **Always Customer (On-Prem, IaaS, PaaS, SaaS):** Information and data, Devices (Mobile and PCs), and Accounts and identities.
- **Always Microsoft (IaaS, PaaS, SaaS):** Physical hosts, Physical network, and Physical datacenter.

</details>

### Topic 1.2 Q&A

**Q1.2.1:** What distinguishes a **Private Cloud** from a traditional non-cloud on-premises server room, and can a third party host a private cloud?

<details><summary>Show Answer</summary>

A **Private Cloud** implements true cloud principles—such as virtualization, self-service provisioning, automated scaling within owned capacity, and resource pooling—exclusively for a **single organization**, rather than running static, manually provisioned physical servers. Yes, a private cloud can be hosted either in the organization's own on-premises datacenter **or** in a **dedicated third-party datacenter**, provided the physical infrastructure is never shared with other tenants.

</details>

**Q1.2.2:** An enterprise keeps sensitive healthcare records in its local datacenter to satisfy strict residency rules, while running a patient appointment portal in Microsoft Azure that queries the local database over an encrypted connection. Which deployment model is this, and why?

<details><summary>Show Answer</summary>

This is a **Hybrid Cloud** deployment model. It integrates a **Private Cloud / On-Premises environment** (the local datacenter holding sensitive records) with a **Public Cloud** (Microsoft Azure hosting the web portal) so data and applications work together across both environments.

</details>

**Q1.2.3:** What is the difference between **Hybrid Cloud** and **Multi-Cloud**, and which Azure service helps manage resources across both?

<details><summary>Show Answer</summary>

- **Hybrid Cloud** combines at least one **private/on-premises environment** with a **public cloud** (e.g., on-premises datacenter + Azure).
- **Multi-Cloud** uses **two or more public cloud providers** simultaneously (e.g., Azure + AWS + Google Cloud).
- **Azure Arc** provides a unified control plane to project, govern, monitor, and manage servers, Kubernetes clusters, and data services across on-premises datacenters and multiple public clouds from Azure.

</details>

**Q1.2.4:** Give two major trade-offs an organization accepts when choosing a **Private Cloud** instead of a **Public Cloud**.

<details><summary>Show Answer</summary>

1. **Higher Upfront Cost & Maintenance Burden:** The organization must pay large CapEx for physical hardware, space, power, and cooling, and handle all physical hardware failures and lifecycle upgrades itself.
2. **Bounded Scalability:** Unlike the public cloud's vast elastic capacity, a private cloud can only scale up to the limit of the physical hardware already purchased and installed.

</details>

### Topic 1.3 Q&A

**Q1.3.1:** Why does cloud computing shift IT spending from **CapEx** to **OpEx**, and why do finance teams often favor OpEx for new or variable projects?

<details><summary>Show Answer</summary>

Cloud computing replaces upfront purchases of physical servers and datacenter equipment (**CapEx**) with ongoing metered payments for compute, storage, and services actually consumed (**OpEx**). Finance teams often favor OpEx for new or variable projects because there is no large upfront cash outlay, the expense is deducted in the **same tax year** rather than depreciated over years, and costs automatically shrink if a project is scaled down or cancelled.

</details>

**Q1.3.2:** Describe the capacity planning risk inherent in a **CapEx** model and how the **consumption-based model** solves it.

<details><summary>Show Answer</summary>

In a **CapEx** model, organizations must forecast peak capacity 3–5 years in advance: **over-provisioning** wastes capital on idle servers, while **under-provisioning** causes outages or poor performance because ordering and installing new hardware takes weeks or months. The **consumption-based model** solves both problems by letting you provision resources in minutes when demand rises and deallocate them when demand drops—paying only for what you use.

</details>

**Q1.3.3:** A developer shuts down an Azure Virtual Machine from inside Windows (Start > Shut down) before leaving for a two-week vacation, assuming the company will pay $0 for the VM during that time. Explain two reasons why the company will still be billed.

<details><summary>Show Answer</summary>

1. **Compute Hardware Remains Allocated:** Shutting down from inside the guest OS puts the VM in a **Stopped** state, not **Stopped (deallocated)**. Because Microsoft keeps the virtual CPU and memory reserved on the physical host, **compute charges continue**. The developer must stop the VM via the Azure Portal, CLI, or PowerShell so it becomes **Stopped (deallocated)**.
2. **Persistent Resources Still Bill:** Even after deallocating the VM (which stops compute billing), Azure continues to bill for persistent resources attached to it—specifically **managed OS/data disks** and any reserved **static public IP addresses**.

</details>

**Q1.3.4:** How does serverless billing in **Azure Functions (Consumption plan)** differ from standard pay-as-you-go billing on an **Azure Virtual Machine**?

<details><summary>Show Answer</summary>

With a pay-as-you-go **Azure Virtual Machine**, you pay continuously for the allocated VM size as long as the VM is running (or merely Stopped inside the OS), regardless of whether its CPU is busy or sitting at 1% utilization. With **Azure Functions on a Consumption plan**, there is no VM to keep running—you are billed strictly per **function execution** and **execution duration (GB-seconds)**, and compute costs drop to **$0 when no code is running**.

</details>

---

## Topic Practice Tests (Exam-Style)

### Topic 1.1 Practice Test

**Question 1.1.1 (Single Choice)**
A company plans to deploy a custom web application onto **Azure App Service** (a PaaS offering). According to the Microsoft Shared Responsibility Model, which task remains solely the **customer's** responsibility?
- A. Patching the underlying host operating system
- B. Maintaining physical security of the Azure datacenter
- C. Protecting the application's data and managing user accounts
- D. Replacing failed physical network switches in the datacenter

**Question 1.1.2 (Multi-Select — Choose two)**
Your organization runs several **Azure Virtual Machines** (IaaS). Which **two** layers are solely **Microsoft's** responsibility? (Choose two.)
- A. Operating system security patches
- B. Physical datacenter security
- C. Information and data classification
- D. Physical hosts and virtualization hardware
- E. Customer endpoint device management

**Question 1.1.3 (Yes/No Scenario)**
Your company migrates its customer relationship management (CRM) platform to a **Software as a Service (SaaS)** solution. Evaluate each of the following statements about the Shared Responsibility Model for this deployment:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Microsoft is responsible for patching the underlying operating system hosting the SaaS application. | ☐ | ☐ |
| 2. Microsoft is solely responsible for securing the customer's accounts and identities. | ☐ | ☐ |
| 3. The customer remains responsible for the information and data stored inside the SaaS application. | ☐ | ☐ |

**Question 1.1.4 (Single Choice)**
Which cloud characteristic explains why Microsoft can build and operate datacenters at a significantly lower unit cost than most individual organizations?
- A. Vertical scaling
- B. Economies of scale
- C. Resource locks
- D. Private peering

**Question 1.1.5 (Single Choice)**
In which cloud service model is responsibility for **Network controls** and **Applications** shared between Microsoft and the customer?
- A. On-Premises
- B. Infrastructure as a Service (IaaS)
- C. Platform as a Service (PaaS)
- D. Software as a Service (SaaS)

---

### Topic 1.2 Practice Test

**Question 1.2.1 (Single Choice)**
A bank must retain certain core ledger databases in a dedicated, single-tenant datacenter to comply with government regulations, while simultaneously running public-facing customer mobile APIs in Microsoft Azure. The two environments communicate securely over an encrypted link. Which cloud deployment model is the bank using?
- A. Public Cloud
- B. Private Cloud
- C. Hybrid Cloud
- D. Multi-Cloud

**Question 1.2.2 (Single Choice)**
Which statement accurately describes a **Private Cloud**?
- A. It must always be physically located inside the customer's own office building.
- B. It uses cloud virtualization and self-service principles on hardware dedicated to a single organization.
- C. It requires sharing physical servers with other companies to reduce costs.
- D. It eliminates all Capital Expenditure (CapEx) for hardware.

**Question 1.2.3 (Yes/No Scenario)**
Contoso currently operates an on-premises VMware datacenter and runs workloads in both Microsoft Azure and Amazon Web Services (AWS). Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Running workloads across both Azure and AWS is an example of a Multi-Cloud strategy. | ☐ | ☐ |
| 2. Connecting Contoso's on-premises datacenter to Azure so applications span both is a Hybrid Cloud model. | ☐ | ☐ |
| 3. Using Azure Public Cloud means Contoso owns the physical servers inside Microsoft's datacenter. | ☐ | ☐ |

**Question 1.2.4 (Multi-Select — Choose two)**
Which **two** are key advantages of deploying workloads to a **Public Cloud** such as Microsoft Azure compared to building a new **Private Cloud**? (Choose two.)
- A. No upfront Capital Expenditure for physical servers and datacenter facilities
- B. Complete physical access to the datacenter floor for company technicians
- C. Rapid, on-demand access to massive global capacity
- D. Elimination of all customer responsibility for user identities and data
- E. Guaranteed exemption from all regional data residency regulations

**Question 1.2.5 (Single Choice)**
A global company wants to reduce dependency on a single cloud vendor by deploying Kubernetes workloads across both Microsoft Azure and Google Cloud, while governing all clusters from a single Azure management plane. Which approach and Azure tool fit this scenario?
- A. Private Cloud with Azure Pricing Calculator
- B. Multi-Cloud with Azure Arc
- C. Hybrid Cloud with Azure Bastion
- D. Public Cloud with Azure TCO Calculator

---

### Topic 1.3 Practice Test

**Question 1.3.1 (Single Choice)**
A startup launches a new analytics platform in Azure instead of buying \$250,000 worth of servers for a local server room. From an accounting and financial perspective, what change did the startup make?
- A. Moved from OpEx to CapEx
- B. Moved from CapEx to OpEx
- C. Moved from consumption-based pricing to fixed depreciation
- D. Moved from elastic billing to upfront hardware ownership

**Question 1.3.2 (Multi-Select — Choose two)**
Which **two** statements accurately describe benefits of a **consumption-based pricing model** in Microsoft Azure? (Choose two.)
- A. There is no need to pay upfront for physical infrastructure.
- B. Storage disks become free whenever a virtual machine is turned off.
- C. You can stop paying for compute resources when they are deallocated or no longer needed.
- D. All Azure services carry a fixed flat monthly fee regardless of usage volume.
- E. You must accurately predict peak traffic 5 years in advance before deploying.

**Question 1.3.3 (Yes/No Scenario)**
An administrator deploys a Linux Virtual Machine in Azure with a 128 GB managed OS disk. Evaluate each statement about Azure billing:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. If the administrator runs `sudo shutdown now` inside Linux without deallocating in Azure, compute charges stop immediately. | ☐ | ☐ |
| 2. If the administrator stops the VM from the Azure Portal so its status is **Stopped (deallocated)**, compute charges stop. | ☐ | ☐ |
| 3. While the VM is **Stopped (deallocated)**, the company is still billed for the 128 GB managed OS disk. | ☐ | ☐ |

**Question 1.3.4 (Single Choice)**
A development team needs an event-driven microservice that processes uploaded invoices for about 20 minutes per day and sits completely idle for the remaining 23+ hours. Which Azure billing model minimizes compute cost for this workload?
- A. Purchasing physical on-premises servers (CapEx)
- B. Running a dedicated Azure VM 24/7 on pay-as-you-go
- C. Deploying Azure Functions on a Consumption (serverless) plan
- D. Leasing a dedicated host cluster for a single tenant

**Question 1.3.5 (Single Choice)**
Why is **under-provisioning** considered a major risk of the traditional **CapEx** model?
- A. Expenses are deducted in the same tax year, reducing future tax shields.
- B. If customer demand unexpectedly spikes, procuring and installing new physical servers takes too long, causing degraded performance or outages.
- C. Cloud providers charge extra consumption fees when physical on-premises servers exceed 80% CPU.
- D. Under-provisioning forces automatic migration from SaaS to IaaS.

---

## Answer Key and Detailed Explanations

### Topic 1.1 Answer Key

**Question 1.1.1 — Correct Answer: C**
- **Why C is correct:** Even in PaaS (like Azure App Service), the customer is always solely responsible for **Information and data**, **Devices**, and **Accounts and identities**.
- **Why the distractors are incorrect:**
  - *A is wrong:* In PaaS, Microsoft patches and maintains the underlying OS.
  - *B and D are wrong:* Physical datacenter security and physical network hardware are always Microsoft's responsibility in any cloud model.

**Question 1.1.2 — Correct Answers: B, D**
- **Why B and D are correct:** In IaaS (Azure VMs), Microsoft is solely responsible for the three physical layers: **Physical datacenter (B)**, **Physical network**, and **Physical hosts (D)**.
- **Why the distractors are incorrect:**
  - *A is wrong:* In IaaS, the customer is responsible for patching the guest OS inside the VM.
  - *C and E are wrong:* Information/data and endpoint devices are always the customer's responsibility across all models.

**Question 1.1.3 — Correct Answers: 1. Yes | 2. No | 3. Yes**
- **Statement 1 (Yes):** In SaaS, Microsoft manages and patches the underlying operating system, physical hardware, and the SaaS application itself.
- **Statement 2 (No):** **Accounts and identities** are always the **customer's** responsibility, and **Identity and directory infrastructure** is **Shared**—Microsoft is never *solely* responsible for customer accounts.
- **Statement 3 (Yes):** **Information and data** always remain the customer's responsibility, even in SaaS.

**Question 1.1.4 — Correct Answer: B**
- **Why B is correct:** **Economies of scale** allow large cloud providers to buy hardware, power, and cooling at massive volume discounts and operate more efficiently per unit than individual companies.
- **Why the distractors are incorrect:**
  - *A is wrong:* Vertical scaling means adding CPU/RAM to an existing resource, not bulk datacenter cost efficiency.
  - *C is wrong:* Resource locks are a governance feature that prevents accidental deletion or modification of Azure resources.
  - *D is wrong:* Private peering is an ExpressRoute routing concept, not an economic principle.

**Question 1.1.5 — Correct Answer: C**
- **Why C is correct:** In the official Microsoft Shared Responsibility Matrix, **PaaS** is the model where **Network controls**, **Applications**, and **Identity and directory infrastructure** are **Shared** between Microsoft and the customer.
- **Why the distractors are incorrect:**
  - *A is wrong:* On-Premises places 100% of all layers on the customer.
  - *B is wrong:* In IaaS, Network controls and Applications are solely the customer's responsibility.
  - *D is wrong:* In SaaS, Network controls and Applications are solely Microsoft's responsibility (only Identity & directory infrastructure is Shared).

---

### Topic 1.2 Answer Key

**Question 1.2.1 — Correct Answer: C**
- **Why C is correct:** Combining a dedicated private/on-premises environment with a public cloud (Azure) over a secure network connection defines a **Hybrid Cloud**.
- **Why the distractors are incorrect:**
  - *A is wrong:* A pure Public Cloud would not include the dedicated on-premises datacenter.
  - *B is wrong:* A pure Private Cloud would not deploy public-facing APIs into multi-tenant Microsoft Azure.
  - *D is wrong:* Multi-Cloud refers to using two or more *public* cloud providers (e.g., Azure + AWS), not on-premises + one public cloud.

**Question 1.2.2 — Correct Answer: B**
- **Why B is correct:** A Private Cloud delivers cloud-style virtualization, self-service, and pooling on infrastructure dedicated exclusively to one organization.
- **Why the distractors are incorrect:**
  - *A is wrong:* A Private Cloud can be hosted either on-premises **or** by a dedicated third-party datacenter provider.
  - *C is wrong:* Sharing physical servers across multiple organizations describes **Public Cloud** multi-tenancy, not Private Cloud.
  - *D is wrong:* Private Clouds typically require significant CapEx (or dedicated hosting contracts), unlike Public Cloud's pure OpEx model.

**Question 1.2.3 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **Statement 1 (Yes):** Using multiple public cloud providers (Azure + AWS) is the definition of **Multi-Cloud**.
- **Statement 2 (Yes):** Integrating an on-premises datacenter with Azure forms a **Hybrid Cloud**.
- **Statement 3 (No):** In a Public Cloud, **Microsoft** owns and operates the physical servers; the customer rents capacity as a service.

**Question 1.2.4 — Correct Answers: A, C**
- **Why A and C are correct:** Public Cloud eliminates upfront hardware **CapEx (A)** and offers rapid, on-demand **global scalability (C)**.
- **Why the distractors are incorrect:**
  - *B is wrong:* Customers never get physical access to Microsoft datacenter floors in a Public Cloud.
  - *D is wrong:* Under the Shared Responsibility Model, customers always retain responsibility for data and identities.
  - *E is wrong:* Cloud customers must still select appropriate regions and configure compliance controls to satisfy regulatory requirements.

**Question 1.2.5 — Correct Answer: B**
- **Why B is correct:** Deploying across Azure and Google Cloud is **Multi-Cloud**, and **Azure Arc** enables unified governance and management of Kubernetes clusters and servers across multiple clouds and on-premises environments.
- **Why the distractors are incorrect:**
  - *A and D are wrong:* Pricing Calculator and TCO Calculator are cost estimation tools, not multi-cloud management tools.
  - *C is wrong:* Azure Bastion provides secure browser-based RDP/SSH access to VMs inside an Azure VNet, not multi-cloud Kubernetes governance.

---

### Topic 1.3 Answer Key

**Question 1.3.1 — Correct Answer: B**
- **Why B is correct:** Buying \$250,000 of physical servers upfront is **CapEx**; paying for Azure services on an ongoing metered basis is **OpEx**.
- **Why the distractors are incorrect:**
  - *A is wrong:* The direction is reversed; cloud adoption moves from CapEx to OpEx.
  - *C is wrong:* Cloud moves away from fixed depreciation toward consumption-based OpEx.
  - *D is wrong:* The startup avoided upfront hardware ownership, not moved toward it.

**Question 1.3.2 — Correct Answers: A, C**
- **Why A and C are correct:** Consumption-based pricing removes upfront hardware purchases **(A)** and allows you to stop paying for compute once resources are deallocated or deleted **(C)**.
- **Why the distractors are incorrect:**
  - *B is wrong:* Managed disks and persistent storage continue to incur charges even when a VM is stopped/deallocated.
  - *D is wrong:* Consumption-based pricing varies with usage rather than charging a flat fee regardless of volume.
  - *E is wrong:* Predicting capacity 5 years ahead is a **CapEx** burden that consumption-based cloud pricing eliminates.

**Question 1.3.3 — Correct Answers: 1. No | 2. Yes | 3. Yes**
- **Statement 1 (No):** Shutting down from inside the guest OS leaves the VM in the **Stopped** state, where compute hardware remains allocated and **compute charges continue**.
- **Statement 2 (Yes):** Stopping the VM via Azure Portal/CLI/PowerShell transitions it to **Stopped (deallocated)**, which releases the compute allocation and **stops compute billing**.
- **Statement 3 (Yes):** Persistent storage—such as the 128 GB managed OS disk—continues to incur storage charges until deleted, even while the VM is deallocated.

**Question 1.3.4 — Correct Answer: C**
- **Why C is correct:** **Azure Functions on a Consumption plan** uses serverless billing—you pay only for the 20 minutes of actual executions and pay **$0 for compute** during the 23+ idle hours.
- **Why the distractors are incorrect:**
  - *A and D are wrong:* Buying physical servers or leasing a dedicated host cluster for a 20-minute/day workload wastes massive capital and fixed capacity.
  - *B is wrong:* Leaving an Azure VM running 24/7 bills you for all 24 hours even when idle for 23+ hours.

**Question 1.3.5 — Correct Answer: B**
- **Why B is correct:** Under-provisioning in a CapEx model means you did not buy enough physical capacity upfront; when traffic surges, hardware procurement and installation take weeks or months, risking outages or slow performance.
- **Why the distractors are incorrect:**
  - *A is wrong:* Same-year tax deduction is a characteristic of **OpEx**, whereas CapEx is depreciated over multiple years.
  - *C is wrong:* Cloud providers do not charge consumption fees on your local on-premises servers.
  - *D is wrong:* Under-provisioning does not trigger any automatic SaaS-to-IaaS migration.

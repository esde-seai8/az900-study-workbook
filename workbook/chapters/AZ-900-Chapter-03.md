# Chapter 3: Core Azure Architectural Components

- **Exam Domain:** Domain 2 — Describe Azure Architecture and Services
- **Exam Domain Weight:** 35–40% (Chapter 3 covers Part 1 of Domain 2)
- **Topics Covered:**
  - Topic 3.1: Physical Infrastructure (Regions, Availability Zones, Region Pairs, and Sovereign Regions)
  - Topic 3.2: Management Infrastructure (Resources, Resource Groups, Subscriptions, and Management Groups)
  - Topic 3.3: Resource Hierarchy, Policy and Access Inheritance, and Azure Resource Manager (ARM)
- **Learning Objectives:**
  - Explain how Azure organizes physical datacenters into Geographies, Regions, Availability Zones, Region Pairs, and Sovereign Regions to deliver global reach, low latency, data residency, and high availability.
  - Distinguish between zonal, zone-redundant, and non-regional Azure services, and evaluate when to use Availability Zones versus Region Pairs.
  - Describe the four-tier Azure management hierarchy—Resources, Resource Groups, Subscriptions, and Management Groups—including structural limits and boundary types.
  - Trace how RBAC permissions, Azure Policies, Resource Locks, and Resource Tags behave across the hierarchy (inheritance vs. non-inheritance).
  - Explain how Azure Resource Manager (ARM) serves as the single control plane for all Azure management interfaces and declarative Infrastructure as Code (IaC) deployments.

---

## Detailed Lectures

### Topic 3.1: Physical Infrastructure (Regions, Availability Zones, Region Pairs, and Sovereign Regions)

When you deploy a virtual machine or create a database in Microsoft Azure, it may feel abstract—like provisioning capacity out of thin air. In reality, every cloud workload runs on physical servers, storage racks, cooling chillers, and fiber-optic cables housed inside massive, hyper-scale datacenters around the world. Microsoft organizes this global physical footprint into logical layers so you can choose **where** your data lives (for compliance and latency) and **how resilient** your workload is against hardware, building, or regional failures.

#### Azure Geographies

An **Azure Geography** is a discrete market—typically containing two or more Azure regions—that preserves data residency and compliance boundaries. Think of a Geography as a legal and geopolitical umbrella, such as **United States**, **Europe**, **Asia Pacific**, **United Kingdom**, **Brazil**, or **Japan**.

Why do Geographies matter? Many industries and governments enforce strict **data residency** laws requiring citizen or financial data to stay within national or regional borders. By deploying within a single Geography (and pairing regions inside that Geography), organizations keep data at rest and in transit within compliant boundaries while still achieving multi-region disaster recovery.

#### Azure Regions

An **Azure Region** is a set of datacenters deployed within a latency-defined perimeter and connected through a dedicated, regional low-latency network. Examples include **East US** (Virginia), **West Europe** (Netherlands), **Southeast Asia** (Singapore), and **UK South** (London).

You can think of a Region like a major metropolitan airport hub: it is not just one isolated runway, but a coordinated complex of facilities serving a specific geographic area. When choosing an Azure Region for a workload, architects typically weigh four factors:

1. **Proximity to users:** Hosting resources closer to end users reduces network round-trip latency.
2. **Data residency and compliance:** Meeting legal obligations to store data in a specific country or jurisdiction.
3. **Service availability:** Not every Azure service or specialized VM size (such as high-end GPU VMs) is available in every region.
4. **Cost:** Pricing for identical resources can vary slightly across regions due to local energy, real estate, and operational costs.

> **Exam Tip:** Most Azure services require you to specify a Region when deploying them. However, a small group of **non-regional services** (such as Microsoft Entra ID, Azure DNS, Azure Traffic Manager, and Azure Front Door) operate globally and do not depend on a single region.

#### Availability Zones (AZs)

Even the best-engineered datacenter can suffer a localized catastrophe—a severed fiber bundle, a flooded basement, a municipal power grid failure, or a cooling plant outage. To protect workloads against datacenter-level failures within a region, Microsoft introduced **Availability Zones (AZs)**.

An **Availability Zone** is one or more **physically separate datacenters** within a single Azure region. Each AZ has **independent power, cooling, and networking** infrastructure. If a hurricane knocks out power to Zone 1 or a fire suppression event takes Zone 2 offline, Zone 3 continues operating undisturbed.

Key architectural facts about Availability Zones:
- Every AZ-enabled Azure region contains a **minimum of three separate Availability Zones**.
- Zones within a region are physically separated enough to avoid single points of failure, yet close enough to be connected by high-speed, private fiber-optic links (typically supporting under 2 milliseconds of round-trip latency) for synchronous replication.
- AZ-enabled services fall into two deployment models:
  - **Zonal services:** You explicitly pin a resource to a specific zone (for example, placing a VM, its managed disk, and a Standard public IP address into Zone 1). If you deploy two VMs—one in Zone 1 and one in Zone 2—behind a load balancer, your application survives a single datacenter outage.
  - **Zone-redundant services:** Azure automatically replicates your data or distributes instances across multiple Availability Zones without requiring you to manage individual zones (for example, **Zone-Redundant Storage [ZRS]**, zone-redundant Azure SQL Database, and zone-redundant Azure Load Balancer).

| Resilience Model | Scope of Protection | How It Works | Example Azure Configuration |
| :--- | :--- | :--- | :--- |
| **Single-Zone / No AZ** | Single rack or host (with Availability Sets) | Protects against single hardware/rack failure inside one datacenter | VM without AZ configuration (99.9% SLA with Premium SSD) |
| **Zonal** | Protects pinned resources only if paired across zones | You manually pin separate resources to Zone 1, Zone 2, or Zone 3 | Web VM-1 in Zone 1 + Web VM-2 in Zone 2 |
| **Zone-Redundant** | Entire datacenter failure within a region | Azure automatically replicates data or spreads compute across 3 AZs | Zone-Redundant Storage (ZRS) or Zone-Redundant Load Balancer |
| **Cross-Region (Region Pair / Geo-Redundant)** | Entire regional disaster (e.g., widespread natural disaster) | Data/workloads replicated asynchronously hundreds of miles away | Geo-Redundant Storage (GRS) replicating East US to West US |

#### Region Pairs

Availability Zones protect against a single datacenter going down, but what if an entire metropolitan area experiences a massive regional disaster, widespread grid collapse, or major fiber cut? That is the role of **Region Pairs**.

In Azure's classic architecture, most Azure regions are paired with another region within the **same Geography**—ideally separated by **at least 300 miles (480 kilometers)** where geography permits (for example, **East US** is paired with **West US**, and **North Europe** is paired with **West Europe**).

> **Exam Tip:** A famous exception to the "same geography" rule is **Brazil South**, whose paired region is **South Central US** (located in a different geography) so that Brazilian customers have a distant disaster recovery target. Additionally, **newer Azure regions** launched with three Availability Zones increasingly rely on built-in multi-AZ zone redundancy rather than a traditional Microsoft-managed region pair; for cross-region disaster recovery in those newer regions, customers configure replication explicitly to another chosen region.

Traditional Region Pairs provide four critical platform benefits:

1. **Physical isolation:** At least 300 miles of separation dramatically lowers the odds that a single natural disaster, civil unrest, or regional utility outage affects both regions simultaneously.
2. **Platform-provided replication:** Services like **Geo-Redundant Storage (GRS)** automatically and asynchronously replicate data from the primary region to its paired secondary region.
3. **Prioritized region recovery:** If a widespread outage impacts both regions in a pair, Microsoft prioritizes restoring **one region in each pair first** so customers can bring critical applications back online faster.
4. **Sequential updates:** Planned Azure platform maintenance and OS/fabric updates are rolled out **one region in a pair at a time** (sequentially), minimizing the chance of an update-related issue impacting both regions at once.

#### Sovereign Regions (Specialized Azure Clouds)

Most commercial organizations use the **Azure Public Cloud**. However, defense agencies, federal governments, and organizations operating in countries with strict national control laws require physically and logically isolated cloud environments called **Sovereign Regions** (also known as national clouds).

- **Azure Government (US):** An isolated cloud instance dedicated exclusively to US federal, state, local, and tribal government agencies and their vetted partners.
  - Includes regions such as **US Gov Virginia**, **US Gov Arizona**, and **US Gov Texas**.
  - Also includes dedicated Department of Defense regions (**US DoD Central** and **US DoD East**) for classified/high-impact defense workloads.
  - Physically isolated from Azure Public Cloud, operated exclusively by screened US citizens, and compliant with strict frameworks like **FedRAMP High**, **ITAR**, and **DoD Impact Levels**.
- **Azure China 21Vianet:** A physically separated instance of Azure located in mainland China (such as **China East** and **China North**).
  - Unlike Azure Public Cloud or Azure Government, **Azure China 21Vianet is NOT operated by Microsoft**. Instead, it is independently operated and transacted by **Shanghai Blue Cloud Technology Co., Ltd.**, a wholly owned subsidiary of **21Vianet**, using technology licensed from Microsoft to comply with Chinese telecommunications and data sovereignty regulations.

| Cloud Environment | Target Customers | Operator | Example Regions |
| :--- | :--- | :--- | :--- |
| **Azure Public Cloud** | Commercial businesses, startups, general public worldwide | Microsoft | East US, West Europe, Southeast Asia, UK South |
| **Azure Government (US)** | US federal/state/local governments and defense contractors | Microsoft (screened US personnel) | US Gov Virginia, US Gov Arizona, US Gov Texas, US DoD Central |
| **Azure China 21Vianet** | Organizations operating in mainland China | 21Vianet (independent local partner) | China East 2, China North 2, China North 3 |

> **Exam Tip:** If an exam question asks who operates **Azure China 21Vianet**, the answer is **21Vianet** (an independent partner), not Microsoft. And if a question asks about **US DoD Central** or **US Gov Virginia**, recognize them immediately as **Azure Government** sovereign regions isolated from the public Azure cloud.

---

### Topic 3.2: Management Infrastructure (Resources, Resource Groups, Subscriptions, and Management Groups)

Having physical datacenters around the globe is only half the story. Once you start deploying hundreds of virtual machines, databases, storage accounts, and networks across multiple teams and environments, you need a logical way to organize, secure, govern, and pay for them.

Think of Azure's management infrastructure like a corporate real estate and accounting system:
- Individual **desks and laptops** are your **Resources**.
- A **locked project room** containing everything needed for one application is a **Resource Group**.
- A **departmental budget and credit card** paying for several project rooms is a **Subscription**.
- The **corporate parent division** enforcing company-wide rules across multiple departments is a **Management Group**.

Azure structures these into a strict **four-tier management hierarchy** (shown below from top to bottom, or bottom to top):

```text
Root Management Group (1 per Microsoft Entra ID tenant)
 └── Management Groups (up to 6 levels deep, excluding Root MG and Subscriptions)
      └── Subscriptions (billing, access control, and quota boundaries)
           └── Resource Groups (logical lifecycle containers; cannot be nested)
                └── Resources (VMs, Storage Accounts, VNets, SQL Databases)
```

Let's examine each tier from bottom to top.

#### Tier 1: Resources

A **Resource** is any manageable item available through Azure. Examples include:
- Virtual Machines (VMs)
- Storage Accounts
- Virtual Networks (VNets)
- Azure SQL Databases
- App Service Plans and Web Apps

Every resource has a unique **Resource ID** (a structured URI identifying its subscription, resource group, resource provider, and resource name) and a **Resource Type** (for example, `Microsoft.Compute/virtualMachines`).

#### Tier 2: Resource Groups (RGs)

A **Resource Group** is a logical container into which Azure resources are deployed and managed together as a single unit—typically grouped by application, workload, or lifecycle (for instance, `rg-ecommerce-prod` or `rg-marketing-dev`).

Resource Groups follow five non-negotiable exam rules:
1. **Mandatory membership:** Every Azure resource must belong to **one and only one** Resource Group. A resource cannot exist outside an RG, nor can it belong to two RGs simultaneously.
2. **No nesting:** Resource Groups **cannot be nested**. You cannot place a Resource Group inside another Resource Group.
3. **Multi-region membership:** Resources inside the same Resource Group **can reside in different Azure regions**. For example, `rg-app-prod` can hold a Web App in East US and a Storage Account in West Europe.
4. **RG region = metadata location only:** When you create a Resource Group, Azure asks you to pick a region. That region **only determines where the Resource Group's metadata is stored** (for compliance and availability). If the RG's metadata region becomes unavailable, you cannot create, update, or delete resources in that RG until the metadata region recovers, even though existing resources running in other regions keep operating.
5. **Unified lifecycle:** Deleting a Resource Group **deletes every resource inside it**. This makes Resource Groups ideal for temporary environments (like a sandbox or CI/CD test suite): delete the RG, and every VM, disk, NIC, and IP address inside it is cleanly removed.

> **Exam Tip:** Remember that resources in **different Resource Groups can still communicate** with each other (for example, a VM in `rg-compute` can connect to a Virtual Network in `rg-network`). Grouping is for **management, access control, and lifecycle**, not network isolation!

#### Tier 3: Subscriptions

An **Azure Subscription** is an agreement with Microsoft to use Azure services, linked to a payment method (such as Credit Card, Enterprise Agreement, or Cloud Solution Provider) and trusted by a single **Microsoft Entra ID** (formerly Azure Active Directory) tenant.

A Subscription serves three critical boundary functions:
1. **Billing boundary:** Azure generates separate usage reports and invoices per subscription. If Finance wants separate bills for Engineering and Sales, give them separate subscriptions.
2. **Access control boundary:** Permissions can be granted at the subscription level, isolating administrative teams from each other's subscriptions.
3. **Service quota/limit boundary:** Azure enforces resource limits (quotas) per subscription—such as maximum virtual CPUs per region, maximum Virtual Networks, or maximum Storage Accounts. If a workload hits a subscription quota, you can either request a quota increase or split workloads across additional subscriptions.

Organizations routinely create multiple subscriptions under one Microsoft Entra tenant—for example, separating **Production**, **Staging**, and **Development/Testing** so a runaway test script cannot exhaust production quotas or inflate production cost reports.

#### Tier 4: Management Groups

What happens when an enterprise grows to 20, 50, or 200 subscriptions? Configuring identical security rules, cost policies, and access permissions individually on 200 subscriptions is error-prone and unsustainable.

**Management Groups** sit **above subscriptions** to provide enterprise-wide governance at scale. You organize subscriptions into hierarchical Management Groups (such as `Production`, `Non-Production`, `Finance-BU`, `HR-BU`), and any governance rule applied to a Management Group automatically flows down to every nested Management Group and Subscription beneath it.

Key architectural constraints for Management Groups:
- **Maximum depth:** A Management Group hierarchy supports **up to 6 levels deep**. Crucially, **this 6-level limit excludes the Root Management Group at the top and Subscriptions at the bottom** (so: Root MG -> Level 1 -> Level 2 -> Level 3 -> Level 4 -> Level 5 -> Level 6 -> Subscription).
- **Single tenant scope:** All Management Groups and Subscriptions in a single hierarchy must belong to the **same Microsoft Entra ID tenant**.
- **Root Management Group:** Every Microsoft Entra tenant automatically has a single top-level **Root Management Group** created the first time Management Groups are enabled.

| Hierarchy Tier | Primary Purpose | Can Be Nested? | Key Boundary / Rule |
| :--- | :--- | :--- | :--- |
| **Management Group** | Group subscriptions for unified governance (RBAC, Policy) | Yes (up to **6 levels deep**, excluding Root MG & Subscriptions) | Single Microsoft Entra ID tenant |
| **Subscription** | Billing, access isolation, and service quotas | No | Billing boundary, access boundary, quota boundary |
| **Resource Group** | Logical container for resource lifecycle & management | **No** (cannot contain another RG) | Every resource belongs to exactly 1 RG; child resources can be in any region; deleting RG deletes all contents |
| **Resource** | Actual cloud service instance (VM, DB, Storage, VNet) | N/A | Must reside in exactly 1 Resource Group |

> **Exam Tip:** Two numbers appear frequently on the AZ-900 exam: Resource Groups allow **0 nesting** (cannot be nested), whereas Management Groups support nesting **up to 6 levels deep** (not counting the Root Management Group or Subscriptions).

---

### Topic 3.3: Resource Hierarchy, Policy and Access Inheritance, and Azure Resource Manager (ARM)

Understanding the four tiers of Azure's management hierarchy is essential because **governance rules flow downward through the tree**, much like water cascading down a multi-tiered fountain. However, not every setting behaves the same way—and confusing what *is* inherited with what *is not* inherited is one of the most common traps on the AZ-900 exam.

#### Top-Down Inheritance (What Flows Down vs. What Does Not)

When you apply controls at a parent scope (Management Group, Subscription, or Resource Group), Azure evaluates inheritance from top to bottom:

1. **Role-Based Access Control (RBAC) — INHERITED:**
   - If you assign the **Reader** role to a user at a **Management Group**, that user can read resources in every Subscription, Resource Group, and Resource under that Management Group.
   - If you assign **Contributor** at a **Resource Group**, the user can create and manage all resources inside that RG, but cannot touch resources in sibling RGs.
   - Because permissions flow downward, Microsoft recommends following the **Principle of Least Privilege**: assign broad roles only as high as necessary, and grant sensitive roles at the lowest practical scope (RG or individual resource).

2. **Azure Policy — INHERITED:**
   - **Azure Policy** enforces organizational standards and compliance rules (for example, *"Only allow deployments in UK South and UK West"*, *"Prohibit public IP addresses on VMs"*, or *"Require an Environment tag on all resources"*).
   - A policy assigned at a **Management Group** or **Subscription** automatically applies to all child Resource Groups and Resources beneath it. You can define specific **exclusions** if a single child RG needs an exemption.

3. **Resource Locks — INHERITED:**
   - **Resource Locks** prevent accidental deletion or modification of critical infrastructure—even by users with Owner or Contributor permissions!
   - Two lock levels exist:
     - **Delete (`CanNotDelete`):** Authorized users can still read and modify the resource (for example, write files to a Storage Account or resize a VM), **but cannot delete it**.
     - **ReadOnly:** Authorized users can read the resource, **but cannot modify or delete it**. (Be careful: placing a `ReadOnly` lock on a Storage Account blocks writing data via the control plane and even listing account keys!)
   - **Locks inherit downward:** Placing a `CanNotDelete` lock on a Resource Group prevents anyone from deleting the RG *and* prevents anyone from deleting any individual VM, database, or storage account inside that RG until the lock is removed.

4. **Resource Tags — NOT INHERITED by Default!**
   - **Resource Tags** are `Name:Value` metadata pairs (such as `CostCenter:4012`, `Owner:PlatformTeam`, or `Environment:Production`) used to organize resources, filter billing/cost allocation reports, and drive automation scripts.
   - **Crucial rule:** Applying a tag to a Subscription or a Resource Group **does NOT automatically pass that tag down to the resources inside it**. Resources must be tagged directly—or you can configure an **Azure Policy** (using the `Modify` or `Append` effect) to automatically copy or enforce tags from a parent RG/Subscription onto child resources.

| Governance Control | Inherited Top-Down? | Purpose | Key Exam Nuance |
| :--- | :--- | :--- | :--- |
| **RBAC Role Assignments** | **Yes** | Controls *who* has access to perform actions on resources | Permissions add up downward; apply least privilege at the lowest needed scope |
| **Azure Policy** | **Yes** | Enforces *what* configurations are allowed or required | Evaluates compliance and blocks non-compliant deployments; supports exclusions |
| **Resource Locks** | **Yes** | Prevents accidental deletion (`CanNotDelete`) or changes (`ReadOnly`) | Even an **Owner** cannot delete a locked resource until the lock is removed |
| **Resource Tags** | **No** (not by default) | Key-value metadata for billing, cost tracking, and organization | Not inherited from RG or Subscription; use **Azure Policy** to inherit/enforce tags |

> **Exam Tip:** If an exam question states: *"You apply the tag `Department:Finance` to Resource Group `RG1`. Will a new VM created in `RG1` automatically receive the `Department:Finance` tag?"*—the answer is **No** (unless an Azure Policy has been explicitly configured to copy/append tags). Tags are **NOT** inherited by default!

> **Exam Tip:** Distinguish between **RBAC** and **Azure Policy**: RBAC focuses on **user actions** (who can create, read, or delete a VM), whereas Azure Policy focuses on **resource properties and standards** (which VM SKUs or regions are permitted, even for an Owner).

#### Moving Resources Across Resource Groups and Subscriptions

As organizations reorganize or graduate projects from prototyping to production, you may need to move resources between Resource Groups or even between Subscriptions (within the same Microsoft Entra ID tenant):
- When you move a resource to a new Resource Group or Subscription, **it stops inheriting the old parent's RBAC, Policies, and Locks** and immediately **begins inheriting the new parent's RBAC, Policies, and Locks**.
- **Resource-level RBAC** and tags attached directly to the resource move with it, while parent-level permissions do not.
- During a move operation, both the source and destination Resource Groups are temporarily locked against control-plane changes until the move finishes (though running workloads generally continue operating). Note that a few specialized resource types cannot be moved after creation.

#### Azure Resource Manager (ARM)

How does Azure actually process a command when you click "Create VM" in the web browser, run `az vm create` in a terminal, or trigger an automated pipeline? Every single management action flows through **Azure Resource Manager (ARM)**.

**Azure Resource Manager (ARM)** is the **unified deployment and management service (control plane)** for Azure. Think of ARM as the central air-traffic control tower at an airport: whether a request arrives from a pilot on radio, a ground crew tablet, or an automated scheduling computer, every request must pass through the same control tower to be verified and cleared before touching the runway.

Regardless of which client tool you use—**Azure Portal**, **Azure CLI**, **Azure PowerShell**, **REST APIs**, or **Azure SDKs**—all requests follow the exact same ARM pipeline:

1. **Authenticate:** ARM verifies the caller's identity with **Microsoft Entra ID**.
2. **Authorize & Govern:** ARM checks **RBAC** permissions, evaluates **Azure Policy** rules, and verifies **Resource Locks**.
3. **Route to Resource Provider:** Once validated, ARM forwards the request to the appropriate Azure **Resource Provider** (such as `Microsoft.Compute` for VMs or `Microsoft.Storage` for Storage Accounts) to execute the change.

Because every tool talks to the same ARM engine, you get **consistent results, auditing, and security enforcement** no matter which interface you choose.

ARM also unlocks **Infrastructure as Code (IaC)** through declarative templates:
- **ARM Templates (JSON):** Declarative JavaScript Object Notation files that define *what* infrastructure you want (VMs, VNets, Storage Accounts, dependencies, and tags) rather than *how* to step-by-step script it.
- **Bicep:** A modern, human-friendly domain-specific language that provides cleaner syntax than raw JSON and compiles directly into standard ARM JSON templates behind the scenes.
- **Idempotency:** You can run the same ARM or Bicep template repeatedly against a Resource Group; ARM compares the desired state in the template against existing resources and only creates or updates what is needed, producing the exact same end state every time.

---

## Chapter 3 Summary: High-Yield Cheat Sheet

- **Physical Infrastructure (3.1):**
  - **Geographies:** Discrete compliance/data-residency markets containing two or more regions (e.g., United States, Europe).
  - **Regions:** Datacenters within a latency-defined perimeter linked by low-latency networks. Chosen for proximity, compliance, service availability, and cost.
  - **Availability Zones (AZs):** Physically separate datacenters inside an AZ-enabled region (**minimum 3 AZs**) with **independent power, cooling, and networking**. Protects against datacenter-level failure.
  - **Zonal vs. Zone-Redundant:** Zonal pins a resource to a specific AZ; Zone-Redundant automatically distributes/replicates across multiple AZs (e.g., ZRS).
  - **Region Pairs:** Two regions in the **same geography** (except Brazil South -> South Central US), **>= 300 miles apart**, offering sequential updates, prioritized recovery, and platform replication (e.g., GRS). Newer multi-AZ regions increasingly rely on zone redundancy rather than traditional pairs.
  - **Sovereign Regions:** **Azure Government** (`US Gov Virginia/Arizona/Texas`, `US DoD Central/East`—operated by screened US personnel) and **Azure China 21Vianet** (operated independently by **21Vianet**, not Microsoft).

- **Management Infrastructure (3.2):**
  - **4-Tier Hierarchy (top to bottom):** Root MG -> Management Groups -> Subscriptions -> Resource Groups -> Resources.
  - **Resources:** Individual manageable items (VMs, Storage Accounts, VNets, SQL DBs).
  - **Resource Groups (RGs):** Every resource belongs to **exactly 1 RG**; **RGs cannot be nested**; resources in an RG **can reside in different regions**; RG region only stores **RG metadata**; deleting an RG **deletes all resources inside it**.
  - **Subscriptions:** **Billing boundary**, **access control boundary**, and **service quota/limit boundary**. One Entra tenant can hold multiple subscriptions (e.g., Dev/Test/Prod).
  - **Management Groups:** Govern multiple subscriptions; support nesting **up to 6 levels deep** (excluding Root MG and Subscriptions); scoped to a **single Microsoft Entra ID tenant**.

- **Inheritance & ARM (3.3):**
  - **Inherited top-down:** **RBAC roles**, **Azure Policies**, and **Resource Locks** (`CanNotDelete`, `ReadOnly`).
  - **NOT inherited by default:** **Resource Tags** (`Name:Value` pairs for cost/organization). Use **Azure Policy** to propagate/enforce tags.
  - **Resource Locks override Owners:** An Owner still cannot delete a `CanNotDelete`-locked resource until the lock is removed.
  - **Azure Resource Manager (ARM):** Single unified management/control plane handling authentication, RBAC, Policy, Locks, and routing for Portal, CLI, PowerShell, REST, and SDKs; supports declarative IaC via **ARM templates (JSON)** and **Bicep**.

---

## Topic-by-Topic Q&A (Active Recall)

### Topic 3.1 Q&A

**Q3.1.1:** How do Availability Zones protect an application differently than Region Pairs, and when do you need both?

<details><summary>Show Answer</summary>

**Availability Zones (AZs)** protect against **single-datacenter failures** within a single Azure region (such as a power grid outage, cooling failure, or fire in one building) by separating workloads across physically independent datacenters (**minimum 3 AZs**) connected by low-latency fiber. **Region Pairs** protect against **broad regional disasters** (such as hurricanes, earthquakes, or widespread utility outages affecting an entire metropolitan area) by replicating workloads or data to a paired region typically **at least 300 miles away** within the same geography. Mission-critical applications often combine both: AZs provide high availability with near-zero latency during normal operations, while cross-region replication provides disaster recovery if an entire region fails.

</details>

**Q3.1.2:** What is the difference between a zonal service and a zone-redundant service in Azure?

<details><summary>Show Answer</summary>

With a **zonal service**, you explicitly pin an individual resource to a specific Availability Zone (for example, deploying VM-1 into Zone 1 and VM-2 into Zone 2); you are responsible for deploying across multiple zones and placing a load balancer in front of them to achieve resilience. With a **zone-redundant service** (such as Zone-Redundant Storage [ZRS] or a zone-redundant Azure SQL Database), the Azure platform automatically replicates your data or distributes service instances across multiple Availability Zones behind the scenes without requiring you to manage zone pinning manually.

</details>

**Q3.1.3:** What are the four main platform benefits of traditional Azure Region Pairs, and what exception exists for newer multi-AZ regions?

<details><summary>Show Answer</summary>

The four platform benefits of traditional Region Pairs are:
1. **Physical isolation:** At least 300 miles of separation between paired regions reduces the chance of simultaneous regional disasters.
2. **Platform-provided replication:** Services like Geo-Redundant Storage (GRS) automatically replicate data asynchronously to the paired region.
3. **Prioritized region recovery:** During a widespread outage affecting both regions, Microsoft prioritizes bringing one region in each pair back online first.
4. **Sequential updates:** Planned Azure platform maintenance is rolled out one paired region at a time to reduce update-induced downtime.

As a modern architectural note, newer Azure regions built with three Availability Zones rely primarily on intra-region multi-AZ redundancy and may not have a traditional Microsoft-managed region pair; customers configure cross-region disaster recovery explicitly to another region when needed.

</details>

**Q3.1.4:** How does Azure China 21Vianet differ operationally from Azure Government (US)?

<details><summary>Show Answer</summary>

**Azure Government (US)** (including `US Gov Virginia`, `US Gov Arizona`, `US Gov Texas`, and `US DoD Central/East`) is an isolated sovereign cloud **operated by Microsoft** using screened US personnel to meet US federal and defense compliance standards (such as FedRAMP High and DoD Impact Levels). By contrast, **Azure China 21Vianet** is a physically separated instance in mainland China **independently operated and transacted by 21Vianet** (via its subsidiary Shanghai Blue Cloud Technology Co., Ltd.), not by Microsoft directly, in order to comply with Chinese telecommunications and data laws.

</details>

---

### Topic 3.2 Q&A

**Q3.2.1:** Can a Resource Group contain resources deployed in different Azure regions, and what does the region selected for the Resource Group itself actually control?

<details><summary>Show Answer</summary>

**Yes.** A Resource Group can contain resources located in completely different Azure regions (for example, an App Service in West Europe and a Storage Account in East US inside the same RG). The region you choose when creating the Resource Group **only specifies where the Resource Group's metadata is stored**. If that metadata region experiences an outage, running resources in other regions keep functioning, though you cannot manage (create, update, or delete) the Resource Group's metadata until the metadata region recovers.

</details>

**Q3.2.2:** Why would an organization create multiple Azure Subscriptions under a single Microsoft Entra ID tenant instead of putting everything into one subscription?

<details><summary>Show Answer</summary>

Subscriptions act as three distinct boundaries: a **billing boundary**, an **access control boundary**, and a **service quota/limit boundary**. Using multiple subscriptions under one Microsoft Entra tenant allows an organization to generate separate invoices or chargeback reports per department or environment (e.g., Production vs. Dev/Test), cleanly isolate administrative permissions between teams, and prevent non-production experiments from hitting subscription-wide resource quotas (such as maximum vCPUs or Virtual Networks) shared with production workloads.

</details>

**Q3.2.3:** Compare the nesting rules of Resource Groups and Management Groups.

<details><summary>Show Answer</summary>

**Resource Groups cannot be nested**—you can never place one Resource Group inside another Resource Group, and every Azure resource must belong to exactly one Resource Group. Conversely, **Management Groups can be nested up to 6 levels deep**, excluding the top-level **Root Management Group** and the **Subscriptions** at the bottom, all within a single Microsoft Entra ID tenant.

</details>

**Q3.2.4:** If you delete a Resource Group, what happens to the resources inside it, and can resources in two different Resource Groups still communicate with each other?

<details><summary>Show Answer</summary>

Deleting a Resource Group **permanently deletes every resource contained inside that Resource Group**, making RGs powerful lifecycle containers for ephemeral or grouped workloads. However, Resource Groups are purely logical management boundaries—not network boundaries—so **resources in different Resource Groups can communicate normally** (for example, a Virtual Machine in `RG-Compute` can attach to a Virtual Network in `RG-Networking`).

</details>

---

### Topic 3.3 Q&A

**Q3.3.1:** Why does applying a Resource Tag to a Resource Group not automatically tag the VMs inside that Resource Group, and how can an administrator solve this?

<details><summary>Show Answer</summary>

Unlike RBAC permissions, Azure Policies, and Resource Locks, **Resource Tags are NOT inherited from parent Management Groups, Subscriptions, or Resource Groups by default**. Any tag applied to an RG stays only on the RG itself. To enforce or propagate tags onto child resources automatically, an administrator uses **Azure Policy** (for example, a built-in policy with a `Modify` or `Append` effect that inherits a tag from the Resource Group whenever a resource is created or remediated).

</details>

**Q3.3.2:** If a user holds the **Owner** role on a Subscription, can they delete a Storage Account inside a Resource Group that has a `CanNotDelete` lock applied? Why or why not?

<details><summary>Show Answer</summary>

**No.** Resource Locks override RBAC permissions—even for users with the **Owner** role. Because locks inherit downward from the Resource Group to all child resources, any attempt to delete the Storage Account is blocked by Azure Resource Manager until an authorized user explicitly **removes the `CanNotDelete` lock** first.

</details>

**Q3.3.3:** What happens to RBAC permissions, Resource Locks, and Azure Policies when you move a Virtual Machine from `RG-Dev` in `Sub-Dev` to `RG-Prod` in `Sub-Prod`?

<details><summary>Show Answer</summary>

When the VM moves across Resource Groups and Subscriptions, **inherited governance changes dynamically**: it stops inheriting the RBAC role assignments, Azure Policies, and Resource Locks from `Sub-Dev` and `RG-Dev`, and immediately **begins inheriting the RBAC roles, Policies, and Locks applied to `Sub-Prod` and `RG-Prod`**. (Direct tags and permissions attached specifically to the VM resource itself travel with the VM, assuming the destination complies with target policies.)

</details>

**Q3.3.4:** Why does using Azure CLI, Azure PowerShell, and the Azure Portal enforce the exact same RBAC permissions and Azure Policies?

<details><summary>Show Answer</summary>

Because all Azure management clients—the **Azure Portal, Azure CLI, Azure PowerShell, REST APIs, and SDKs**—communicate with the exact same unified control plane: **Azure Resource Manager (ARM)**. Every incoming request passes through ARM, which authenticates the caller via Microsoft Entra ID, evaluates RBAC roles, Azure Policies, and Resource Locks, and only then routes the request to the underlying Resource Provider.

</details>

---

## Topic Practice Tests (Exam-Style)

### Topic 3.1 Practice Test

**Question 3.1.1 (Single Choice)**
Your company needs to deploy a mission-critical web application in the **East US** Azure region. The architecture must guarantee that the application stays online even if an entire datacenter building loses power and cooling due to a localized equipment failure, while keeping network latency between application tiers under 2 milliseconds. Which Azure feature should you use?

- A. Region Pairs
- B. Availability Zones
- C. Sovereign Regions
- D. Azure Geographies

**Question 3.1.2 (Single Choice)**
A multinational defense contractor is building a system that must process sensitive workload data exclusively for the United States Department of Defense in an environment physically isolated from the Azure Public Cloud and operated by screened US citizens. Which Azure region should the contractor target?

- A. East US 2
- B. West US
- C. US DoD Central
- D. China North 3

**Question 3.1.3 (Multi-Select — Choose two)**
Which two statements accurately describe **Azure Region Pairs**?

- A. Paired regions are located within the same Azure Availability Zone.
- B. Planned Azure platform updates are rolled out sequentially—one paired region at a time—to minimize downtime.
- C. Paired regions are typically separated by at least 300 miles within the same Geography.
- D. Every Azure Region Pair requires customers to manually deploy physical fiber links between the two regions.
- E. If one region in a pair fails, Azure automatically deletes the secondary region to conserve capacity.

**Question 3.1.4 (Yes/No Scenario)**
You are planning a global Azure deployment and reviewing Microsoft's physical infrastructure guarantees. Evaluate each statement below.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Every Azure region that supports Availability Zones has a minimum of three physically separate Availability Zones. | ☐ | ☐ |
| 2. Azure China 21Vianet is operated directly by Microsoft engineers from Redmond to guarantee global consistency. | ☐ | ☐ |
| 3. Zone-Redundant Storage (ZRS) automatically replicates your data across multiple Availability Zones within a single Azure region. | ☐ | ☐ |

**Question 3.1.5 (Single Choice)**
An architect needs to deploy a globally distributed DNS service and identity directory that do not depend on selecting a single specific Azure region. Which type of Azure services should the architect use?

- A. Zonal services
- B. Non-regional services
- C. Sovereign services
- D. Paired-region services

---

### Topic 3.2 Practice Test

**Question 3.2.1 (Single Choice)**
An enterprise has 45 Azure Subscriptions across Finance, Engineering, and Marketing. Management wants to apply unified compliance policies and role assignments across all 45 subscriptions without configuring each subscription individually. All subscriptions trust the same Microsoft Entra ID tenant. Which Azure architectural component should they use?

- A. Resource Groups
- B. Availability Sets
- C. Management Groups
- D. Virtual Networks

**Question 3.2.2 (Single Choice)**
You create a Resource Group named `rg-analytics` and select **West Europe** as its location. You then deploy an Azure SQL Database in **North Europe** and a Storage Account in **East US** inside `rg-analytics`. Later, the **West Europe** region experiences a total control-plane outage. What is the impact on your resources?

- A. Both the SQL Database in North Europe and the Storage Account in East US immediately shut down.
- B. You cannot create, update, or delete resources in `rg-analytics` while West Europe is down, because the Resource Group metadata is stored in West Europe, even though the existing resources in North Europe and East US continue running.
- C. Azure automatically deletes `rg-analytics` and moves the SQL Database and Storage Account into the Default Resource Group.
- D. Only the Storage Account in East US stops working because it is outside Europe.

**Question 3.2.3 (Multi-Select — Choose two)**
Which two functions does an **Azure Subscription** serve as a boundary for?

- A. Physical datacenter cooling and power isolation
- B. Billing and invoice generation
- C. Service quotas and resource limits
- D. Preventing Virtual Machines in one Resource Group from communicating with Virtual Networks in another
- E. Nesting Resource Groups inside one another

**Question 3.2.4 (Yes/No Scenario)**
A junior cloud administrator is designing the resource organization for a new application. Evaluate each statement below.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. You can nest a child Resource Group inside a parent Resource Group to mirror your application tiers. | ☐ | ☐ |
| 2. A Management Group hierarchy can be nested up to 6 levels deep, excluding the Root Management Group and Subscriptions. | ☐ | ☐ |
| 3. Deleting a Resource Group deletes all Azure resources contained within that Resource Group. | ☐ | ☐ |

**Question 3.2.5 (Single Choice)**
A developer attempts to assign a newly created Azure Virtual Machine to two different Resource Groups simultaneously—`rg-compute` and `rg-billing`—so both teams can track it. Why does Azure reject this configuration?

- A. Virtual Machines cannot be placed inside Resource Groups.
- B. Every Azure resource can belong to only one Resource Group at a time.
- C. Resource Groups can only hold Storage Accounts and Virtual Networks.
- D. A subscription is limited to a single Resource Group.

---

### Topic 3.3 Practice Test

**Question 3.3.1 (Single Choice)**
You apply the Resource Tag `CostCenter:IT-100` to a Resource Group named `rg-shared-services`. Afterward, you deploy a new Storage Account and a new Virtual Machine inside `rg-shared-services` without specifying any tags during deployment. Which resources currently have the `CostCenter:IT-100` tag attached?

- A. `rg-shared-services`, the Storage Account, and the Virtual Machine
- B. Only `rg-shared-services`
- C. Only the Virtual Machine
- D. Neither `rg-shared-services` nor the child resources, because tags cannot be applied to Resource Groups

**Question 3.3.2 (Single Choice)**
A production Resource Group named `rg-core-network` has a **Delete (`CanNotDelete`)** lock applied at the Resource Group level. A user who holds the **Owner** RBAC role at the Subscription level attempts to delete a Virtual Network inside `rg-core-network`. What happens?

- A. The Virtual Network is deleted because the Owner role overrides Resource Locks.
- B. The deletion is blocked; the user must first remove the Delete lock before deleting the Virtual Network.
- C. The Virtual Network is moved to a staging Resource Group and deleted after 24 hours.
- D. Only the Resource Group metadata is deleted, leaving the Virtual Network orphaned.

**Question 3.3.3 (Multi-Select — Choose two)**
Which two statements accurately describe **Azure Resource Manager (ARM)**?

- A. ARM serves as the single unified deployment and management control plane for Azure Portal, Azure CLI, Azure PowerShell, REST APIs, and SDKs.
- B. ARM bypasses Microsoft Entra ID authentication when requests come from Azure PowerShell.
- C. ARM supports declarative Infrastructure as Code (IaC) deployments using ARM JSON templates and Bicep files.
- D. ARM only manages Virtual Machines and does not handle Storage Accounts or Databases.
- E. ARM automatically replicates all Resource Groups across at least three Sovereign Regions.

**Question 3.3.4 (Yes/No Scenario)**
You are configuring governance across a Management Group hierarchy containing multiple Subscriptions and Resource Groups. Evaluate each statement below.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. RBAC role assignments granted at a Management Group automatically inherit down to child Subscriptions, Resource Groups, and Resources. | ☐ | ☐ |
| 2. Azure Policy assignments applied at a Subscription level apply to Resource Groups inside that Subscription. | ☐ | ☐ |
| 3. Resource Tags applied at a Subscription automatically inherit down to every Virtual Machine inside that Subscription without needing Azure Policy. | ☐ | ☐ |

**Question 3.3.5 (Single Choice)**
You move an Azure SQL Database from `rg-sandbox` (which has no Resource Locks and assigns `Contributor` to all developers) to `rg-production` (which has a `CanNotDelete` lock and restricts `Contributor` access to senior DBAs). What happens to governance on the database immediately after the move completes?

- A. It retains the `Contributor` permissions from `rg-sandbox` forever and ignores the lock on `rg-production`.
- B. It stops inheriting governance from `rg-sandbox` and immediately inherits the `CanNotDelete` lock and senior-DBA RBAC permissions from `rg-production`.
- C. Both `rg-sandbox` and `rg-production` governance rules merge together permanently on the database.
- D. Moving a resource across Resource Groups automatically deletes its data and resets all configuration settings.

---

## Answer Key and Detailed Explanations

### Topic 3.1 Answer Key

**Question 3.1.1 — Correct Answer: B**
- **B is correct:** **Availability Zones (AZs)** are physically separate datacenters within a single Azure region (East US supports AZs), each with independent power, cooling, and networking, connected by low-latency fiber (< 2 ms). Deploying across AZs protects against an entire datacenter outage while maintaining ultra-low latency.
- **A is incorrect:** Region Pairs connect regions typically >= 300 miles apart, which introduces higher network latency and is designed for regional disaster recovery rather than sub-2 ms intra-region high availability.
- **C is incorrect:** Sovereign Regions (like Azure Government or Azure China 21Vianet) are isolated clouds for regulatory/government compliance, not an intra-region datacenter resilience mechanism.
- **D is incorrect:** Azure Geographies are compliance/data-residency market boundaries, not a datacenter-level high-availability feature.

**Question 3.1.2 — Correct Answer: C**
- **C is correct:** **US DoD Central** is part of **Azure Government**, specifically dedicated to United States Department of Defense workloads, physically isolated from Azure Public Cloud and operated by screened US citizens.
- **A is incorrect:** East US 2 is an Azure Public Cloud region.
- **B is incorrect:** West US is an Azure Public Cloud region.
- **D is incorrect:** China North 3 is part of Azure China 21Vianet, operated independently in mainland China by 21Vianet.

**Question 3.1.3 — Correct Answers: B, C**
- **B is correct:** Microsoft rolls out planned Azure platform updates sequentially—one region in a pair at a time—to minimize the risk of simultaneous downtime.
- **C is correct:** Traditional Region Pairs consist of two regions in the same Geography, typically separated by at least 300 miles (480 km) to protect against wide-area disasters.
- **A is incorrect:** Availability Zones exist *inside* a single region; Region Pairs link *two separate regions* hundreds of miles apart.
- **D is incorrect:** Microsoft manages the underlying inter-region network connectivity for Region Pairs; customers do not lay physical fiber.
- **E is incorrect:** Region Pairs exist to provide disaster recovery and prioritized restoration—never to delete secondary regions.

**Question 3.1.4 — Correct Answers: 1. Yes | 2. No | 3. Yes**
- **Statement 1 — Yes:** Every AZ-enabled Azure region contains a minimum of three physically separate Availability Zones with independent power, cooling, and networking.
- **Statement 2 — No:** Azure China 21Vianet is independently operated and transacted by **21Vianet** (via Shanghai Blue Cloud Technology Co., Ltd.) in China, not directly by Microsoft.
- **Statement 3 — Yes:** Zone-Redundant Storage (ZRS) is a zone-redundant service that automatically replicates data synchronously across multiple Availability Zones within a region.

**Question 3.1.5 — Correct Answer: B**
- **B is correct:** **Non-regional services** (such as Azure DNS, Microsoft Entra ID, Azure Traffic Manager, and Azure Front Door) operate globally and are not tied to a single specific Azure region.
- **A is incorrect:** Zonal services are pinned to a specific Availability Zone inside a single region.
- **C is incorrect:** Sovereign services refer to isolated national cloud environments (like Azure Government), not global region-independent services.
- **D is incorrect:** Paired-region services rely on specific regional deployments and their paired disaster-recovery region.

---

### Topic 3.2 Answer Key

**Question 3.2.1 — Correct Answer: C**
- **C is correct:** **Management Groups** sit above Subscriptions in the Azure hierarchy and let organizations apply RBAC, Azure Policies, and governance conditions once across dozens or hundreds of subscriptions within a single Microsoft Entra ID tenant.
- **A is incorrect:** Resource Groups live *inside* a single Subscription and cannot span or govern multiple subscriptions.
- **B is incorrect:** Availability Sets are compute-level fault/update domain groupings for VMs inside a single Resource Group, not an enterprise subscription governance layer.
- **D is incorrect:** Virtual Networks provide network connectivity and isolation, not subscription-level policy and RBAC management.

**Question 3.2.2 — Correct Answer: B**
- **B is correct:** A Resource Group's location only determines where the **Resource Group's metadata** is stored. Existing resources deployed in healthy regions (North Europe and East US) continue running normally, but management operations (create, update, delete) on `rg-analytics` are unavailable until West Europe recovers.
- **A is incorrect:** Resources in healthy regions do not shut down simply because the RG's metadata region is experiencing an outage.
- **C is incorrect:** Azure never automatically deletes a Resource Group or moves resources into a default RG during an outage.
- **D is incorrect:** Neither North Europe nor East US resources stop running due to West Europe's metadata outage.

**Question 3.2.3 — Correct Answers: B, C**
- **B is correct:** Subscriptions act as a **billing boundary** (separate usage reports and invoices per subscription).
- **C is correct:** Subscriptions act as a **service quota/limit boundary** (resource limits like vCPU or VNet quotas are tracked per subscription).
- **A is incorrect:** Physical power and cooling isolation is provided by **Availability Zones**, not Subscriptions.
- **D is incorrect:** Resources in different Resource Groups can communicate normally; RGs and Subscriptions are management/billing boundaries, not network firewalls.
- **E is incorrect:** Resource Groups can never be nested under any circumstance.

**Question 3.2.4 — Correct Answers: 1. No | 2. Yes | 3. Yes**
- **Statement 1 — No:** Resource Groups **cannot be nested**; you cannot place a Resource Group inside another Resource Group.
- **Statement 2 — Yes:** Management Groups support nesting up to **6 levels deep**, excluding the Root Management Group at the top and Subscriptions at the bottom.
- **Statement 3 — Yes:** Deleting a Resource Group deletes every resource inside it, making RGs unified lifecycle containers.

**Question 3.2.5 — Correct Answer: B**
- **B is correct:** Every Azure resource must belong to **one and only one** Resource Group at a time. (To track billing across teams, use Resource Tags instead of attempting dual RG membership.)
- **A is incorrect:** All Azure resources, including Virtual Machines, *must* be placed inside a Resource Group.
- **C is incorrect:** Resource Groups can hold any Azure resource type (VMs, SQL DBs, App Services, VNets, Storage Accounts, etc.).
- **D is incorrect:** A single Subscription can contain many Resource Groups (up to subscription limits, e.g., 980 per subscription).

---

### Topic 3.3 Answer Key

**Question 3.3.1 — Correct Answer: B**
- **B is correct:** **Resource Tags are NOT inherited** from parent Resource Groups or Subscriptions by default. Only `rg-shared-services` has the `CostCenter:IT-100` tag unless you explicitly tag the child resources or configure an Azure Policy to propagate tags.
- **A is incorrect:** Child resources do not automatically inherit tags from their Resource Group.
- **C is incorrect:** Neither child resource inherits the tag automatically, and `rg-shared-services` itself does retain the tag applied to it.
- **D is incorrect:** Resource Tags *can* be applied directly to Resource Groups (and Subscriptions and Resources); they simply do not cascade downward automatically.

**Question 3.3.2 — Correct Answer: B**
- **B is correct:** Resource Locks inherit downward from the Resource Group to all child resources and override RBAC permissions—even for an **Owner**. The deletion is blocked until an authorized administrator removes the `CanNotDelete` lock.
- **A is incorrect:** RBAC roles (including Owner) cannot bypass an active Resource Lock without first removing the lock.
- **C is incorrect:** Azure does not stage locked resources for delayed deletion.
- **D is incorrect:** A locked Resource Group prevents deleting both the RG and any child resources inside it; Azure does not leave orphaned resources behind.

**Question 3.3.3 — Correct Answers: A, C**
- **A is correct:** ARM is the single unified control plane for all Azure management interfaces (Portal, CLI, PowerShell, REST API, SDKs), ensuring consistent authentication, authorization, and policy enforcement.
- **C is correct:** ARM enables declarative Infrastructure as Code (IaC) deployments via **ARM templates (JSON)** and **Bicep**.
- **B is incorrect:** Every request through ARM—including PowerShell and CLI—must authenticate via Microsoft Entra ID and pass RBAC/Policy checks.
- **D is incorrect:** ARM manages *all* Azure resource types across compute, storage, networking, databases, and more via Resource Providers.
- **E is incorrect:** ARM does not automatically replicate Resource Groups across Sovereign Regions; Sovereign Regions are physically isolated clouds.

**Question 3.3.4 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **Statement 1 — Yes:** RBAC role assignments flow top-down through Management Groups -> Subscriptions -> Resource Groups -> Resources.
- **Statement 2 — Yes:** Azure Policies assigned at a Subscription (or Management Group) inherit downward to child Resource Groups and Resources.
- **Statement 3 — No:** Resource Tags do **not** inherit automatically from Subscriptions or Resource Groups; Azure Policy (e.g., `Modify`/`Append`) is required to enforce or inherit tags automatically.

**Question 3.3.5 — Correct Answer: B**
- **B is correct:** Moving a resource to a new Resource Group replaces its inherited parent governance: it loses the old parent's inherited RBAC roles and locks (`rg-sandbox`) and immediately inherits the RBAC roles and `CanNotDelete` lock of the new parent (`rg-production`).
- **A is incorrect:** Parent-level RBAC roles from `rg-sandbox` do not follow the resource after it leaves `rg-sandbox`, and the lock on `rg-production` immediately protects it.
- **C is incorrect:** Governance from the old parent RG is replaced by the new parent RG, not permanently merged.
- **D is incorrect:** Moving a resource between Resource Groups preserves the resource's data and resource-level configuration; it does not wipe the database.

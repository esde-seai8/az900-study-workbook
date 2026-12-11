# Chapter 7: Azure Cost Management

- **Exam Domain:** Domain 3 — Describe Azure Management and Governance
- **Exam Domain Weight:** 30–35% (Chapter 7 covers Part 1 of Domain 3)
- **Topics Covered:**
  - Topic 7.1: Factors Affecting Azure Costs and Optimization Levers
  - Topic 7.2: Cost Estimation Tools (Azure Pricing Calculator vs. TCO Calculator)
  - Topic 7.3: Cost Monitoring and Control (Microsoft Cost Management, Budgets, Cost Alerts, and Resource Tags)
- **Learning Objectives:**
  - Identify the primary technical and billing factors that influence Azure costs, including resource types, metered consumption, region pricing differences, network ingress/egress data transfers, and support plans.
  - Select the appropriate Azure cost optimization lever—Azure Reservations, Azure Savings Plans for Compute, Azure Hybrid Benefit, Azure Spot Virtual Machines, or Dev/Test pricing—for a given workload profile.
  - Distinguish between the Azure Pricing Calculator (for estimating future cloud spend) and the Total Cost of Ownership (TCO) Calculator (for comparing on-premises infrastructure costs against migrating to Azure).
  - Use Microsoft Cost Management, Budgets, and the three types of Cost Alerts (Budget, Credit, and Department spending quota) to monitor and control cloud expenditures.
  - Apply Resource Tags (`Name:Value` pairs) for cost allocation, showback, and chargeback, while avoiding the tag-inheritance trap by enforcing tag governance through Azure Policy.

---

## Detailed Lectures

### Topic 7.1: Factors Affecting Azure Costs and Optimization Levers

In traditional on-premises IT, spending follows a **Capital Expenditure (CapEx)** model: you write a large check upfront to buy physical servers, SAN arrays, and cooling units, and your monthly infrastructure bill stays relatively flat whether those servers run at 5% utilization or 95%. When organizations move to Microsoft Azure, they transition to an **Operational Expenditure (OpEx)** consumption-based model—much like a household utility bill for electricity or water. Every compute second, gigabyte stored, and gigabyte transmitted outside the datacenter contributes directly to your monthly invoice.

To architect cost-efficient cloud solutions and score full marks on Domain 3 of the AZ-900 exam, you must master two sides of the financial coin: **what drives Azure costs upward** (Cost Factors) and **what mechanisms push Azure costs downward** (Optimization Levers).

#### Part 1: Factors Affecting Azure Costs

Every resource meter in Azure is shaped by five primary cost factors:

1. **Resource Type, SKU, and Service Tier**
   Each Azure service is sold across multiple SKUs, sizes, and service tiers designed for different performance and SLA requirements.
   - **Compute:** A general-purpose `D2s v5` Virtual Machine (2 vCPUs, 8 GiB RAM) costs dramatically less per hour than a memory-optimized `E64s v5` (64 vCPUs, 512 GiB RAM) or a GPU-accelerated `NC`-series VM.
   - **Storage:** Choosing **Premium SSD** or **Ultra Disk** managed disks costs far more per GB than **Standard HDD**, and storing blobs in the **Hot** access tier carries a higher per-GB storage price than **Cool**, **Cold**, or **Archive** tiers (though colder tiers charge higher per-GB retrieval and early-deletion fees).
   - **Managed PaaS Services:** An **Azure App Service** running on the **Free (F1)** tier costs USD 0, whereas the **Premium v3 (P3v3)** or **Isolated v2** tier provides dedicated compute, VNet integration, and higher scale at a correspondingly higher rate. Similarly, **Azure SQL Database** costs vary sharply between Basic/Standard DTU tiers and Business Critical vCore tiers, or between **LRS** (3 local copies) and **GRS** (6 geo-replicated copies) storage redundancy.

2. **Metered Consumption and Usage Duration**
   Azure bills resources based on granular usage meters—often down to the second or minute for compute, per GB/month for storage, and per million operations for serverless functions or storage transactions.
   - **Running vs. Stopped vs. Stopped (Deallocated) VMs:** This is a classic operational trap. If an administrator signs into Windows or Linux inside an Azure VM and clicks **Shut down**, the VM enters the **Stopped** state—meaning the physical CPU and RAM on the Azure host remain reserved for that VM, and **you continue paying compute charges**. Only when you stop the VM from the Azure Portal, Azure CLI (`az vm deallocate`), or PowerShell (`Stop-AzVM`) does it enter **Stopped (Deallocated)**, releasing the underlying compute hardware and halting compute billing. However, even while deallocated, you still pay for attached **Managed Disks** and any reserved **static Public IP addresses**.
   - **Transaction and Consumption Meters:** Services like Azure Functions (billed per execution and GB-seconds), Azure Storage (billed per 10,000 read/write/list transactions), and Azure Cosmos DB (billed per Request Unit per second, RU/s) scale up and down strictly with usage volume.

3. **Azure Region (Location)**
   Azure operates more than 60 regions globally, and **the exact same resource SKU can have noticeably different prices depending on the region** where it is deployed. Why? Regional operating costs vary significantly due to local electricity rates, land and real estate costs, datacenter cooling requirements, local taxes, and telecommunications infrastructure. For example, deploying a fleet of `D4s v5` VMs in **East US** is typically less expensive than deploying the identical VMs in **Brazil South** or **Switzerland North**. If latency and data-residency regulations allow, choosing a lower-cost region can yield immediate savings without changing a single line of architecture.

4. **Network Bandwidth (Inbound vs. Outbound Data Transfer)**
   Understanding how Azure charges for network traffic is one of the highest-yield topics on the AZ-900 exam. Network bandwidth pricing splits traffic into two directions:
   - **Ingress (Inbound Data Transfer):** Data flowing **into** Azure datacenters from the internet (for example, uploading 10 TB of backup files from an on-premises server into Azure Blob Storage) is **generally FREE** across all Azure regions. Microsoft wants you to bring your data into Azure without friction.
   - **Egress (Outbound Data Transfer):** Data flowing **out** of Azure datacenters to the public internet (for example, users streaming video from Azure Storage, or downloading backups back to an on-premises datacenter) is **billed per GB**. Azure includes a small monthly free allowance for outbound internet transfer, after which tiered per-GB rates apply based on volume and **Billing Zone** (Zone 1 for North America/Europe, Zone 2 for Asia-Pacific/Middle East, Zone 3 for South America, and DE Zone 1 for Germany).
   - **Inter-Region and Cross-AZ Traffic:** Traffic between VMs in the same Virtual Network and same Availability Zone is free, whereas data transferred **across different Azure regions** (via VNet peering or geo-replication) incurs outbound data transfer charges from the source region.

   > **Exam Tip:** Memorize this golden rule of Azure networking costs: **Ingress (data IN to Azure) is FREE; Egress (data OUT of Azure) is BILLED.** Whenever an exam scenario describes high volumes of data being downloaded by external users or replicated out of an Azure region, network egress charges are a primary cost factor.

5. **Licensing, Maintenance, and Support Plans**
   - **OS and Database Licensing:** Running a Windows Server VM or SQL Server VM includes the cost of the Microsoft software license bundled into the hourly VM rate, whereas running Linux (Ubuntu, Debian) or bringing your own eligible license avoids that surcharge.
   - **Azure Support Plans:** Every Azure subscription includes the **Basic** support plan at **USD 0/month**, which covers billing/subscription support and Azure Service Health—but *not* 24/7 technical break-fix engineering support. Upgrading to **Developer** (trial/non-prod), **Standard** (production workloads, 24/7 technical support), **Professional Direct** (business-critical, faster response times and onboarding guidance), or **Azure Enterprise / Unified Support** adds a fixed monthly fee or percentage-of-spend fee to your bill.

| Cost Factor | What Drives the Cost Up? | Real-World Azure Example | Key Cost-Control Action |
| :--- | :--- | :--- | :--- |
| **Resource Type & SKU** | Larger compute sizes, premium storage media, higher PaaS tiers, geo-redundancy | Choosing `E32s v5` + Ultra Disk + GRS instead of `D4s v5` + Standard SSD + LRS | Right-size SKUs with Azure Advisor; match redundancy to actual RPO/RTO needs |
| **Usage Duration & Meters** | Leaving VMs running 24/7; paying for Stopped (non-deallocated) VMs; high IOPS/RU consumption | A dev team shutting down VMs inside Windows OS instead of deallocating via Azure | Auto-shutdown schedules, `Deallocated` state, autoscaling down during off-hours |
| **Azure Region** | Higher local power, tax, and infrastructure costs in specific geographies | Deploying identical VMs in Brazil South vs. East US | Deploy latency-insensitive workloads in lower-cost regions |
| **Network Bandwidth** | High outbound (**egress**) internet traffic or heavy cross-region VNet peering transfers | Customers downloading 50 TB/month of media assets directly from Azure Blob Storage | Put **Azure CDN** / Azure Front Door in front of storage; compress payloads; keep communicating services in the same region |
| **Licensing & Support** | Bundled Windows/SQL VM licensing; paid technical support tiers | Paying full pay-as-you-go Windows + SQL rates when existing SA licenses sit idle | Apply **Azure Hybrid Benefit**; choose the right Support Plan tier |

---

#### Part 2: Azure Cost Optimization Levers

Paying full **Pay-As-You-Go (PAYG)** retail rates makes sense for unpredictable spikes, short-term experiments, or brand-new workloads whose steady-state baseline is not yet known. Once you understand your usage patterns, Azure provides five major commercial and architectural levers to slash your cloud bill:

1. **Azure Reservations (Reserved Instances / Reserved Capacity)**
   Think of an Azure Reservation like signing a 1-year or 3-year apartment lease instead of paying nightly hotel rates. By committing in advance to a specific resource capacity (such as a specific VM family in a specific region) for **1 year or 3 years**, you receive discounts of **up to 72%** compared to Pay-As-You-Go pricing.
   - **How it works:** A Reservation is a *billing discount construct*, not a physical server allocation—you apply it to running resources that match the reservation attributes (region, VM family/size, or service). You can pay all upfront or monthly at zero extra financing cost.
   - **Scope options:** Apply at a **Single Resource Group**, **Single Subscription**, **Management Group**, or **Shared** (across all eligible subscriptions in your enrollment/billing account).
   - **Supported services:** Virtual Machines (with optional **Instance Size Flexibility** within the same VM series, e.g., one `D8s v5` reservation can automatically cover two `D4s v5` VMs), Azure SQL Database, Azure Cosmos DB, Azure Storage Reserved Capacity, Azure App Service, Azure Synapse Analytics, and more.
   - **Best for:** Predictable, steady-state, always-on workloads (e.g., 24/7 domain controllers, ERP databases, core web servers) where the VM family and region will remain stable.

2. **Azure Savings Plans for Compute**
   If Reservations are an apartment lease tied to one building and floor plan, **Azure Savings Plans for Compute** are a prepaid annual dining credit that works across every restaurant in a hospitality group. Instead of committing to a specific VM family in a single region, you commit to a **fixed hourly compute spend** (for example, **USD 15/hour**) for **1 year or 3 years**, receiving discounts of **up to 65%** off Pay-As-You-Go.
   - **How it works:** Every hour, Azure automatically applies your discounted Savings Plan rate across eligible compute services—**Azure Virtual Machines, Azure Dedicated Hosts, Azure Container Instances, Azure App Service (Premium v3/Isolated v2), and Azure Functions Premium**—regardless of region, OS, or VM family. Any usage *above* your hourly commitment is simply billed at standard Pay-As-You-Go rates.
   - **Best for:** Dynamic, evolving environments where teams modernize from VMs to containers or serverless, shift workloads across regions, or frequently change VM families (e.g., migrating from `D-series` to `E-series`).

3. **Azure Hybrid Benefit (AHB)**
   Imagine already owning an annual ski pass from your local resort and discovering it unlocks the lifts at a partner mountain for free. **Azure Hybrid Benefit** lets customers with existing on-premises **Windows Server** or **SQL Server** licenses covered by active **Software Assurance (SA)**—or qualifying subscription licenses—bring those licenses to Azure so they stop paying the software licensing portion of their cloud bill.
   - **Discounts & Stacking:** AHB alone can cut Windows VM costs by up to 40% and SQL Server costs by up to 55%. Even better, **Azure Hybrid Benefit can be stacked (combined) with Azure Reservations or Azure Savings Plans**, yielding combined savings of **up to 80%–85%** compared to full Pay-As-You-Go rates!
   - **Additional coverage:** Also supports eligible Red Hat Enterprise Linux (RHEL) and SUSE Linux Enterprise Server (SLES) subscriptions, as well as Azure SQL Database, Azure SQL Managed Instance, and Azure Dedicated Host.

4. **Azure Spot Virtual Machines**
   Think of **Azure Spot VMs** like standby airline tickets sold at the gate for a fraction of the normal fare—incredibly cheap, with one critical catch: if a full-fare passenger arrives, you get bumped off the flight. Azure Spot VMs let you purchase unused Azure datacenter capacity at massive discounts of **up to 90%** off Pay-As-You-Go pricing.
   - **The Eviction Catch:** Whenever Azure needs that physical capacity back for Pay-As-You-Go or Reserved customers—or if the market spot price exceeds the maximum price you specified—Azure will **evict** (stop/deallocate or delete) your Spot VM, providing only a **30-second eviction notice** via Azure Scheduled Events.
   - **Best for:** Stateless, fault-tolerant, interruptible workloads that can cleanly checkpoint and resume—such as batch processing, video rendering, big-data analytics, CI/CD build agents, and load-testing runners. **Never** use Spot VMs for mission-critical production databases or single-instance customer-facing applications.

5. **Azure Dev/Test Pricing**
   Production licensing should not inflate non-production development bills. Organizations with eligible **Visual Studio subscriptions** (or Enterprise Dev/Test / Pay-As-You-Go Dev/Test offers) can create dedicated Dev/Test subscriptions that receive significantly discounted rates on Windows VMs (paying only the base Linux compute rate without Windows Server licensing fees), Azure SQL Database, App Service, Logic Apps, and Azure Cloud Services—strictly for non-production development and testing.

> **Exam Tip:** Choosing between **Azure Reservations** and **Azure Savings Plans for Compute** is a favorite AZ-900 scenario question. Pick **Azure Reservations** when the workload is **predictable, stable, and tied to a specific VM family/region** and needs the maximum (~72%) compute discount. Pick **Azure Savings Plans for Compute** when the organization needs **flexibility across VM families, regions, and compute services** (VMs, Containers, App Service, Functions) under a fixed hourly spend commitment.

| Optimization Lever | Commitment Model | Typical Discount | Flexibility Level | Ideal Workload Profile | Key Exam Caveat |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Azure Reservations** | 1-year or 3-year commitment to a specific resource SKU/family & region | Up to **~72%** | Moderate (Instance Size Flexibility within same VM family) | Steady-state, predictable 24/7 production VMs, SQL DB, Cosmos DB, Storage | Tied to specific resource type/region; best when architecture is stable |
| **Azure Savings Plans for Compute** | 1-year or 3-year fixed **hourly spend** commitment (e.g., USD 10/hr) | Up to **~65%** | **High** (applies across VM families, regions, Containers, App Service, Functions) | Evolving workloads that change VM sizes, regions, or move to containers/serverless | Applies to compute services only (not Storage or SQL DB licenses) |
| **Azure Hybrid Benefit** | Existing on-premises **Windows Server / SQL Server** licenses with **Software Assurance** | Up to **~40%–55%** (up to ~85% stacked) | High (can be combined with Reservations or Savings Plans) | Enterprises migrating licensed Windows/SQL workloads from on-prem to Azure | Requires active Software Assurance (SA) or qualifying subscription |
| **Azure Spot VMs** | None (Pay-as-you-go for unused Azure capacity) | Up to **~90%** | Low availability guarantee | Interruptible, stateless batch jobs, rendering, CI/CD workers | Can be **evicted with 30 seconds' notice**; unsuitable for prod databases |
| **Azure Dev/Test Pricing** | Active Visual Studio / Enterprise Dev-Test offer | Significant (waives Windows license fees) | Flexible non-prod usage | Software development, QA, staging, and automated testing environments | **Strictly prohibited for production** workloads |

---

### Topic 7.2: Cost Estimation Tools (Azure Pricing Calculator vs. TCO Calculator)

Before an organization spends a single dollar in Azure, finance leaders and cloud architects must answer two fundamentally different pre-migration questions:
1. *"If we deploy this specific set of Azure VMs, databases, and storage accounts next month, what will our monthly Azure bill look like?"*
2. *"Is it actually cheaper over the next three to five years to shut down our on-premises datacenter and move to Azure, once we factor in electricity, cooling, server hardware refreshes, and IT labor?"*

Microsoft provides two separate, free web-based tools—one for each question. Confusing them is one of the most common mistakes on the AZ-900 exam.

#### A Real-World Analogy: Custom Apartment Budget vs. Total Homeownership Comparison

Imagine you are deciding whether to move out of a house you own into a luxury managed apartment:
- The **Azure Pricing Calculator** is like configuring your exact apartment lease online: selecting a 2-bedroom unit on the 5th floor, adding a parking spot, high-speed fiber internet, and pet insurance, and seeing an itemized quote of **USD 2,450/month**. It looks purely forward at the *new monthly service invoice*.
- The **Total Cost of Ownership (TCO) Calculator** is like a 5-year financial spreadsheet comparing your *entire existing house*—mortgage interest, property taxes, aging HVAC replacement, electricity bills, roof repairs, and 10 hours a week of yard maintenance—against the all-in cost of moving into that managed apartment. It measures **net savings over time** by exposing hidden on-premises operational costs.

---

#### 1. The Azure Pricing Calculator

The **Azure Pricing Calculator** (`azure.microsoft.com/pricing/calculator`) is a forward-looking estimation tool used to build a **detailed, itemized estimate of future Azure monthly and annual costs** before deploying resources.

**How it works:**
1. **Select Products:** Browse or search Azure services (Virtual Machines, Azure SQL Database, Blob Storage, Virtual Network/Bandwidth, Azure Kubernetes Service, Azure OpenAI, etc.) and add them to your estimate sheet.
2. **Configure Detailed Parameters:** For each line item, select the exact **Region**, **Tier/SKU**, **Operating System**, **Usage Hours** (e.g., 730 hours/month for 24/7, or 160 hours/month for business-hours dev VMs), **Storage Capacity & Redundancy** (LRS, ZRS, GRS), **Outbound Bandwidth (Egress GB)**, and **Payment/Licensing Options** (Pay-As-You-Go, 1-year/3-year Savings Plan, 1-year/3-year Reserved Instance, or Azure Hybrid Benefit).
3. **Add Support Plan & Currency:** Optionally include an Azure Support tier (Basic, Developer, Standard, Professional Direct) and switch display currency.
4. **Save, Share, and Export:** Save estimates under your Microsoft account, generate a **shareable link** for team review, or **export to Microsoft Excel (`.xlsx`)** for budget approval workflows.

**Key takeaway:** The Azure Pricing Calculator knows *nothing* about your current on-premises hardware, datacenter electricity bills, or IT staff salaries. It assumes you already know—or are designing—the target Azure architecture you want to price.

---

#### 2. The Total Cost of Ownership (TCO) Calculator

The **Azure Total Cost of Ownership (TCO) Calculator** (`azure.microsoft.com/pricing/tco/calculator`) is a migration business-case tool designed to **estimate the cost savings you can realize by migrating existing on-premises workloads to Azure** over a multi-year period (typically **3 to 5 years**).

**The 3-Step TCO Calculator Workflow:**
1. **Step 1 — Define Your Workloads:** Enter an inventory of your current on-premises environment across four categories:
   - **Servers:** Number of physical or virtual servers, workload type (Windows/Linux), virtualization platform (Hyper-V, VMware), CPU cores, RAM, and whether they run steady-state or bursty workloads.
   - **Databases:** SQL Server or open-source database instances, core counts, storage sizes, and HA requirements.
   - **Storage:** Local disk, SAN, or NAS capacity (HDD vs. SSD), backup volume, and archival storage.
   - **Networking:** Outbound monthly bandwidth consumed by your on-premises datacenter.
2. **Step 2 — Adjust Assumptions:** Customize (or accept Microsoft's industry-benchmark defaults for) the hidden costs of running an on-premises datacenter:
   - **Electricity costs** (USD per kWh) for powering servers and **datacenter cooling/HVAC**
   - **Datacenter real estate** (square footage, rack space costs)
   - **Hardware purchase & refresh cycles** (plus annual hardware maintenance contracts)
   - **Storage acquisition & SAN maintenance**
   - **IT Labor costs** (hourly admin rate and hours spent racking servers, patching hardware, and managing storage)
   - **Software Assurance / licensing assumptions** and **geo-redundancy** preferences
3. **Step 3 — View Report:** The calculator generates a multi-year executive report (which can be downloaded as a PDF or shared) breaking down **On-Premises TCO vs. Azure TCO** side-by-side across Compute, Datacenter, Networking, Storage, and IT Labor—highlighting the projected **net dollar savings** over 1 to 5 years.

> **Exam Tip:** Look closely at the verbs and nouns in AZ-900 exam questions!
> - If the scenario asks to *"estimate the monthly cost of deploying 10 D-series VMs, 2 TB of Blob Storage, and an Azure SQL Database,"* choose the **Azure Pricing Calculator**.
> - If the scenario asks to *"justify migrating an existing on-premises datacenter to Azure by comparing power, cooling, hardware, and IT labor costs over 3 to 5 years,"* choose the **Total Cost of Ownership (TCO) Calculator**.

> **Exam Tip:** Both calculators provide **estimates**, not guaranteed invoices or automated deployments. Neither the Pricing Calculator nor the TCO Calculator connects directly to your live Azure subscription to inspect real-time spending—that is the job of **Microsoft Cost Management** (covered in Topic 7.3).

| Comparison Dimension | Azure Pricing Calculator | Total Cost of Ownership (TCO) Calculator |
| :--- | :--- | :--- |
| **Primary Purpose** | Estimate **future monthly/annual Azure spend** for a planned cloud architecture | Estimate **cost savings of migrating on-premises workloads** to Azure |
| **Starting Point** | A list of target **Azure services** and SKUs | An inventory of **existing on-premises** servers, databases, storage, and datacenter costs |
| **Key Inputs** | Azure Region, VM size, hours/month, storage GB, redundancy, egress GB, RI/SP/AHB, support plan | On-prem server/VM specs, storage TB, electricity (kWh), cooling, real estate, hardware maintenance, IT labor |
| **Typical Horizon** | Monthly and annual Azure service quote | Multi-year comparison (**3 to 5 years**) |
| **Output Format** | Itemized Azure bill estimate (exportable to Excel, shareable URL) | Executive TCO comparison report & savings charts (exportable to PDF) |
| **When to Use** | Pre-deployment budgeting for new cloud apps or known Azure designs | Building a CFO/executive business case to leave an on-premises datacenter |

---

### Topic 7.3: Cost Monitoring and Control (Microsoft Cost Management, Budgets, Cost Alerts, and Resource Tags)

Estimating costs before deployment is only half the battle. Once teams begin spinning up VMs, Kubernetes clusters, and storage accounts in production, cloud spending becomes dynamic. Without visibility, guardrails, and clear accountability, "bill shock" is inevitable. Azure addresses post-deployment financial governance (often called **FinOps**) through three tightly integrated capabilities: **Microsoft Cost Management**, **Budgets and Cost Alerts**, and **Resource Tags**.

#### 1. Microsoft Cost Management

**Microsoft Cost Management** (formerly called *Azure Cost Management + Billing*) is Azure's built-in, no-extra-charge FinOps suite inside the Azure Portal for tracking, analyzing, forecasting, and optimizing actual cloud spending.

Key capabilities include:
- **Cost Analysis:** An interactive analytics dashboard allowing you to slice and dice real-time and historical spend using built-in views (**Accumulated costs**, **Daily costs**, **Cost by resource**, **Cost by service**, and **Invoice details**) or custom filters by **Resource Group**, **Location**, **Meter**, and **Resource Tag**.
- **Cost Forecasting:** Projects your expected end-of-month or annual spend based on historical consumption trends so finance teams can spot runaway costs weeks before an invoice is finalized.
- **Cost Recommendations (via Azure Advisor integration):** Surfaces actionable ways to cut waste—such as shutting down idle VMs, deleting unattached Managed Disks, upgrading to Reservations/Savings Plans, or resizing over-provisioned databases.
- **Automated Exports:** Schedule recurring CSV/Parquet cost data exports directly to an **Azure Storage Account** for ingestion into Power BI, FinOps data lakes, or enterprise ERP systems.
- **Multi-Cloud Visibility:** Microsoft Cost Management can also ingest **Amazon Web Services (AWS)** Cost and Usage Reports via connectors, allowing organizations to monitor both Azure and AWS spending from a single pane of glass.

*(Note: While Microsoft Cost Management is available at no additional cost for Enterprise Agreements [EA], Microsoft Customer Agreements [MCA], Pay-As-You-Go, and enabled CSP subscriptions, AWS connector ingestion carries a small percentage fee based on managed AWS spend.)*

---

#### 2. Budgets and the Three Types of Cost Alerts

Visibility alone does not stop overspending—you also need automated notifications and triggers when spending approaches defined limits. **Azure Budgets** let you set spending thresholds on a Subscription, Resource Group, Management Group, or specific filter (such as `Tag: Environment = Dev`), over monthly, quarterly, or annual reset periods.

Crucially, **creating a Budget in Azure does NOT automatically stop, throttle, or delete resources when the threshold is crossed!** Imagine the chaos if a production e-commerce database abruptly shut down at 2:00 PM because a marketing campaign drove extra traffic. Instead, crossing a budget threshold triggers **notifications** and optionally invokes an **Azure Action Group** (which can trigger webhooks, Logic Apps, Azure Functions, or Azure Automation Runbooks if you deliberately choose to automate shutdowns in non-production environments).

Azure defines **three distinct types of Cost Alerts** that appear frequently on the AZ-900 exam:

| Cost Alert Type | Who Can Use It? | What Triggers the Alert? | Automated Response Capabilities |
| :--- | :--- | :--- | :--- |
| **1. Budget Alerts** | All standard Azure subscriptions (PAYG, EA, MCA, etc.) | **Actual spend** OR **Forecasted spend** reaches a configured percentage threshold (e.g., 80% actual, 100% forecasted) of a Budget | Sends email notifications and can trigger **Azure Action Groups** (emails, SMS, webhooks, Logic Apps, Runbooks) |
| **2. Credit Alerts** | Enterprise Agreement (EA) / Azure Prepayment accounts | Organization's **prepaid Azure Monetary Credit balance** reaches **90%** or **100%** consumption | Automatically notifies account owners/admins when prepayment credits are nearly exhausted |
| **3. Department Spending Quota Alerts** | Enterprise Agreement (EA) enrollments with Departments | An EA **Department's** spending hits a fixed percentage threshold (e.g., **50%, 75%, 90%, 100%**) of its configured departmental quota | Notifies department administrators and enterprise admins of departmental quota consumption |

> **Exam Tip:** Know both features of **Budget Alerts**: they can fire on **actual** spend *and* on **forecasted** spend (giving you an early warning *before* you actually blow past your monthly budget), and they require an **Action Group** if you want automated remediation (such as stopping non-prod VMs via an Azure Automation Runbook).

---

#### 3. Resource Tags and the Critical Inheritance Trap

As an Azure subscription grows to hundreds or thousands of resources across multiple teams, a monthly invoice saying *"Virtual Machines: USD 14,200"* tells finance nothing about *which business unit* spent that money. **Resource Tags** solve this attribution problem.

**What are Resource Tags?**
Resource Tags are simple **`Name:Value` metadata pairs** attached to Azure resources, Resource Groups, or Subscriptions to describe business, operational, or financial context. For example:
- `CostCenter: FIN-204`
- `Department: Marketing`
- `Environment: Production`
- `Owner: alice@contoso.com`
- `AutoShutdown: 1900UTC`

**Key Technical Rules & Limits:**
- You can apply **up to 50 tags** per resource, Resource Group, or Subscription (if you need more than 50 values, store a JSON string inside a single tag value).
- **Tag names** are **case-insensitive** for operations (though preserved as entered), whereas **tag values** are **case-sensitive** (so `Production` and `production` appear as separate groupings in Cost Analysis—standardization matters!).
- Tag names support up to **512 characters** (128 characters for Storage Accounts), and tag values support up to **256 characters**.
- Most Azure Resource Manager (ARM) resources support tags, though certain classic (ASM) resources do not.

**Chargeback vs. Showback:**
Once resources are tagged, **Microsoft Cost Management** groups spending by tag (`CostCenter`, `Department`, `Project`), enabling:
- **Showback:** Reporting each department's cloud usage to raise cost awareness without transferring money internally.
- **Chargeback:** Internally billing each department's cost center for its exact share of the monthly Azure invoice.

##### The #1 Exam Trap: Tags Are NOT Inherited!

Suppose an administrator applies the tag `CostCenter: Marketing` to the `Marketing-RG` Resource Group, and then deploys three Virtual Machines and a SQL Database inside `Marketing-RG`. **Will those four resources automatically receive the `CostCenter: Marketing` tag?**

**NO!** **Tags applied to a Subscription or a Resource Group are NOT inherited by child resources.** If you open Microsoft Cost Management and filter by `CostCenter: Marketing`, those three VMs and the SQL Database will show up as *Untagged* unless you explicitly tag each resource—or enforce tagging automatically with **Azure Policy**.

**How do you actually enforce or inherit tags in Azure?**
You use **Azure Policy** (covered in depth in Chapter 8) with built-in policy definitions such as:
- ***Require a tag on resources*** (using the **`Deny`** effect to block deployment of untagged resources).
- ***Inherit a tag from the resource group*** or ***Inherit a tag from the subscription*** (using the **`Modify`** effect to automatically copy the parent's tag onto new and existing child resources).
- ***Append a tag and its value to resources*** (using the **`Append`** effect to inject a default tag at creation time).

> **Exam Tip:** Whenever an AZ-900 question says *"An administrator applies a tag to a Resource Group. Which resources inherit the tag?"* the answer is **NONE**! Tags are **never inherited automatically** from Subscriptions or Resource Groups—you must apply tags directly to each resource or configure an **Azure Policy** (`Modify` / `Append`) to inherit or enforce them.

| Governance Mechanism | Applies Automatically to Child Resources? | Primary Purpose | Enforces Compliance / Blocks Non-Compliant Creation? |
| :--- | :--- | :--- | :--- |
| **Tags on a Subscription / Resource Group** | **No** (Not inherited!) | Metadata labeling on the container itself | No |
| **Tags on Individual Resources** | N/A (Leaf resources) | **Chargeback / Showback**, Cost Analysis filtering, automation targets | No |
| **Azure Policy (`Deny` / `Modify` / `Append`)** | **Yes** (Enforced across Subscription/RG scope) | Guarantees every resource gets required tags or inherits parent tags | **Yes** (`Deny` blocks untagged deploys; `Modify` writes inherited tags) |
| **Azure Budgets** | Monitors all matching spend within scope | Early warning alerts (Actual/Forecasted) & Action Group triggers | No (alerts only unless wired to custom Action Group automation) |

---

## Chapter 7 Summary: High-Yield Cheat Sheet

- **Top 5 Azure Cost Factors:** (1) Resource type/SKU/tier/redundancy; (2) Metered consumption & usage duration (remember: **Stopped** inside OS still bills compute; **Stopped (Deallocated)** via Azure stops compute billing, though disks/static IPs still bill); (3) Azure Region pricing variations; (4) Network bandwidth (**Ingress = FREE; Egress = BILLED**); (5) Software licensing and Support Plans (Basic = USD 0).
- **Cost Optimization Levers:**
  - **Azure Reservations:** 1- or 3-year commitment to a specific VM family/service & region; **up to ~72% savings**; best for steady, predictable workloads.
  - **Azure Savings Plans for Compute:** 1- or 3-year fixed **hourly spend** commitment across compute services (VMs, Dedicated Hosts, Container Instances, App Service, Functions); **up to ~65% savings**; best for flexible, changing architectures.
  - **Azure Hybrid Benefit (AHB):** Bring eligible on-prem **Windows Server / SQL Server** licenses with **Software Assurance**; stacks with Reservations/Savings Plans for up to ~80%–85% combined savings.
  - **Azure Spot VMs:** Unused capacity up to **~90% off**, but can be **evicted with 30 seconds' notice**; strictly for stateless, fault-tolerant, interruptible workloads.
  - **Dev/Test Pricing:** Discounted non-production rates (waives Windows licensing) for Visual Studio / Dev-Test offers; never for production.
- **Pricing Calculator vs. TCO Calculator:**
  - **Azure Pricing Calculator:** Forward-looking estimate of *future monthly/annual Azure spend* for selected Azure services, SKUs, regions, and hours.
  - **Total Cost of Ownership (TCO) Calculator:** Migration business-case tool comparing *existing on-premises costs* (servers, storage, networking, electricity, cooling, real estate, IT labor) against Azure over **3–5 years**.
- **Microsoft Cost Management:** Free FinOps tool for **Cost Analysis**, **Forecasting**, **Exports** to Storage, Advisor cost tips, and **multi-cloud (AWS)** spend tracking.
- **Budgets & 3 Cost Alert Types:**
  - Budgets monitor **actual** or **forecasted** spend and trigger alerts/Action Groups (they do **not** auto-stop resources by default).
  - The 3 Cost Alerts are **Budget alerts**, **Credit alerts** (90%/100% EA prepayment balance), and **Department spending quota alerts** (EA departments).
- **Resource Tags (`Name:Value`):** Up to **50 tags** per resource/RG/subscription; used for showback/chargeback. **CRITICAL RULE:** Tags on a Resource Group or Subscription are **NOT inherited** by child resources—use **Azure Policy** (`Modify`/`Append`/`Deny`) to inherit or enforce them.

---

## Topic-by-Topic Q&A (Active Recall)

### Topic 7.1 Q&A

**Q7.1.1:** An engineer runs `shutdown -h now` inside an Ubuntu Linux Azure Virtual Machine on Friday evening to save money over the weekend, but notices on Monday that compute charges continued all weekend. Why did this happen, and what should they do instead?

<details><summary>Show Answer</summary>

Shutting down a VM from inside the guest operating system puts the VM into the **Stopped** state, which keeps the underlying physical CPU and memory reserved for that VM on the Azure host—so **compute billing continues**. To stop compute charges, the engineer must deallocate the VM from the Azure control plane (via the Azure Portal **Stop** button, `az vm deallocate`, or `Stop-AzVM`), putting it into the **Stopped (Deallocated)** state. Note that even while deallocated, charges for attached **Managed Disks** and reserved **static Public IP addresses** still apply.

</details>

**Q7.1.2:** Explain the difference between Azure network **ingress** and **egress** billing, and give one architectural technique to reduce egress costs for a media-serving application.

<details><summary>Show Answer</summary>

- **Ingress (inbound traffic)** entering Azure datacenters from the internet is generally **FREE**.
- **Egress (outbound traffic)** leaving Azure datacenters to the internet (or transferring across different Azure regions) is **billed per GB** after a small free monthly allowance, with rates varying by volume tier and Billing Zone.
- To reduce egress costs for media-serving apps, place **Azure Content Delivery Network (CDN)** or **Azure Front Door** in front of Azure Blob Storage to cache content at edge PoPs closer to users, and keep communicating application tiers in the **same Azure region**.

</details>

**Q7.1.3:** How do **Azure Reservations** and **Azure Savings Plans for Compute** differ in what you commit to, and when should an architect choose one over the other?

<details><summary>Show Answer</summary>

- **Azure Reservations** commit you for 1 or 3 years to a **specific resource configuration** (e.g., a particular VM series in a specific region, or SQL DB capacity), delivering the highest discount (**up to ~72%**) for **steady-state, predictable workloads** whose VM family and region will not change.
- **Azure Savings Plans for Compute** commit you for 1 or 3 years to a **fixed hourly dollar spend** (e.g., USD 15/hour), automatically applying up to **~65% discounts** across VMs, Dedicated Hosts, Container Instances, App Service, and Functions in **any region or VM family**—making it ideal for **dynamic, modernizing, or cross-region compute workloads**.

</details>

**Q7.1.4:** Why can a company achieve up to ~80%–85% savings by combining **Azure Hybrid Benefit** with **Azure Reservations**, and why would **Azure Spot VMs** be a poor choice for that company's primary customer SQL database despite offering up to 90% off?

<details><summary>Show Answer</summary>

- **Azure Hybrid Benefit (AHB)** eliminates the Windows Server or SQL Server software licensing surcharge (using existing on-premises licenses with active Software Assurance), while **Azure Reservations** discount the underlying Azure compute infrastructure by up to 72%. Because the two levers discount different components (software license vs. hardware compute), they **stack together** for up to ~80%–85% total savings.
- **Azure Spot VMs** rely on unused datacenter capacity and can be **evicted by Azure with only 30 seconds' notice** whenever capacity is needed by standard customers—making them strictly unsuitable for stateful, mission-critical production databases that require continuous availability.

</details>

---

### Topic 7.2 Q&A

**Q7.2.1:** What is the core purpose of the **Azure Pricing Calculator**, and what kinds of inputs must an architect provide to generate an accurate quote?

<details><summary>Show Answer</summary>

The **Azure Pricing Calculator** generates a forward-looking, itemized estimate of **expected monthly and annual Azure costs** before resources are deployed. To build an accurate quote, the architect selects specific Azure services and configures their **Region**, **Tier/SKU**, **Operating System**, **monthly usage hours** (e.g., 730 hours vs. part-time), **storage size and redundancy** (LRS/GRS), **outbound data transfer (egress GB)**, **commitment/licensing discounts** (Reservations, Savings Plans, Azure Hybrid Benefit), and **Support Plan** tier.

</details>

**Q7.2.2:** What types of hidden on-premises costs does the **Total Cost of Ownership (TCO) Calculator** account for that the Azure Pricing Calculator completely ignores?

<details><summary>Show Answer</summary>

The **TCO Calculator** accounts for full lifecycle datacenter ownership costs over a 3-to-5-year horizon, including **electricity rates (kWh)**, **datacenter cooling/HVAC**, **physical rack space/real estate**, **server and SAN hardware acquisition and refresh cycles**, **hardware maintenance contracts**, and **IT administrative labor** (hours spent racking, cabling, patching hardware, and managing physical infrastructure)—none of which are modeled in the Azure Pricing Calculator.

</details>

**Q7.2.3:** Walk through the three-step workflow a cloud architect follows when using the Azure TCO Calculator to build an executive migration business case.

<details><summary>Show Answer</summary>

1. **Define Your Workloads:** Enter existing on-premises servers (OS, virtualization, cores, RAM), databases, storage tiers (SAN/NAS/backup), and outbound network bandwidth.
2. **Adjust Assumptions:** Review or customize cost assumptions such as electricity price per kWh, datacenter facility costs, hardware/storage maintenance fees, IT labor hourly rates, and Software Assurance licensing.
3. **View Report:** Analyze and export the generated 3-to-5-year report comparing **On-Premises TCO vs. Azure TCO** across compute, datacenter, networking, storage, and IT labor to quantify net projected savings.

</details>

**Q7.2.4:** A startup is building a brand-new cloud-native application from scratch and has zero existing on-premises servers. Should they use the Azure Pricing Calculator or the TCO Calculator to forecast their first-year cloud budget, and why?

<details><summary>Show Answer</summary>

They should use the **Azure Pricing Calculator**. Because the startup has no existing on-premises hardware or datacenter operations to compare against, there is no on-premises TCO baseline to migrate away from. They need an itemized estimate of future monthly Azure charges for the specific cloud-native services (e.g., App Service, Azure SQL, Blob Storage) they plan to deploy.

</details>

---

### Topic 7.3 Q&A

**Q7.3.1:** How does an **Azure Budget** work, and what happens by default when a subscription's actual spending crosses 100% of its configured budget?

<details><summary>Show Answer</summary>

An **Azure Budget** tracks actual or forecasted spending within a defined scope (Management Group, Subscription, Resource Group, or tag filter) over a monthly, quarterly, or annual reset period. When spending crosses a configured percentage threshold, Azure triggers **Budget Alerts** (sending email notifications and optionally invoking an **Azure Action Group**). By default, **nothing is automatically shut down, throttled, or deleted**—resources keep running normally unless you explicitly wire an Action Group to an Azure Automation Runbook, Logic App, or Azure Function to take action.

</details>

**Q7.3.2:** Name and briefly distinguish all three types of **Cost Alerts** available in Microsoft Cost Management.

<details><summary>Show Answer</summary>

1. **Budget Alerts:** Available across standard Azure subscriptions; triggered when **actual** or **forecasted** spend crosses a user-defined threshold on a Budget, optionally invoking Action Groups.
2. **Credit Alerts:** Specific to Enterprise Agreement (EA) / Azure Prepayment accounts; automatically notify administrators when prepaid monetary **Azure credits** reach **90% or 100%** consumption.
3. **Department Spending Quota Alerts:** Specific to Enterprise Agreement (EA) enrollments organized into departments; triggered when a department's cumulative spending reaches configured percentage thresholds (e.g., 50%, 75%, 90%, 100%) of its assigned quota.

</details>

**Q7.3.3:** An administrator adds the tag `Department: Engineering` to a Resource Group named `Eng-Prod-RG`, which already contains 12 Virtual Machines, and then deploys 3 more VMs into `Eng-Prod-RG`. When she opens Cost Analysis and groups costs by the `Department` tag, how many of the 15 VMs appear under `Engineering`—and why?

<details><summary>Show Answer</summary>

**Zero (0) of the 15 VMs** will appear under `Department: Engineering` (unless they were individually tagged). In Azure, **Resource Tags applied to a Resource Group or Subscription are NOT inherited** by existing or newly created child resources inside them. To ensure child resources carry the parent's tag, the administrator must either apply tags directly to each VM or enforce an **Azure Policy** with the **`Modify`** effect (such as *"Inherit a tag from the resource group"*).

</details>

**Q7.3.4:** Explain the difference between **showback** and **chargeback** in cloud financial management, and describe how Microsoft Cost Management and Resource Tags enable both.

<details><summary>Show Answer</summary>

- **Showback** means generating transparent reports showing each business unit or project team how much cloud spend they generated, purely for visibility and behavioral accountability without moving internal budget funds.
- **Chargeback** goes a step further by **actually billing each department's internal cost center** for the Azure resources it consumed.
- **How Azure enables both:** Teams label resources with standardized `Name:Value` **Resource Tags** (e.g., `CostCenter:MKT-301`), and **Microsoft Cost Management (Cost Analysis & Scheduled Exports)** aggregates daily and monthly spend by those tags to produce accurate departmental cost reports or feed internal accounting systems.

</details>

---

## Topic Practice Tests (Exam-Style)

### Topic 7.1 Practice Test

**Question 7.1.1 (Single Choice)**
A company plans to deploy a data-archiving pipeline that uploads 80 TB of backup files every month from its on-premises datacenter to Azure Blob Storage in East US. Occasionally, auditors download 2 TB of files from Azure back to their local workstations. Which statement accurately describes the network bandwidth charges for this workload?
- A. Both the 80 TB inbound upload and the 2 TB outbound download are billed at the same per-GB rate.
- B. The 80 TB inbound upload (ingress) is generally free, while the 2 TB outbound download (egress) incurs data transfer charges.
- C. The 80 TB inbound upload is billed, while the 2 TB outbound download is free for auditing purposes.
- D. Neither inbound nor outbound internet traffic is billed if the Storage Account uses Locally Redundant Storage (LRS).

**Question 7.1.2 (Multi-Select — Choose two)**
A retail company is migrating a steady-state, 24/7 enterprise ERP application running on Windows Server and SQL Server Virtual Machines to Azure. The company owns existing Windows Server and SQL Server licenses with active Software Assurance and does not plan to change the VM family or region for the next three years. Which TWO cost optimization options should the company combine to maximize savings?
- A. Azure Spot Virtual Machines
- B. Azure Dev/Test Pricing
- C. Azure Reservations (3-year term)
- D. Azure Hybrid Benefit
- E. Azure Basic Support Plan

**Question 7.1.3 (Single Choice)**
An engineering team wants to run nightly Monte Carlo risk simulations across thousands of stateless compute nodes. The simulation jobs can checkpoint their progress every 60 seconds and resume cleanly if interrupted, and the team's top priority is minimizing compute cost. Which Azure compute purchasing option should they choose?
- A. Azure Spot Virtual Machines
- B. Azure Savings Plans for Compute
- C. 3-year Azure Reservations
- D. Pay-As-You-Go Virtual Machines in the Stopped (Deallocated) state

**Question 7.1.4 (Yes/No Scenario)**
A cloud architect is evaluating cost factors and optimization levers for a mixed workload environment that shifts between Azure Virtual Machines, Azure Container Instances, and Azure Functions across multiple regions over the next two years.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Shutting down an Azure Virtual Machine from inside the Windows guest OS stops all compute billing immediately. | ☐ | ☐ |
| 2. Azure Savings Plans for Compute allow a 1-year or 3-year hourly spend commitment to apply discounts across VMs, Container Instances, and Azure Functions across regions. | ☐ | ☐ |
| 3. Deploying identical Azure Virtual Machines in two different Azure regions always costs the exact same hourly rate. | ☐ | ☐ |

**Question 7.1.5 (Single Choice)**
Which Azure Support Plan is included with every Azure subscription at USD 0/month and covers billing inquiries and subscription management, but excludes 24/7 technical break-fix engineering support?
- A. Developer
- B. Standard
- C. Basic
- D. Professional Direct

---

### Topic 7.2 Practice Test

**Question 7.2.1 (Single Choice)**
A solutions architect is designing a brand-new web application in Azure that will use 4 `D4s v5` Virtual Machines running 730 hours per month, 5 TB of Azure Files (Hot tier), and an Azure SQL Database in West Europe. The finance director asks for an itemized quote of the expected monthly Azure bill before anything is deployed. Which tool should the architect use?
- A. Azure Total Cost of Ownership (TCO) Calculator
- B. Microsoft Cost Management
- C. Azure Pricing Calculator
- D. Azure Advisor

**Question 7.2.2 (Multi-Select — Choose two)**
A healthcare enterprise operates a 400-server on-premises datacenter and wants to build a 5-year executive business case demonstrating how much money it would save by migrating everything to Azure. Which TWO cost categories are explicitly evaluated by the Azure Total Cost of Ownership (TCO) Calculator?
- A. Real-time daily spend anomalies inside existing Azure subscriptions
- B. On-premises electricity and datacenter cooling costs
- C. IT administrative labor and physical hardware maintenance costs
- D. Exact hourly spot market prices for Azure Spot VMs
- E. Automated Action Group webhook execution fees

**Question 7.2.3 (Yes/No Scenario)**
Your organization is preparing budget forecasts and migration proposals using Microsoft's pre-deployment estimation tools.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. The Azure Pricing Calculator allows you to factor in Azure Reservations and Azure Hybrid Benefit when estimating future monthly Azure charges. | ☐ | ☐ |
| 2. The Azure TCO Calculator connects directly to your live Azure subscription to export last month's actual invoice. | ☐ | ☐ |
| 3. Estimates generated in the Azure Pricing Calculator can be saved, shared via a URL, or exported to Microsoft Excel. | ☐ | ☐ |

**Question 7.2.4 (Single Choice)**
In the Azure Total Cost of Ownership (TCO) Calculator, what is the correct sequence of the three-step workflow used to generate a migration savings report?
- A. Adjust assumptions -> Select Azure Reservations -> Deploy ARM template
- B. Define your workloads -> Adjust assumptions -> View report
- C. Connect live subscription -> Configure Budgets -> Export to Power BI
- D. Select Azure services -> Choose Support Plan -> Calculate monthly bill

**Question 7.2.5 (Single Choice)**
A startup currently runs zero on-premises servers and hosts everything in a colocation provider's managed Kubernetes service, which is shutting down next quarter. The CTO knows the exact Azure Kubernetes Service (AKS) node sizes, Managed Disks, and outbound bandwidth they will need in Azure and wants to calculate their future monthly Azure spend. Which tool is most appropriate?
- A. Azure TCO Calculator, because they are moving from an external provider
- B. Azure Pricing Calculator, because they need an itemized quote for specific future Azure services
- C. Microsoft Cost Management Cost Analysis, because it forecasts future deployments before creation
- D. Azure Migrate, because it calculates monthly invoices for AKS clusters

---

### Topic 7.3 Practice Test

**Question 7.3.1 (Single Choice)**
An administrator creates a Resource Group named `Finance-Prod-RG` and applies the tag `CostCenter:FIN-100` to the Resource Group. Next, a developer deploys two Azure Storage Accounts and three Virtual Machines inside `Finance-Prod-RG` without specifying any tags on those resources. Without any Azure Policy configured, how many of those five newly deployed resources will automatically have the `CostCenter:FIN-100` tag?
- A. All five resources (2 Storage Accounts and 3 Virtual Machines)
- B. Only the 3 Virtual Machines, because compute resources inherit tags
- C. None (0 resources), because tags on a Resource Group are not inherited by child resources
- D. Only the 2 Storage Accounts, because PaaS services inherit Resource Group metadata

**Question 7.3.2 (Multi-Select — Choose two)**
A FinOps lead wants to prevent unexpected Azure bills by configuring Microsoft Cost Management Budgets and Alerts for a development subscription. Which TWO statements accurately describe how Azure Budgets behave?
- A. A Budget automatically stops and deallocates all Virtual Machines in the subscription as soon as 100% of the budget is reached.
- B. Budgets can trigger alerts based on both actual spend and forecasted spend.
- C. Budgets can invoke an Azure Action Group (such as sending emails, triggering a Logic App, or running an Automation Runbook) when a threshold is crossed.
- D. Budgets are only available to organizations on an Enterprise Agreement (EA).
- E. Budgets replace the need for Resource Tags by automatically assigning costs to corporate departments.

**Question 7.3.3 (Single Choice)**
Which type of Azure cost alert is specifically designed for Enterprise Agreement (EA) enrollments to notify administrators when their organization's prepaid Azure monetary balance reaches 90% or 100% consumption?
- A. Budget alert
- B. Credit alert
- C. Department spending quota alert
- D. Azure Advisor cost alert

**Question 7.3.4 (Yes/No Scenario)**
Your company uses Microsoft Cost Management and Resource Tags to implement departmental chargeback across its cloud subscriptions.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. You can apply up to 50 tags (`Name:Value` pairs) to an individual Azure Resource Manager resource or Resource Group. | ☐ | ☐ |
| 2. Microsoft Cost Management allows you to schedule automated cost data exports to an Azure Storage Account and monitor AWS spend via connectors. | ☐ | ☐ |
| 3. Configuring an Azure Policy with the `Modify` effect (such as *"Inherit a tag from the resource group"*) ensures child resources receive the parent Resource Group's tag. | ☐ | ☐ |

**Question 7.3.5 (Single Choice)**
An organization has an Enterprise Agreement (EA) enrollment split into four business divisions (Engineering, Sales, Marketing, and HR), each modeled as an EA Department with an assigned spending limit. Which alert type notifies department owners when Engineering reaches 75% of its allocated spending limit?
- A. Credit alert
- B. Budget alert
- C. Department spending quota alert
- D. Service Health alert

---

## Answer Key and Detailed Explanations

### Topic 7.1 Answer Key

**Question 7.1.1 — Correct Answer: B**
- **Why B is correct:** Azure does not charge for **ingress** (inbound data transfers entering Azure datacenters from the internet), making the 80 TB monthly upload free of network bandwidth charges. Conversely, **egress** (outbound data transfers leaving Azure datacenters to external users) is billed per GB after a small free allowance.
- **Why A is wrong:** Ingress and egress are billed asymmetrically; inbound traffic is generally free, not billed at the same rate as outbound traffic.
- **Why C is wrong:** This reverses the actual billing rule—ingress is free and egress is billed, and Azure makes no exception for auditing downloads.
- **Why D is wrong:** Storage redundancy (LRS vs. GRS) affects per-GB storage rates and geo-replication charges, not whether outbound internet egress is free.

**Question 7.1.2 — Correct Answers: C, D**
- **Why C and D are correct:** Because the ERP workload runs 24/7 with a stable VM family and region for three years, **3-year Azure Reservations (C)** provide the deepest infrastructure discount (up to ~72%). Because the company already owns Windows Server and SQL Server licenses with active Software Assurance, **Azure Hybrid Benefit (D)** eliminates software licensing surcharges and stacks directly with Reservations for maximum combined savings.
- **Why A is wrong:** Spot VMs can be evicted with 30 seconds' notice and are completely unsuitable for a 24/7 production ERP system.
- **Why B is wrong:** Dev/Test pricing is strictly licensed for non-production workloads and cannot legally be used for a production ERP system.
- **Why E is wrong:** The Basic Support Plan costs USD 0/month, so it adds no support fee, but it does not reduce VM compute or licensing costs and leaves a production ERP system without 24/7 technical engineering support.

**Question 7.1.3 — Correct Answer: A**
- **Why A is correct:** **Azure Spot Virtual Machines** offer unused capacity at discounts of up to ~90% off Pay-As-You-Go rates. Because the Monte Carlo simulations are stateless, fault-tolerant, and checkpoint every 60 seconds, they can cleanly tolerate a 30-second eviction notice.
- **Why B is wrong:** Savings Plans discount compute by up to ~65% and require a 1- or 3-year hourly spend commitment, which is more expensive and less flexible than Spot VMs for interruptible batch workloads.
- **Why C is wrong:** 3-year Reservations are designed for steady-state 24/7 workloads, not temporary/nightly burst batch runs, and provide a smaller maximum discount than Spot VMs.
- **Why D is wrong:** Deallocating Pay-As-You-Go VMs stops billing when idle, but while running the simulation you still pay full 100% Pay-As-You-Go retail rates.

**Question 7.1.4 — Correct Answers: 1. No | 2. Yes | 3. No**
- **Statement 1 (No):** Shutting down a VM from inside the guest OS puts it in the **Stopped** state, where compute hardware remains allocated and **compute billing continues**. You must stop/deallocate the VM from the Azure control plane (**Stopped [Deallocated]**) to halt compute charges.
- **Statement 2 (Yes):** **Azure Savings Plans for Compute** commit to a fixed hourly dollar spend for 1 or 3 years and automatically apply discounts across VMs, Dedicated Hosts, Container Instances, App Service, and Azure Functions across regions.
- **Statement 3 (No):** Azure resource prices **vary by Region** due to differences in local electricity, real estate, taxes, and infrastructure costs.

**Question 7.1.5 — Correct Answer: C**
- **Why C is correct:** The **Basic** support plan is included free (USD 0/month) with every Azure subscription and covers billing/subscription management and Service Health, without 24/7 technical break-fix engineering support.
- **Why A is wrong:** Developer is a paid plan aimed at trial and non-production environments, offering business-hours technical support via email/portal.
- **Why B is wrong:** Standard is a paid plan providing 24/7 phone and email technical support for production workloads.
- **Why D is wrong:** Professional Direct is a higher-tier paid plan for business-critical environments with 1-hour response SLAs and architecture advisory services.

---

### Topic 7.2 Answer Key

**Question 7.2.1 — Correct Answer: C**
- **Why C is correct:** The **Azure Pricing Calculator** is purpose-built to produce an itemized pre-deployment quote of expected monthly and annual Azure charges when you already know the target Azure services, SKUs, regions, and usage hours.
- **Why A is wrong:** The TCO Calculator estimates multi-year cost savings from migrating *existing on-premises* infrastructure, rather than pricing a brand-new Azure architecture.
- **Why B is wrong:** Microsoft Cost Management monitors and forecasts *actual historical and current spend* on deployed Azure resources, not unbuilt designs.
- **Why D is wrong:** Azure Advisor provides optimization recommendations for *existing* deployed resources (reliability, security, cost, performance), not pre-deployment pricing quotes.

**Question 7.2.2 — Correct Answers: B, C**
- **Why B and C are correct:** The **Azure TCO Calculator** explicitly models hidden on-premises ownership expenses—including **electricity and datacenter cooling (B)**, real estate, **IT administrative labor and physical hardware maintenance (C)**, and storage/network costs—comparing them over 3–5 years against Azure.
- **Why A is wrong:** Monitoring live spend anomalies in active Azure subscriptions is performed by Microsoft Cost Management, not the TCO Calculator.
- **Why D is wrong:** Real-time Spot VM pricing is inspected via Azure VM pricing/Portal/APIs, not modeled as an on-premises cost category in the TCO Calculator.
- **Why E is wrong:** Action Group webhook fees are minor Azure operational charges unrelated to estimating on-premises datacenter TCO.

**Question 7.2.3 — Correct Answers: 1. Yes | 2. No | 3. Yes**
- **Statement 1 (Yes):** Inside the Azure Pricing Calculator, each eligible service line item lets you toggle Pay-As-You-Go, 1-year/3-year Savings Plans, 1-year/3-year Reservations, and Azure Hybrid Benefit.
- **Statement 2 (No):** The TCO Calculator is an offline/web estimation tool that uses manually entered on-premises workload specs and assumptions; it never connects to your live Azure subscription or pulls past invoices.
- **Statement 3 (Yes):** Estimates built in the Azure Pricing Calculator can be saved to your Microsoft account, shared with stakeholders via a generated URL, or exported to Microsoft Excel (`.xlsx`).

**Question 7.2.4 — Correct Answer: B**
- **Why B is correct:** The Azure TCO Calculator follows a fixed three-step sequence: **1. Define your workloads** (servers, databases, storage, networking), **2. Adjust assumptions** (power, cooling, labor, hardware maintenance), and **3. View report** (3–5 year on-premises vs. Azure comparison).
- **Why A, C, and D are wrong:** None of these match the actual 3-step TCO Calculator workflow; they mix unrelated steps from the Pricing Calculator, Cost Management, and ARM deployments.

**Question 7.2.5 — Correct Answer: B**
- **Why B is correct:** Because the CTO already knows the target Azure services (AKS node SKUs, Managed Disks, outbound bandwidth) and wants a monthly Azure spend quote rather than an on-premises electricity/hardware TCO comparison, the **Azure Pricing Calculator** is the exact tool needed.
- **Why A is wrong:** They have zero on-premises servers, electricity, or datacenter hardware to feed into the TCO Calculator's datacenter model.
- **Why C is wrong:** Microsoft Cost Management analyzes and forecasts spend on *already deployed* Azure resources; nothing has been deployed yet.
- **Why D is wrong:** Azure Migrate discovers and assesses workloads for migration readiness and sizing, rather than serving as the primary interactive monthly billing calculator for AKS node/bandwidth quotes.

---

### Topic 7.3 Answer Key

**Question 7.3.1 — Correct Answer: C**
- **Why C is correct:** **Tags are NOT inherited in Azure.** Applying `CostCenter:FIN-100` to `Finance-Prod-RG` tags only the Resource Group container itself; none of the five child resources deployed inside it will receive the tag unless applied directly or enforced via Azure Policy.
- **Why A, B, and D are wrong:** Neither IaaS Virtual Machines nor PaaS Storage Accounts inherit Resource Group tags automatically.

**Question 7.3.2 — Correct Answers: B, C**
- **Why B and C are correct:** Azure Budgets evaluate both **actual** and **forecasted** spending against percentage thresholds (**B**), and crossing a threshold can send emails and invoke an **Azure Action Group** (**C**) to run Logic Apps, webhooks, or Azure Automation Runbooks.
- **Why A is wrong:** Crossing a Budget threshold **never** automatically shuts down or deallocates VMs by default; automation only occurs if you deliberately build and attach an Action Group + Runbook/Function.
- **Why D is wrong:** Budgets work across standard Azure subscription types (Pay-As-You-Go, MCA, EA, etc.), not exclusively Enterprise Agreements.
- **Why E is wrong:** Budgets monitor spending thresholds; they do not label resources with departmental metadata (that is the role of Resource Tags).

**Question 7.3.3 — Correct Answer: B**
- **Why B is correct:** **Credit alerts** are automatically generated in Enterprise Agreement (EA) / Azure Prepayment accounts when the organization's prepaid monetary credit balance reaches **90% or 100%** consumption.
- **Why A is wrong:** Budget alerts track user-configured spending thresholds (actual or forecasted) on subscriptions, RGs, or tags—not specifically the 90%/100% depletion of EA prepayment credits.
- **Why C is wrong:** Department spending quota alerts track individual EA department spending against a departmental quota, not the overarching enrollment prepayment credit balance.
- **Why D is wrong:** Azure Advisor issues optimization recommendations (e.g., idle VMs), not prepayment credit depletion alerts.

**Question 7.3.4 — Correct Answers: 1. Yes | 2. Yes | 3. Yes**
- **Statement 1 (Yes):** Azure supports **up to 50 tags** (`Name:Value` pairs) per Azure Resource Manager resource, Resource Group, or Subscription.
- **Statement 2 (Yes):** Microsoft Cost Management supports scheduled automated **Exports** of cost data to an Azure Storage Account and multi-cloud cost visibility for **AWS** via connectors.
- **Statement 3 (Yes):** Because tags are not inherited natively, using an **Azure Policy** with the **`Modify`** effect (such as the built-in *"Inherit a tag from the resource group"* policy) automatically writes the parent Resource Group's tag onto child resources.

**Question 7.3.5 — Correct Answer: C**
- **Why C is correct:** **Department spending quota alerts** are designed specifically for Enterprise Agreement (EA) enrollments configured with Departments, notifying department owners when departmental spend reaches configured thresholds (such as 50%, 75%, 90%, or 100%) of their assigned spending quota.
- **Why A is wrong:** Credit alerts monitor consumption of the enrollment-wide Azure Prepayment monetary credit balance (90%/100%), not per-department quotas.
- **Why B is wrong:** Budget alerts are user-defined budgets scoped to subscriptions/RGs/tags across any account type, whereas EA department quotas use **Department spending quota alerts**.
- **Why D is wrong:** Service Health alerts notify administrators of Azure platform outages, planned maintenance, and service advisories—not financial spending quotas.

# AZ-900 Full-Length Sample Final Practice Test

## Overview & Instructions

Welcome to the **AZ-900 Full-Length Sample Final Practice Test**. This timed simulation mirrors the domain weights, question formats, and scenario-based rigor of the official **Microsoft Certified: Azure Fundamentals (AZ-900)** certification exam.

- **Total Questions:** 50
- **Recommended Time:** 45–60 minutes (allow roughly 50–60 seconds per question, leaving 5–10 minutes to review flagged items)
- **Passing Benchmark:** **70% (35+ out of 50)** — mirrors Microsoft's **700 out of 1,000** scaled passing score
- **Question Formats Included:**
  - **Single Choice (28 questions):** Select the single best option (`A`–`D`).
  - **Multi-Select — Choose two (11 questions):** Select **two** correct options (`A`–`E`). On the live exam, partial credit may apply depending on item scoring, but treat each item as all-or-nothing during self-scoring for strict readiness.
  - **Yes/No Scenario (11 questions):** Evaluate three independent statements (`1`, `2`, `3`) as **Yes** or **No**. Score **1 point** only if all three statements are correct (strict grading), or track individual statement accuracy as a diagnostic bonus.

### Exam Domain Weight Blueprint

| Exam Domain | Blueprint Weight | Question Range | Question Count | Workbook Chapters |
| :--- | :---: | :---: | :---: | :--- |
| **Domain 1 — Describe Cloud Concepts** | **28%** | Questions 1–14 | 14 | Chapters 1–2 |
| **Domain 2 — Describe Azure Architecture and Services** | **38%** | Questions 15–33 | 19 | Chapters 3–6 |
| **Domain 3 — Describe Azure Management and Governance** | **34%** | Questions 34–50 | 17 | Chapters 7–9 |
| **Total** | **100%** | **Questions 1–50** | **50** | **Chapters 1–9** |

### Test-Taking Instructions

1. **Simulate real exam conditions:** Close all study notes, start a 45–60 minute timer, and answer all 50 questions without checking the Answer Key until you finish.
2. **Watch for AZ-900 "trap" words:** Pay close attention to keywords such as *solely*, *shared*, *minimum administrative effort*, *lowest cost*, *never traverses the public internet*, and *without waiting for a failover*.
3. **Record your answers separately:** Write down your selections (`1` through `50`) on paper or in a scratch file before scrolling down to the [Scoring Guide and Readiness Rubric](#scoring-guide-and-readiness-rubric) and [Answer Key and Detailed Explanations](#answer-key-and-detailed-explanations).

---

## Exam Questions

### Section 1: Domain 1 — Describe Cloud Concepts (Questions 1–14)

**Question 1 (Single Choice)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 1

Fabrikam migrates an on-premises Windows Server 2019 database server directly to an **Azure Virtual Machine** (IaaS). Two months after migration, Microsoft releases a critical security patch for the Windows Server operating system. According to the Microsoft Shared Responsibility Model, who is responsible for applying this operating system patch to the Virtual Machine?

- A. Fabrikam only
- B. Microsoft only
- C. Both Fabrikam and Microsoft share responsibility equally
- D. Neither party, because Azure automatically applies all guest OS patches in IaaS

**Question 2 (Single Choice)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 1

An aerospace defense contractor installs dedicated **Azure Stack Hub** hardware inside its own high-security, air-gapped facility to provide self-service virtual machine provisioning exclusively for cleared internal engineers. No external organizations can access this environment. Which cloud deployment model does this represent?

- A. Public cloud
- B. Hybrid cloud
- C. Multi-cloud
- D. Private cloud

**Question 3 (Multi-Select — Choose two)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 1

Tailspin Toys operates latency-sensitive robotic assembly line controllers inside its local factory datacenter while using Microsoft Azure to absorb seasonal e-commerce traffic surges every November and December. Which **two** advantages best explain why Tailspin Toys adopted a **hybrid cloud** deployment model? (Choose two.)

- A. The ability to keep latency-sensitive or regulated workloads on-premises while leveraging public cloud capacity on demand
- B. Complete elimination of all on-premises hardware maintenance and physical security responsibilities
- C. Guaranteed zero-cost data transfer between on-premises datacenters and all Azure regions
- D. Automatic conversion of legacy on-premises proprietary hardware into SaaS applications
- E. Flexibility to place each workload in the optimal environment based on compliance, performance, or cost requirements

**Question 4 (Single Choice)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 1

A fast-growing media company wants to stop locking cash into five-year server depreciation schedules and instead pay monthly based strictly on actual compute, storage, and bandwidth usage. Which financial transition does adopting Microsoft Azure enable?

- A. Shifting from Operational Expenditure (OpEx) to Capital Expenditure (CapEx)
- B. Shifting from Capital Expenditure (CapEx) to Operational Expenditure (OpEx) under a consumption-based model
- C. Replacing variable pricing with a mandatory five-year fixed hardware lease
- D. Eliminating all tax-deductible IT operating expenses

**Question 5 (Yes/No Scenario)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 1

Contoso uses three cloud services: **Azure Virtual Machines** (IaaS), **Azure App Service** (PaaS), and **Microsoft Dynamics 365** (SaaS). Evaluate each of the following statements regarding the Microsoft Shared Responsibility Model:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Across all three services (IaaS, PaaS, and SaaS), Contoso remains solely responsible for its information and data. | ☐ | ☐ |
| 2. In Azure App Service (PaaS), Microsoft is solely responsible for maintaining the physical datacenter and patching the underlying operating system. | ☐ | ☐ |
| 3. In Microsoft Dynamics 365 (SaaS), Contoso is responsible for installing application-level feature updates and security hotfixes. | ☐ | ☐ |

**Question 6 (Single Choice)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 1

A finance team deploys a monthly invoice-processing workflow using **Azure Functions** on the **Consumption plan**. The workflow runs for 45 minutes on the last day of every month and remains completely idle for the rest of the month. Which factor determines the compute cost of this Consumption-plan function app?

- A. A fixed 24/7 hourly VM reservation charge regardless of whether code executes
- B. The total disk capacity of the underlying Azure datacenter host
- C. Only the number of executions, execution duration, and memory consumed while the code actively runs
- D. A per-user SaaS seat license fee for every customer whose invoice is processed

**Question 7 (Yes/No Scenario)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 1

Your organization's finance and architecture teams are comparing traditional on-premises datacenters against cloud economics in Microsoft Azure. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Over-provisioning hardware in a traditional CapEx datacenter causes organizations to pay for idle capacity during normal business hours. | ☐ | ☐ |
| 2. Building a new on-premises private cloud shifts physical server purchase costs from CapEx to OpEx. | ☐ | ☐ |
| 3. Stopping and deallocating an Azure Virtual Machine halts compute billing, though storage charges for its managed OS disk continue. | ☐ | ☐ |

**Question 8 (Single Choice)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 2

An online learning portal experiences unpredictable traffic spikes whenever a course video goes viral on social media. Azure automatically provisions additional web server instances within minutes to handle the surge, and automatically removes those extra instances overnight when visitor traffic returns to normal. Which cloud benefit specifically describes this automatic addition and removal of resources based on real-time demand?

- A. Elasticity
- B. High availability
- C. Geo-redundancy
- D. Fault tolerance at the physical power grid

**Question 9 (Single Choice)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 2

A payment processing firm requires its checkout API to stay online even if an entire Azure datacenter suffers a catastrophic power or cooling failure. The architect deploys redundant application instances across three physically separated datacenters within the same Azure region. Which cloud benefit and Azure feature is the architect implementing?

- A. Elasticity using Azure Functions
- B. Predictability using the Azure TCO Calculator
- C. High availability using Availability Zones
- D. Governance using Azure Resource Locks

**Question 10 (Multi-Select — Choose two)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 2

An IT director is presenting the business value of cloud **predictability** to executive leadership. Which **two** Azure capabilities directly support **performance predictability** or **cost predictability**? (Choose two.)

- A. Purchasing physical spare hard drives in advance to keep in an on-premises storage closet
- B. Autoscaling and load balancing to maintain consistent application response times under fluctuating load
- C. Allowing every developer to deploy arbitrary VM sizes without budgets or templates
- D. Using the Azure Pricing Calculator, Azure Reservations, and Budgets to forecast and stabilize monthly spending
- E. Disabling monitoring telemetry so workloads never trigger alert notifications

**Question 11 (Single Choice)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 2

A startup wants to launch a custom Python REST API rapidly. Developers need built-in staging deployment slots, automatic OS and runtime patching, and integrated autoscaling—without managing virtual machines or Kubernetes clusters—while keeping full control over their custom application code. Which cloud service type and Azure service best fit this scenario?

- A. IaaS using Azure Virtual Machines
- B. SaaS using Microsoft 365
- C. DaaS using Azure Virtual Desktop
- D. PaaS using Azure App Service

**Question 12 (Yes/No Scenario)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 2

A cloud architect is explaining cloud manageability, scalability, and governance concepts to junior administrators. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. "Management of the cloud" involves managing cloud resources via tools such as the Azure Portal, Azure CLI, and automated templates. | ☐ | ☐ |
| 2. Vertical scaling (scaling up) requires adding more identical virtual machine instances behind a load balancer. | ☐ | ☐ |
| 3. Cloud governance benefits include enforcing standardized configurations, naming conventions, and compliance guardrails automatically across new deployments. | ☐ | ☐ |

**Question 13 (Single Choice)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 2

A 45-person architectural consultancy wants enterprise email, shared calendars, video conferencing, and cloud document co-authoring ready immediately on a per-user monthly subscription, with zero software development and zero infrastructure administration. Which cloud service type should the consultancy choose?

- A. Infrastructure as a Service (IaaS)
- B. Software as a Service (SaaS)
- C. Platform as a Service (PaaS)
- D. Bare-metal colocation

**Question 14 (Multi-Select — Choose two)**
> **Domain:** Domain 1 — Describe Cloud Concepts | **Chapter Ref:** Chapter 2

Which **two** statements accurately compare **Infrastructure as a Service (IaaS)** and **Platform as a Service (PaaS)** in Microsoft Azure? (Choose two.)

- A. IaaS provides customers with full administrative control over the guest operating system and installed system libraries.
- B. PaaS requires customers to manually apply hypervisor firmware patches on physical host servers.
- C. PaaS improves developer agility by abstracting away underlying OS patching and server infrastructure maintenance.
- D. IaaS prohibits customers from installing custom third-party commercial software.
- E. Both IaaS and PaaS remove all customer responsibility for managing user accounts and data classification.

---

### Section 2: Domain 2 — Describe Azure Architecture and Services (Questions 15–33)

**Question 15 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 3

A United States federal agency must host sensitive defense workloads in physically isolated datacenters operated exclusively by screened U.S. personnel, completely separated from standard commercial Azure regions. Which Azure environment meets this requirement?

- A. Availability Sets in East US 2
- B. Azure Container Instances in West US
- C. Azure Government (a sovereign region)
- D. A standard Resource Group protected by a ReadOnly lock

**Question 16 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 3

During major Azure platform updates, Microsoft rolls out changes to only one region in a geographic duo at a time, and prioritizes recovering one designated region first if a broad disaster impacts both locations. Which Azure architectural feature provides this coordinated resilience?

- A. Azure Region Pairs
- B. Availability Sets
- C. Virtual Network Peering
- D. Azure Resource Locks

**Question 17 (Multi-Select — Choose two)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 3

An Azure administrator is designing a Resource Group strategy for an application team. Which **two** statements about **Azure Resource Groups** are true? (Choose two.)

- A. Every Azure resource must belong to exactly one Resource Group at a time.
- B. A single Resource Group can contain resources deployed across multiple different Azure regions.
- C. Resource Groups can be nested inside other Resource Groups up to six levels deep.
- D. Deleting a Resource Group detaches its resources and moves them to the Subscription root without deleting them.
- E. All resources inside a Resource Group must match the Azure region selected for the Resource Group's metadata.

**Question 18 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 3

An enterprise operates 18 Azure subscriptions across Finance, HR, and Engineering. The security team needs to apply an Azure Policy restricting allowed VM SKUs across all Finance and HR subscriptions simultaneously—without affecting Engineering and without assigning the policy manually to each individual subscription. At which scope should the team organize those subscriptions and assign the policy?

- A. Inside a single Resource Group
- B. At the Azure Virtual Network subnet level
- C. Inside an Availability Zone
- D. At a Management Group containing the Finance and HR subscriptions

**Question 19 (Yes/No Scenario)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 3

An architect is reviewing how **Azure Resource Manager (ARM)** and the Azure management hierarchy operate. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Role-Based Access Control (RBAC) permissions assigned at a Subscription scope are inherited by all Resource Groups and resources inside that subscription. | ☐ | ☐ |
| 2. Every deployment request sent via the Azure Portal, Azure CLI, or Azure PowerShell is authenticated and authorized by Azure Resource Manager (ARM). | ☐ | ☐ |
| 3. An Azure Management Group hierarchy can be nested up to 10 levels deep beneath the Root Management Group. | ☐ | ☐ |

**Question 20 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 4

A media startup needs to run a containerized image-processing task for 10 minutes whenever a photographer uploads a batch of raw photos. They want rapid startup of isolated Docker containers billed per second, without provisioning Virtual Machines or managing a Kubernetes control plane. Which Azure compute service is the simplest fit?

- A. Azure Virtual Machine Scale Sets
- B. Azure Container Instances (ACI)
- C. Azure Kubernetes Service (AKS)
- D. Azure Virtual Desktop (AVD)

**Question 21 (Multi-Select — Choose two)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 4

An engineering firm employs remote contractors who need access to high-memory Windows 11 CAD workstations without storing sensitive design blueprints on personal laptops. Which **two** capabilities make **Azure Virtual Desktop (AVD)** well suited for this requirement? (Choose two.)

- A. Direct physical replacement of local residential internet fiber circuits
- B. Centralized desktop and application virtualization in Azure, keeping sensitive data off endpoint devices
- C. Automatic deployment of serverless Linux event triggers via HTTP webhooks
- D. Support for multi-session Windows 11 Enterprise, enabling multiple users to share a single VM efficiently
- E. Free unlimited GPU compute with zero Virtual Machine billing charges

**Question 22 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 4

A financial clearinghouse must link its primary on-premises trading datacenter to Azure Virtual Networks with predictable low latency, 10 Gbps dedicated bandwidth, and a strict compliance rule that network traffic **never traverses the public internet**. Which Azure networking service must they deploy?

- A. Site-to-Site Azure VPN Gateway
- B. Point-to-Site Azure VPN Gateway
- C. Azure ExpressRoute
- D. Azure Virtual Network Peering

**Question 23 (Yes/No Scenario)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 4

A network engineer is configuring Virtual Networks (VNets), VNet Peering, and Private Endpoints in Azure. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. By default, resources in two separate Azure Virtual Networks can communicate directly with one another without VNet Peering or a VPN Gateway. | ☐ | ☐ |
| 2. Traffic sent across VNet Peering stays on the Microsoft private backbone network and does not traverse the public internet. | ☐ | ☐ |
| 3. Azure Private Endpoint assigns a private IP address from your VNet to a PaaS resource such as Azure Storage, removing public internet exposure for that traffic. | ☐ | ☐ |

**Question 24 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 4

An organization wants to host its public domain's `A`, `MX`, and `CNAME` records on Microsoft's globally distributed anycast name servers, while also resolving private internal hostnames (such as `db.internal.contoso.local`) across linked Virtual Networks without exposing those internal names to the public internet. Which Azure service addresses both needs?

- A. Azure DNS (using Public DNS zones and Private DNS zones)
- B. Azure Bastion
- C. Azure DDoS Protection
- D. Azure Network Watcher

**Question 25 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 5

A healthcare compliance team must retain archived imaging records for 10 years. The files are accessed fewer than once every three years, and a retrieval wait time of several hours is acceptable when an audit occurs, provided monthly per-gigabyte storage cost is minimized. Which Azure Blob Storage access tier should they choose?

- A. Hot
- B. Cool
- C. Cold
- D. Archive

**Question 26 (Multi-Select — Choose two)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 5

A global reporting platform stores critical datasets in Azure Blob Storage. Management requires **16 nines (99.99999999999999%) durability** across paired geographic regions AND **continuous read-only access** to the secondary region's endpoint at any time without waiting for Microsoft to initiate a regional failover. Which **two** Azure Storage redundancy options meet both requirements? (Choose two.)

- A. Locally Redundant Storage (LRS)
- B. Zone-Redundant Storage (ZRS)
- C. Read-Access Geo-Redundant Storage (RA-GRS)
- D. Geo-Zone-Redundant Storage (GZRS)
- E. Read-Access Geo-Zone-Redundant Storage (RA-GZRS)

**Question 27 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 5

An IoT telemetry service ingests millions of semi-structured sensor readings daily—each keyed by `DeviceId` and `Timestamp` with flexible attributes—and requires fast, low-cost NoSQL key-value lookups without relational joins or fixed table schemas. Which Azure Storage service is built specifically for this use case?

- A. Azure Files
- B. Azure Table Storage
- C. Azure Queue Storage
- D. Azure Managed Disks

**Question 28 (Yes/No Scenario)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 5

A storage administrator is evaluating Azure Blob access tiers, offline data migration tools, and hybrid file sharing. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. The **Cold** blob access tier is an online tier optimized for infrequently accessed data stored for at least 90 days that still requires immediate millisecond retrieval without rehydration. | ☐ | ☐ |
| 2. **Azure Data Box** is an ideal choice for transferring tens of terabytes of data to Azure when the local office has a slow or unreliable internet connection. | ☐ | ☐ |
| 3. **Azure File Sync** requires migrating all on-premises Windows file servers to Linux containers before cloud tiering can be enabled. | ☐ | ☐ |

**Question 29 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 6

A security team configures a rule in **Microsoft Entra ID**: if an employee signs in from an unmanaged personal tablet outside the corporate network, Azure requires Multi-Factor Authentication (MFA) and blocks legacy protocols; if the employee signs in from a compliant corporate laptop inside headquarters, access is granted seamlessly. Which Microsoft Entra ID feature enforces this signal-based policy?

- A. Passwordless authentication with FIDO2 keys only
- B. Azure Resource Locks
- C. Conditional Access
- D. Microsoft Purview Information Protection

**Question 30 (Multi-Select — Choose two)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 6

An architect is modernizing an enterprise's security posture using Microsoft's **Zero Trust** framework. Which **two** practices represent core principles of Zero Trust? (Choose two.)

- A. Automatically trusting all network traffic that originates inside a private corporate subnet
- B. Verifying every access request explicitly using identity, device health, location, and risk signals
- C. Enforcing least-privilege access with Just-In-Time and Just-Enough-Access (JIT/JEA) controls
- D. Disabling encryption between microservices to reduce CPU overhead
- E. Hardcoding shared administrative passwords inside application configuration files

**Question 31 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 6

Developers building an e-commerce backend need a centralized, HSM-backed cloud service to store database connection strings, API secrets, cryptographic keys, and TLS/SSL certificates with full audit logging and access policies, eliminating hardcoded credentials in Git repositories. Which Azure service should they use?

- A. Azure Key Vault
- B. Azure Storage Explorer
- C. Azure Monitor Metrics
- D. Azure Service Health

**Question 32 (Yes/No Scenario)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 6

A cloud security engineer is reviewing **Microsoft Entra ID**, **Azure RBAC**, and **Microsoft Defender for Cloud**. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. **Single Sign-On (SSO)** allows a user to sign in once and access multiple connected applications without re-entering credentials for each app. | ☐ | ☐ |
| 2. In **Azure RBAC**, if a user holds the **Reader** role at the Subscription scope and the **Contributor** role on a specific Resource Group, the Subscription-level Reader role prevents the user from creating resources in that Resource Group. | ☐ | ☐ |
| 3. **Microsoft Defender for Cloud** provides a **Secure Score** and prioritized security recommendations across Azure, on-premises, and multi-cloud resources. | ☐ | ☐ |

**Question 33 (Single Choice)**
> **Domain:** Domain 2 — Describe Azure Architecture and Services | **Chapter Ref:** Chapter 6

As part of a **Defense in Depth** architecture, an engineer configures **Azure DDoS Protection** on public IP addresses, deploys **Azure Firewall** in a central hub VNet, and attaches **Network Security Groups (NSGs)** to application subnets. Which layers of the Defense in Depth model do these controls primarily safeguard?

- A. Physical security and Data layers
- B. Application and Identity layers
- C. Compute and Client endpoint layers
- D. Perimeter and Network layers

---

### Section 3: Domain 3 — Describe Azure Management and Governance (Questions 34–50)

**Question 34 (Single Choice)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 7

An IT director is preparing a board proposal to retire an aging on-premises datacenter. The director needs a report estimating **3-year to 5-year net cost savings** by comparing current on-premises server hardware, electricity, cooling, storage, and IT labor expenses against running equivalent workloads in Azure. Which tool generates this comparison?

- A. Azure Pricing Calculator
- B. Azure Total Cost of Ownership (TCO) Calculator
- C. Azure Advisor Cost Workbook
- D. Azure Resource Graph Explorer

**Question 35 (Multi-Select — Choose two)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 7

An organization wants to implement **Resource Tags** (such as `CostCenter: Finance` and `Env: Prod`) to support chargeback reporting across departments. Which **two** statements about Azure Resource Tags are accurate? (Choose two.)

- A. Tags applied to a Resource Group are automatically inherited by all resources inside it without any policy configuration.
- B. Tags use `name:value` metadata pairs that allow filtering and grouping expenses in Azure Cost Management + Billing.
- C. Azure Policy can be configured to require specific tags on new deployments or automatically copy tags from a parent Resource Group.
- D. Applying a `BudgetStop` tag automatically deallocates Virtual Machines when a monthly spend limit is reached.
- E. Resource tags can only be attached to Virtual Machines and cannot be applied to Storage Accounts or VNets.

**Question 36 (Single Choice)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 7

A production **Azure Storage Account** stores live application assets and continuously accepts new log uploads from web servers. An administrator wants to guarantee that **no user—not even a Subscription Owner—can accidentally delete the Storage Account**, while still allowing normal read/write operations and key rotations. Which resource lock should the administrator apply?

- A. A `CanNotDelete` (Delete) lock
- B. A `ReadOnly` lock
- C. An Azure Policy `DenyAction` on all HTTP GET requests
- D. A Microsoft Entra ID Conditional Access block policy

**Question 37 (Yes/No Scenario)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 7

A governance lead is clarifying the differences between **Azure Policy**, **Azure Policy Initiatives**, and **Azure RBAC**. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. **Azure Policy** evaluates resource configurations (such as allowed regions or required encryption) and can block non-compliant deployments even by Subscription Owners. | ☐ | ☐ |
| 2. **Azure RBAC** governs *who* can perform *which actions* on resources, whereas **Azure Policy** governs *what states or properties* resources must satisfy. | ☐ | ☐ |
| 3. An **Azure Policy Initiative** is used exclusively to grant temporary external guest access to a Resource Group. | ☐ | ☐ |

**Question 38 (Single Choice)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 7

An external auditor requests Microsoft's independent **SOC 2 Type II**, **ISO 27001**, and **FedRAMP** compliance audit reports and penetration-testing summaries for Azure datacenters. Which Microsoft portal provides access to these compliance documents?

- A. Azure Pricing Calculator
- B. Azure Monitor Logs
- C. Microsoft Service Trust Portal
- D. Azure Cloud Shell

**Question 39 (Yes/No Scenario)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 7

A cloud FinOps analyst is reviewing Azure billing mechanics, budgets, and data governance tools. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Inbound data transfer (**ingress**) into Azure datacenters is typically billed at a higher per-gigabyte rate than outbound data transfer (**egress**) to the internet. | ☐ | ☐ |
| 2. **Azure Budgets** in Cost Management + Billing can trigger notifications or automated Action Groups when actual or forecasted spending crosses defined thresholds. | ☐ | ☐ |
| 3. **Microsoft Purview** is a physical ruggedized shipping appliance used to transport petabytes of offline video files to Azure. | ☐ | ☐ |

**Question 40 (Single Choice)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 8

An engineer is troubleshooting a deployment from a restricted airport terminal kiosk where installing local software is blocked. The engineer needs an authenticated, browser-based shell with pre-installed **Azure CLI**, **Azure PowerShell**, and persistent Azure Files storage for scripts. Which tool should the engineer launch?

- A. Azure Storage Explorer
- B. Azure Migrate Appliance
- C. Local Windows PowerShell ISE
- D. Azure Cloud Shell

**Question 41 (Multi-Select — Choose two)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 8

A retail company operates 300 on-premises Linux servers, 20 Windows servers in AWS, and 40 Azure VMs. Management wants a unified Azure control plane to inventory all servers, enforce consistent **Azure Policy** guest configurations, and centralize monitoring across every environment. Which **two** capabilities make **Azure Arc** the right solution? (Choose two.)

- A. Azure Arc automatically converts all on-premises physical servers into serverless Azure Functions.
- B. Azure Arc projects non-Azure servers, Kubernetes clusters, and data services into Azure Resource Manager as manageable resources.
- C. Azure Arc replaces Microsoft Entra ID for all employee Active Directory logins.
- D. Azure Arc only supports Windows Server virtual machines running inside Azure regions.
- E. Azure Arc enables applying Azure governance tools—such as Tags, Azure Policy, and Azure Monitor—consistently across on-premises and multi-cloud machines.

**Question 42 (Single Choice)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 8

A platform engineering team wants to define Azure infrastructure using a **declarative Infrastructure as Code (IaC)** language that offers concise, readable syntax, modular reuse, and strong type checking compared to verbose JSON, while compiling directly into standard ARM templates during deployment. Which tool should they adopt?

- A. Bash procedural scripts using `curl` only
- B. Bicep
- C. Azure Service Health
- D. Azure Data Box

**Question 43 (Yes/No Scenario)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 8

A DevOps instructor is teaching Azure resource management tools and Infrastructure as Code principles. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Declarative ARM templates and Bicep files specify the desired target state of resources and support idempotent repeated deployments. | ☐ | ☐ |
| 2. **Azure CLI** uses cross-platform `az` commands, whereas **Azure PowerShell** uses `Verb-Noun` cmdlets such as `New-AzResourceGroup`. | ☐ | ☐ |
| 3. The **Azure Portal** supports deploying resources graphically, but cannot export an ARM template for an existing Resource Group. | ☐ | ☐ |

**Question 44 (Single Choice)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 8

A QA organization must spin up identical 15-resource test environments every Monday morning for 12 distributed teams and tear them down every Friday evening with zero manual portal clicks or configuration drift. Which deployment approach best meets this requirement?

- A. Clicking through the Azure Portal Marketplace manually each Monday
- B. Restarting virtual machines manually from the Azure Mobile App
- C. Automated provisioning using Bicep or ARM templates invoked via Azure CLI or Azure PowerShell pipelines
- D. Filing manual support tickets with Microsoft Support each week

**Question 45 (Single Choice)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 9

An architect wants an automated, built-in Azure service that continuously analyzes deployed resource configurations and telemetry to provide personalized recommendations across **Cost, Security, Reliability, Operational Excellence, and Performance**—such as identifying idle Virtual Machines or missing Availability Zone redundancy. Which service provides these recommendations?

- A. Azure Advisor
- B. Azure Bastion
- C. Azure ExpressRoute
- D. Azure Key Vault

**Question 46 (Multi-Select — Choose two)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 9

An operations engineer opens **Azure Service Health** to investigate alerts affecting services deployed in **West Europe**. Which **two** views are core components of **Azure Service Health**? (Choose two.)

- A. **Service Issues** — personalized alerts and root-cause updates about active outages impacting your specific Azure services and regions
- B. **TCO Calculator** — multi-year hardware and electricity savings estimator
- C. **Bicep Visualizer** — dependency graph preview for IaC templates
- D. **Resource Health** — diagnostic health history and current status of each individual Azure resource you operate
- E. **Key Vault Access Policies** — certificate rotation permissions

**Question 47 (Single Choice)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 9

A software team running an ASP.NET Core web app on Azure App Service needs Application Performance Management (APM) telemetry to trace slow HTTP requests end-to-end, capture unhandled exceptions, measure SQL dependency latency, and monitor live user page views. Which **Azure Monitor** feature provides these capabilities?

- A. Azure Monitor Metrics for host CPU only
- B. Azure Resource Locks
- C. Azure Service Health Planned Maintenance
- D. Application Insights

**Question 48 (Yes/No Scenario)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 9

A Site Reliability Engineer (SRE) is configuring monitoring, log queries, and outage notifications in Azure. Evaluate each statement:

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. **Azure Monitor Metrics** collect lightweight numerical time-series values (such as VM CPU utilization) at regular intervals for near-real-time alerting. | ☐ | ☐ |
| 2. **Azure Monitor Logs** store log and telemetry records in Log Analytics workspaces that can be queried using **Kusto Query Language (KQL)**. | ☐ | ☐ |
| 3. The public **Azure Status** webpage sends personalized SMS and webhook notifications scoped exclusively to your subscription's Resource Groups. | ☐ | ☐ |

**Question 49 (Single Choice)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 9

An SRE configures an Azure Monitor alert rule that triggers whenever an App Service Plan exceeds 85% CPU for 10 minutes. When fired, the rule must simultaneously send an email to the operations distribution list, send an SMS to the on-call engineer, and invoke an Azure Function webhook. Which Azure Monitor component defines *who* is notified and *what* automated actions run?

- A. Log Analytics Workspace
- B. Action Group
- C. Azure Policy Initiative
- D. Management Group

**Question 50 (Multi-Select — Choose two)**
> **Domain:** Domain 3 — Describe Azure Management and Governance | **Chapter Ref:** Chapter 9

An IT operations lead is preparing a monthly governance and reliability report. Which **two** tool-to-purpose pairings are accurate? (Choose two.)

- A. **Azure Status** — executes KQL queries against custom Linux syslog files inside Virtual Machines
- B. **Application Insights** — applies a `CanNotDelete` lock to prevent Resource Group deletion
- C. **Azure Service Health (Planned Maintenance)** — notifies your team in advance about upcoming Azure platform updates that could affect your deployed resources
- D. **Azure Monitor Metrics** — provides offline tape-archive storage for 10-year compliance backups
- E. **Azure Advisor (Cost pillar)** — identifies underutilized VMs or unattached disks and recommends right-sizing or Azure Reservations

---

## Scoring Guide and Readiness Rubric

### Score Bands & Recommended Next Steps

| Score Range | Percentage | Readiness Band | Recommended Action |
| :---: | :---: | :--- | :--- |
| **0–29** | **< 60%** | **Foundation Building Needed** | Do not schedule the exam yet. Re-read the detailed lectures and complete the active-recall Q&A sections across all weak chapters before retaking a full-length test. |
| **30–34** | **60–69%** | **Borderline / Nearly Ready** | You are close to passing, but vulnerable to exam-day phrasing traps (such as *Scalability vs. Elasticity*, *RBAC vs. Azure Policy*, and *GRS vs. RA-GRS*). Target the specific domains below 70% using the remediation table below. |
| **35–42** | **70–84%** | **Exam Ready (Passing Zone)** | You meet the 70% benchmark (equivalent to 700+ on the 1,000-point scale). Review every missed explanation in the Answer Key below, strengthen your lowest-scoring domain, and schedule your AZ-900 exam. |
| **43–50** | **85–100%** | **Mastery / High-Confidence Pass** | Strong mastery across all three AZ-900 domains. Do a quick pass through the Chapter High-Yield Cheat Sheets the evening before your exam and sit the test with confidence. |

### Domain-by-Domain Remediation Table

Calculate your score separately inside each domain to pinpoint exactly which workbook chapters need targeted review:

| Exam Domain | Question Range | Target Passing Score (70%) | Workbook Chapters to Review if Below Target | High-Yield Focus Areas |
| :--- | :---: | :---: | :--- | :--- |
| **Domain 1 — Describe Cloud Concepts** | **Q1–Q14** (14 pts) | **10+ / 14** | **Chapter 1** (Q1–Q7)<br>**Chapter 2** (Q8–Q14) | Shared Responsibility Matrix across IaaS/PaaS/SaaS; Public/Private/Hybrid; CapEx vs. OpEx; Scalability vs. Elasticity; Reliability & Predictability |
| **Domain 2 — Describe Azure Architecture and Services** | **Q15–Q33** (19 pts) | **14+ / 19** | **Chapter 3** (Q15–Q19)<br>**Chapter 4** (Q20–Q24)<br>**Chapter 5** (Q25–Q28)<br>**Chapter 6** (Q29–Q33) | Regions, AZs, Region Pairs, Management Groups; ACI/AKS/App Service/AVD; VNet Peering, ExpressRoute, Private Endpoint; Blob Tiers & LRS/ZRS/GRS/RA-GRS/GZRS/RA-GZRS; Entra ID, Conditional Access, Zero Trust, Key Vault, Defender for Cloud |
| **Domain 3 — Describe Azure Management and Governance** | **Q34–Q50** (17 pts) | **12+ / 17** | **Chapter 7** (Q34–Q39)<br>**Chapter 8** (Q40–Q44)<br>**Chapter 9** (Q45–Q50) | Pricing vs. TCO Calculator; Tags vs. Inheritance; Resource Locks (`CanNotDelete` vs. `ReadOnly`); Azure Policy vs. RBAC; Purview & Service Trust Portal; Cloud Shell, Azure Arc, Bicep vs. ARM; Advisor, Service Health vs. Azure Status, Monitor Metrics/Logs/KQL, Application Insights, Action Groups |

---

## Answer Key and Detailed Explanations

### Domain 1 Answer Key (Questions 1–14)

**Question 1 — Correct Answer: A**
- **Why A is correct:** In **Infrastructure as a Service (IaaS)** (such as Azure Virtual Machines), the customer retains sole responsibility for the **guest operating system**, including OS security patching, OS configuration, middleware, and applications.
- **Why B and C are wrong:** Microsoft is solely responsible for patching the physical host and hypervisor in IaaS, not the customer's guest OS. OS patching only shifts to Microsoft (or becomes managed) in **PaaS** and **SaaS**.
- **Why D is wrong:** Azure does not automatically take over sole OS patch ownership in IaaS by default; customers must manage updates (e.g., via Azure Update Manager or guest OS tools).

**Question 2 — Correct Answer: D**
- **Why D is correct:** A **Private cloud** uses cloud computing technologies (like Azure Stack Hub) on dedicated, single-tenant hardware owned or isolated exclusively for one organization inside its own datacenter or a dedicated isolated facility.
- **Why A is wrong:** Public cloud infrastructure is multi-tenant, operated by the cloud provider, and accessible over public endpoints or internet-connected networks.
- **Why B is wrong:** Hybrid cloud connects a private cloud/on-premises datacenter to a public cloud; here the facility is air-gapped with no public cloud integration described.
- **Why C is wrong:** Multi-cloud involves consuming services from two or more public cloud providers simultaneously.

**Question 3 — Correct Answers: A, E**
- **Why A is correct:** Hybrid cloud lets organizations keep latency-sensitive or strictly regulated workloads on-premises while bursting or scaling into the public cloud on demand.
- **Why E is correct:** A key business driver of hybrid cloud is workload placement flexibility—running each workload where compliance, latency, and cost metrics are optimal.
- **Why B is wrong:** Because the company still runs its local factory datacenter, it retains hardware maintenance and physical security responsibilities for the on-premises portion.
- **Why C is wrong:** Outbound data transfer (egress) from Azure regions incurs bandwidth charges; hybrid cloud does not grant zero-cost egress across all regions.
- **Why D is wrong:** Deploying hybrid cloud does not automatically rewrite or convert legacy on-premises hardware systems into SaaS applications.

**Question 4 — Correct Answer: B**
- **Why B is correct:** Migrating from purchasing physical servers upfront (**CapEx**) to paying monthly based on actual Azure resource usage (**OpEx**) is the core financial shift enabled by the cloud's consumption-based model.
- **Why A is wrong:** Cloud migration moves spending from CapEx to OpEx, not the reverse.
- **Why C is wrong:** Azure's consumption-based model uses pay-as-you-go variable billing (with optional reservations), not a mandatory five-year fixed hardware lease.
- **Why D is wrong:** OpEx IT expenses remain standard deductible operating costs; cloud adoption does not eliminate tax-deductible IT expenses.

**Question 5 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **Statement 1 (Yes):** Across IaaS, PaaS, and SaaS in the Microsoft Shared Responsibility Model, **Information and data**, **Devices**, and **Accounts and identities** are always the customer's responsibility.
- **Statement 2 (Yes):** In **PaaS** (such as Azure App Service), Microsoft is solely responsible for the physical datacenter, physical network, physical hosts, and the underlying **operating system**.
- **Statement 3 (No):** In **SaaS** (such as Microsoft Dynamics 365 or Microsoft 365), Microsoft manages and applies all application-level updates, feature rollouts, and security hotfixes.

**Question 6 — Correct Answer: C**
- **Why C is correct:** On the Azure Functions **Consumption plan**, compute billing is strictly serverless—you pay only for the number of executions, execution time, and memory used while the function is actively running (USD 0 compute charge while idle).
- **Why A is wrong:** A 24/7 VM reservation charge applies to always-on IaaS VMs or Dedicated App Service plans, not Consumption-plan serverless functions.
- **Why B is wrong:** Customers are never billed based on the total disk capacity of Microsoft's underlying physical host hardware.
- **Why D is wrong:** Azure Functions is a PaaS/serverless compute service, not a per-user SaaS licensed application.

**Question 7 — Correct Answers: 1. Yes | 2. No | 3. Yes**
- **Statement 1 (Yes):** In traditional CapEx sizing, teams must buy hardware for peak future demand, leaving unused servers sitting idle during normal traffic periods.
- **Statement 2 (No):** Building a new on-premises private cloud requires buying servers, racks, power, and cooling upfront—which remains **CapEx**, not OpEx.
- **Statement 3 (Yes):** Putting an Azure VM into the **Stopped (Deallocated)** state releases the compute hardware and stops per-second compute charges, while persistent storage charges for its managed OS/data disks still apply.

**Question 8 — Correct Answer: A**
- **Why A is correct:** **Elasticity** specifically refers to a cloud platform's ability to **automatically** scale resources out (add capacity) during unexpected demand spikes and scale back in (remove capacity) when demand subsides.
- **Why B is wrong:** High availability focuses on keeping an application online without downtime despite component failures, rather than dynamically adding/removing capacity for traffic surges.
- **Why C is wrong:** Geo-redundancy protects data across distant geographic regions against regional disasters.
- **Why D is wrong:** Physical power grid fault tolerance is a datacenter infrastructure reliability trait, not dynamic application autoscaling.

**Question 9 — Correct Answer: C**
- **Why C is correct:** Deploying across three physically separate **Availability Zones** (independent datacenters with separate power, cooling, and networking within a single Azure region) provides **high availability** and protects against single-datacenter failures (supporting Azure's 99.99% VM uptime SLA).
- **Why A is wrong:** Elasticity with Azure Functions addresses dynamic workload scaling, not datacenter-level physical redundancy.
- **Why B is wrong:** The Azure TCO Calculator estimates financial savings of cloud migration; it is not an availability architecture feature.
- **Why D is wrong:** Resource Locks prevent accidental deletion or modification of Azure resources; they do not provide datacenter fault tolerance.

**Question 10 — Correct Answers: B, D**
- **Why B is correct:** **Performance predictability** ensures consistent user experience under changing loads using cloud features such as autoscaling and load balancing.
- **Why D is correct:** **Cost predictability** enables accurate financial forecasting using tools like the Azure Pricing Calculator, Budgets, and Reservations/Savings Plans.
- **Why A is wrong:** Stockpiling spare hard drives is a CapEx maintenance practice that introduces upfront cost and logistical overhead.
- **Why C is wrong:** Unrestricted VM provisioning without governance or budgets causes unpredictable cost spikes ("bill shock").
- **Why E is wrong:** Disabling monitoring hides operational issues rather than making performance or costs predictable.

**Question 11 — Correct Answer: D**
- **Why D is correct:** **Azure App Service** is a **PaaS** offering purpose-built for web apps and REST APIs, providing deployment slots, integrated CI/CD, autoscaling, and managed OS/runtime patching while letting developers focus purely on application code.
- **Why A is wrong:** Azure Virtual Machines (IaaS) require the startup to patch and manage the guest OS and runtime environment manually.
- **Why B is wrong:** Microsoft 365 (SaaS) is a ready-to-use productivity suite, not a hosting platform for custom Python APIs.
- **Why C is wrong:** Azure Virtual Desktop provides virtualized Windows desktops and apps, not REST API hosting.

**Question 12 — Correct Answers: 1. Yes | 2. No | 3. Yes**
- **Statement 1 (Yes):** "Management **of** the cloud" refers to managing Azure cloud resources themselves using the Portal, CLI, PowerShell, ARM templates, Bicep, and Azure Monitor.
- **Statement 2 (No):** Adding more identical VM instances behind a load balancer is **horizontal scaling (scaling out)**. **Vertical scaling (scaling up)** means increasing the CPU, RAM, or disk size of an existing VM.
- **Statement 3 (Yes):** Cloud governance provides centralized guardrails—such as Azure Policy, RBAC, and standardized IaC templates—to enforce compliance across all deployments.

**Question 13 — Correct Answer: B**
- **Why B is correct:** **Software as a Service (SaaS)** delivers turnkey, vendor-managed applications (such as Microsoft 365) on a subscription basis with zero coding or server administration required.
- **Why A is wrong:** IaaS requires deploying and maintaining VMs, operating systems, and mail server software.
- **Why C is wrong:** PaaS is for building and deploying custom applications, not consuming ready-made enterprise email and conferencing tools.
- **Why D is wrong:** Bare-metal colocation involves renting physical rack space and managing all hardware and software yourself.

**Question 14 — Correct Answers: A, C**
- **Why A is correct:** Because IaaS exposes the guest OS to the customer, the customer has full administrative control over OS versions, drivers, and system libraries.
- **Why C is correct:** PaaS removes OS patching, hardware provisioning, and runtime maintenance tasks, allowing developers to ship code faster.
- **Why B is wrong:** Hypervisor and physical host firmware updates are always Microsoft's responsibility across IaaS, PaaS, and SaaS.
- **Why D is wrong:** IaaS customers are free to install custom or third-party software inside their VMs (subject to software licensing).
- **Why E is wrong:** Customers remain solely responsible for data classification and account access management in both IaaS and PaaS.

---

### Domain 2 Answer Key (Questions 15–33)

**Question 15 — Correct Answer: C**
- **Why C is correct:** **Azure Government** is an Azure **sovereign region** physically and logically isolated from commercial Azure, operated exclusively by screened U.S. citizens to meet strict federal compliance standards (such as FedRAMP High and DoD Impact Levels).
- **Why A is wrong:** East US 2 is a standard commercial Azure region, not an isolated government sovereign region.
- **Why B is wrong:** Standard Azure Container Instances in West US run on commercial multi-tenant Azure infrastructure.
- **Why D is wrong:** A Resource Lock prevents deletion or modification of resources; it does not provide physical datacenter isolation or screened sovereign operators.

**Question 16 — Correct Answer: A**
- **Why A is correct:** **Azure Region Pairs** connect two regions within the same geography (at least 300 miles apart where possible) to provide sequential platform updates (one region updated at a time) and prioritized disaster recovery order.
- **Why B is wrong:** Availability Sets protect VMs across fault and update domains inside a single datacenter, not across separate geographic regions.
- **Why C is wrong:** VNet Peering connects Virtual Networks for private IP routing; it does not govern Microsoft's regional platform update sequencing.
- **Why D is wrong:** Resource Locks protect individual resources or groups from accidental deletion or changes.

**Question 17 — Correct Answers: A, B**
- **Why A is correct:** Every Azure resource must exist in **exactly one Resource Group** at any given time (though many resources can later be moved between Resource Groups).
- **Why B is correct:** A Resource Group is a logical container whose metadata lives in one region, yet the resources inside it can be deployed across **multiple different Azure regions**.
- **Why C is wrong:** Resource Groups **cannot** be nested inside other Resource Groups (only Management Groups can be nested).
- **Why D is wrong:** Deleting a Resource Group permanently **deletes all resources** contained within it.
- **Why E is wrong:** Resources inside a Resource Group do not have to be in the same region as the Resource Group itself.

**Question 18 — Correct Answer: D**
- **Why D is correct:** **Management Groups** sit above Subscriptions in the Azure hierarchy. Grouping the Finance and HR subscriptions under a dedicated Management Group lets the team assign the Azure Policy once and have it inherited by all child subscriptions automatically—without touching Engineering.
- **Why A is wrong:** A Resource Group sits *inside* a single subscription and cannot govern multiple subscriptions.
- **Why B is wrong:** Subnets govern IP addressing and network traffic within a VNet, not cross-subscription Azure Policy governance.
- **Why C is wrong:** An Availability Zone is a physical datacenter grouping for high availability, not a policy management scope.

**Question 19 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **Statement 1 (Yes):** RBAC role assignments and Azure Policies cascade downward through the hierarchy: Management Group -> Subscription -> Resource Group -> Resource.
- **Statement 2 (Yes):** Every management-plane operation (Portal, CLI, PowerShell, SDKs, IaC) passes through **Azure Resource Manager (ARM)**, which authenticates the caller via Microsoft Entra ID and verifies RBAC/Policy before invoking the resource provider.
- **Statement 3 (No):** An Azure Management Group hierarchy supports a maximum depth of **6 levels** (not counting the Root Management Group or the Subscriptions themselves), not 10 levels.

**Question 20 — Correct Answer: B**
- **Why B is correct:** **Azure Container Instances (ACI)** is a serverless container service ideal for short-lived, burst, or event-driven container tasks without provisioning VMs or managing Kubernetes orchestration.
- **Why A is wrong:** VM Scale Sets manage Virtual Machines rather than lightweight serverless containers.
- **Why C is wrong:** Azure Kubernetes Service (AKS) adds cluster orchestration overhead best suited for complex, multi-container microservices architectures, whereas ACI is simpler for standalone 10-minute jobs.
- **Why D is wrong:** Azure Virtual Desktop provides virtualized Windows user desktops, not batch container execution.

**Question 21 — Correct Answers: B, D**
- **Why B is correct:** **Azure Virtual Desktop (AVD)** runs desktop sessions and CAD apps centrally inside Azure, streaming only display pixels to contractors' devices so sensitive blueprints stay off local laptops.
- **Why D is correct:** AVD uniquely supports **Windows 11 Enterprise multi-session**, allowing multiple concurrent users to share a single Azure VM, optimizing compute cost.
- **Why A is wrong:** AVD is a cloud virtualization service, not a physical ISP fiber circuit replacement.
- **Why C is wrong:** Serverless event triggers describe Azure Functions or Event Grid, not AVD.
- **Why E is wrong:** Customers still pay for the underlying Azure VMs, GPUs, and storage used by AVD session hosts.

**Question 22 — Correct Answer: C**
- **Why C is correct:** **Azure ExpressRoute** establishes a dedicated, private fiber connection through a connectivity provider between your on-premises network and Azure—providing predictable low latency, high bandwidth (up to 100 Gbps), and traffic that **never traverses the public internet**.
- **Why A and B are wrong:** Both Site-to-Site and Point-to-Site **Azure VPN Gateways** send encrypted IPsec/TLS tunnels **over the public internet**.
- **Why D is wrong:** VNet Peering connects Azure Virtual Networks to each other, not an on-premises datacenter to Azure.

**Question 23 — Correct Answers: 1. No | 2. Yes | 3. Yes**
- **Statement 1 (No):** Azure Virtual Networks are isolated security boundaries by default; VNets cannot communicate with each other unless explicitly connected via VNet Peering or a VPN Gateway.
- **Statement 2 (Yes):** VNet Peering routes traffic privately across the Microsoft global backbone network with low latency and no public internet traversal.
- **Statement 3 (Yes):** **Azure Private Endpoint** projects a PaaS service (like Azure Storage or Azure SQL) onto a private IP address inside your VNet, eliminating public internet access.

**Question 24 — Correct Answer: A**
- **Why A is correct:** **Azure DNS** hosts both **Public DNS zones** (globally distributed anycast name resolution for public records like `A`, `MX`, `CNAME`) and **Private DNS zones** (private internal hostname resolution across linked Virtual Networks).
- **Why B is wrong:** Azure Bastion provides secure browser-based RDP/SSH access to VMs without public IPs; it is not a DNS hosting service.
- **Why C is wrong:** Azure DDoS Protection mitigates volumetric and protocol flood attacks against public IP endpoints.
- **Why D is wrong:** Azure Network Watcher provides packet capture, connection troubleshooting, and flow log diagnostics.

**Question 25 — Correct Answer: D**
- **Why D is correct:** The **Archive** tier is an offline blob tier offering the lowest per-gigabyte storage cost in Azure, intended for long-term retention (minimum 180 days) where a multi-hour rehydration delay is acceptable.
- **Why A, B, and C are wrong:** **Hot**, **Cool**, and **Cold** are all *online* tiers offering immediate millisecond read access, which carry higher monthly storage rates than Archive.

**Question 26 — Correct Answers: C, E**
- **Why C is correct:** **RA-GRS** replicates data asynchronously to a paired secondary region (6 copies total, **16 nines durability**) and exposes a `-secondary` read endpoint for **continuous read access without waiting for a failover**.
- **Why E is correct:** **RA-GZRS** combines Zone-Redundant Storage in the primary region with geo-replication to the paired secondary region (**16 nines durability**) and also provides **continuous read-only secondary access** without failover.
- **Why A and B are wrong:** LRS (11 nines) and ZRS (12 nines) only replicate within a single primary region and do not survive a full regional outage.
- **Why D is wrong:** Standard GZRS replicates to the paired secondary region (16 nines), but the secondary copy cannot be read unless a failover occurs.

**Question 27 — Correct Answer: B**
- **Why B is correct:** **Azure Table Storage** is a scalable, schemaless NoSQL key-value store designed for structured/semi-structured non-relational data queried via `PartitionKey` and `RowKey`.
- **Why A is wrong:** Azure Files provides managed SMB/NFS shared network drives for files and folders.
- **Why C is wrong:** Azure Queue Storage is a message-buffering queue (up to 64 KB per message) for decoupling asynchronous application components.
- **Why D is wrong:** Azure Managed Disks provide block-level OS and data volumes attached to Azure Virtual Machines.

**Question 28 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **Statement 1 (Yes):** The **Cold** tier is an *online* tier optimized for infrequently accessed data kept for at least **90 days**, delivering immediate millisecond access without rehydration.
- **Statement 2 (Yes):** **Azure Data Box** provides a rugged, AES-256 encrypted physical appliance for offline shipment of large datasets when network bandwidth is slow or constrained.
- **Statement 3 (No):** **Azure File Sync** installs a lightweight agent directly on supported **Windows Server** file servers to synchronize and cloud-tier files with Azure Files; it does not require migrating to Linux containers.

**Question 29 — Correct Answer: C**
- **Why C is correct:** **Conditional Access** is Microsoft Entra ID's zero-trust policy engine that evaluates real-time signals (user identity, device compliance, IP location, application sensitivity) to allow access, require MFA, or block legacy protocols.
- **Why A is wrong:** FIDO2 security keys are a passwordless authentication method, not the policy engine evaluating device compliance and network location.
- **Why B is wrong:** Resource Locks protect Azure ARM resources against accidental deletion or updates, not user sign-in decisions.
- **Why D is wrong:** Microsoft Purview Information Protection classifies and labels documents/data, rather than enforcing sign-in MFA rules.

**Question 30 — Correct Answers: B, C**
- **Why B is correct:** **"Verify explicitly"** is the first pillar of Zero Trust—always authenticate and authorize based on all available signals (identity, location, device health, anomaly score).
- **Why C is correct:** **"Use least-privilege access"** (via JIT/JEA, RBAC, and risk-based adaptive policies) is the second pillar of Zero Trust (alongside **"Assume breach"**).
- **Why A is wrong:** Implicitly trusting internal corporate network traffic is the outdated "castle-and-moat" perimeter assumption that Zero Trust explicitly rejects.
- **Why D and E are wrong:** Disabling encryption and hardcoding credentials directly violate Zero Trust ("Assume breach") and secure engineering practices.

**Question 31 — Correct Answer: A**
- **Why A is correct:** **Azure Key Vault** is Azure's centralized, FIPS-validated/HSM-backed service for securely storing **secrets** (API keys, connection strings), **cryptographic keys**, and **TLS/SSL certificates** with RBAC/audit logging.
- **Why B is wrong:** Azure Storage Explorer is a desktop GUI client for managing storage blobs, files, queues, and tables.
- **Why C is wrong:** Azure Monitor Metrics collects numerical performance telemetry.
- **Why D is wrong:** Azure Service Health reports Azure platform outages and planned maintenance events.

**Question 32 — Correct Answers: 1. Yes | 2. No | 3. Yes**
- **Statement 1 (Yes):** **Single Sign-On (SSO)** enables a user to authenticate once and seamlessly access multiple authorized applications without repeatedly entering passwords.
- **Statement 2 (No):** Standard **Azure RBAC is additive** (unless an explicit Deny assignment exists via Blueprints/managed apps). Having **Contributor** at the Resource Group scope grants full resource creation/management permissions inside that Resource Group regardless of holding **Reader** at the Subscription scope.
- **Statement 3 (Yes):** **Microsoft Defender for Cloud** calculates a **Secure Score** and generates prioritized security posture recommendations across Azure, on-premises, and multi-cloud environments.

**Question 33 — Correct Answer: D**
- **Why D is correct:** **Azure DDoS Protection** and **Azure Firewall** guard the **Perimeter layer**, while **Network Security Groups (NSGs)** and subnet rules protect the **Network layer** in the Defense in Depth model.
- **Why A, B, and C are wrong:** Physical security covers datacenter access; Data covers encryption at rest/in transit; Identity covers MFA/Entra ID; Compute covers VM patching/endpoint protection; Application covers secure code and WAF input validation.

---

### Domain 3 Answer Key (Questions 34–50)

**Question 34 — Correct Answer: B**
- **Why B is correct:** The **Azure Total Cost of Ownership (TCO) Calculator** is built specifically to compare current on-premises infrastructure expenses (servers, databases, storage, power, cooling, networking, IT labor) against estimated Azure cloud costs over 1–5 years.
- **Why A is wrong:** The Azure Pricing Calculator estimates the monthly/annual cost of *new or planned Azure resources*, rather than comparing against existing on-premises datacenter operating expenses.
- **Why C is wrong:** Azure Advisor analyzes *already-deployed* Azure resources for cost optimization opportunities.
- **Why D is wrong:** Azure Resource Graph Explorer queries deployed Azure resource inventory and properties.

**Question 35 — Correct Answers: B, C**
- **Why B is correct:** **Resource Tags** are `name:value` pairs attached to resources/Resource Groups so finance teams can slice, filter, and allocate costs in **Azure Cost Management + Billing**.
- **Why C is correct:** Although tags are not inherited automatically by default, **Azure Policy** includes built-in policies to enforce mandatory tags at deployment or copy/inherit tags from the parent Resource Group.
- **Why A is wrong:** This is a classic AZ-900 trap: Resource Group tags are **not** inherited automatically by child resources unless enforced via Azure Policy or IaC.
- **Why D is wrong:** Tags are metadata only; they do not automatically stop or deallocate VMs (budgets with Action Groups handle automated webhook/runbook actions).
- **Why E is wrong:** Resource tags are supported across virtually all Azure resource types, including Storage Accounts, VNets, App Services, and SQL Databases.

**Question 36 — Correct Answer: A**
- **Why A is correct:** A **`CanNotDelete` (Delete)** lock prevents any user—even a Subscription Owner—from deleting the Storage Account, while still permitting authorized users and applications to read, upload blobs, and rotate keys.
- **Why B is wrong:** A **`ReadOnly`** lock blocks *all* state-modifying control-plane operations (and operations like listing/regenerating storage account keys or updating properties), which would disrupt administrative updates and certain storage operations.
- **Why C is wrong:** Blocking HTTP GET requests would break normal asset downloads and reads.
- **Why D is wrong:** Conditional Access governs user authentication and session conditions, not ARM resource deletion locks.

**Question 37 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **Statement 1 (Yes):** **Azure Policy** evaluates resource configurations against governance rules and can deny non-compliant deployments even when attempted by a Subscription Owner.
- **Statement 2 (Yes):** **Azure RBAC** controls *who* can perform *what actions* (authorization), whereas **Azure Policy** controls *what configurations/properties* resources are permitted to have (compliance).
- **Statement 3 (No):** An **Azure Policy Initiative** is a logical collection of related Azure Policy definitions grouped together to simplify tracking and assignment toward a unified compliance goal (such as NIST or ISO 27001)—it is not an external guest access mechanism.

**Question 38 — Correct Answer: C**
- **Why C is correct:** The **Microsoft Service Trust Portal** is Microsoft's public/authenticated portal hosting independent third-party audit reports (**SOC 1/2/3**, **ISO 27001**, **FedRAMP**, **GDPR**, **PCI-DSS**), compliance guides, and penetration-test summaries.
- **Why A is wrong:** The Azure Pricing Calculator estimates cloud service costs.
- **Why B is wrong:** Azure Monitor Logs stores your tenant's operational telemetry, not Microsoft's datacenter compliance audit PDFs.
- **Why D is wrong:** Azure Cloud Shell is an interactive browser command-line environment for resource management.

**Question 39 — Correct Answers: 1. No | 2. Yes | 3. No**
- **Statement 1 (No):** **Inbound data transfer (ingress)** into Azure datacenters is generally **free (USD 0)**, whereas **outbound data transfer (egress)** leaving Azure regions to the internet incurs per-gigabyte bandwidth charges.
- **Statement 2 (Yes):** **Azure Budgets** monitor actual and forecasted monthly/quarterly spend and trigger email notifications or automated Action Groups when thresholds are reached.
- **Statement 3 (No):** **Microsoft Purview** is a unified **data governance and compliance** platform (data cataloging, lineage, classification, and sensitivity labeling); the physical ruggedized shipping device is **Azure Data Box**.

**Question 40 — Correct Answer: D**
- **Why D is correct:** **Azure Cloud Shell** runs directly inside a web browser (requiring zero local installation), comes pre-authenticated with **Azure CLI** and **Azure PowerShell**, and persists user scripts on a mounted Azure Files share.
- **Why A is wrong:** Azure Storage Explorer is a locally installed desktop application for managing storage data, not a browser-based CLI/PowerShell terminal.
- **Why B is wrong:** Azure Migrate Appliance is deployed inside on-premises hypervisors to discover servers for migration.
- **Why C is wrong:** Local Windows PowerShell ISE requires local installation/configuration on the workstation, which is blocked on the kiosk.

**Question 41 — Correct Answers: B, E**
- **Why B is correct:** **Azure Arc** extends Azure Resource Manager (ARM) by projecting non-Azure servers, Kubernetes clusters, and data services into Azure as first-class manageable resources.
- **Why E is correct:** Once onboarded to Azure Arc, on-premises and multi-cloud servers can be governed consistently using **Azure Policy**, **Tags**, **RBAC**, **Azure Monitor**, and **Microsoft Defender for Cloud**.
- **Why A is wrong:** Azure Arc manages existing servers in place; it does not convert physical machines into Azure Functions.
- **Why C is wrong:** Azure Arc does not replace Microsoft Entra ID or Active Directory for employee identity sign-in.
- **Why D is wrong:** Azure Arc supports both Windows and Linux servers, Kubernetes clusters, and SQL servers hosted *outside* Azure (on-premises, AWS, GCP).

**Question 42 — Correct Answer: B**
- **Why B is correct:** **Bicep** is Microsoft's modern **declarative Infrastructure as Code (IaC)** domain-specific language for Azure, offering clean, concise syntax, modularity, and static type validation while transpiling directly into standard ARM JSON templates.
- **Why A is wrong:** Imperative `curl` scripts are procedural, brittle, and lack declarative state validation or ARM template transpilation.
- **Why C is wrong:** Azure Service Health reports platform outages and maintenance, not infrastructure provisioning code.
- **Why D is wrong:** Azure Data Box is an offline bulk data-transfer appliance.

**Question 43 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **Statement 1 (Yes):** Declarative ARM templates and Bicep files declare the desired end state rather than step-by-step commands, and repeated runs are **idempotent** (producing the same result without duplicating resources).
- **Statement 2 (Yes):** **Azure CLI** uses cross-platform `az` commands (e.g., `az group create`), while **Azure PowerShell** uses `Verb-Noun` cmdlets (e.g., `New-AzResourceGroup`).
- **Statement 3 (No):** The **Azure Portal** includes an **Export template** feature on both individual resources and Resource Groups so administrators can download reusable ARM JSON templates directly from graphical deployments.

**Question 44 — Correct Answer: C**
- **Why C is correct:** Combining declarative **Bicep or ARM templates** with automated **Azure CLI or Azure PowerShell** pipelines guarantees rapid, repeatable, drift-free provisioning and teardown every week with zero manual clicks.
- **Why A is wrong:** Manual Marketplace clicks each week are slow, error-prone, and invite configuration drift.
- **Why B is wrong:** Restarting existing VMs does not provision and tear down fresh 15-resource test environments.
- **Why D is wrong:** Microsoft Support does not manually build and destroy customer QA environments on a weekly schedule.

**Question 45 — Correct Answer: A**
- **Why A is correct:** **Azure Advisor** is Azure's free, personalized cloud consultant that inspects telemetry and resource configurations to recommend improvements across five pillars: **Cost, Security, Reliability, Operational Excellence, and Performance**.
- **Why B is wrong:** Azure Bastion provides secure browser-based RDP/SSH access to VMs without exposing public IPs.
- **Why C is wrong:** Azure ExpressRoute provides private dedicated network connectivity to on-premises datacenters.
- **Why D is wrong:** Azure Key Vault securely stores secrets, keys, and certificates.

**Question 46 — Correct Answers: A, D**
- **Why A is correct:** **Service Issues** in Azure Service Health shows active incidents scoped specifically to the regions and services your subscription uses, along with incident tracking and root-cause summaries.
- **Why D is correct:** **Resource Health** diagnoses the availability status and platform-event history of each individual Azure resource (such as a specific VM or database).
- **Why B is wrong:** The TCO Calculator is a pre-migration financial estimation tool, not a Service Health view.
- **Why C is wrong:** Bicep Visualizer is a VS Code IaC extension feature, not part of Azure Service Health.
- **Why E is wrong:** Key Vault Access Policies govern permissions on secrets, keys, and certificates.

**Question 47 — Correct Answer: D**
- **Why D is correct:** **Application Insights** (a feature of **Azure Monitor**) provides full Application Performance Management (APM) for live web applications, including distributed request tracing, exception tracking, dependency latency analysis, and user telemetry.
- **Why A is wrong:** Host-level CPU metrics alone cannot trace HTTP requests, unhandled exceptions, or SQL dependency latency inside application code.
- **Why B is wrong:** Resource Locks prevent accidental deletion or modification of Azure resources.
- **Why C is wrong:** Planned Maintenance alerts notify you about upcoming Azure platform updates, not application-code performance issues.

**Question 48 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **Statement 1 (Yes):** **Azure Monitor Metrics** collect lightweight numerical time-series data at regular intervals, ideal for near-real-time dashboards and fast threshold alerts.
- **Statement 2 (Yes):** **Azure Monitor Logs** organize log records inside Log Analytics workspaces and use **Kusto Query Language (KQL)** for deep analytics and correlation.
- **Statement 3 (No):** **Azure Status** (`status.azure.com`) is a public, unauthenticated global status page for broad outages; it does not send personalized alerts. Personalized alerts via SMS or webhooks use **Azure Service Health** paired with **Action Groups**.

**Question 49 — Correct Answer: B**
- **Why B is correct:** An **Action Group** in Azure Monitor defines the collection of notification channels (email, SMS, push notifications, voice) and automated actions (Azure Functions, Logic Apps, Webhooks, Automation Runbooks) executed when an alert triggers.
- **Why A is wrong:** A Log Analytics Workspace stores and queries log data; it does not define alert notification/webhook destinations by itself.
- **Why C is wrong:** An Azure Policy Initiative groups governance compliance rules, not monitoring alert notification targets.
- **Why D is wrong:** A Management Group is an organizational hierarchy container for subscriptions.

**Question 50 — Correct Answers: C, E**
- **Why C is correct:** **Azure Service Health (Planned Maintenance)** alerts operations teams ahead of scheduled Azure platform updates that may affect or reboot deployed resources.
- **Why E is correct:** **Azure Advisor (Cost pillar)** inspects resource utilization to flag idle VMs, underutilized ExpressRoute circuits, or unattached disks and recommends right-sizing or Reservations.
- **Why A is wrong:** KQL queries against VM logs are executed in **Azure Monitor Logs (Log Analytics)**, not on the public Azure Status page.
- **Why B is wrong:** Preventing Resource Group deletion is performed by an ARM **`CanNotDelete` Resource Lock**, not Application Insights.
- **Why D is wrong:** Long-term cold/archival backups belong in **Azure Blob Storage (Cold or Archive tier)**, not Azure Monitor Metrics.

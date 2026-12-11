# Chapter 8: Azure Governance and Compliance

- **Exam Domain:** Domain 3 — Describe Azure Management and Governance
- **Exam Domain Weight:** 30–35% (Chapter 8 covers Part 2 of Domain 3)
- **Topics Covered:**
  - Topic 8.1: Azure Policy and Policy Initiatives
  - Topic 8.2: Resource Locks and Scope Inheritance
  - Topic 8.3: Microsoft Purview, Service Trust Portal, and Regulatory Compliance
- **Learning Objectives:**
  - Explain how Azure Policy enforces organizational standards and assesses compliance across Azure resources.
  - Differentiate between policy definitions, policy initiatives (policy sets), scopes, exclusions, and policy effects (`Deny`, `Audit`, `Append`, `Modify`, `DeployIfNotExists`).
  - Contrast Azure Policy with Azure Role-Based Access Control (RBAC) in terms of permissions versus resource configuration.
  - Describe how `CanNotDelete` and `ReadOnly` resource locks protect resources, how scope inheritance and lock precedence work, and who can manage locks.
  - Identify the roles of Microsoft Purview, the Service Trust Portal (STP), Compliance Manager, and the Microsoft Privacy Statement in data governance and regulatory compliance.

---

## Detailed Lectures

### Topic 8.1: Azure Policy and Policy Initiatives

#### First Principles: Why Do We Need Azure Policy?
Imagine managing a large city's construction projects. You issue keycards and building permits to licensed contractors so they are authorized to enter construction sites and build structures. That access control system answers: **"Who is allowed to build here?"**

However, having a valid contractor's badge does not stop a contractor from building a 20-story skyscraper in a neighborhood zoned exclusively for two-story residential homes, or using flammable materials where fire codes require steel and concrete. For that, the city needs a **building code** and a **building inspector** who checks every blueprint against city standards before construction begins—and periodically inspects existing buildings to flag violations.

In Microsoft Azure:
- **Azure RBAC** (covered in Chapter 7) is the **keycard system**—it controls *who* can perform *what actions* on Azure resources.
- **Azure Policy** is the **building code and inspector**—it evaluates the *properties and configurations* of Azure resources against your organization's business rules and compliance standards.

Whether a resource is deployed via the Azure Portal, Azure CLI, PowerShell, ARM templates, Bicep, or Terraform, every deployment passes through **Azure Resource Manager (ARM)**. Azure Policy plugs directly into ARM to inspect resource properties before creation or modification, and continuously scans existing resources to report their compliance state.

#### Common Real-World Azure Policy Use Cases
Organizations use Azure Policy to enforce operational, cost, security, and regulatory guardrails automatically:
- **Cost Control (Allowed VM SKUs):** Restrict developers in a non-production subscription to deploying only B-series or D-series VMs, preventing accidental deployment of expensive M-series or GPU VMs.
- **Data Residency and Sovereignty (Allowed Locations):** Allow resources to be deployed only in `westeurope` and `northeurope` to comply with regional data residency requirements (such as GDPR).
- **Billing and Governance (Require a Tag):** Require every resource group or resource to include a `CostCenter` or `Environment` tag before deployment succeeds.
- **Security Baseline Enforcement:** Require HTTPS-only traffic on all Azure Storage Accounts, enforce TLS 1.2+, or require disk encryption on Virtual Machines.

#### Policy Definitions vs. Policy Initiatives (Policy Sets)
To keep rules modular and manageable at enterprise scale, Azure Policy separates individual rules from compliance bundles.

1. **Policy Definition:**
   A **policy definition** is a single rule expressed in JSON that evaluates one specific condition and triggers one defined effect.
   - **Built-in definitions:** Microsoft provides hundreds of ready-to-use built-in policy definitions (e.g., *Allowed locations*, *Allowed virtual machine size SKUs*, *Require a tag and its value on resources*).
   - **Custom definitions:** Organizations can author custom JSON policy definitions for specialized internal rules.
   - **Parameters:** Definitions accept parameters so you can reuse the same logic across different teams. For example, the single *Allowed locations* definition can take `["eastus", "westus"]` for your US team and `["uksouth", "ukwest"]` for your UK team.

2. **Policy Initiative (Policy Set):**
   Real-world compliance frameworks rarely consist of a single rule—meeting ISO 27001, NIST SP 800-53, or PCI DSS requires dozens or hundreds of individual controls. Assigning 80 policy definitions one by one would be tedious and error-prone.
   A **policy initiative** (also called a **policy set**) groups multiple related policy definitions together toward a single overarching compliance goal.
   - Assigning one initiative assigns all included policy definitions in a single step.
   - Azure Policy aggregates compliance across the entire initiative, giving auditors and security teams a unified compliance percentage and drill-down dashboard (for example, the built-in **Microsoft Cloud Security Benchmark** or **ISO 27001:2013** initiative).

| Feature | Policy Definition | Policy Initiative (Policy Set) |
| :--- | :--- | :--- |
| **Purpose** | Defines a single compliance rule and its effect | Groups multiple policy definitions toward one compliance goal |
| **Granularity** | One condition (e.g., "Allowed locations") | Dozens or hundreds of related rules (e.g., "PCI DSS v4.0") |
| **Assignment** | Assigned individually to a scope | Assigned as a single unit to a scope |
| **Reporting** | Tracks compliance for that single rule | Tracks overall initiative compliance plus per-policy breakdown |
| **Best Used For** | Targeted guardrails (tags, VM sizes, regions) | Industry standards, security baselines, multi-rule governance |

#### Policy Assignments, Scopes, and Exclusions
Creating a policy definition or initiative does nothing until you create a **policy assignment** at a specific **scope**. Azure Policy follows the four-level Azure resource hierarchy:

```
Management Group  ──►  Subscription  ──►  Resource Group  ──►  Individual Resource
```

- **Inheritance:** A policy assigned at a higher scope (such as a Management Group or Subscription) automatically inherits downward to all child subscriptions, resource groups, and resources beneath it.
- **Exclusions:** Sometimes an overarching rule needs a controlled exception. When creating a policy assignment, you can specify **exclusions** at any child scope. For example, you might assign an *Allowed VM SKUs* policy at the Subscription level while excluding a specialized `rg-ai-research` Resource Group that genuinely requires GPU VMs.

#### Policy Effects: How Azure Policy Responds
Every policy definition includes an **effect** that determines what Azure Policy does when a resource matches the non-compliant condition:

| Policy Effect | Behavior on New / Updated Resources | Behavior on Existing Resources | Typical Use Case |
| :--- | :--- | :--- | :--- |
| **`Deny`** | Blocks the ARM deployment or update; returns an error to the user | **Not deleted or stopped**; flagged as **Non-compliant** | Hard guardrails (allowed regions, allowed VM SKUs, required tags) |
| **`Audit`** | Allows deployment to succeed; logs a warning in the Activity Log | Flagged as **Non-compliant** in the Policy dashboard | Testing a new policy's impact before switching to `Deny` |
| **`Append`** | Adds specified fields/properties to the ARM request during creation/update | Flagged as **Non-compliant** (does not retroactively rewrite) | Automatically adding default network rules or tags on deployment |
| **`Modify`** | Adds, updates, or removes tags/properties during creation/update | Can be fixed via a **remediation task** (uses a Managed Identity) | Enforcing and retroactively fixing tags (e.g., inherit tag from Resource Group) |
| **`DeployIfNotExists`** | Evaluates after deployment; deploys a companion ARM template if a child/related resource is missing | Can be fixed via a **remediation task** (uses a Managed Identity) | Automatically enabling diagnostic settings, Azure Monitor agents, or backups |
| **`Disabled`** | Skips evaluation without deleting the assignment | Not evaluated | Temporarily pausing a rule during maintenance or troubleshooting |

> **Exam Tip:** Assigning a `Deny` policy **never deletes or disables existing non-compliant resources**. If a VM was deployed in `japaneast` last month and today you assign a `Deny` policy allowing only `eastus`, the existing VM continues running uninterrupted, appears as **Non-compliant** in the Azure Policy compliance blade, and requires manual remediation or migration. Only *new* deployments or updates to non-compliant properties are blocked.

> **Exam Tip:** Remember the difference between **`Audit`** and **`Deny`** when rolling out new governance rules. Organizations start with **`Audit`** to observe which teams or templates would fail without breaking production workflows, and only switch to **`Deny`** once teams have adjusted. For automatically fixing missing tags or missing companion resources on existing resources, **`Modify`** and **`DeployIfNotExists`** pair with **remediation tasks** backed by a Managed Identity.

#### The Classic Exam Distinction: Azure Policy vs. Azure RBAC
One of the most frequently tested concepts on the AZ-900 exam is knowing when to use **Azure Policy** versus **Azure RBAC**. They complement each other, but they solve fundamentally different problems.

| Dimension | Azure RBAC | Azure Policy |
| :--- | :--- | :--- |
| **Core Question Answered** | *Who* can perform *what actions* on *which resources*? | *What properties and configurations* are resources allowed to have? |
| **Primary Focus** | User/identity permissions (`Read`, `Write`, `Delete`, `Action`) | Resource state, compliance, and configuration standards |
| **Example Rule** | "Allow the DevOps group to create and delete VMs in `rg-dev`." | "Allow VMs only of size `Standard_B2s` in `eastus` with a `CostCenter` tag." |
| **Can an Owner Bypass It?** | An Owner holds full RBAC permissions on the scope | **No!** Even an **Owner** cannot deploy a resource that violates an active `Deny` policy |
| **Default Behavior** | Explicit allow (denied unless a role assignment grants access) | Evaluates rules assigned to scope (flags or denies violations) |

> **Exam Tip:** If an exam question asks *"How do you prevent even a Subscription Owner from deploying Virtual Machines in unauthorized regions or unapproved SKU sizes?"*, the answer is **Azure Policy** (with a `Deny` effect), NOT RBAC. RBAC cannot restrict *which* VM SKU or region a `Contributor` or `Owner` chooses; Azure Policy inspects the resource properties regardless of who submits the deployment.

---

### Topic 8.2: Resource Locks and Scope Inheritance

#### First Principles: Protecting Against Human Error
Consider a critical fire-suppression shutoff valve in a data center. Authorized facility engineers *must* have permission to work inside that room (RBAC). Yet even the most experienced engineer can accidentally bump the wrong lever or misread a label during a 2:00 AM maintenance window. To prevent catastrophic mistakes, engineers place a **physical safety cover** or **padlock** over the switch. To flip that switch, someone must deliberately unlock and remove the safety cover first—forcing a conscious second check.

In Azure, **Resource Locks** provide that safety cover. Even when administrators hold legitimate **Owner** or **Contributor** RBAC permissions to manage production workloads, a resource lock prevents accidental deletion or unexpected modification of critical infrastructure—such as production Virtual Networks, ExpressRoute gateways, Azure SQL Databases, or Storage Accounts holding compliance archives.

#### Lock Types: `CanNotDelete` vs. `ReadOnly`
Azure offers two distinct lock levels:

1. **`CanNotDelete` (Delete Lock):**
   - Authorized users can **read and modify** the resource normally.
   - Authorized users **cannot delete** the resource.
   - **Real-world example:** A production Azure SQL Database or Virtual Network. Database administrators still need to scale DTUs, adjust firewall rules, or create tables (modifications), while being protected from accidentally deleting the entire database or VNet.

2. **`ReadOnly` (Read-Only Lock):**
   - Authorized users can **only read** the resource and its properties.
   - Authorized users **cannot modify or delete** the resource.
   - **Real-world example:** A centralized ExpressRoute circuit, a golden shared image, or a finalized archive Storage Account whose configuration must never change.

| Capability | No Lock | `CanNotDelete` Lock | `ReadOnly` Lock |
| :--- | :--- | :--- | :--- |
| **Read resource & properties** | Allowed (per RBAC) | Allowed (per RBAC) | Allowed (per RBAC) |
| **Modify resource configuration** | Allowed (per RBAC) | Allowed (per RBAC) | **Blocked** |
| **Delete resource** | Allowed (per RBAC) | **Blocked** | **Blocked** |
| **Who is affected?** | N/A | **All users**, including Owners | **All users**, including Owners |

#### Crucial Side Effects of `ReadOnly` Locks
Applying a `ReadOnly` lock does more than block clicking "Save" or "Delete" in the portal. In Azure Resource Manager, any operation implemented as an HTTP `POST`, `PUT`, `PATCH`, or `DELETE` against the resource plane is treated as a modification and blocked by a `ReadOnly` lock.

Common unexpected impacts of a `ReadOnly` lock include:
- **Storage Accounts:** Blocks `listKeys` (retrieving Storage Account access keys), because ARM exposes `listKeys` as a `POST` operation. Users and applications attempting to fetch keys via ARM will fail!
- **Virtual Machines:** Blocks starting, stopping, or restarting the VM, because changing a VM's power state modifies its resource state.
- **App Services / Web Apps:** Blocks swapping deployment slots, restarting the app, or modifying application settings.
- **Resource Groups:** Blocks creating *any new resources* inside a `ReadOnly`-locked Resource Group, because adding a child resource modifies the Resource Group.

> **Exam Tip:** On the AZ-900 exam, watch carefully for scenarios describing a `ReadOnly` lock on a Storage Account or Virtual Machine. Remember: **`ReadOnly` blocks ALL modifications, including listing storage account keys (`listKeys`), creating new resources inside a locked Resource Group, and starting/stopping a locked VM.** If users still need to modify settings or add resources while being prevented from deleting the Resource Group, use **`CanNotDelete`**, not `ReadOnly`.

#### Scope Inheritance and Lock Precedence
Just like RBAC and Azure Policy, Resource Locks can be applied at three scopes:
- **Subscription**
- **Resource Group**
- **Individual Resource**

Two critical inheritance rules govern how locks behave:
1. **Top-Down Inheritance:** When you apply a lock at a parent scope (Subscription or Resource Group), **all child resources inherit that lock automatically**—including any new resources created inside that scope in the future.
   - *Important nuance:* If you apply a `CanNotDelete` lock to a Resource Group, you cannot delete the Resource Group *and* you cannot delete any individual VM, Storage Account, or VNet inside that Resource Group until the lock is removed.
2. **Most Restrictive Lock Wins:** If multiple locks apply to a resource through inheritance or direct assignment, the **most restrictive lock takes precedence** (`ReadOnly` is more restrictive than `CanNotDelete`).
   - *Example:* Subscription `Sub-Prod` has a `CanNotDelete` lock. Inside it, `rg-network` has a `ReadOnly` lock. A Virtual Network inside `rg-network` inherits both locks, and **`ReadOnly` wins**—nobody can modify or delete that Virtual Network.

#### Who Can Bypass or Manage Resource Locks?
- **No user can bypass an active lock:** Not even a Subscription **Owner** or Global Administrator can delete a `CanNotDelete` resource or modify a `ReadOnly` resource while the lock is active. The lock itself **must be removed first**.
- **Who can create, modify, or delete a lock?** Managing locks requires permissions on `Microsoft.Authorization/locks/*`. Out of the standard built-in RBAC roles:
  - **Owner:** **Yes** (has full `Microsoft.Authorization/*` permissions).
  - **User Access Administrator:** **Yes** (specifically manages authorization, roles, and locks).
  - **Contributor:** **No!** A Contributor can create and manage Azure resources, *but cannot manage RBAC assignments or Resource Locks*.
  - **Reader:** **No** (can only view locks).

> **Exam Tip:** A classic exam trap asks: *"A user with the Contributor role needs to delete a VM inside a Resource Group that has a CanNotDelete lock. What must happen first?"* Two facts apply: (1) Even an Owner cannot bypass the lock—the lock must be deleted first; and (2) **a Contributor cannot delete the lock**—an **Owner** or **User Access Administrator** must remove the lock before the Contributor can delete the VM.

#### Comparing Azure's Three Governance Controls
| Control Mechanism | Primary Goal | Protects Against | Can an Owner Bypass It While Active? |
| :--- | :--- | :--- | :--- |
| **Azure RBAC** | Access control (*who* can do *what*) | Unauthorized users performing actions | Owners already have all RBAC permissions on the scope |
| **Azure Policy** | Standards & compliance (*what* resource configurations are valid) | Non-compliant deployments (wrong region, wrong SKU, missing tags) | **No** (active `Deny` blocks Owners too; Owner must remove/exclude policy first) |
| **Resource Locks** | Change/deletion protection (*safeguard* against accidents) | Accidental deletion (`CanNotDelete`) or modification (`ReadOnly`) | **No** (active lock blocks Owners too; Owner/User Access Admin must delete lock first) |

---

### Topic 8.3: Microsoft Purview, Service Trust Portal, and Regulatory Compliance

#### First Principles: Two Sides of Cloud Compliance
When an enterprise moves regulated workloads (such as healthcare records, payment card data, or European citizen data) to Azure, compliance becomes a **shared responsibility** with two distinct questions:
1. **"How do we prove that *Microsoft's* cloud data centers, physical security, and platform controls meet regulatory standards?"**
   - You cannot walk into a Microsoft Azure data center in Virginia or Dublin with a clipboard to audit their guards and servers yourself. Instead, Microsoft hires independent third-party auditors and publishes those audit reports on the **Microsoft Service Trust Portal (STP)**.
2. **"How do *we* discover, classify, protect, govern, and audit *our own* data and configurations across our cloud and on-premises environments?"**
   - That is your responsibility as the customer, and Microsoft provides **Microsoft Purview** (including **Compliance Manager**) to help you govern data and manage compliance posture.

#### Microsoft Purview: Unified Data Governance and Compliance
**Microsoft Purview** is a unified family of data governance, risk, and compliance solutions. It brings together two previously separate product lines under one brand:
1. **Data Governance Solutions** (formerly *Azure Purview*): Discovering, cataloging, classifying, and tracking data across an organization's entire data estate.
2. **Risk and Compliance Solutions** (formerly *Microsoft 365 Compliance*): Protecting sensitive information, managing regulatory compliance, preventing data loss, and supporting legal discovery.

Let's examine the core components of **Microsoft Purview** tested on AZ-900:

- **Microsoft Purview Data Map:**
  The foundational cloud-native platform that connects to and automatically scans data sources across **on-premises databases**, **Azure data services** (Azure SQL, Blob Storage, Data Lake, Synapse), **other clouds** (such as AWS S3 and Google BigQuery), and **SaaS applications**. It extracts technical metadata, schemas, and classifications into a unified map without moving the actual data.
- **Microsoft Purview Data Catalog:**
  Built on top of the Data Map, the Data Catalog provides a **searchable business inventory** for data analysts, engineers, and data stewards. Think of it as a library catalog for enterprise data: users can search for trusted datasets, view business glossary definitions, inspect ownership, and understand whether a dataset contains sensitive data.
- **Automated Data Discovery and Classification:**
  Purview automatically scans data assets and applies built-in or custom **classifications** (for example, detecting Credit Card Numbers, U.S. Social Security Numbers, EU Passport Numbers, or Email Addresses) and **sensitivity labels** (such as *Confidential* or *Highly Confidential*).
- **Data Lineage:**
  Data rarely sits still—it is extracted from operational databases, transformed by pipelines (like Azure Data Factory), loaded into data warehouses (like Azure Synapse Analytics), and visualized in Power BI. Purview captures **end-to-end data lineage**, showing visually where data originated, how it was transformed, and where it flows downstream.
- **Microsoft Purview Risk & Compliance Solutions:**
  Includes **Compliance Manager**, **Information Protection** (sensitivity labeling across files and databases), **Data Loss Prevention (DLP)**, **Audit**, and **eDiscovery** (finding and preserving electronic records for legal investigations or regulatory requests).

> **Exam Tip:** If an exam question mentions **discovering and cataloging data across on-premises, multi-cloud (AWS), and SaaS environments**, **automated sensitive data classification**, or **visualizing end-to-end data lineage**, the answer is **Microsoft Purview**.

#### Microsoft Purview Compliance Manager
**Compliance Manager** (located inside the Microsoft Purview compliance portal) helps organizations translate complex regulatory requirements (such as GDPR, ISO 27001, HIPAA, or NIST) into concrete, trackable tasks.
- **Compliance Score:** Calculates a risk-based overall score showing your current progress toward meeting regulatory controls.
- **Shared Responsibility Breakdown:** Explicitly separates **Microsoft-managed actions** (controls Microsoft already implements and verifies for the Azure/M365 platform, automatically awarding points) from **Customer-managed actions** (improvement actions your IT/security team must configure and verify, such as enabling MFA or configuring encryption).
- **Pre-built Assessment Templates:** Offers hundreds of assessment templates covering global, regional, and industry standards so teams do not have to interpret legal text from scratch.

#### Microsoft Service Trust Portal (STP)
The **Microsoft Service Trust Portal** (`servicetrust.microsoft.com`) is Microsoft's centralized portal for publishing **audit, security, and compliance documentation about Microsoft's own cloud services**.

Key resources available on the **Service Trust Portal**:
- **Independent Third-Party Audit Reports:** Downloadable reports for **SOC 1, SOC 2, SOC 3**, **ISO/IEC 27001, 27017, 27018**, **FedRAMP**, **PCI DSS**, **HIPAA**, and regional frameworks.
- **Penetration Test Reports and Security Assessments:** Summaries of independent penetration testing conducted against Microsoft cloud services.
- **Compliance Guides, Whitepapers, and FAQs:** Deep-dive documentation explaining how Microsoft Azure, Microsoft 365, and Dynamics 365 protect data, handle encryption, and support regulatory compliance.
- **Access Requirements:** Anyone can browse general compliance information, while downloading confidential third-party audit reports requires signing in with a **Microsoft work or school account (Microsoft Entra ID / Azure AD)** and accepting non-disclosure terms.

> **Exam Tip:** Distinguish clearly between the **Service Trust Portal (STP)** and **Microsoft Purview / Compliance Manager**. Need to download Microsoft's **SOC 2 or ISO 27001 third-party audit report** or **penetration test results** to hand to your external auditor? Go to the **Service Trust Portal**. Need to **scan your own company's databases for PII**, track **data lineage**, or manage your **Compliance Score and improvement actions**? Use **Microsoft Purview**.

#### Microsoft Privacy Statement and Legal Commitments
Understanding how Microsoft handles customer data is a core part of cloud trust and governance:
- **Microsoft Privacy Statement:** A comprehensive public document explaining **what personal data Microsoft collects**, **how Microsoft processes and uses it**, and **what controls users and organizations have over their data**. For enterprise cloud services (like Azure), Microsoft adheres to strict trust principles: **you own your data**, Microsoft acts only as a data processor following your instructions, and Microsoft **does not mine customer data for advertising**.
- **Microsoft Product Terms & Data Protection Addendum (DPA):** Formal contractual commitments governing data residency, GDPR compliance, sub-processors, and breach notification obligations for enterprise cloud customers.

#### Quick Comparison: Governance & Compliance Portals and Tools
| Tool / Resource | Primary Purpose | Whose Compliance / Data? | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **Microsoft Purview (Data Governance)** | Unified data governance across hybrid & multi-cloud estates | **Customer's** data estate | Data Map, Data Catalog, automated data discovery/classification, data lineage |
| **Microsoft Purview Compliance Manager** | Assess and improve regulatory compliance posture | **Customer's** tenant/environment (plus Microsoft-managed baselines) | Compliance Score, pre-built regulatory assessments (GDPR, ISO, NIST), improvement actions |
| **Microsoft Service Trust Portal (STP)** | Access Microsoft's official audit and trust documentation | **Microsoft's** cloud infrastructure & services | SOC 1/2/3, ISO 27001, FedRAMP, PCI DSS audit reports, pen-test summaries, whitepapers |
| **Microsoft Privacy Statement** | Transparency on personal data collection and usage | **Microsoft's** privacy practices | Explains what personal data Microsoft collects, how it is used, and customer privacy rights |

---

## Chapter 8 Summary: High-Yield Cheat Sheet

- **Azure Policy vs. Azure RBAC:**
  - **RBAC** = *who* can perform *what actions* on resources (permissions).
  - **Azure Policy** = *what properties/configurations* resources can have (compliance).
  - Even a Subscription **Owner** cannot deploy a resource that violates an active **`Deny`** policy.
- **Policy Hierarchy & Grouping:**
  - **Policy Definition:** Single compliance rule (JSON) with parameters and an effect.
  - **Policy Initiative (Policy Set):** Group of related policy definitions toward one compliance goal (e.g., ISO 27001, PCI DSS).
  - **Scope & Exclusions:** Assigned at **Management Group**, **Subscription**, **Resource Group**, or **Resource**; inherits downward; child scopes can be **excluded**.
- **Policy Effects:**
  - `Deny`: Blocks non-compliant creation/update. **Does NOT delete existing resources** (flags them as Non-compliant).
  - `Audit`: Allows creation/update; logs warning and flags resource as Non-compliant.
  - `Append`: Adds missing properties during deployment.
  - `Modify`: Adds/updates/removes tags or properties; supports **remediation tasks** on existing resources.
  - `DeployIfNotExists`: Deploys a companion resource template if missing; supports **remediation tasks** on existing resources.
- **Resource Locks:**
  - `CanNotDelete`: Authorized users can read and modify, **cannot delete**.
  - `ReadOnly`: Authorized users can **only read**, cannot modify or delete. **Side effect:** blocks `listKeys` on Storage Accounts, starting/stopping VMs, and creating new resources inside a locked Resource Group.
  - **Scope Inheritance:** Locks applied to a Subscription or Resource Group inherit to all child resources; **most restrictive lock wins** (`ReadOnly` overrides `CanNotDelete`).
  - **Bypass & Management:** **Nobody** (not even an Owner) can bypass an active lock—it must be removed first. Only **Owner** or **User Access Administrator** can create or delete locks (**Contributor cannot**).
- **Microsoft Purview, STP, Compliance Manager, Privacy Statement:**
  - **Microsoft Purview:** Unified data governance (Data Map, Data Catalog, automated classification, data lineage across on-prem/Azure/multi-cloud/SaaS) + risk/compliance tools (DLP, eDiscovery, Audit).
  - **Compliance Manager:** Inside Purview compliance portal; provides **Compliance Score** and improvement actions (separating Microsoft-managed vs. Customer-managed controls).
  - **Service Trust Portal (STP):** Microsoft's third-party audit reports (**SOC 1/2/3, ISO 27001, FedRAMP, PCI DSS**), penetration test summaries, and compliance whitepapers.
  - **Microsoft Privacy Statement:** Explains what personal data Microsoft collects, how it is used, and customer privacy rights.

---

## Topic-by-Topic Q&A (Active Recall)

### Topic 8.1 Q&A

**Q8.1.1:** How does Azure Policy differ from Azure Role-Based Access Control (RBAC), and why do organizations typically use both together?

<details><summary>Show Answer</summary>

Azure RBAC controls **who** can access Azure resources and **what actions** (such as read, write, or delete) they can perform at a given scope. Azure Policy controls **what properties and configurations** those resources are allowed to have, regardless of who deploys them. Organizations use both together for defense-in-depth: RBAC ensures only authorized engineers can deploy Virtual Machines, while Azure Policy ensures even those authorized engineers (including Owners) can only deploy approved VM SKUs in compliant regions with mandatory billing tags.

</details>

**Q8.1.2:** When should you use a Policy Initiative instead of assigning individual Policy Definitions, and how do exclusions work?

<details><summary>Show Answer</summary>

You should use a **Policy Initiative (Policy Set)** when enforcing a broad compliance standard or governance baseline (such as ISO 27001, PCI DSS, or NIST) that requires dozens or hundreds of related rules working toward a single compliance goal. Assigning one initiative simplifies administration and provides an aggregated compliance score. **Exclusions** allow you to assign a policy or initiative at a broad parent scope (like a Management Group or Subscription) while exempting a specific child scope (such as a sandbox Resource Group) that has a justified exception.

</details>

**Q8.1.3:** An organization assigns a new `Deny` policy requiring all resources in a subscription to reside in `westeurope`. Several existing Virtual Machines are already running in `eastus`. What happens to those existing VMs?

<details><summary>Show Answer</summary>

The existing Virtual Machines in `eastus` continue running normally and are **not** stopped, moved, or deleted. Azure Policy never deletes existing resources when a `Deny` policy is assigned. Instead, Azure Policy evaluates the existing VMs during its compliance scan and flags them as **Non-compliant** in the Azure Policy dashboard. However, any *new* deployment in `eastus`—or an update to an existing non-compliant resource—will be blocked by the `Deny` effect.

</details>

**Q8.1.4:** Compare the `Audit`, `Modify`, and `DeployIfNotExists` policy effects. Which two support automated remediation of existing non-compliant resources?

<details><summary>Show Answer</summary>

- **`Audit`** allows non-compliant deployments to proceed while logging an event in the Activity Log and flagging the resource as non-compliant; it does not alter resources.
- **`Modify`** adds, updates, or removes tags or properties during deployment and can fix existing non-compliant resources.
- **`DeployIfNotExists`** checks whether a related companion resource (such as diagnostic settings or an Azure Monitor agent) exists after deployment and deploys an ARM template to create it if missing.

Both **`Modify`** and **`DeployIfNotExists`** support **remediation tasks** (using a Managed Identity) to bring existing non-compliant resources into compliance.

</details>

### Topic 8.2 Q&A

**Q8.2.1:** What is the difference between a `CanNotDelete` lock and a `ReadOnly` lock, and what unexpected side effects can a `ReadOnly` lock cause?

<details><summary>Show Answer</summary>

A **`CanNotDelete`** lock allows authorized users to read and modify a resource (for example, scaling a database or uploading blobs) while blocking deletion. A **`ReadOnly`** lock allows authorized users only to read the resource, blocking both modifications and deletions. Because `ReadOnly` blocks all state-changing operations in Azure Resource Manager (`POST`, `PUT`, `PATCH`, `DELETE`), it can unexpectedly block listing Storage Account access keys (`listKeys`), starting or stopping Virtual Machines, swapping App Service slots, or creating new child resources inside a locked Resource Group.

</details>

**Q8.2.2:** Suppose a Subscription has a `CanNotDelete` lock, and a specific Storage Account inside a Resource Group in that subscription has a `ReadOnly` lock. What operations are permitted on that Storage Account?

<details><summary>Show Answer</summary>

Only **read operations** are permitted on that Storage Account. Under Azure's lock inheritance rules, locks cascade downward from parent scopes, and when multiple locks apply to the same resource, the **most restrictive lock wins**. Because `ReadOnly` is more restrictive than `CanNotDelete`, users (including Owners) cannot modify configuration settings, retrieve access keys via `listKeys`, or delete the Storage Account until the `ReadOnly` lock is removed.

</details>

**Q8.2.3:** Why is a Contributor unable to delete a Resource Group that has a `CanNotDelete` lock, even after someone tries to tell them "just remove the lock first"?

<details><summary>Show Answer</summary>

Two rules prevent this: first, **no user can bypass an active lock**, so the lock must be removed before deletion can succeed. Second, creating, modifying, or deleting resource locks requires `Microsoft.Authorization/locks/*` permissions. Built-in **Contributor** roles intentionally lack authorization-management permissions (`Microsoft.Authorization/*`), so a Contributor cannot remove the lock. Only an **Owner** or **User Access Administrator** can delete the lock first.

</details>

**Q8.2.4:** When would you use a Resource Lock instead of Azure RBAC or Azure Policy?

<details><summary>Show Answer</summary>

You use a **Resource Lock** specifically to prevent **accidental deletion or modification** of critical resources by users who *already* have legitimate permissions to manage them (such as Owners or Contributors). RBAC restricts *who* has access in general, and Azure Policy restricts *how resources are configured*, whereas Resource Locks act as an explicit safety latch on high-value production resources like core networking gateways, production databases, or backup vaults.

</details>

### Topic 8.3 Q&A

**Q8.3.1:** What is the primary role of Microsoft Purview in enterprise data governance, and what do the Data Map and Data Catalog provide?

<details><summary>Show Answer</summary>

**Microsoft Purview** provides unified data governance and compliance across **on-premises, Azure, multi-cloud (such as AWS), and SaaS** environments. The **Microsoft Purview Data Map** automatically scans and indexes metadata, schemas, and sensitive data classifications from disparate data sources without moving the data itself. The **Microsoft Purview Data Catalog** sits on top of the Data Map to give analysts and data stewards a searchable inventory with business glossary terms, data lineage, and sensitivity context so they can find and trust enterprise data.

</details>

**Q8.3.2:** How does Data Lineage in Microsoft Purview help an organization during a compliance audit?

<details><summary>Show Answer</summary>

**Data Lineage** provides a visual end-to-end map showing where data originated, every pipeline or transformation step it passed through (such as Azure Data Factory or Azure Synapse), and every downstream report or database (such as Power BI) where it ends up. During a compliance audit or incident investigation, lineage proves how sensitive data (like PII) is handled, identifies where inaccurate metrics came from, and helps teams trace exposure across connected systems.

</details>

**Q8.3.3:** An external auditor asks your organization for independent proof that Microsoft's Azure data centers meet SOC 2 Type II and ISO 27001 security standards. Which Microsoft portal should you use, and why?

<details><summary>Show Answer</summary>

You should use the **Microsoft Service Trust Portal (STP)**. The Service Trust Portal is Microsoft's dedicated hub containing **independent third-party audit reports** (including SOC 1, SOC 2, SOC 3, ISO 27001, FedRAMP, and PCI DSS), penetration test summaries, and compliance whitepapers covering Microsoft's cloud services. By signing in with a Microsoft work or school account, you can download those audit reports and share them with your auditors as evidence of Microsoft's platform controls.

</details>

**Q8.3.4:** How do Compliance Manager and the Microsoft Privacy Statement each support an organization's compliance and trust obligations?

<details><summary>Show Answer</summary>

**Compliance Manager** (inside the Microsoft Purview compliance portal) helps customers evaluate and improve *their own* compliance posture by calculating a **Compliance Score**, separating Microsoft-managed controls from customer-managed improvement actions across standards like GDPR, HIPAA, and NIST. The **Microsoft Privacy Statement** is a legal transparency document explaining what personal data Microsoft collects, how Microsoft processes it, and what privacy rights and controls customers retain (such as confirming enterprise customer data is not used for advertising).

</details>

---

## Topic Practice Tests (Exam-Style)

### Topic 8.1 Practice Test

**Question 8.1.1 (Single Choice)**
Your company wants to ensure that every new resource deployed in an Azure subscription is restricted to the `eastus` and `centralus` regions, even if the deployment is initiated by a user with the Subscription **Owner** role. Which Azure service should you use?

- A. Azure Role-Based Access Control (RBAC)
- B. Azure Policy
- C. Resource Locks
- D. Microsoft Purview

**Question 8.1.2 (Single Choice)**
You assign a built-in Azure Policy definition with the **`Deny`** effect to a Resource Group to block the deployment of GPU-enabled Virtual Machine SKUs. Two GPU Virtual Machines were already running in that Resource Group before the policy was assigned. What happens to those two existing Virtual Machines?

- A. They are automatically deallocated until resized to an approved SKU.
- B. They are automatically deleted during the next Azure Policy evaluation cycle.
- C. They continue running normally and are flagged as Non-compliant in the Azure Policy dashboard.
- D. They are automatically migrated to an approved D-series SKU by a remediation task.

**Question 8.1.3 (Multi-Select — Choose two)**
Which **two** statements accurately describe Azure Policy Initiatives and Scopes? (Choose two.)

- A. A Policy Initiative groups multiple related policy definitions to track progress toward a single compliance goal.
- B. A Policy Initiative can only be assigned at the Management Group level and cannot be assigned to a Resource Group.
- C. Policy assignments inherit downward from parent scopes to child scopes, and specific child scopes can be excluded.
- D. Policy Initiatives replace the need for Azure RBAC by granting users permissions to deploy resources.
- E. A single Policy Definition cannot accept parameters and must be duplicated for every region.

**Question 8.1.4 (Yes/No Scenario)**
You are evaluating Azure Policy effects before enforcing strict governance rules across your production subscription. For each statement below, select **Yes** if it is true or **No** if it is false.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. The `Audit` effect allows a non-compliant resource deployment to succeed while logging a warning and marking the resource as Non-compliant. | ☐ | ☐ |
| 2. The `DeployIfNotExists` effect can deploy a missing companion resource (such as diagnostic settings) and supports remediation tasks for existing resources. | ☐ | ☐ |
| 3. Assigning a `Modify` policy automatically deletes existing resources that lack required tags. | ☐ | ☐ |

**Question 8.1.5 (Single Choice)**
Your security team wants to enforce a standard tag (`Department`) on all resources in a subscription, and also wants Azure Policy to automatically add the missing tag to **existing** resources in the subscription via a remediation task. Which policy effect should you choose?

- A. `Deny`
- B. `Audit`
- C. `Modify`
- D. `Disabled`

---

### Topic 8.2 Practice Test

**Question 8.2.1 (Single Choice)**
A production Azure SQL Database must remain online and allow database administrators to modify firewall rules, scale compute tiers, and create tables, while being protected against accidental deletion by any user—including Subscription Owners. Which lock configuration should you apply?

- A. A `ReadOnly` lock at the Subscription level
- B. A `CanNotDelete` lock on the Azure SQL Database or its Resource Group
- C. A `Deny` Azure Policy on the Azure SQL Database
- D. An Azure RBAC `Reader` role assignment for all database administrators

**Question 8.2.2 (Multi-Select — Choose two)**
You apply a **`ReadOnly`** lock to a Resource Group that contains an Azure Storage Account and an Azure Virtual Machine. Which **two** operations will be **blocked** as a result of this lock? (Choose two.)

- A. Viewing the configuration properties of the Virtual Machine in the Azure Portal
- B. Starting or stopping the Virtual Machine
- C. Retrieving the Storage Account access keys (`listKeys`) via Azure Resource Manager
- D. Reading metrics and activity logs for the Resource Group
- E. Checking the lock status in the Resource Group's Locks blade

**Question 8.2.3 (Yes/No Scenario)**
A Subscription `Sub-Enterprise` has a **`CanNotDelete`** lock applied at the Subscription level. Inside `Sub-Enterprise`, Resource Group `rg-core` has a **`ReadOnly`** lock applied. Evaluate each statement below.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. A new Virtual Network deployed inside `rg-core` cannot be modified because the more restrictive `ReadOnly` lock wins. | ☐ | ☐ |
| 2. A user with the **Contributor** role on `Sub-Enterprise` can delete the `ReadOnly` lock on `rg-core`. | ☐ | ☐ |
| 3. An **Owner** on `Sub-Enterprise` can delete a Storage Account inside `rg-core` without removing any locks first. | ☐ | ☐ |

**Question 8.2.4 (Single Choice)**
A user assigned the **Contributor** role on a Resource Group tries to delete an obsolete Virtual Machine inside that Resource Group, but the deletion fails because the Resource Group has a `CanNotDelete` lock. Who can remove the lock so the deletion can proceed?

- A. The Contributor can remove the lock directly from the Virtual Machine's Locks blade.
- B. Any user with the **Reader** role can remove the lock.
- C. A user with the **Owner** or **User Access Administrator** role can remove the lock.
- D. Nobody can remove a `CanNotDelete` lock once it has been applied to a Resource Group.

**Question 8.2.5 (Single Choice)**
You need to prevent developers from accidentally deleting *any* resource inside Resource Group `rg-shared-services`, while still allowing them to add new resources and modify existing resource configurations inside `rg-shared-services`. Which action should you take?

- A. Apply a `ReadOnly` lock to `rg-shared-services`.
- B. Apply a `CanNotDelete` lock to `rg-shared-services`.
- C. Assign the `Reader` role to all developers on `rg-shared-services`.
- D. Create an Azure Policy with the `Audit` effect on `rg-shared-services`.

---

### Topic 8.3 Practice Test

**Question 8.3.1 (Single Choice)**
Your organization stores customer data across on-premises SQL Servers, Azure Data Lake Storage, and Amazon S3 buckets. You need a unified service that automatically discovers these data assets, classifies sensitive information such as credit card numbers, and visualizes end-to-end data lineage. Which service should you use?

- A. Microsoft Service Trust Portal
- B. Azure Monitor
- C. Microsoft Purview
- D. Azure Policy

**Question 8.3.2 (Single Choice)**
Your company's compliance officer needs to download Microsoft's independent third-party **SOC 2 Type II** and **ISO 27001** audit reports, along with recent penetration test summaries for Azure cloud services. Where should the compliance officer obtain these documents?

- A. Azure Advisor
- B. Microsoft Service Trust Portal (STP)
- C. Microsoft Purview Data Catalog
- D. Azure Resource Locks

**Question 8.3.3 (Multi-Select — Choose two)**
Which **two** capabilities are provided by **Microsoft Purview Compliance Manager**? (Choose two.)

- A. Calculating a risk-based Compliance Score that tracks progress against regulatory standards such as GDPR and ISO 27001
- B. Preventing accidental deletion of Azure Resource Groups using `CanNotDelete` locks
- C. Distinguishing between Microsoft-managed controls and customer-managed improvement actions
- D. Enforcing allowed VM SKUs at Azure Resource Manager deployment time
- E. Providing raw Microsoft data center physical security camera feeds to customers

**Question 8.3.4 (Yes/No Scenario)**
You are advising leadership on Microsoft's data governance, privacy, and compliance tools. Evaluate each statement below.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Microsoft Purview Data Map can scan and catalog metadata from data sources outside Azure, including on-premises databases and other cloud providers. | ☐ | ☐ |
| 2. Downloading restricted third-party audit reports from the Microsoft Service Trust Portal requires signing in with a Microsoft work or school account (Microsoft Entra ID). | ☐ | ☐ |
| 3. The Microsoft Privacy Statement authorizes Microsoft to mine enterprise Azure customer data to deliver targeted consumer advertising. | ☐ | ☐ |

**Question 8.3.5 (Single Choice)**
Which Microsoft document explains what personal data Microsoft collects, how Microsoft processes and uses that data, and what privacy controls and rights individuals and organizations have?

- A. Microsoft Service Level Agreement (SLA)
- B. Microsoft Privacy Statement
- C. Azure Policy Initiative Reference
- D. Azure Well-Architected Framework

---

## Answer Key and Detailed Explanations

### Topic 8.1 Answer Key

**Question 8.1.1 — Correct Answer: B**
- **B is correct:** **Azure Policy** evaluates resource properties (such as allowed locations) during Azure Resource Manager deployments and enforces compliance with a `Deny` effect—even against Subscription Owners.
- **A is incorrect:** **Azure RBAC** controls *who* can perform actions (`write`, `delete`), not *which Azure regions* or properties a resource can specify.
- **C is incorrect:** **Resource Locks** prevent accidental deletion or modification of existing resources; they do not restrict allowed deployment regions.
- **D is incorrect:** **Microsoft Purview** handles data governance, cataloging, and compliance management, not ARM deployment region enforcement.

**Question 8.1.2 — Correct Answer: C**
- **C is correct:** Assigning a `Deny` policy does **not** stop, alter, or delete existing resources. The two existing GPU VMs continue running normally and are marked **Non-compliant** in the Azure Policy compliance dashboard.
- **A is incorrect:** Azure Policy does not deallocate or stop running VMs when a `Deny` policy is assigned.
- **B is incorrect:** Azure Policy never automatically deletes existing resources.
- **D is incorrect:** `Deny` policies do not migrate or resize VMs, and remediation tasks only apply to `Modify` and `DeployIfNotExists` policies—not SKU migration.

**Question 8.1.3 — Correct Answers: A, C**
- **A is correct:** A **Policy Initiative (Policy Set)** bundles multiple related policy definitions together toward a single compliance objective (such as ISO 27001 or PCI DSS).
- **C is correct:** Policy assignments inherit downward from parent scopes (Management Group -> Subscription -> Resource Group -> Resource), and specific child scopes can be excluded when needed.
- **B is incorrect:** Policy Initiatives can be assigned at **any** scope—Management Group, Subscription, or Resource Group.
- **D is incorrect:** Policy Initiatives govern resource configurations and compliance; they do not grant user permissions or replace Azure RBAC.
- **E is incorrect:** Policy Definitions support **parameters** (such as `listOfAllowedLocations`), specifically so one definition can be reused across different regions and assignments.

**Question 8.1.4 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **1. Yes:** The **`Audit`** effect permits deployments to proceed while creating an Activity Log warning and flagging the resource as Non-compliant.
- **2. Yes:** **`DeployIfNotExists`** deploys a specified template if a companion resource is missing and supports **remediation tasks** (with a Managed Identity) for existing resources.
- **3. No:** **`Modify`** adds, updates, or removes tags/properties—it never deletes entire non-compliant resources.

**Question 8.1.5 — Correct Answer: C**
- **C is correct:** The **`Modify`** effect can add or update tags on new/updated deployments *and* supports **remediation tasks** to apply missing tags to existing resources.
- **A is incorrect:** `Deny` blocks non-compliant deployments and cannot remediate existing resources.
- **B is incorrect:** `Audit` only logs and reports non-compliance; it cannot modify tags or run remediation tasks.
- **D is incorrect:** `Disabled` turns off policy evaluation entirely.

---

### Topic 8.2 Answer Key

**Question 8.2.1 — Correct Answer: B**
- **B is correct:** A **`CanNotDelete`** lock allows authorized users (like DBAs) to read and modify the database (firewall rules, compute scaling, tables) while preventing anyone—including Owners—from deleting it until the lock is removed.
- **A is incorrect:** A `ReadOnly` lock at the Subscription level would block all modifications across the entire subscription, preventing DBAs from scaling or altering the database.
- **C is incorrect:** Azure Policy `Deny` enforces property/configuration rules during deployments, not deletion protection on an existing resource.
- **D is incorrect:** The `Reader` role would stop DBAs from modifying or managing the database at all.

**Question 8.2.2 — Correct Answers: B, C**
- **B is correct:** Starting or stopping a Virtual Machine changes its power state, which ARM treats as a resource modification and blocks under a **`ReadOnly`** lock.
- **C is correct:** Listing Storage Account access keys (`listKeys`) is implemented as a `POST` action in ARM, so a **`ReadOnly`** lock blocks retrieving those keys.
- **A is incorrect:** Viewing configuration properties is a read operation and remains allowed.
- **D is incorrect:** Reading metrics and activity logs is a read operation and remains allowed.
- **E is incorrect:** Viewing the lock status is a read operation and remains allowed.

**Question 8.2.3 — Correct Answers: 1. Yes | 2. No | 3. No**
- **1. Yes:** Locks inherit downward, and the **most restrictive lock wins** (`ReadOnly` overrides `CanNotDelete`), preventing modifications to resources in `rg-core` (and in fact blocking creation of new resources in `rg-core` while the `ReadOnly` lock is active).
- **2. No:** The **Contributor** role lacks `Microsoft.Authorization/locks/*` permissions and cannot create, modify, or delete resource locks.
- **3. No:** Even an **Owner** cannot bypass an active lock; the Owner must first remove the locks before deleting the Storage Account.

**Question 8.2.4 — Correct Answer: C**
- **C is correct:** Managing resource locks requires `Microsoft.Authorization/locks/*` permissions, which are held by **Owner** and **User Access Administrator** roles. One of those roles must delete the lock before the Contributor can delete the VM.
- **A is incorrect:** Contributors cannot remove resource locks, and inherited Resource Group locks must be removed at the Resource Group level anyway.
- **B is incorrect:** The `Reader` role has read-only access and cannot remove locks.
- **D is incorrect:** Authorized administrators (`Owner` or `User Access Administrator`) can remove a `CanNotDelete` lock at any time.

**Question 8.2.5 — Correct Answer: B**
- **B is correct:** Applying a **`CanNotDelete`** lock to `rg-shared-services` cascades to all resources inside it, blocking deletions while still allowing developers to create new resources and modify existing ones.
- **A is incorrect:** A `ReadOnly` lock on `rg-shared-services` would block both adding new resources and modifying existing ones.
- **C is incorrect:** Assigning `Reader` would remove developers' ability to create or modify resources.
- **D is incorrect:** An `Audit` Azure Policy only logs compliance warnings and does not block deletions.

---

### Topic 8.3 Answer Key

**Question 8.3.1 — Correct Answer: C**
- **C is correct:** **Microsoft Purview** provides unified data governance across on-premises, Azure, multi-cloud (including AWS S3), and SaaS sources—including automated data discovery, sensitive data classification, Data Catalog, and end-to-end data lineage.
- **A is incorrect:** The **Service Trust Portal** hosts Microsoft's own compliance audit reports and whitepapers, not customer data scanning or lineage tools.
- **B is incorrect:** **Azure Monitor** collects telemetry, metrics, and logs for infrastructure/application observability, not data cataloging or lineage.
- **D is incorrect:** **Azure Policy** enforces ARM resource configuration standards inside Azure, not multi-cloud data classification and lineage.

**Question 8.3.2 — Correct Answer: B**
- **B is correct:** The **Microsoft Service Trust Portal (STP)** provides independent third-party audit reports (SOC 1/2/3, ISO 27001, FedRAMP, PCI DSS), penetration test summaries, and compliance documentation for Microsoft cloud services.
- **A is incorrect:** **Azure Advisor** provides personalized best-practice recommendations for cost, security, reliability, and performance in your Azure subscriptions.
- **C is incorrect:** **Microsoft Purview Data Catalog** indexes your organization's internal data assets, not Microsoft's third-party audit reports.
- **D is incorrect:** **Azure Resource Locks** protect Azure resources from accidental deletion or modification.

**Question 8.3.3 — Correct Answers: A, C**
- **A is correct:** **Compliance Manager** calculates a risk-based **Compliance Score** to track progress against regulatory frameworks like GDPR, HIPAA, NIST, and ISO 27001.
- **C is correct:** Compliance Manager breaks down controls into **Microsoft-managed actions** and **customer-managed improvement actions**, reflecting the Shared Responsibility Model.
- **B is incorrect:** Preventing accidental deletion of Resource Groups is handled by **Azure Resource Locks**, not Compliance Manager.
- **D is incorrect:** Enforcing allowed VM SKUs at deployment time is handled by **Azure Policy**, not Compliance Manager.
- **E is incorrect:** Microsoft does not provide raw physical security camera feeds to customers; third-party audit reports on the Service Trust Portal verify physical security controls.

**Question 8.3.4 — Correct Answers: 1. Yes | 2. Yes | 3. No**
- **1. Yes:** **Microsoft Purview Data Map** supports scanning and cataloging across hybrid and multi-cloud estates, including on-premises databases, Azure, AWS, and SaaS platforms.
- **2. Yes:** While general information on the Service Trust Portal is public, downloading restricted third-party audit reports requires signing in with a Microsoft organizational work or school account (**Microsoft Entra ID**).
- **3. No:** The **Microsoft Privacy Statement** and enterprise commitments explicitly affirm that customers own their data and Microsoft does **not** mine enterprise customer data for advertising.

**Question 8.3.5 — Correct Answer: B**
- **B is correct:** The **Microsoft Privacy Statement** explains what personal data Microsoft collects, how Microsoft uses and protects it, and what privacy controls and rights users and organizations have.
- **A is incorrect:** A **Service Level Agreement (SLA)** defines uptime guarantees and service credit terms for Azure services.
- **C is incorrect:** The **Azure Policy Initiative Reference** documents built-in policy sets in Azure Policy.
- **D is incorrect:** The **Azure Well-Architected Framework** provides architectural best practices across five pillars (Reliability, Security, Cost Optimization, Operational Excellence, Performance Efficiency).

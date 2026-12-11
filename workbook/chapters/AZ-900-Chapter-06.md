# Chapter 6: Azure Identity, Access, and Security

- **Exam Domain:** Domain 2 — Describe Azure Architecture and Services
- **Exam Domain Weight:** 35–40% (Chapter 6 covers Part 4 of Domain 2)
- **Topics Covered:**
  - Topic 6.1: Microsoft Entra ID (Directory Services, Authentication, MFA, SSO, Passwordless, and External Identities)
  - Topic 6.2: Authorization and Access Control (RBAC, Conditional Access, and Principle of Least Privilege)
  - Topic 6.3: Security Frameworks and Threat Protection (Zero Trust, Defense in Depth, and Microsoft Defender for Cloud)
- **Learning Objectives:**
  - Explain how **Microsoft Entra ID** serves as Azure's cloud-based identity and access management (IAM) backbone, and distinguish **Authentication (AuthN)** from **Authorization (AuthZ)**.
  - Differentiate **Single Sign-On (SSO)**, **Multi-Factor Authentication (MFA)**, and **Passwordless Authentication** methods (Windows Hello for Business, Microsoft Authenticator, and FIDO2 security keys).
  - Compare **Microsoft Entra ID**, **Microsoft Entra External ID** (B2B collaboration and B2C customer-facing scenarios), and **Microsoft Entra Domain Services** for legacy workloads.
  - Design access control using **Azure Role-Based Access Control (RBAC)** (**Security Principal** + **Role Definition** + **Scope**), **Conditional Access** (**Signals** -> **Decisions** -> **Enforcement**), and the **Principle of Least Privilege**.
  - Apply the **Zero Trust** guiding principles (**Verify explicitly**, **Use least privilege access**, **Assume breach**) and the seven layers of **Defense in Depth** to cloud architectures.
  - Describe how **Microsoft Defender for Cloud** combines **CSPM** (**Secure Score**) and **CWPP** across Azure, on-premises, and multi-cloud environments, alongside supporting controls such as **Azure Key Vault**, **Network Security Groups (NSGs)**, and **Azure DDoS Protection**.

---

## Detailed Lectures

### Topic 6.1: Microsoft Entra ID (Directory Services, Authentication, MFA, SSO, Passwordless, and External Identities)

In a traditional on-premises corporate network, security revolved around the office building and the local network perimeter. Once an employee plugged an Ethernet cable into a desk jack or connected over a corporate VPN, they were trusted to access internal file servers and applications—typically managed by on-premises **Active Directory Domain Services (AD DS)**.

In the cloud, that physical perimeter disappears. Employees work from home, cafés, and airports using laptops, tablets, and smartphones, while applications live across Azure, Microsoft 365, and third-party Software-as-a-Service (SaaS) platforms. In this borderless world, **identity is the new security perimeter**.

#### What Is Microsoft Entra ID?

**Microsoft Entra ID** (formerly known as **Azure Active Directory** or **Azure AD**) is Microsoft's cloud-based **Identity and Access Management (IAM)** service. Every Azure subscription trusts a single Microsoft Entra ID tenant (directory) to store identities and control who can sign in and access Azure resources, Microsoft 365, and thousands of integrated SaaS applications (such as Salesforce, ServiceNow, or GitHub).

> **Exam Tip:** Microsoft renamed **Azure Active Directory (Azure AD)** to **Microsoft Entra ID** in 2023. The AZ-900 exam reflects the **Microsoft Entra ID** name, though you should remember it is the exact same core cloud identity service—and crucially, it is **not** simply "Active Directory running on a cloud VM."

#### Authentication (AuthN) vs. Authorization (AuthZ)

Two foundational terms appear constantly on the AZ-900 exam and are easily confused if you rush:

1. **Authentication (AuthN) — "Who are you?"**
   Authentication is the process of verifying the identity of a person, service, or device. Think of arriving at an airport security checkpoint and showing your government-issued passport. The officer checks that your face matches the photo and that the passport is genuine. In Azure, providing your username, password, and approving an MFA prompt is **authentication**.
2. **Authorization (AuthZ) — "What are you allowed to do?"**
   Authorization occurs *after* authentication succeeds. It determines which resources an authenticated identity can access and what actions it can perform. Returning to the airport analogy, your boarding pass tells the gate agent which flight, cabin class, and seat number you are authorized to occupy. Having a valid passport (AuthN) does not automatically let you walk into the cockpit or first-class lounge (AuthZ). In Azure, **Azure RBAC** handles authorization.

| Concept | Core Question | Real-World Analogy | Azure Implementation |
| :--- | :--- | :--- | :--- |
| **Authentication (AuthN)** | "Can you prove who you are?" | Showing a passport at airport security | Microsoft Entra ID sign-in, MFA, Passwordless |
| **Authorization (AuthZ)** | "What actions and resources are permitted?" | Boarding pass specifying seat 14A in Economy | Azure RBAC (Owner, Contributor, Reader, etc.) |

#### Single Sign-On (SSO)

Imagine if every door inside an office building—the lobby, the elevator, the kitchen, the conference room, and your desk drawer—required a completely different physical key and a separate ID check. You would spend half your day fumbling with keys and inevitably start propping doors open or writing down codes.

**Single Sign-On (SSO)** solves this problem digitally. With SSO, a user signs in **once** with a single set of credentials to Microsoft Entra ID and then gains seamless access to multiple connected applications (Azure portal, Microsoft Teams, Workday, Jira) without being prompted to re-enter their username and password for each app.

- **Security benefit:** Users remember one strong credential protected by MFA rather than creating weak, reused passwords across 20 disconnected applications.
- **Administrative benefit:** When an employee leaves the company, an administrator disables one Microsoft Entra ID account and immediately revokes access to every SSO-connected application.

#### Multi-Factor Authentication (MFA)

Relying on a password alone is fragile because passwords can be phished, leaked in third-party data breaches, or guessed. **Multi-Factor Authentication (MFA)** requires a user to present **two or more independent verification factors** from different categories before authentication succeeds.

The three classic authentication factor categories are:

1. **Something you know:** A password, PIN, or security pattern.
2. **Something you have:** A trusted physical or digital object in your possession, such as a smartphone running the **Microsoft Authenticator** app, a hardware **FIDO2 security key**, or a registered phone receiving an OTP/SMS (note: push notifications and hardware tokens are much stronger against phishing than SMS).
3. **Something you are:** A biometric trait unique to your body, such as a fingerprint scan, facial recognition (Windows Hello), or retina scan.

**Important distinction:** Asking for a password *and* a secret PIN is **not** true MFA—both belong to "something you know." Requiring a password ("something you know") plus a fingerprint scan ("something you are") or an approval tap in Microsoft Authenticator ("something you have") **is** MFA.

#### Passwordless Authentication

Even with MFA, traditional passwords remain the weakest link because attackers target them through phishing sites and password-spray attacks. **Passwordless Authentication** removes the password completely from the sign-in flow and replaces it with cryptographic proof tied to a trusted device plus a biometric or local PIN.

Microsoft Entra ID supports three primary passwordless options:

1. **Windows Hello for Business:** Built directly into Windows 10 and Windows 11. Users unlock their corporate device and authenticate to cloud apps using facial recognition, a fingerprint, or a device-bound PIN backed by the computer's Trusted Platform Module (TPM) chip.
2. **Microsoft Authenticator App (Phone Sign-In):** Instead of typing a password, the user enters their username, sees a number on the screen, and types or matches that number in the Microsoft Authenticator app on their unlocked smartphone (unlocked via Face ID, fingerprint, or device PIN).
3. **FIDO2 Security Keys:** Physical USB, NFC, or Bluetooth hardware tokens (such as YubiKeys) built on open FIDO2/WebAuthn standards. Ideal for shared workstations, high-privilege administrators, or environments where smartphones are not allowed.

> **Exam Tip:** Do not confuse **MFA** with **Passwordless**. Passwordless authentication still achieves multi-factor security (for example, a physical FIDO2 key [something you have] unlocked by your fingerprint or local PIN [something you are / know]), while eliminating the shared, phishable password stored on a server.

#### Microsoft Entra External ID (B2B and B2C)

Organizations rarely operate in isolation; they collaborate with external vendors and serve millions of external consumers. **Microsoft Entra External ID** is Microsoft's unified platform for managing identities outside your organization, covering two distinct scenarios:

1. **Business-to-Business (B2B) Collaboration:**
   - **Use case:** You want an external partner, vendor, contractor, or supplier to access your internal Microsoft Teams channel, SharePoint site, or Azure subscription.
   - **How it works:** You invite them as a **guest user** into your Microsoft Entra ID tenant. They sign in using **their own existing corporate credentials** (or email OTP / Google / Microsoft account), so your IT team does not have to create or reset another password for them.
2. **Business-to-Consumer (B2C) / Customer Identity and Access Management (CIAM):**
   - **Use case:** You are building a public-facing web or mobile application (such as an airline booking portal, retail store, or banking app) for millions of everyday customers.
   - **How it works:** Customers self-register and sign in using local email/password accounts or social identity providers such as **Google, Facebook, or Apple** through customizable, white-labeled sign-in pages bearing your company's branding.

#### Microsoft Entra Domain Services

Wait—what if your company has a 15-year-old legacy ERP or line-of-business application running on Windows Server VMs that *cannot* speak modern cloud protocols (OAuth 2.0, OpenID Connect, or SAML) and instead strictly requires **Kerberos authentication**, **NTLM**, **LDAP**, or **Group Policy Objects (GPOs)**?

Rebuilding that app might take years, yet running and patching your own Windows Server Active Directory domain controller VMs in Azure adds operational overhead. **Microsoft Entra Domain Services** solves this by providing **managed domain services** (domain join, Group Policy, LDAP, Kerberos/NTLM authentication) as a PaaS-like managed service. Microsoft deploys, patches, backs up, and monitors the domain controllers for you while synchronizing identities from your Microsoft Entra ID tenant.

| Service | Primary Purpose | Protocols / Capabilities | Infrastructure You Manage |
| :--- | :--- | :--- | :--- |
| **Microsoft Entra ID** | Cloud IAM for workforce employees, SaaS apps, and Azure resources | OAuth 2.0, OpenID Connect (OIDC), SAML, WS-Federation | Zero infrastructure (SaaS/Cloud IAM) |
| **Microsoft Entra External ID** | Secure access for external partners (B2B) and public customers (B2C) | Guest invitations (B2B); social logins & custom branding (B2C) | Zero infrastructure (managed cloud identity) |
| **Microsoft Entra Domain Services** | Managed AD domain for "lift-and-shift" legacy apps in Azure VNets | Kerberos, NTLM, LDAP, Domain Join, Group Policy (GPO) | Zero domain controller OS management (Microsoft manages DCs) |
| **On-Premises AD DS (Self-Managed)** | Traditional corporate directory on Windows Server VMs | Kerberos, NTLM, LDAP, full AD forest/schema control | Full OS, patching, replication, and backup management |

---

### Topic 6.2: Authorization and Access Control (RBAC, Conditional Access, and Principle of Least Privilege)

Once Microsoft Entra ID confirms *who* a user or workload is (Authentication), Azure must decide *what* they can touch (Authorization) and *under what conditions* they should be trusted to proceed.

#### Azure Role-Based Access Control (RBAC)

Imagine a large hospital. Rather than writing individual access rules for every single nurse, doctor, and receptionist on every single door and medical cabinet, the hospital defines standard **roles** ("Emergency Room Nurse," "Surgeon," "Billing Clerk") and assigns staff members to those roles within specific wings of the building.

**Azure Role-Based Access Control (RBAC)** works the exact same way. It is the authorization system used to manage access to Azure resources (VMs, storage accounts, databases, virtual networks). Every Azure RBAC **role assignment** combines exactly three elements:

1. **Security Principal (Who):** The identity requesting access. This can be:
   - **User:** An individual employee or guest account.
   - **Group:** A Microsoft Entra ID security group (best practice for manageability—assign roles to groups, not individuals).
   - **Service Principal:** An identity created for an automated application, script, or CI/CD pipeline.
   - **Managed Identity:** A specialized, Azure-managed service principal automatically attached to an Azure resource (like a VM or App Service) so it can authenticate to services like Azure Key Vault without storing credentials or secrets in code.
2. **Role Definition (What):** A collection of permissions listing allowed actions (read, write, delete) and data actions. Azure includes dozens of **built-in roles** as well as the ability to create **custom roles**.
3. **Scope (Where):** The boundary within the Azure resource hierarchy to which the permissions apply. From broadest to narrowest:
   - **Management Group**
   - **Subscription**
   - **Resource Group**
   - **Resource** (single VM, storage account, etc.)

##### Key Built-In Azure RBAC Roles

Four foundational built-in roles appear frequently on the AZ-900 exam:

| Built-In Role | Manage Resources (Create/Modify/Delete)? | Read Resources? | Manage User Access (Assign RBAC Roles)? | Typical Use Case |
| :--- | :---: | :---: | :---: | :--- |
| **Owner** | Yes | Yes | Yes | Full control over resources *and* who can access them (subscription owners) |
| **Contributor** | Yes | Yes | **No** | Engineers and automation pipelines deploying/managing infrastructure |
| **Reader** | **No** | Yes | **No** | Auditors, managers, or monitoring tools viewing configurations |
| **User Access Administrator** | **No** | View access only (cannot view/edit resource data) | Yes | Security/IAM admins delegating permissions without touching workloads |

##### How Azure RBAC Evaluates Permissions (Additive Allow-Only & Inheritance)

- **Top-Down Inheritance:** Permissions assigned at a parent scope automatically flow down to all child scopes. For example, granting **Reader** at the **Subscription** scope grants read access to every Resource Group and every resource inside that subscription.
- **Additive Allow-Only Model:** Azure RBAC is **additive** (cumulative). If a user belongs to Group A (granted **Reader** on a Resource Group) and Group B (granted **Contributor** on the parent Subscription), their effective permission on that Resource Group is the union of both—**Contributor**. *(Note: Azure RBAC does not have an explicit "Deny" in standard role assignments; explicit denies are handled separately via **Azure Blueprints** or **Deployment Stacks** deny assignments.)*

> **Exam Tip:** A classic AZ-900 trap asks: *"A user is assigned **Contributor** at the Subscription level and **Reader** at a Resource Group level. What can the user do inside that Resource Group?"* Because RBAC permissions are **additive**, the narrower **Reader** assignment does **not** override or restrict the inherited **Contributor** permission. The user still has **Contributor** rights!

#### Conditional Access

Suppose an engineer has the **Contributor** role on a production subscription. Normally, that authorization is valid. However, what if that engineer suddenly attempts to sign in at 3:00 AM from an unmanaged personal laptop on an unfamiliar foreign IP address?

Static RBAC alone cannot inspect real-time context—that is the job of **Microsoft Entra Conditional Access**. Conditional Access acts like an intelligent **if-then security gatekeeper** sitting between authentication and access. It follows a three-step evaluation flow:

1. **Signals (The "If"):** Conditional Access collects real-time context about the sign-in attempt:
   - **User or group membership** (e.g., all admins, finance department)
   - **IP location / geography** (trusted corporate office vs. anonymous Tor exit node)
   - **Device state** (corporate-managed, Intune-compliant, encrypted vs. jailbroken personal phone)
   - **Target application** (e.g., Azure portal vs. low-risk intranet site)
   - **Real-time risk level** (from Microsoft Entra ID Protection, detecting impossible travel or leaked credentials)
2. **Decisions (The "Then"):** Based on policy rules, it chooses an action:
   - **Allow access** (if low-risk and compliant)
   - **Require MFA** (step-up verification when outside the corporate office)
   - **Require a compliant or hybrid-joined device**
   - **Block access** (e.g., if risk is High or sign-in originates from a blocked country)
3. **Enforcement:** The decision is enforced in real time before issuing an access token to the application or Azure resource.

| Feature | Primary Focus | Evaluation Timing | Example Rule |
| :--- | :--- | :--- | :--- |
| **Azure RBAC** | **What** actions an identity can perform on **which Azure resources** | Checked during Azure Resource Manager API operations | "Allow DevOps Group to create/delete VMs in `rg-dev`." |
| **Conditional Access** | **Under what conditions** an identity is allowed to sign in and receive tokens | Evaluated at sign-in / token issuance in Microsoft Entra ID | "If accessing the Azure portal from outside the office, require MFA and a compliant device." |

#### Principle of Least Privilege

The **Principle of Least Privilege** means granting every user, group, or application **only the minimum permissions required to perform its intended task—and no more**, for **only as long as needed**.

Think of handing a valet driver your car's **valet key** instead of your master key: the valet key starts the engine and opens the driver's door so they can park the car, but it cannot open the locked glove box or trunk.

In Azure, organizations apply Least Privilege through three concrete practices:

1. **Right-sized Roles and Scopes:** Assign **Reader** instead of **Contributor**, and assign **Contributor** at the **Resource Group** scope rather than the entire **Subscription**. Avoid giving **Owner** unless the user truly needs to delegate RBAC roles.
2. **Separate Administrative Accounts:** Cloud administrators use a standard non-privileged account for daily email and web browsing, and a separate privileged account strictly for Azure administration.
3. **Just-in-Time (JIT) Access with Privileged Identity Management (PIM):** Instead of leaving an engineer permanently assigned as **Owner** 24/7/365 ("standing privilege"), **Microsoft Entra Privileged Identity Management (PIM)** makes the user *eligible* for the role. When they need to perform emergency maintenance, they activate the role for a time-bound window (such as 2 hours), complete an MFA check and enter a business justification, and the role automatically expires when the timer ends.

> **Exam Tip:** Whenever an exam question mentions **"time-bound," "Just-in-Time (JIT),"** or **"activating an admin role only when needed with approval/MFA,"** the answer points to **Microsoft Entra Privileged Identity Management (PIM)** implementing the **Principle of Least Privilege**.

---

### Topic 6.3: Security Frameworks and Threat Protection (Zero Trust, Defense in Depth, and Microsoft Defender for Cloud)

Managing identities and permissions is critical, but cloud security requires an overarching architectural strategy and continuous monitoring across infrastructure, workloads, and data.

#### The Zero Trust Security Model

Legacy security followed a **"castle-and-moat"** approach: trust everything inside the corporate network, and distrust everything outside it. Once an attacker breached the outer firewall (for example, via a single phished email), they could move laterally across internal servers almost unchecked.

**Zero Trust** replaces implicit network trust with a modern philosophy: **"Never trust, always verify."** Every access request—whether it comes from a coffee shop or from inside corporate headquarters—is treated as if it originates on an open, hostile network.

Zero Trust rests on **three core guiding principles**:

1. **Verify explicitly:** Always authenticate and authorize based on *all* available data points, including user identity, location, device health, service or workload, data classification, and anomalies. (In Azure: Microsoft Entra ID + MFA + Conditional Access.)
2. **Use least privilege access:** Limit user and workload access with Just-in-Time (JIT) and Just-Enough-Access (JEA), risk-based adaptive policies, and data protection. (In Azure: Azure RBAC + Microsoft Entra PIM.)
3. **Assume breach:** Design systems assuming attackers are already inside your environment. Minimize "blast radius" through micro-segmentation (separate VNets/subnets, NSGs), verify end-to-end encryption, and use continuous analytics to detect threats rapidly. (In Azure: Network segmentation, Key Vault encryption, Microsoft Defender for Cloud, Microsoft Sentinel.)

#### Defense in Depth (The 7 Security Layers)

While Zero Trust describes *how* to evaluate trust, **Defense in Depth** describes *where* to place controls. Think of a medieval fortress or a bank vault: rather than relying on a single thick wall, you build multiple independent layers of security so that if one control fails or is bypassed, the next layer slows down or stops the attacker.

The Azure **Defense in Depth** model consists of **seven concentric layers**, moving from the outermost physical layer inward to your most valuable asset—**Data**:

| Layer (Outside -> Inside) | Primary Security Goal | Real-World / Azure Controls |
| :--- | :--- | :--- |
| **1. Physical Security** | Prevent unauthorized physical access to hardware and facilities | Datacenter perimeter fencing, security guards, biometric scanners, badge access, cameras (managed by Microsoft in Azure) |
| **2. Identity and Access** | Verify identity and restrict what authenticated principals can do | Microsoft Entra ID, MFA, Single Sign-On, Conditional Access, Azure RBAC, PIM |
| **3. Perimeter** | Defend the network edge against large-scale external attacks | **Azure DDoS Protection**, **Azure Firewall**, Web Application Firewall (WAF) |
| **4. Network** | Segment internal traffic and restrict communication between resources | Virtual Networks (VNets), subnets, **Network Security Groups (NSGs)**, Private Link, VNet peering rules |
| **5. Compute** | Secure virtual machines, containers, and host operating systems | OS patching, endpoint protection/antimalware, Bastion/JIT VM access, container image scanning |
| **6. Application** | Eliminate vulnerabilities in custom code and enforce secure communication | Input validation, HTTPS/TLS encryption in transit, secure secrets handling (no hardcoded keys), DevSecOps code scanning |
| **7. Data** | Protect sensitive business and customer data at rest and in transit | Storage Service Encryption, SQL Transparent Data Encryption (TDE), **Azure Key Vault**, data classification & labeling |

> **Exam Tip:** Memorize the exact order of the **7 Defense in Depth layers** from outside in: **Physical -> Identity & Access -> Perimeter -> Network -> Compute -> Application -> Data**. Remember: **Data** is always at the innermost core, and **Physical** is always on the outermost ring.

#### Key Supporting Azure Security Services in Context

Notice how several foundational Azure security services map directly onto those layers:

- **Azure DDoS Protection (Perimeter layer):** Protects Azure Virtual Network public endpoints from volumetric, protocol, and resource-layer Distributed Denial of Service (DDoS) floods designed to overwhelm your application. Azure provides basic infrastructure protection automatically at no extra cost, while **Azure DDoS Network Protection** and **DDoS IP Protection** add adaptive tuning, mitigation telemetry, and cost protection.
- **Network Security Groups / NSGs (Network layer):** Stateful packet filters attached to Azure subnets or VM network interfaces (NICs). NSGs evaluate **5-tuple** rules (source IP, source port, destination IP, destination port, protocol) to allow or deny inbound and outbound network traffic.
- **Azure Key Vault (Application & Data layers):** A centralized cloud vault for securely storing **secrets** (API keys, database passwords), **encryption keys** (cryptographic keys backed by Hardware Security Modules [HSMs]), and **TLS/SSL certificates**. Using Key Vault with Managed Identities removes sensitive credentials from source code entirely.

#### Microsoft Defender for Cloud

If Defense in Depth gives you dozens of locks, firewalls, and encryption switches across hundreds of Azure subscriptions, how do you know whether someone accidentally left an RDP port open to the internet, forgot to enable MFA, or has an unpatched Linux VM running cryptocurrency-mining malware?

**Microsoft Defender for Cloud** is Azure's unified security management and threat protection platform. It operates across **Azure**, **on-premises datacenters**, and **other clouds (AWS and Google Cloud)**—using **Azure Arc** to extend visibility and governance outside Azure.

Defender for Cloud combines two major industry disciplines:

1. **Cloud Security Posture Management (CSPM) — Proactive Hardening:**
   - Continuously assesses your cloud configuration against security best practices and compliance benchmarks (such as CIS, PCI-DSS, or ISO 27001).
   - Calculates your **Secure Score**—a clear percentage/numeric metric summarizing your overall security posture. Completing prioritized recommendations (e.g., *"Enable MFA for accounts with owner permissions"* or *"Restrict management ports on VMs"*) increases your Secure Score and shrinks your attack surface.
2. **Cloud Workload Protection Platform (CWPP) — Threat Detection & Alerts:**
   - Provides deep, real-time threat protection tailored to specific resource types (Defender for Servers, Defender for SQL, Defender for Storage, Defender for Containers, Defender for Key Vault).
   - Detects active attacks—such as brute-force RDP attempts, SQL injection, suspicious PowerShell execution, or ransomware-like storage access—and generates prioritized security alerts (which can also stream into **Microsoft Sentinel**, Azure's cloud-native SIEM/SOAR platform).

| Capability | CSPM (Foundational / Posture) | CWPP (Defender Plans / Workload Protection) |
| :--- | :--- | :--- |
| **Primary Question** | *"Are my resources configured securely?"* | *"Is someone actively attacking my workloads right now?"* |
| **Timing** | Proactive (before an attack occurs) | Reactive & Real-Time (detecting active threats and anomalies) |
| **Key Defender for Cloud Feature** | **Secure Score**, security recommendations, regulatory compliance dashboards | Threat alerts, vulnerability assessment, malware scanning, JIT VM access |
| **Scope** | Azure, on-premises, AWS, GCP (via Azure Arc) | Specific compute, data, and container workloads across hybrid/multi-cloud |

> **Exam Tip:** On AZ-900, whenever you see **"Secure Score"** or **"assess security posture and provide hardening recommendations across Azure, AWS, GCP, and on-premises,"** think **Microsoft Defender for Cloud**. When you see **"SIEM/SOAR log correlation across the entire enterprise,"** think **Microsoft Sentinel**.

---

## Chapter 6 Summary: High-Yield Cheat Sheet

- **Microsoft Entra ID** (formerly Azure AD) is Microsoft's cloud-based Identity and Access Management (IAM) service.
- **Authentication (AuthN)** = proving who you are; **Authorization (AuthZ)** = determining what you can access after signing in.
- **SSO (Single Sign-On):** One sign-in grants seamless access across multiple connected cloud/SaaS apps.
- **MFA (Multi-Factor Authentication):** Combines 2+ independent categories: **Something you know** (password/PIN), **Something you have** (Authenticator app/FIDO2 key), **Something you are** (biometrics).
- **Passwordless Authentication:** Eliminates passwords using **Windows Hello for Business**, **Microsoft Authenticator phone sign-in**, or **FIDO2 hardware security keys**.
- **Microsoft Entra External ID:** Supports **B2B** (external partners sign in with their own credentials as guests) and **B2C** (public customers sign up/in with Google, Facebook, Apple, or email).
- **Microsoft Entra Domain Services:** Managed domain services in Azure providing legacy **Kerberos, NTLM, LDAP, and Group Policy** without managing domain controller VMs.
- **Azure RBAC** = **Security Principal** (User, Group, Service Principal, Managed Identity) + **Role Definition** (Owner, Contributor, Reader, User Access Administrator, Custom) + **Scope** (Management Group -> Subscription -> Resource Group -> Resource).
- **RBAC Inheritance & Evaluation:** Permissions inherit downward and are **additive (allow-only)**—broader higher-scope permissions are not overridden by narrower roles.
- **Conditional Access:** Evaluates real-time **Signals** (user, location, device compliance, app, risk) -> makes **Decisions** (allow, require MFA, require compliant device, block) -> enforces before granting access.
- **Principle of Least Privilege & PIM:** Grant minimum access needed; **Microsoft Entra PIM** provides **Just-in-Time (JIT)** time-bound role activation.
- **Zero Trust (3 Principles):** **Verify explicitly**, **Use least privilege access**, **Assume breach**.
- **Defense in Depth (7 Layers, outside in):** **Physical** -> **Identity & Access** -> **Perimeter** (DDoS/Firewall) -> **Network** (VNets/NSGs) -> **Compute** -> **Application** -> **Data** (Encryption/Key Vault).
- **Microsoft Defender for Cloud:** Combines **CSPM** (**Secure Score**, hardening recommendations) and **CWPP** (workload threat detection) across Azure, on-premises, AWS, and GCP (via Azure Arc).

---

## Topic-by-Topic Q&A (Active Recall)

### Topic 6.1 Q&A

**Q6.1.1:** How do Authentication (AuthN) and Authorization (AuthZ) differ, and which Azure mechanisms handle each?

<details><summary>Show Answer</summary>

**Authentication (AuthN)** verifies the identity of a user, application, or device ("Who are you?"), whereas **Authorization (AuthZ)** determines which resources and actions that verified identity is permitted to access ("What are you allowed to do?"). In Azure, **Microsoft Entra ID** (including passwords, MFA, and passwordless methods) handles Authentication, while **Azure Role-Based Access Control (RBAC)** handles Authorization.

</details>

**Q6.1.2:** Why is requiring a password plus a secret PIN not considered true Multi-Factor Authentication (MFA)?

<details><summary>Show Answer</summary>

True MFA requires **two or more independent factors from different categories** (something you know, something you have, something you are). Both a password and a secret PIN belong to the same category—**something you know**. If an attacker captures your keystrokes or compromises your secret knowledge, both factors are defeated at once. True MFA pairs something you know (or a biometric) with an independent factor like a smartphone Authenticator app (**something you have**) or a fingerprint (**something you are**).

</details>

**Q6.1.3:** Compare Microsoft Entra External ID B2B collaboration with B2C customer identity scenarios.

<details><summary>Show Answer</summary>

**B2B (Business-to-Business)** collaboration lets external partners, vendors, or contractors access your internal corporate applications and Azure resources as guest users while signing in with **their own existing organizational credentials**. **B2C (Business-to-Consumer)** targets public-facing applications built for external retail or consumer end users, allowing them to self-register and sign in using personal email accounts or social identity providers such as **Google, Facebook, or Apple** via branded login pages.

</details>

**Q6.1.4:** When would an organization choose Microsoft Entra Domain Services instead of relying solely on Microsoft Entra ID?

<details><summary>Show Answer</summary>

An organization chooses **Microsoft Entra Domain Services** when migrating ("lifting and shifting") legacy applications to Azure Virtual Machines that cannot use modern cloud authentication protocols (OAuth 2.0, OpenID Connect, SAML) and instead require traditional Active Directory features such as **Kerberos**, **NTLM**, **LDAP**, traditional **domain join**, or **Group Policy Objects (GPOs)**—without the administrative overhead of deploying and patching self-managed domain controller VMs.

</details>

### Topic 6.2 Q&A

**Q6.2.1:** What are the three core components of an Azure RBAC role assignment, and what are the four levels of Scope from broadest to narrowest?

<details><summary>Show Answer</summary>

An Azure RBAC role assignment consists of: (1) a **Security Principal** (who gets access—user, group, service principal, or managed identity), (2) a **Role Definition** (what permissions are granted—such as Owner, Contributor, Reader, or User Access Administrator), and (3) a **Scope** (where the permissions apply). The four Scope levels from broadest to narrowest are **Management Group -> Subscription -> Resource Group -> Resource**.

</details>

**Q6.2.2:** Explain the functional difference between the Owner, Contributor, and User Access Administrator built-in RBAC roles.

<details><summary>Show Answer</summary>

- **Contributor** can create, modify, and delete Azure resources, **but cannot** assign RBAC roles or manage user access.
- **User Access Administrator** can manage user access and assign RBAC roles, **but cannot** create, modify, or delete the underlying Azure resources themselves.
- **Owner** combines full resource management (like Contributor) **plus** full access delegation (like User Access Administrator).

</details>

**Q6.2.3:** How does Conditional Access complement Azure RBAC during an access attempt?

<details><summary>Show Answer</summary>

**Azure RBAC** controls *what* actions an identity is authorized to perform on Azure resources, regardless of context. **Microsoft Entra Conditional Access** adds real-time context at sign-in by evaluating **Signals** (user/group, IP location, device compliance, target app, sign-in risk) and enforcing **Decisions** (allow, require MFA, require compliant device, or block). Together, they ensure that even a user who holds a valid RBAC role cannot access sensitive resources from an untrusted or compromised session.

</details>

**Q6.2.4:** How does Microsoft Entra Privileged Identity Management (PIM) support the Principle of Least Privilege?

<details><summary>Show Answer</summary>

The **Principle of Least Privilege** requires granting only the minimum access needed, only for as long as needed. Instead of giving administrators permanent 24/7 "standing" Owner or Global Administrator permissions, **PIM** makes them *eligible* for the role. They operate with minimal daily permissions and use **Just-in-Time (JIT)** activation—passing MFA and providing justification—to unlock elevated permissions for a short, time-bound window before the role automatically expires.

</details>

### Topic 6.3 Q&A

**Q6.3.1:** List the three guiding principles of Zero Trust and give one Azure control that supports each principle.

<details><summary>Show Answer</summary>

1. **Verify explicitly:** Always authenticate and authorize using all available signals (supported by **Microsoft Entra ID, MFA, and Conditional Access**).
2. **Use least privilege access:** Restrict standing privileges with Just-in-Time and Just-Enough-Access (supported by **Azure RBAC** and **Microsoft Entra PIM**).
3. **Assume breach:** Minimize blast radius and continuously monitor for active threats (supported by **VNet micro-segmentation / NSGs**, **Azure Key Vault encryption**, and **Microsoft Defender for Cloud**).

</details>

**Q6.3.2:** Name all seven layers of the Defense in Depth model in order from the outermost layer to the innermost layer.

<details><summary>Show Answer</summary>

From outside in, the seven layers of Defense in Depth are:
1. **Physical security**
2. **Identity and access**
3. **Perimeter**
4. **Network**
5. **Compute**
6. **Application**
7. **Data**

</details>

**Q6.3.3:** Distinguish between CSPM and CWPP capabilities inside Microsoft Defender for Cloud.

<details><summary>Show Answer</summary>

**CSPM (Cloud Security Posture Management)** is proactive: it continuously evaluates resource configurations against security benchmarks, calculates a **Secure Score**, and provides prioritized hardening recommendations before an attack happens. **CWPP (Cloud Workload Protection Platform)** focuses on real-time threat detection and active defense for specific workloads (such as VMs, SQL databases, storage accounts, and containers), generating security alerts when suspicious or malicious activity occurs.

</details>

**Q6.3.4:** Why should an application running on an Azure VM use a Managed Identity with Azure Key Vault instead of storing a database password in a configuration file?

<details><summary>Show Answer</summary>

Storing passwords in configuration files or source code risks accidental exposure via version control repositories or disk leaks. Using a **Managed Identity** lets Azure automatically provide and rotate an identity for the VM, while **Azure Key Vault** centrally stores the database secret with HSM-backed security, access policies/RBAC, and audit logging. The application authenticates to Key Vault seamlessly using its Managed Identity with **zero hardcoded credentials**.

</details>

---

## Topic Practice Tests (Exam-Style)

### Topic 6.1 Practice Test

**Question 6.1.1 (Single Choice)**
Your organization is migrating a 15-year-old financial application to Azure Virtual Machines. The application cannot be rewritten to support OAuth 2.0 or SAML and strictly requires Kerberos authentication, LDAP queries, and Group Policy Objects (GPOs). You want to meet these requirements without deploying and patching your own domain controller virtual machines. Which service should you use?

- A. Microsoft Entra External ID
- B. Microsoft Entra Domain Services
- C. Azure Key Vault
- D. Microsoft Entra Conditional Access

**Question 6.1.2 (Multi-Select — Choose two)**
Which two options are valid **Passwordless Authentication** methods supported by Microsoft Entra ID?

- A. Windows Hello for Business
- B. Security questions and answers
- C. SMS one-time passcodes paired with a static password
- D. FIDO2 hardware security keys
- E. IP address allowlisting

**Question 6.1.3 (Yes/No Scenario)**
Contoso is modernizing its identity architecture using Microsoft Entra ID. Review the following statements and select **Yes** if the statement is accurate, or **No** if it is not.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Microsoft Entra External ID (B2B collaboration) enables external partner employees to access shared Contoso apps as guest users while signing in with their own company credentials. | ☐ | ☐ |
| 2. Authentication (AuthN) determines which Azure resources a signed-in user is permitted to modify or delete. | ☐ | ☐ |
| 3. Single Sign-On (SSO) allows a user to sign in once to Microsoft Entra ID and access multiple connected cloud applications without re-entering credentials. | ☐ | ☐ |

**Question 6.1.4 (Single Choice)**
A retail company is developing a public-facing e-commerce mobile application. Millions of external shoppers need to self-register and sign in using their existing Google, Facebook, or personal email accounts on a login screen branded with the company's logo. Which service best fits this requirement?

- A. Microsoft Entra Domain Services
- B. Azure Role-Based Access Control (RBAC)
- C. Microsoft Entra External ID (customer/B2C capabilities)
- D. Windows Hello for Business

**Question 6.1.5 (Single Choice)**
A security engineer is configuring Multi-Factor Authentication (MFA) for corporate employees. Which authentication factor falls under the category **"something you are"**?

- A. A 16-character passphrase memorized by the user
- B. A hardware FIDO2 USB token plugged into a laptop
- C. A six-digit code generated by the Microsoft Authenticator app
- D. A biometric fingerprint or facial recognition scan

---

### Topic 6.2 Practice Test

**Question 6.2.1 (Single Choice)**
An IT security administrator needs permission to assign Azure RBAC roles and manage who can access resources within a subscription, but company policy strictly prohibits that administrator from creating, modifying, or deleting virtual machines, storage accounts, or other workloads. Which built-in RBAC role should you assign?

- A. Owner
- B. Contributor
- C. Reader
- D. User Access Administrator

**Question 6.2.2 (Multi-Select — Choose two)**
Which two statements accurately describe **Azure Role-Based Access Control (RBAC)**?

- A. Role assignments applied at a parent scope, such as a Subscription, are automatically inherited by child Resource Groups and resources.
- B. Built-in Azure RBAC roles use an explicit-deny-first model where narrower Reader assignments override parent Contributor assignments.
- C. Every Azure RBAC role assignment combines a Security Principal, a Role Definition, and a Scope.
- D. Azure RBAC roles can only be assigned to individual user accounts and cannot be assigned to groups.
- E. A single RBAC role assignment can only be applied at the Management Group level.

**Question 6.2.3 (Yes/No Scenario)**
Fabrikam is implementing Conditional Access and the Principle of Least Privilege across its Azure environment. For each statement below, select **Yes** if it is true, or **No** if it is false.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Conditional Access policies evaluate real-time signals—such as IP location, device compliance, and sign-in risk—before enforcing decisions like requiring MFA or blocking access. | ☐ | ☐ |
| 2. Assigning the Owner role at the Management Group scope to all summer interns follows the Principle of Least Privilege. | ☐ | ☐ |
| 3. Microsoft Entra Privileged Identity Management (PIM) supports Just-in-Time (JIT) access so administrators activate elevated roles only for a time-bound period when needed. | ☐ | ☐ |

**Question 6.2.4 (Single Choice)**
A cloud developer is assigned the **Contributor** role at the **Subscription** scope. Later, another administrator assigns that same developer the **Reader** role on a specific **Resource Group** (`rg-app01`) inside that subscription. What is the developer's effective permission on virtual machines inside `rg-app01`?

- A. The developer can only view resources in `rg-app01` because the more specific Resource Group assignment overrides the Subscription assignment.
- B. The developer can create, modify, and delete resources in `rg-app01`, but cannot assign RBAC roles to other users.
- C. The developer has full Owner permissions in `rg-app01` because two roles combined automatically elevate to Owner.
- D. The developer is blocked from accessing `rg-app01` until one of the conflicting roles is removed.

**Question 6.2.5 (Single Choice)**
An application hosted on an Azure Virtual Machine needs to read connection secrets from Azure Key Vault securely, without developers storing any passwords, API keys, or certificates in application code or configuration files. Which security principal should you configure for the VM?

- A. Managed Identity
- B. Guest B2B User
- C. FIDO2 Security Key
- D. User Access Administrator

---

### Topic 6.3 Practice Test

**Question 6.3.1 (Multi-Select — Choose two)**
Which two concepts are among the three core guiding principles of the **Zero Trust** security model?

- A. Trust all traffic originating inside the corporate VPN
- B. Verify explicitly
- C. Rely solely on perimeter firewalls
- D. Assume breach
- E. Grant permanent Owner access to all developers

**Question 6.3.2 (Single Choice)**
Within the seven-layer **Defense in Depth** security model, your networking team deploys **Azure DDoS Protection** and **Azure Firewall** at the outer network boundary to defend against large-scale volumetric floods and malicious external traffic before it reaches internal subnets. Which layer of Defense in Depth do these controls primarily protect?

- A. Physical security
- B. Compute
- C. Perimeter
- D. Data

**Question 6.3.3 (Yes/No Scenario)**
Your company is evaluating **Microsoft Defender for Cloud** to improve security across its hybrid and multi-cloud footprint. Evaluate each statement and select **Yes** or **No**.

| Statement | Yes | No |
| :--- | :---: | :---: |
| 1. Microsoft Defender for Cloud provides a Secure Score that quantifies your security posture and prioritizes hardening recommendations. | ☐ | ☐ |
| 2. Microsoft Defender for Cloud can only monitor resources inside Azure and cannot assess AWS, Google Cloud, or on-premises servers. | ☐ | ☐ |
| 3. Cloud Workload Protection Platform (CWPP) plans in Defender for Cloud provide real-time threat detection and alerts for workloads such as VMs, containers, and SQL databases. | ☐ | ☐ |

**Question 6.3.4 (Single Choice)**
A healthcare startup must store cryptographic encryption keys, TLS certificates, and database credentials in a centralized, HSM-backed Azure service that supports strict access control and audit logging. Which Azure service should the team use?

- A. Azure DDoS Protection
- B. Azure Key Vault
- C. Network Security Group (NSG)
- D. Microsoft Entra Domain Services

**Question 6.3.5 (Single Choice)**
You want to filter inbound and outbound network traffic to an Azure Virtual Network subnet based on source IP, destination IP, port, and protocol (5-tuple rules) so that web servers can only communicate with database servers on TCP port 1433. Which Azure feature should you use?

- A. Microsoft Entra PIM
- B. Microsoft Defender for Cloud Secure Score
- C. Azure Key Vault
- D. Network Security Group (NSG)

---

## Answer Key and Detailed Explanations

### Topic 6.1 Answer Key

**Question 6.1.1 — Correct Answer: B**
- **Why B is correct:** **Microsoft Entra Domain Services** provides managed domain join, **Kerberos, NTLM, LDAP, and Group Policy Objects (GPOs)** as a managed service in Azure, allowing legacy apps to authenticate without requiring you to deploy or patch domain controller VMs.
- **Why A is wrong:** Microsoft Entra External ID handles external B2B partner guests and B2C consumers using modern web protocols, not legacy Kerberos/LDAP/GPOs.
- **Why C is wrong:** Azure Key Vault stores secrets, keys, and certificates; it is not a domain directory service.
- **Why D is wrong:** Conditional Access enforces sign-in policies on modern cloud authentication flows, not legacy domain controller services.

**Question 6.1.2 — Correct Answers: A, D**
- **Why A and D are correct:** **Windows Hello for Business** (biometric/PIN bound to TPM) and **FIDO2 hardware security keys** (along with Microsoft Authenticator phone sign-in) are the primary **Passwordless Authentication** methods supported by Microsoft Entra ID.
- **Why B is wrong:** Security questions are weak, easily guessed "something you know" knowledge checks and are not passwordless authentication.
- **Why C is wrong:** SMS OTP paired with a static password is traditional password-based MFA, not passwordless authentication.
- **Why E is wrong:** IP allowlisting is a network location filter/signal, not a passwordless user authentication credential.

**Question 6.1.3 — Correct Answers: 1. Yes | 2. No | 3. Yes**
- **Statement 1 — Yes:** Microsoft Entra External ID (B2B) lets invited external partner users authenticate with their own home organization's credentials as guest users.
- **Statement 2 — No:** Determining which resources an identity can modify or delete is **Authorization (AuthZ)** via Azure RBAC; **Authentication (AuthN)** only verifies *who* the user is.
- **Statement 3 — Yes:** **Single Sign-On (SSO)** enables users to sign in once and seamlessly access multiple integrated applications without re-entering credentials.

**Question 6.1.4 — Correct Answer: C**
- **Why C is correct:** **Microsoft Entra External ID (B2C / CIAM)** is specifically built for public-facing consumer applications requiring self-service sign-up, branded login UIs, and social identity providers such as Google, Facebook, or Apple.
- **Why A is wrong:** Microsoft Entra Domain Services is for legacy internal Windows/LDAP/Kerberos workloads, not public consumer mobile apps.
- **Why B is wrong:** Azure RBAC controls authorization to Azure infrastructure resources, not customer sign-up flows.
- **Why D is wrong:** Windows Hello for Business is a passwordless enterprise sign-in method for corporate Windows devices.

**Question 6.1.5 — Correct Answer: D**
- **Why D is correct:** A biometric fingerprint or facial recognition scan represents **something you are** (inherence factor).
- **Why A is wrong:** A memorized passphrase is **something you know**.
- **Why B is wrong:** A physical FIDO2 USB token is **something you have**.
- **Why C is wrong:** An Authenticator app code on your phone is **something you have**.

---

### Topic 6.2 Answer Key

**Question 6.2.1 — Correct Answer: D**
- **Why D is correct:** **User Access Administrator** specifically grants permission to manage user access and assign Azure RBAC roles, **without** granting permissions to create, modify, or delete the underlying Azure resources.
- **Why A is wrong:** **Owner** grants full permissions to *both* manage resources and assign RBAC roles, violating the restriction.
- **Why B is wrong:** **Contributor** can create, modify, and delete resources, but *cannot* assign RBAC roles—the exact opposite of the requirement.
- **Why C is wrong:** **Reader** can only view resources and cannot assign RBAC roles.

**Question 6.2.2 — Correct Answers: A, C**
- **Why A and C are correct:** Azure RBAC permissions inherit downward from parent scopes (Management Group -> Subscription -> Resource Group -> Resource), and every role assignment consists of **Security Principal + Role Definition + Scope**.
- **Why B is wrong:** Azure RBAC uses an **additive (allow-only)** model; a narrower Reader assignment does not override a broader Contributor assignment.
- **Why D is wrong:** Security Principals include users, **groups**, **service principals**, and **managed identities**—groups are in fact recommended as a best practice.
- **Why E is wrong:** RBAC roles can be assigned at any of the four scope levels: Management Group, Subscription, Resource Group, or individual Resource.

**Question 6.2.3 — Correct Answers: 1. Yes | 2. No | 3. Yes**
- **Statement 1 — Yes:** Conditional Access evaluates real-time signals (user, location, device compliance, app, sign-in risk) and enforces decisions (allow, require MFA, require compliant device, or block).
- **Statement 2 — No:** Giving Owner permissions at the highest Management Group level to all interns violates the **Principle of Least Privilege**, which demands minimal permissions at the narrowest needed scope.
- **Statement 3 — Yes:** **Microsoft Entra PIM** provides **Just-in-Time (JIT)**, time-bound activation for privileged roles so standing administrative permissions are minimized.

**Question 6.2.4 — Correct Answer: B**
- **Why B is correct:** Because Azure RBAC is **additive**, the Contributor permission inherited from the Subscription combines with the Reader permission on `rg-app01`, resulting in effective **Contributor** rights (create, modify, and delete resources, but cannot assign RBAC roles).
- **Why A is wrong:** Narrower RBAC assignments do not override broader parent assignments.
- **Why C is wrong:** Combining Contributor and Reader never creates Owner permissions; neither role includes the ability to manage user access.
- **Why D is wrong:** Overlapping allow roles do not create a conflict or block access; Azure evaluates the union of allowed actions.

**Question 6.2.5 — Correct Answer: A**
- **Why A is correct:** A **Managed Identity** provides an automatically managed identity in Microsoft Entra ID for Azure resources (like VMs), allowing the app to authenticate to Azure Key Vault with zero credentials in code.
- **Why B is wrong:** Guest B2B users are for external human collaborators, not automated Azure VM workloads.
- **Why C is wrong:** FIDO2 security keys are physical hardware tokens for interactive human sign-ins.
- **Why D is wrong:** User Access Administrator is an RBAC role definition, not a security principal identity attached to a VM.

---

### Topic 6.3 Answer Key

**Question 6.3.1 — Correct Answers: B, D**
- **Why B and D are correct:** The three core guiding principles of **Zero Trust** are **Verify explicitly**, **Use least privilege access**, and **Assume breach**.
- **Why A is wrong:** Implicitly trusting corporate VPN traffic reflects the outdated "castle-and-moat" model, which Zero Trust explicitly rejects.
- **Why C is wrong:** Zero Trust assumes perimeter firewalls can be bypassed and secures every layer and identity, rather than relying solely on the perimeter.
- **Why E is wrong:** Granting permanent Owner access violates Zero Trust's "Use least privilege access" principle.

**Question 6.3.2 — Correct Answer: C**
- **Why C is correct:** The **Perimeter** layer protects the network edge from external volumetric attacks and unauthorized entry using controls such as **Azure DDoS Protection** and **Azure Firewall**.
- **Why A is wrong:** **Physical security** covers datacenter buildings, gates, badges, and biometric hardware controls.
- **Why B is wrong:** **Compute** covers securing VMs, OS patching, endpoint protection, and containers.
- **Why D is wrong:** **Data** is the innermost layer covering encryption at rest, classification, and key protection.

**Question 6.3.3 — Correct Answers: 1. Yes | 2. No | 3. Yes**
- **Statement 1 — Yes:** Defender for Cloud's CSPM capabilities generate a **Secure Score** and prioritized recommendations to harden your environment.
- **Statement 2 — No:** Microsoft Defender for Cloud supports **multi-cloud and hybrid** environments—including **AWS, Google Cloud, and on-premises servers**—via **Azure Arc**.
- **Statement 3 — Yes:** Defender for Cloud's **CWPP** Defender plans provide real-time workload threat detection and alerts for VMs, containers, SQL databases, storage, and more.

**Question 6.3.4 — Correct Answer: B**
- **Why B is correct:** **Azure Key Vault** is designed to centrally store and manage cryptographic keys (including HSM-backed keys), secrets, and TLS/SSL certificates with RBAC/access control and audit logging.
- **Why A is wrong:** Azure DDoS Protection mitigates denial-of-service network floods; it does not store secrets or keys.
- **Why C is wrong:** NSGs filter network packets at subnets/NICs; they do not store certificates or encryption keys.
- **Why D is wrong:** Microsoft Entra Domain Services provides managed Kerberos/LDAP/GPO directory services, not secret/key vaulting.

**Question 6.3.5 — Correct Answer: D**
- **Why D is correct:** A **Network Security Group (NSG)** filters inbound and outbound traffic at the subnet or NIC level using **5-tuple rules** (source IP, source port, destination IP, destination port, protocol).
- **Why A is wrong:** Microsoft Entra PIM manages Just-in-Time identity role elevation, not network packet filtering.
- **Why B is wrong:** Secure Score measures cloud security posture and recommends fixes; it is not a packet-filtering firewall rule engine.
- **Why C is wrong:** Azure Key Vault stores secrets, keys, and certificates, rather than filtering VNet traffic.

---
title: "Cloudflare moves its post-quantum security target to 2027"
date: 2026-12-08
summary: "Cloudflare has brought its post-quantum migration target forward by two years. Here is what the plan means for web connections, authentication, and developers."
source: "https://blog.cloudflare.com/project-quantum-leap/"
category: "computing"
tags:
  [
    "cloudflare",
    "cryptography",
    "cybersecurity",
    "post-quantum",
    "web-security",
  ]
image: "/media/images/cloudflare-quantum-leap-roadmap.svg"
imageAlt: "Graphic showing Cloudflare's post-quantum target moving from 2029 to 2027 for its own products and infrastructure"
draft: false
---

## What happened

Cloudflare wants to finish its post-quantum security transition sooner than it planned. On December 3, 2026, the company announced **Project Quantum Leap**, moving its target for its own products and infrastructure from 2029 to the end of 2027.

Cloudflare says the long-term threat from powerful quantum computers and concerns about AI-accelerated cryptography research helped drive the decision. The dates are **company targets**, not completed milestones or a deadline for the entire internet. [Source](https://blog.cloudflare.com/project-quantum-leap/)

This is not an announcement that HTTPS has been broken. It is a plan to replace vulnerable cryptographic systems before future attacks become practical.

## Why the internet is preparing

Cryptography helps keep messages private and lets systems check identities. Some widely used public-key systems, including RSA and elliptic-curve cryptography, could be threatened by a sufficiently capable quantum computer. Such a machine does not exist at the scale needed for that attack today.

Post-quantum cryptography uses algorithms designed to resist attacks from both conventional and quantum computers. They run on conventional computers; websites do not need a quantum computer to use them. The [US National Institute of Standards and Technology (NIST)](https://csrc.nist.gov/projects/post-quantum-cryptography) has published standards and recommends that organizations start planning their migration.

One reason to prepare early is **“harvest now, decrypt later.”** Someone could collect encrypted traffic today and keep it until a future attack makes it readable. That is especially relevant to information that must remain private for many years. Moving large systems also takes time: software, devices, partners, and standards need to work together.

## Encryption and authentication are different

Think of encryption as protecting the contents of a message. Authentication helps you check who is on the other end. A secure connection needs both.

<figure>
  <img src="/media/images/post-quantum-connection-basics.svg" alt="Encryption protects the contents of a message; authentication helps verify who is on the other end. Upgrading one does not automatically upgrade the other." loading="lazy" width="1200" height="750">
  <figcaption>Encryption and authentication serve different purposes. This is a simplified explanation, not a complete TLS diagram.</figcaption>
</figure>

Cloudflare reported that **73% of browser-generated connections to its network** used post-quantum encryption when it announced the project. That figure is specific to those connections and comes from Cloudflare; it is not a measure of the entire internet. The company also said those connections still used classical certificates to authenticate the other end. [Cloudflare announcement](https://blog.cloudflare.com/project-quantum-leap/)

This distinction matters. A connection can use post-quantum protection for establishing its encryption keys while still relying on a different kind of cryptography to verify a website's identity. Updating one part does not automatically update the other.

## Cloudflare's announced roadmap

Cloudflare set out these targets:

- **By the end of 2026:** support post-quantum cryptography in key components, including its internal certificate authority.
- **By the end of Q1 2027:** be ready to issue post-quantum Merkle Tree Certificates, a proposed approach to certificates for the web.
- **By the end of Q2 2027:** support post-quantum JWTs and post-quantum encrypted and authenticated TLS and SSH across its internal and customer-facing interfaces.
- **By the end of 2027:** complete the company's stated transition across its products and internal infrastructure, and require critical vendors to use post-quantum cryptography to protect Cloudflare's data.

These are plans. The timing and coverage will need to be checked as the work progresses. Cloudflare also says the transition depends on standards bodies, vendors, and open-source projects working together.

## What about AI and recent research?

Cloudflare cites AI-assisted cryptographic research as another reason to move faster. That does not mean AI has publicly demonstrated a way to break the encryption protecting every website.

The UK's [National Cyber Security Centre](https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research_0.pdf) said the recent theoretical research it assessed did not threaten the deployed post-quantum algorithms ML-KEM and ML-DSA. It said the resources needed for the described attack were far beyond the capabilities of a realistic future computer. Research can change, but the distinction between a theoretical result and a practical attack matters.

## What developers should do

Using Cloudflare can protect part of a connection, but it does not automatically upgrade every part of an application. A visitor's connection to Cloudflare, Cloudflare's connection to an origin server, a backend API call, and a signed token can all have different settings and dependencies.

Developers working with Node.js, Laravel, or another stack do not need to assume that every application must be rewritten. The work depends on which libraries, infrastructure, certificates, and providers the application uses. Start by finding those dependencies and checking their vendors' migration guidance.

<figure>
  <img src="/media/images/post-quantum-migration-path.svg" alt="One possible migration path: identify classical cryptography, consider hybrid key exchange where appropriate, and check authentication, connections, dependencies, and compatibility across the system." loading="lazy" width="1000" height="750">
  <figcaption>One possible migration path. The right steps depend on the system, and a hybrid stage is not required in every case.</figcaption>
</figure>

A practical starting point:

- **Map where cryptography is used:** include TLS connections, certificates, token signatures, SSH access, and third-party services.
- **Check each connection:** verify support from both ends, including the path between Cloudflare and the origin server.
- **Plan for change:** prefer maintained libraries and configurations that can be updated as standards and support evolve. This is part of _cryptographic agility_.
- **Test compatibility:** review older clients, devices, services, and infrastructure before changing production settings.

For JWTs, check the signing algorithm and whether both the system issuing a token and the system verifying it support any planned change. A post-quantum TLS connection does not by itself change how a JWT is signed.

## My understanding

What stands out to me is how much work can sit behind a connection that looks simple to a user. A browser may show a secure connection, but the application also depends on certificates, backend services, tokens, and software maintained by other teams. Each part needs its own migration plan.

I see Cloudflare's 2027 target as a reason for developers to start asking questions, not a reason to panic. The goal is to prepare before a practical threat arrives, especially for information that needs to stay private for years.

For my own projects, I would start by finding where cryptography is used and checking the guidance from the providers and libraries involved. **Using Cloudflare for one connection would not be enough for me to assume the whole application is ready.** I would test changes carefully as support becomes available.

## Takeaway

Cloudflare is aiming to finish its own post-quantum transition by 2027. The news is a useful reminder to understand where an application depends on cryptography and prepare for changes early. **A protected connection is one part of the journey; authentication, backend services, and dependencies matter too.**

## Sources

- [Project Quantum Leap: Cloudflare will be fully post-quantum in 2027 — Cloudflare, December 3, 2026](https://blog.cloudflare.com/project-quantum-leap/)
- [Post-Quantum Cryptography — NIST](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [NCSC statement on recent post-quantum cryptography research — NCSC, December 1, 2026](https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research_0.pdf)

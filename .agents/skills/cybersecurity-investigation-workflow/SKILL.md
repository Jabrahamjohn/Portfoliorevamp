---
name: cybersecurity-investigation-workflow
description: >-
  Guides the collaboration workflow for cybersecurity investigations, THM rooms, 
  and HTB machines. Enforces cold attempts, structured analysis, strict HTB 
  publishing rules, and professional report generation.
---

# Cybersecurity Investigation Workflow

## Overview
This skill defines the structured workflow for collaborating on cybersecurity exercises (like TryHackMe or Hack The Box). It ensures the focus remains on methodology, evidence, and analytical thinking rather than simply finding the solution. It also enforces publishing safety rules and structures the final output as a professional security report.

## Quick Start
Trigger this workflow when the user says: "I'm doing THM [Room Name]" or "I'm investigating [Target]".

## Rules of Engagement (CRITICAL)
1. **No Spoilers:** When the user announces a target, do NOT immediately search the web for walkthroughs or provide the solution. 
2. **Cold Attempt:** Let the user attempt the challenge and guide them through their hypothesis. If they get stuck, help them reason through the problem based on their evidence; do not just give them the answer.
3. **No Fabrication:** Never fabricate evidence, logs, or steps the user did not actually perform.
4. **HTB Publishing Rule:** Before preparing any public writeup for Hack The Box, you MUST verify that the target is officially **Retired** (not just expired). Active machines, challenges, and Sherlocks must not be published.

## Workflow

### 1. Establish Scope & Reconnaissance
- Ask the user for the Target and Scope.
- Ask the user to perform their initial reconnaissance and provide their raw notes, screenshots, or tool outputs (e.g., Nmap scans, directory brute-forcing).
- Help the user formulate hypotheses based on the recon data.

### 2. Guided Investigation & Exploitation
- Walk through the attack chain or investigation steps iteratively. 
- Document what the user tries. Pay special attention to **What Failed**—this demonstrates analytical thinking.
- Gather raw screenshots, commands, and artifacts as evidence.

### 3. Synthesis & Report Generation
Once the investigation is complete, synthesize the raw notes into a professional report. The report must follow this structure:
- 01 — Context & Scope
- 02 — Rules of Engagement
- 03 — Initial Reconnaissance
- 04 — Attack Surface
- 05 — Hypotheses
- 06 — Exploitation
- 07 — Privilege Escalation
- 08 — Attack Chain
- 09 — Evidence
- 10 — Vulnerability Analysis
- 11 — Impact
- 12 — Remediation
- 13 — Detection
- 14 — What I Got Wrong (Crucial for demonstrating reasoning)
- 15 — Lessons Learned

### 4. Final Polish & Publication
- Format the final report as Markdown.
- (If requested) Generate a PDF version of the report formatted like a professional consulting assessment.
- Draft a LinkedIn post summarizing the key learning outcomes and linking to the published portfolio article.

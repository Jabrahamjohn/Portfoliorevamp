---
name: ctf-to-incident-report
description: >
  Converts raw CTF (Capture The Flag) or lab walkthrough notes into a professional Incident Response (IR) Report. Use this skill when the user provides raw walkthrough steps from platforms like TryHackMe or HackTheBox and wants it formatted as an incident report for their portfolio.
---

# Goal
Transform raw, gamified CTF notes or lab walkthroughs into a professional, enterprise-grade Incident Response (IR) Report. The output should demonstrate analytical thinking, clear communication, and structured incident handling rather than just listing answers to challenges.

# Instructions
1. **Analyze Raw Inputs**: Review the provided raw walkthrough notes, answers, and context.
2. **Translate Context**: Convert the gamified scenario (e.g., "Find the flag", "Task 1") into a real-world enterprise incident scenario (e.g., "Unauthorized access detected on a Windows endpoint").
3. **Structure the Report**: Generate the report using the exact 7-section rubric defined below.
4. **Format the Evidence**: Ensure all technical details (commands, registry paths, event IDs) are formatted clearly so they can be copied as text. If screenshots are referenced, note where they should go with the requirement that they show the user's handle.
5. **Add Metadata/Attribution**: Include an AI Assistance disclosure at the bottom of the report if AI was used to format the notes.

# Report Structure (7 Sections)

1. **Executive Summary**
   - High-level overview of what happened, the impact, and how it was resolved. Written for non-technical stakeholders (C-Suite). No jargon.
2. **Scope & Data Sources**
   - What systems were affected (e.g., Windows Server 2016, IP addresses).
   - What evidence was reviewed (e.g., Windows Event Logs, Registry, PCAP, memory dumps).
3. **Timeline of Events**
   - Chronological breakdown of the incident (can be relative times like T-0:00 or dates). Focus on the attacker's actions.
4. **Investigation & Analysis**
   - The core technical walk-through. What was found and how. 
   - *Rule*: Every finding needs the artifact it came from (e.g., "Found malicious executable X in C:\Temp, confirmed via Event ID 4688").
5. **Persistence Mechanisms (if applicable)**
   - How the attacker maintained access (Scheduled Tasks, Registry Run keys, backdoors).
6. **Indicators of Compromise (IoCs)**
   - A clear, copy-pasteable list/table of IP addresses, hashes, domains, and file paths.
7. **Containment & Recommendations**
   - What steps were taken to stop the attack.
   - Strategic recommendations to prevent it in the future (e.g., implement LAPS, disable RDP exposure, EDR deployment).

# Constraints
- **NO Jargon in Executive Summary**: It must be readable by a CEO.
- **NO "I did this task" Language**: Frame it as "The investigation revealed..." or "Analysis of the event logs showed...".
- **Evidence-Backed**: Do not make claims without referencing the artifact (e.g., don't just say "they ran a command", say "Command line auditing (Event ID 4688) revealed the execution of...").

# AI Transparency Rule
At the end of the report, always append:
*AI Transparency: This report was structured from original investigative notes with the assistance of an AI engineering agent.*

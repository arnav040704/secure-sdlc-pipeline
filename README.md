# Enterprise "Shift-Left" DevSecOps & Vulnerability Pipeline

## 🚀 Overview
This repository functions as a production-simulated **Secure SDLC (Software Development Life Cycle)** workflow. The core objective is to move security testing into the early development phases ("shifting left") by implementing automated quality gates inside a GitHub Actions CI/CD framework.

## 🛡️ Security Checkpoints Deployed
1. **Secret Scanning (Trufflehog):** Performs deep entropy analysis across git commit streams to detect hardcoded high-risk credentials, tokens, or cloud platform private keys.
2. **Static Application Security Testing / SAST (Semgrep):** Parsed dynamically through the source codebase to actively track injection vectors, faulty logic paths, and critical OWASP Top 10 web vulnerabilities.
3. **Software Composition Analysis / SCA (Snyk):** Scans external library definitions (`package.json`) against centralized global threat databases to discover supply chain vulnerabilities.

## ⚙️ CI/CD Behavior & Fail Conditions
* The pipeline is configured with strict policy gates (`continue-on-error: false`).
* Pushing hardcoded credentials, introducing code susceptible to execution injections (like the demonstration in `app.js`), or linking out-of-date, high-risk libraries will systematically trigger a pipeline halt to keep vulnerable components out of production.
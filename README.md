# MedAuth: medication authenticity verification prototype

Clickable web prototype of MedAuth, a system that lets people check whether a medication pack is genuine or counterfeit by scanning its barcode and checking it against a supply chain ledger. Built as a group project for MIS605 Systems Analysis and Design, based on the WISSEN Group case study.

## The problem

Counterfeit medicines put patients at risk, and a pharmacist or patient usually has no quick way to check a pack. MedAuth gives every role in the supply chain a simple flow: **Scan, Verify, Report**. A scan returns an authentic, counterfeit or unable-to-verify result, and a suspicious pack can be reported straight to the regulator.

## What the prototype shows

- **Seven roles**, each with its own dashboard and menu: Manufacturer, Distributor, Pharmacy, Healthcare Professional, Consumer, Regulator and System Admin.
- **Scan and verify:** enter or scan a barcode and get an instant verdict.
- **Offline mode:** when there is no connection, scans are queued with an unable-to-verify result and synced later.
- **Report and flag:** pharmacists and consumers can report a suspected counterfeit with batch details, photos and severity.
- **Regulator and admin screens:** incidents, recalls, compliance reports, audit log, users and roles, and integration status.

This is a prototype: it runs on sample data with a simulated ledger and no live integrations, and the login accepts demo credentials only.

## Tech stack

TypeScript, React 19, TanStack Start and TanStack Router, Vite, Tailwind CSS, Radix UI and shadcn/ui components, Recharts. Built and iterated with Lovable.

## Run it locally

You need Node.js and npm.

```bash
git clone https://github.com/PatrickGP23/medtrust-chain.git
cd medtrust-chain
npm install
npm run dev
```

## Design work behind it

The prototype follows the earlier MIS605 analysis and design work: use cases (scan barcode, verify authenticity, sync offline data, flag counterfeit), data flow diagrams, an entity relationship model with a SQL schema, and UML diagrams.

## Outcome

Assessment 3 (prototype and video) received 93/100.

## Team

Group project for MIS605 at Torrens University Australia, Trimester 2 2026.

- Kendra Perez: Project Lead
- Dominika Lukaskova: UX and UI design
- Michael Patrick Gomez Paucar: prototype logic, and demo owner for the healthcare professional offline scenario (offline mode, unable-to-verify result, sync)

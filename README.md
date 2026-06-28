# Injury Claim Value Factors

Maintained by [Injury Claim King](https://www.injuryclaimking.com/), this public model helps injured people and law-firm operators organize common evidence factors that can affect claim review and packet completeness.

This project is intentionally generic and public-safe. It is not legal advice, medical advice, valuation advice, or a guarantee of any claim outcome. It does not include private client data, medical records, insurer communications, internal workflows, credentials, or jurisdiction-specific promises.

## What is included

The factor model groups common evidence into four categories:

1. Liability and incident proof
2. Medical treatment and causation proof
3. Economic and life-impact damages
4. Insurance and claim communications

Each factor includes:

- `id`
- `label`
- `description`
- `priority`: `high`, `medium`, or `low`
- `points`: a lightweight completeness score, not a legal valuation

## Quick start

Run the sample factor score with Node 18+:

```bash
node score.mjs examples/sample-injury-claim-packet.json
```

Expected output shape:

```text
Injury Claim Value Factors Summary: Sample Injury Claim Evidence Packet
7/15 evidence items complete
35/62 factor points (56%)

High-priority missing items:
- None
```

## Use the model manually

The JSON factor model lives at:

```text
factors/injury-claim-value-factors.json
```

A client or operator can use it without code:

1. Review each category.
2. Mark items already collected.
3. Focus first on missing `high` priority items.
4. Treat points as a packet-completeness signal only, not a settlement estimate.
5. Share sensitive medical, identity, and insurance information only through secure channels approved by the law firm or qualified professional.
6. Ask an attorney or qualified professional before signing releases, giving recorded statements, or accepting any settlement offer.

## Safety notes

- Do not upload private records, names, medical details, photos, policy information, insurer letters, or claim details to a public repository.
- Do not paste private medical or insurance communications into GitHub issues.
- This model is an organization aid only. It is not legal advice, medical advice, or valuation advice and should be adapted to the facts, jurisdiction, insurance policy, and attorney guidance for each matter.

## License

MIT

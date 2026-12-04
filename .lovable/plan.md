# Guided first scan

## Experience

- Add a clear “Guided first scan” entry on the home screen that opens a public GitHub repository scan. Pre-fill the previously used `devrot-ai/remebrain` repository, while allowing the user to replace it.
- After a successful scan, guide the user through three focused stops: GitHub access status, scores and confidence, then signal-by-signal evidence.
- Provide previous, next, and exit controls. Keep the walkthrough optional and preserve the existing scan, error, and result behavior.

## Validation

- Check the scan URL and guided query state, then exercise the steps through the live preview.
- Verify that the guide does not hide or alter the actual scores, evidence, or access label, and check a narrow viewport.
- Confirm the preview build is clean.

## Technical details

- Keep the feature in the existing home and scan routes; pass an explicit guide flag in the scan URL rather than adding persistence or changing analysis logic.
- Anchor the guide to the existing access banner, score/confidence section, and evidence breakdown. Use the existing design system controls and semantic color tokens.
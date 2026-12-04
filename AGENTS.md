<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

- Keep AI Gateway calls in server-side `*.functions.ts` modules so credentials and prompts never enter browser code.
- Keep AI explanations separate from deterministic scan scores, and ground them only in validated scan evidence or retry events.
- Store GitHub access provenance as a typed scan-result field, not coverage prose, so UI labels reflect the client that returned repository metadata.
- Keep the guided first-scan walkthrough in the existing `/scan` route, controlled by a search flag, so it reuses the analyzer without adding persistence.

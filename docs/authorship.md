# Demo authorship

For T-010 and T-019, OpenAI Codex rebuilt the demo commits on the Apache-2.0 base.
Base commit `f457f3ca9bd05cbf03508ac28d55dbfdb26d5c23`.

- Model ID `gpt-6.2-sol`
- Model family `openai`
- Model trailer `Model: openai.gpt-6.2-sol`
- Co-author trailer `Co-Authored-By: OpenAI Codex <codex@openai.com>`

| Demo stage | Canonical branch | Commit |
| --- | --- | --- |
| v1 | `codex/v1` | [`c3a0dd5be5c90e43c16baa3d8a296c90b5ddffa1`](https://github.com/magiccreater/limpid-gate-demo/commit/c3a0dd5be5c90e43c16baa3d8a296c90b5ddffa1) |
| v2 | `codex/v2` | [`d5ac598643fb4e49c5d23f08fb872a1d2ed7eb3a`](https://github.com/magiccreater/limpid-gate-demo/commit/d5ac598643fb4e49c5d23f08fb872a1d2ed7eb3a) |
| v3 | `codex/v3` | [`1f1d424a1addd58eb05ff05f771cc42618cf2b2c`](https://github.com/magiccreater/limpid-gate-demo/commit/1f1d424a1addd58eb05ff05f771cc42618cf2b2c) |

Each commit preserves the corresponding demo patch. The SHA table is the record for Claude and Gemini to review.
The detector treats commit trailers as untrusted author-family hints.

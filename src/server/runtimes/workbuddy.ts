// WorkBuddy Runtime — independent runtime backed by the WorkBuddy CLI.
//
// WorkBuddy CLI speaks the Codex app-server (JSON-RPC) protocol, so this
// adapter reuses the entire CodexRuntime protocol stack. It overrides only:
//   1. runtime identity (`type` = 'workbuddy')
//   2. binary resolution (`workbuddy` on PATH instead of `codex`)
//
// Keeping a separate binary name is what lets the real OpenAI Codex CLI keep
// the `codex` slot while WorkBuddy gets its own first-class runtime option.

import type { RuntimeType } from '../../shared/types/runtime';
import type { CodexCommandContext } from './codex-command-context';
import { CodexRuntime } from './codex';

export class WorkbuddyRuntime extends CodexRuntime {
  override readonly type: RuntimeType = 'workbuddy';

  protected override resolveContext(
    args: Parameters<CodexRuntime['resolveContext']>[0] = {},
  ): Promise<CodexCommandContext> {
    return super.resolveContext({ ...args, binaryName: 'workbuddy' });
  }
}

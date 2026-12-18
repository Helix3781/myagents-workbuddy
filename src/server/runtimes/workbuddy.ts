// WorkBuddy CLI runtime — speaks the Codex app-server protocol through the
// user-installed `workbuddy` CLI, reusing the entire Codex adapter stack.
import type { RuntimeType } from '../../shared/types/runtime';
import { CodexRuntime } from './codex';

export class WorkbuddyRuntime extends CodexRuntime {
  override readonly type: RuntimeType = 'workbuddy';

  override resolveContext(
    args: Parameters<CodexRuntime['resolveContext']>[0] = {},
  ): ReturnType<CodexRuntime['resolveContext']> {
    return super.resolveContext({ ...args, binaryName: 'workbuddy' });
  }
}

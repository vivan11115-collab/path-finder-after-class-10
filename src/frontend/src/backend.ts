// Stub backend interface - no canister backend used in this app
import type { Identity } from "@dfinity/agent";

export type backendInterface = Record<string, never>;

export interface CreateActorOptions {
  agentOptions?: {
    identity?: Identity;
    host?: string;
  };
}

export class ExternalBlob {
  id: string = "";
  url: string = "";
  onProgress: ((progress: number) => void) | undefined = undefined;

  getBytes(): Promise<Uint8Array> {
    return Promise.resolve(new Uint8Array());
  }

  static fromURL(_url: string): ExternalBlob {
    return new ExternalBlob();
  }
}

export function createActor(
  _canisterId: string,
  _uploadFile: unknown,
  _downloadFile: unknown,
  _options?: CreateActorOptions
): backendInterface {
  return {} as backendInterface;
}

export default {};

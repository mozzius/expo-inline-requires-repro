globalThis.__evaluated = [...(globalThis.__evaluated ?? []), 'heavy (default import)'];

export default function heavy() {
  return 'heavy';
}

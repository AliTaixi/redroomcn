export type OwnerNotification = {
  title: string;
  content: string;
  [key: string]: unknown;
};

/**
 * The upstream platform pushed these to the owner's account.
 * Locally we just log them — every call site already wraps this in try/catch.
 */
export async function notifyOwner(payload: OwnerNotification): Promise<void> {
  console.log(`\n[notifyOwner] ${payload.title}\n${payload.content}\n`);
}

export default notifyOwner;
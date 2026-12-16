/** Only an authoritative, successful read may grant or confirm missing access. */
export async function decideAccess(readExistsOnServer: () => Promise<boolean>) {
  try { return await readExistsOnServer() ? 'granted' : 'missing'; }
  catch { return 'unavailable'; }
}

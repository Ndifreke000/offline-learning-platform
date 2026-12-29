// The rules of contracts/contracts/Certificate.sol, repeated in plain TypeScript for the Playground page.

export type SimState = {
  owner: string
  whitelist: string[]
  minted: string[]
  /** Holder of certificate 1, 2, 3 ... */
  holders: string[]
}

export type SimResult = { state: SimState; message: string; ok: boolean }

export const newContract = (owner: string): SimState => ({ owner, whitelist: [], minted: [], holders: [] })

const revert = (state: SimState, reason: string): SimResult => ({ state, message: `Reverted: ${reason}`, ok: false })

export function addToWhitelist(state: SimState, sender: string, address: string): SimResult {
  if (sender !== state.owner) return revert(state, "unauthorized access")
  const whitelist = state.whitelist.includes(address) ? state.whitelist : [...state.whitelist, address]
  return { state: { ...state, whitelist }, message: `${address} is on the whitelist.`, ok: true }
}

export function removeFromWhitelist(state: SimState, sender: string, address: string): SimResult {
  if (sender !== state.owner) return revert(state, "unauthorized access")
  const whitelist = state.whitelist.filter((a) => a !== address)
  return { state: { ...state, whitelist }, message: `${address} is not on the whitelist.`, ok: true }
}

export function issueCertificate(state: SimState, sender: string): SimResult {
  if (!state.whitelist.includes(sender)) return revert(state, "You are not whitelisted")
  if (state.minted.includes(sender)) return revert(state, "You have already claimed")
  const holders = [...state.holders, sender]
  return {
    state: { ...state, minted: [...state.minted, sender], holders },
    message: `Certificate ${holders.length} was issued to ${sender}.`,
    ok: true,
  }
}

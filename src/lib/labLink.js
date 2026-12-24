/** Router path that opens a netlist in the lab; `more` holds tab, t, n, w1, w2. */
export const labLink = (netlist, omega = 0, more = {}) => `/circuits/lab?${new URLSearchParams({ c: netlist, ...(omega ? { w: String(omega) } : {}), ...more })}`;

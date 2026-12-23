/** Router path that opens a netlist in the lab. */
export const labLink = (netlist, omega = 0) => `/circuits/lab?${new URLSearchParams({ c: netlist, ...(omega ? { w: String(omega) } : {}) })}`;

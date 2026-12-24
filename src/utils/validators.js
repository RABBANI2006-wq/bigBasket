// Regex validation (mirrors server rules)
export const RULES={
  name:[/^[A-Za-z][A-Za-z .'-]{1,49}$/,'Letters only, 2-50 chars'],
  email:[/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/,'Enter a valid email'],
  phone:[/^[6-9]\d{9}$/,'10-digit Indian mobile (starts 6-9)'],
  pincode:[/^[1-9]\d{5}$/,'6-digit PIN code']};
export const validate=(k,v)=>RULES[k][0].test(v.trim())?'':RULES[k][1];

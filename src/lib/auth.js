export function resolveAuthResponse(data) {
  if (!data || typeof data !== 'object') {
    return { customer: null, token: null }
  }

  const nested = data.data && typeof data.data === 'object' ? data.data : null
  const customer =
    data.customer ||
    nested?.customer ||
    data.user ||
    nested?.user ||
    null
  const token =
    data.token ||
    data.access_token ||
    nested?.token ||
    nested?.access_token ||
    null

  return { customer, token }
}

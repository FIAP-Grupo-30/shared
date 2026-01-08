export function isHomeActive(location: Location): boolean {
  return location.pathname === '/';
}

export function isDashboardActive(location: Location): boolean {
  const path = location.pathname;
  return path === '/dashboard' || path.startsWith('/dashboard/');
}

export function isFinanceiroActive(location: Location): boolean {
  const path = location.pathname;
  return path === '/financeiro' || path.startsWith('/financeiro/') ||
    path === '/transacoes' || path.startsWith('/transacoes/') ||
    path === '/extrato' || path.startsWith('/extrato/');
}

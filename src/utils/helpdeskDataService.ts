import clients from '../data/helpdesk/clients.json';
import helpdeskData from '../data/helpdesk/helpdeskData.json';

export type HelpDeskClient = {
  clientCode: string;
  clientName: string;
  branch: string;
  family: string;
  nationality: string;
};

export function findHelpDeskClient(clientCode: string): HelpDeskClient | null {
  const normalizedCode = clientCode.trim().toUpperCase();
  return clients.find(client => client.clientCode.toUpperCase() === normalizedCode) ?? null;
}

export function searchHelpDeskClients(fromCode: string, toCode: string): HelpDeskClient[] {
  const from = fromCode.trim().toUpperCase();
  const to = toCode.trim().toUpperCase();

  if (!from && !to) return [];

  return clients.filter(client => {
    const code = client.clientCode.toUpperCase();
    const hasHelpDeskData = helpdeskData.some(data => data.clientCode.toUpperCase() === code);
    const matchesRange = from && to
      ? code >= from && code <= to
      : code === (from || to);
    return hasHelpDeskData && matchesRange;
  });
}

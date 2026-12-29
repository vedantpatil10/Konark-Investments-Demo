import type { HelpDeskClient } from '../../utils/helpdeskDataService';

export default function HelpDeskTable({
  clients,
  searched
}: {
  clients: HelpDeskClient[];
  searched: boolean;
}) {
  return (
    <div className="helpdesk-table-wrap">
      <table className="helpdesk-table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Client-ID</th>
            <th>Client-Name</th>
            <th>Branch</th>
            <th>Family</th>
            <th>Nat.</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client, index) => (
            <tr key={client.clientCode}>
              <td>{index + 1}</td>
              <td>{client.clientCode}</td>
              <td>{client.clientName}</td>
              <td>{client.branch}</td>
              <td>{client.family}</td>
              <td>{client.nationality}</td>
            </tr>
          ))}
          {searched && clients.length === 0 && (
            <tr><td className="helpdesk-no-records" colSpan={6}>No Records Found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

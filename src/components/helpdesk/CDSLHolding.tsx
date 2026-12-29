import holdingsData from '../../../reference/data.json';

const columns = [
  'Sr', 'Scrip Name', 'ISIN', 'Free .', 'Pledge.', 'Pending.Dmt.',
  'LockIn.', 'Total.', 'Price.', 'Value.', 'Ear Mark'
];

export default function CDSLHolding({ clientCode }: { clientCode: string }) {
  const { header, holdings } = holdingsData;
  const isMatchingClient = clientCode.trim().toUpperCase() === header.client.toUpperCase();
  const clientHoldings = isMatchingClient ? holdings : [];
  const totalValue = clientHoldings.reduce(
    (sum, holding) => sum + Number((holding.total * holding.price).toFixed(2)),
    0
  );

  return (
    <div className="cdsl-holding">
      <div className="cdsl-holding-account">
        <span>Bo Id</span>
        <span>:</span>
        <select aria-label="Bo ID" defaultValue={isMatchingClient ? header.boId : ''}>
          {isMatchingClient && <option value={header.boId}>{header.boId}</option>}
        </select>
        <span>Bo Name</span>
        <span>:</span>
        <span className="cdsl-holding-bo-name">{isMatchingClient ? header.boName : ''}</span>
        <span>Branch</span>
        <span>:</span>
        <span>{isMatchingClient ? header.branch : ''}</span>
      </div>
      <div className="cdsl-holding-scroll">
        <table className="cdsl-holding-table">
          <colgroup>
            <col style={{ width: 30 }}/>
            <col style={{ width: 215 }}/>
            <col style={{ width: 109 }}/>
            <col style={{ width: 122 }}/>
            <col style={{ width: 121 }}/>
            <col style={{ width: 121 }}/>
            <col style={{ width: 122 }}/>
            <col style={{ width: 122 }}/>
            <col style={{ width: 135 }}/>
            <col style={{ width: 135 }}/>
            <col/>
          </colgroup>
          <thead>
            <tr>{columns.map(column => <th key={column}>{column}</th>)}</tr>
          </thead>
          <tbody>
            {clientHoldings.map((holding, index) => (
              <tr key={holding.isin}>
                <td>{index + 1}</td>
                <td>{holding.scrip}</td>
                <td>{holding.isin}</td>
                <td>{holding.free.toFixed(3)}</td>
                <td>{holding.pledge.toFixed(3)}</td>
                <td>{holding.pendingDmt.toFixed(3)}</td>
                <td>{holding.lockIn.toFixed(3)}</td>
                <td>{holding.total.toFixed(3)}</td>
                <td>{holding.price.toFixed(2)}</td>
                <td>{(holding.total * holding.price).toFixed(2)}</td>
                <td>{holding.earMark}</td>
              </tr>
            ))}
            {!isMatchingClient && (
              <tr><td className="cdsl-holding-empty" colSpan={11}>No CDSL holdings found for this client.</td></tr>
            )}
          </tbody>
          {isMatchingClient && (
            <tfoot>
              <tr>
                <td colSpan={9}>Holding Valuation As On {header.valuationDate}</td>
                <td>{totalValue.toFixed(2)}</td>
                <td/>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}

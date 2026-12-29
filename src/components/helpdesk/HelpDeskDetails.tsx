import type { HelpDeskClient } from '../../utils/helpdeskDataService';

type HelpDeskDetailsProps = {
  client: HelpDeskClient | null;
  clientCode: string;
  onClientCodeChange: (value: string) => void;
};

export default function HelpDeskDetails({
  client,
  clientCode,
  onClientCodeChange
}: HelpDeskDetailsProps) {
  return (
    <div className="helpdesk-details">
      <label className="helpdesk-detail-field">
        Client:
        <input
          aria-label="Client"
          value={clientCode}
          onChange={event => onClientCodeChange(event.target.value)}
        />
      </label>
      <button className="helpdesk-help" type="button" aria-label="Client help">?</button>
      <label className="helpdesk-detail-field">
        Date:
        <input aria-label="Start date" readOnly value="01/04/2026"/>
        <span>-</span>
        <input aria-label="End date" readOnly value="31/03/2027"/>
      </label>
      <label className="helpdesk-detail-field helpdesk-wide-field">
        Name:
        <input aria-label="Client name" readOnly value={client?.clientName ?? ''}/>
      </label>
      <label className="helpdesk-detail-field">
        Branch:
        <input aria-label="Client branch" readOnly value={client?.branch ?? ''}/>
      </label>
      <label className="helpdesk-detail-field">
        Family:
        <input aria-label="Client family" readOnly value={client?.family ?? ''}/>
      </label>
      <label className="helpdesk-detail-field">
        Group:
        <input aria-label="Client group" readOnly value=""/>
      </label>
      <button className="helpdesk-excel" type="button">Excel</button>
    </div>
  );
}

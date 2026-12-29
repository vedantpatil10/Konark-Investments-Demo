type HelpDeskFiltersProps = {
  fromCode: string;
  toCode: string;
  error: string;
  onFromCodeChange: (value: string) => void;
  onToCodeChange: (value: string) => void;
  onSearch: () => void;
};

export default function HelpDeskFilters({
  fromCode,
  toCode,
  error,
  onFromCodeChange,
  onToCodeChange,
  onSearch
}: HelpDeskFiltersProps) {
  return (
    <>
      <form className="helpdesk-filters" onSubmit={event => { event.preventDefault(); onSearch(); }}>
        <label htmlFor="helpdesk-search-type">Search:</label>
        <select id="helpdesk-search-type" aria-label="Search field" defaultValue="CLIENT ID">
          <option>CLIENT ID</option>
        </select>
        <input
          aria-label="Client ID from"
          value={fromCode}
          onChange={event => onFromCodeChange(event.target.value)}
        />
        <span>-</span>
        <input
          aria-label="Client ID to"
          value={toCode}
          onChange={event => onToCodeChange(event.target.value)}
        />
        <button className="helpdesk-search-button" type="submit">Search</button>
        <label className="helpdesk-page-size">
          Page Size:
          <select aria-label="Page size" defaultValue="30"><option>30</option></select>
        </label>
        <label className="helpdesk-page-number">
          Page No
          <input aria-label="Page number" value="1" readOnly/>
        </label>
        <span className="helpdesk-page-count">Out of 1</span>
      </form>
      {error && <p className="helpdesk-error" role="status">{error}</p>}
    </>
  );
}

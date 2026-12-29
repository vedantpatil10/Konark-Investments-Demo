import { useState } from 'react';
import CDSLHolding from '../components/helpdesk/CDSLHolding';
import HelpDeskDetails from '../components/helpdesk/HelpDeskDetails';
import HelpDeskFilters from '../components/helpdesk/HelpDeskFilters';
import HelpDeskTable from '../components/helpdesk/HelpDeskTable';
import {
  findHelpDeskClient,
  searchHelpDeskClients,
  type HelpDeskClient
} from '../utils/helpdeskDataService';
import './HelpDeskPage.css';

const moduleTabs = [
  'Smart', 'Ledger', 'KYC', 'Trade', 'To/Brk', 'Risk', 'Chg Info', 'Position',
  'Margin', 'Global', 'Global Detail', 'Stock', 'CDSL Trans.', 'CDSL Holding',
  'Retention', 'MTF'
];

export default function HelpDeskPage() {
  const [clientCode, setClientCode] = useState('');
  const [fromCode, setFromCode] = useState('vk333');
  const [toCode, setToCode] = useState('');
  const [clients, setClients] = useState<HelpDeskClient[]>([]);
  const [selectedModule, setSelectedModule] = useState('');
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  function search() {
    if (!fromCode.trim() && !toCode.trim()) {
      setClients([]);
      setSearched(false);
      setError('Please enter a client ID.');
      return;
    }

    const matches = searchHelpDeskClients(fromCode, toCode);
    setClients(matches);
    if (matches[0]) setClientCode(matches[0].clientCode);
    setSearched(true);
    setError('');
  }

  return (
    <section className="dash-content helpdesk-content">
      <div className="helpdesk-screen">
        <HelpDeskDetails
          client={findHelpDeskClient(clientCode)}
          clientCode={clientCode}
          onClientCodeChange={setClientCode}
        />
        <nav className="helpdesk-module-tabs" aria-label="Client modules">
          {moduleTabs.map(tab => (
            <button
              type="button"
              key={tab}
              className={selectedModule === tab ? 'selected' : undefined}
              aria-pressed={selectedModule === tab}
              onClick={() => setSelectedModule(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
        {selectedModule === 'CDSL Holding' ? (
          <CDSLHolding clientCode={clientCode}/>
        ) : (
          <>
            <HelpDeskFilters
              fromCode={fromCode}
              toCode={toCode}
              error={error}
              onFromCodeChange={setFromCode}
              onToCodeChange={setToCode}
              onSearch={search}
            />
            <HelpDeskTable clients={clients} searched={searched}/>
          </>
        )}
      </div>
    </section>
  );
}

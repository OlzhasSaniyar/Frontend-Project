import { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import PageLayout from '../../../components/layout/PageLayout/PageLayout';
import Card from '../../../components/common/Card/Card';
import Button from '../../../components/common/Button/Button';
import Modal from '../../../components/common/Modal/Modal';
import Tabs from '../../../components/common/Tabs/Tabs';
import Toggle from '../../../components/common/Toggle/Toggle';
import Accordion from '../../../components/common/Accordion/Accordion';
import DataLoader from '../../../components/common/DataLoader/DataLoader';
import withLoading from '../../../components/common/withLoading/withLoading';
import Input from '../../../components/common/Input/Input';
import SearchInput from '../../../components/common/SearchInput/SearchInput';
import CustomInput from '../../../components/common/CustomInput/CustomInput';
import Loader from '../../../components/common/Loader/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage/ErrorMessage';
import EmptyState from '../../../components/common/EmptyState/EmptyState';
import Checkbox from '../../../components/common/Checkbox/Checkbox';
import { FormProvider } from '../../../components/forms/builder/FormProvider';
import FormBuilder from '../../../components/forms/builder/FormBuilder';
import useDocumentTitle from '../../../hooks/useDocumentTitle';
import { useLanguage } from '../../../context/LanguageContext';
import '../LabsPage.css';

const DEMO_DELAY_MS = 700;

const getPlayers = (signal) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(['Elizabeth', 'Absolver', 'TR-1', 'White Rat']), DEMO_DELAY_MS);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('aborted', 'AbortError'));
    });
  });

function PlayerList({ players, title }) {
  return (
    <div>
      <strong>{title}</strong>
      <ul>
        {players.map((name) => (
          <li key={name}>• {name}</li>
        ))}
      </ul>
    </div>
  );
}

PlayerList.propTypes = { players: PropTypes.arrayOf(PropTypes.string).isRequired, title: PropTypes.string.isRequired };

const PlayerListWithLoading = withLoading(PlayerList);

function Section({ title, hint, children }) {
  return (
    <section className="ui-kit__section">
      <h2>
        {title}
        {hint && <small>{hint}</small>}
      </h2>
      {children}
    </section>
  );
}

Section.propTypes = { title: PropTypes.string.isRequired, hint: PropTypes.string, children: PropTypes.node.isRequired };

function UiKitPage() {
  const { ui } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isListLoading, setIsListLoading] = useState(true);
  const [controlledName, setControlledName] = useState('Elizabeth');
  const [search, setSearch] = useState('');
  const [customValue, setCustomValue] = useState('');
  const searchRef = useRef(null);
  const customRef = useRef(null);
  const uncontrolledRef = useRef(null);
  const [uncontrolledValue, setUncontrolledValue] = useState('');

  useDocumentTitle(`UI Kit — ${ui.labs.title}`);

  return (
    <PageLayout
      header={
        <div className="page-title">
          <h1>{ui.labs.items.uiKit.title}</h1>
          <p>{ui.labs.items.uiKit.text}</p>
        </div>
      }
    >
      <div className="ui-kit">
        <Section title="Card" hint="children + title + size">
          <div className="ui-kit__grid">
            <Card>
              <h2>Product</h2>
              <p>Description</p>
            </Card>
            <Card title="Product" size="large">
              <p>Large card with a title prop</p>
            </Card>
            <Card title="Small" size="small" footer={<Button size="small">Footer action</Button>}>
              <p>Small card with footer</p>
            </Card>
          </div>
        </Section>

        <Section title="Button" hint="variant / disabled / onClick">
          <div className="row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="outline">Outline</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Section>

        <Section title="Modal" hint="isOpen + onClose + children">
          <div className="row">
            <Button variant="danger" onClick={() => setIsModalOpen(true)}>
              Delete product
            </Button>
          </div>
          <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
            <h2>Delete product?</h2>
            <p>Are you sure?</p>
            <div className="modal__actions">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={() => setIsModalOpen(false)}>
                Delete
              </Button>
            </div>
          </Modal>
        </Section>

        <Section title="Layout" hint="header / sidebar / children / footer">
          <div className="ui-kit__demo-layout">
            <PageLayout
              header={<div className="ui-kit__slot">Header</div>}
              sidebar={<div className="ui-kit__slot">Sidebar</div>}
              footer={<div className="ui-kit__slot">Footer</div>}
            >
              <div className="ui-kit__slot">MainContent</div>
            </PageLayout>
          </div>
        </Section>

        <Section title="Tabs" hint="Compound Component + Context">
          <Tabs>
            <Tabs.List>
              <Tabs.Tab>Profile</Tabs.Tab>
              <Tabs.Tab>Settings</Tabs.Tab>
              <Tabs.Tab>Orders</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel>Profile content</Tabs.Panel>
            <Tabs.Panel>Settings content</Tabs.Panel>
            <Tabs.Panel>Orders content</Tabs.Panel>
          </Tabs>
        </Section>

        <Section title="Toggle" hint="Compound Component">
          <Toggle>
            <Toggle.Button />
            <Toggle.Content>Additional information</Toggle.Content>
          </Toggle>
        </Section>

        <Section title="Accordion" hint="single / multiple">
          <div className="ui-kit__grid">
            <Accordion>
              <Accordion.Item>
                <Accordion.Title>What is React?</Accordion.Title>
                <Accordion.Content>React is a JavaScript library for building user interfaces.</Accordion.Content>
              </Accordion.Item>
              <Accordion.Item>
                <Accordion.Title>What are components?</Accordion.Title>
                <Accordion.Content>Components are reusable UI elements.</Accordion.Content>
              </Accordion.Item>
            </Accordion>
            <Accordion multiple>
              <Accordion.Item>
                <Accordion.Title>Multiple: first</Accordion.Title>
                <Accordion.Content>Several items can be open at once.</Accordion.Content>
              </Accordion.Item>
              <Accordion.Item>
                <Accordion.Title>Multiple: second</Accordion.Title>
                <Accordion.Content>This one stays open too.</Accordion.Content>
              </Accordion.Item>
            </Accordion>
          </div>
        </Section>

        <Section title="DataLoader" hint="Render Props">
          <DataLoader loadData={getPlayers}>
            {(players, loading, error, reload) => {
              if (loading) return <Loader />;
              if (error) return <ErrorMessage message={error.message} onRetry={reload} />;
              return (
                <div className="row">
                  <PlayerList players={players} title="Loaded players" />
                  <Button variant="secondary" size="small" onClick={reload}>
                    Reload
                  </Button>
                </div>
              );
            }}
          </DataLoader>
        </Section>

        <Section title="withLoading" hint="Higher-Order Component">
          <Checkbox label="isLoading" checked={isListLoading} onChange={setIsListLoading} />
          <PlayerListWithLoading isLoading={isListLoading} players={['Elizabeth', 'TR-1']} title="Props are passed through" />
        </Section>

        <Section title="Loader / ErrorMessage / EmptyState">
          <div className="ui-kit__grid">
            <Loader />
            <ErrorMessage message="Something went wrong" onRetry={() => {}} />
            <EmptyState message="Products not found" />
          </div>
        </Section>

        <Section title="Input" hint="controlled + uncontrolled">
          <div className="ui-kit__grid">
            <div className="stack">
              <Input label="Controlled" value={controlledName} onChange={setControlledName} />
              <span className="ui-kit__output">value: {controlledName}</span>
            </div>
            <div className="stack">
              <Input label="Uncontrolled" defaultValue="John" ref={uncontrolledRef} />
              <Button variant="secondary" size="small" onClick={() => setUncontrolledValue(uncontrolledRef.current.value)}>
                Read DOM value
              </Button>
              <span className="ui-kit__output">value: {uncontrolledValue}</span>
            </div>
          </div>
        </Section>

        <Section title="SearchInput" hint="forwardRef">
          <div className="row">
            <SearchInput ref={searchRef} label="Search" value={search} onChange={setSearch} placeholder="Type to search…" />
            <Button variant="secondary" onClick={() => searchRef.current.focus()}>
              Focus search
            </Button>
          </div>
        </Section>

        <Section title="CustomInput" hint="useImperativeHandle: focus / clear / getValue">
          <CustomInput ref={customRef} label="Custom input" defaultValue="Metal Pipe" />
          <div className="row">
            <Button variant="secondary" size="small" onClick={() => customRef.current.focus()}>
              Focus
            </Button>
            <Button variant="secondary" size="small" onClick={() => customRef.current.clear()}>
              Clear
            </Button>
            <Button variant="secondary" size="small" onClick={() => setCustomValue(customRef.current.getValue())}>
              Get value
            </Button>
          </div>
          <span className="ui-kit__output">getValue(): {customValue}</span>
        </Section>

        <Section title="Advanced Form Builder" hint="FormProvider + useReducer + Undo/Redo">
          <FormProvider>
            <FormBuilder />
          </FormProvider>
        </Section>
      </div>
    </PageLayout>
  );
}

export default UiKitPage;

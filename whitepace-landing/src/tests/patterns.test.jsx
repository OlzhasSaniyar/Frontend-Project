import { describe, expect, it, vi } from 'vitest';
import { useRef, useState } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '../context/LanguageContext';
import Tabs from '../components/common/Tabs/Tabs';
import Toggle from '../components/common/Toggle/Toggle';
import Accordion from '../components/common/Accordion/Accordion';
import DataLoader from '../components/common/DataLoader/DataLoader';
import withLoading from '../components/common/withLoading/withLoading';
import Input from '../components/common/Input/Input';
import SearchInput from '../components/common/SearchInput/SearchInput';
import CustomInput from '../components/common/CustomInput/CustomInput';
import Card from '../components/common/Card/Card';
import Button from '../components/common/Button/Button';
import Modal from '../components/common/Modal/Modal';

const renderWithLanguage = (ui) => render(<LanguageProvider>{ui}</LanguageProvider>);

describe('Card и Button', () => {
  it('Card рендерит children и title', () => {
    render(
      <Card title="Product" size="large">
        <p>Description</p>
      </Card>
    );
    expect(screen.getByRole('heading', { name: 'Product' })).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
  });

  it('Button передаёт variant и не вызывает onClick, если disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button variant="danger" disabled onClick={onClick}>
        Delete
      </Button>
    );
    const button = screen.getByRole('button', { name: 'Delete' });
    expect(button).toHaveClass('btn--danger');
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe('Modal', () => {
  it('закрывается по Escape и показывает children', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderWithLanguage(
      <Modal isOpen onClose={onClose}>
        <h2>Delete product?</h2>
      </Modal>
    );
    expect(screen.getByRole('dialog')).toHaveTextContent('Delete product?');
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalled();
  });
});

describe('Tabs (Compound Component)', () => {
  it('показывает панель выбранной вкладки', async () => {
    const user = userEvent.setup();
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Tab>Profile</Tabs.Tab>
          <Tabs.Tab>Settings</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel>Profile content</Tabs.Panel>
        <Tabs.Panel>Settings content</Tabs.Panel>
      </Tabs>
    );
    expect(screen.getByText('Profile content')).toBeInTheDocument();
    expect(screen.queryByText('Settings content')).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Settings' }));

    expect(screen.getByRole('tab', { name: 'Settings' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Settings content');
  });
});

describe('Toggle', () => {
  it('показывает и скрывает содержимое', async () => {
    const user = userEvent.setup();
    renderWithLanguage(
      <Toggle>
        <Toggle.Button />
        <Toggle.Content>Additional information</Toggle.Content>
      </Toggle>
    );
    expect(screen.queryByText('Additional information')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Показать/ }));
    expect(screen.getByText('Additional information')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Скрыть/ }));
    expect(screen.queryByText('Additional information')).not.toBeInTheDocument();
  });
});

const renderAccordion = (multiple) =>
  render(
    <Accordion multiple={multiple}>
      <Accordion.Item>
        <Accordion.Title>What is React?</Accordion.Title>
        <Accordion.Content>React is a library</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item>
        <Accordion.Title>What are components?</Accordion.Title>
        <Accordion.Content>Reusable UI elements</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );

describe('Accordion', () => {
  it('в обычном режиме открыт только один элемент', async () => {
    const user = userEvent.setup();
    renderAccordion(false);
    await user.click(screen.getByRole('button', { name: /What is React/ }));
    await user.click(screen.getByRole('button', { name: /What are components/ }));
    expect(screen.queryByText('React is a library')).not.toBeInTheDocument();
    expect(screen.getByText('Reusable UI elements')).toBeInTheDocument();
  });

  it('в режиме multiple открываются несколько элементов', async () => {
    const user = userEvent.setup();
    renderAccordion(true);
    await user.click(screen.getByRole('button', { name: /What is React/ }));
    await user.click(screen.getByRole('button', { name: /What are components/ }));
    expect(screen.getByText('React is a library')).toBeInTheDocument();
    expect(screen.getByText('Reusable UI elements')).toBeInTheDocument();
  });
});

describe('DataLoader (Render Props)', () => {
  it('передаёт loading, затем данные', async () => {
    const getUsers = vi.fn().mockResolvedValue(['Elizabeth', 'Absolver']);
    render(<DataLoader loadData={getUsers}>{(data, loading) => (loading ? <p>Loading</p> : <p>{data.join(', ')}</p>)}</DataLoader>);
    expect(screen.getByText('Loading')).toBeInTheDocument();
    expect(await screen.findByText('Elizabeth, Absolver')).toBeInTheDocument();
  });

  it('передаёт ошибку внешнему компоненту', async () => {
    const failing = vi.fn().mockRejectedValue(new Error('boom'));
    render(<DataLoader loadData={failing}>{(data, loading, error) => (error ? <p>Error: {error.message}</p> : null)}</DataLoader>);
    expect(await screen.findByText('Error: boom')).toBeInTheDocument();
  });
});

describe('withLoading (HOC)', () => {
  function UserList({ users }) {
    return <ul>{users.map((u) => <li key={u}>{u}</li>)}</ul>;
  }
  const UserListWithLoading = withLoading(UserList);

  it('показывает Loader, пока идёт загрузка', () => {
    renderWithLanguage(<UserListWithLoading isLoading users={['Rina']} />);
    expect(screen.getByRole('status')).toHaveTextContent('Загрузка…');
    expect(screen.queryByText('Rina')).not.toBeInTheDocument();
  });

  it('после загрузки отдаёт исходному компоненту его props', () => {
    renderWithLanguage(<UserListWithLoading isLoading={false} users={['Rina', 'Beth']} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});

describe('Input: controlled и uncontrolled', () => {
  it('controlled-вариант управляется через value/onChange', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [name, setName] = useState('');
      return (
        <>
          <Input label="Name" value={name} onChange={setName} />
          <output>{name}</output>
        </>
      );
    }
    render(<Controlled />);
    await user.type(screen.getByLabelText('Name'), 'Beth');
    expect(screen.getByRole('status')).toHaveTextContent('Beth');
  });

  it('uncontrolled-вариант хранит значение в DOM', async () => {
    const user = userEvent.setup();
    render(<Input label="Name" defaultValue="John" />);
    const input = screen.getByLabelText('Name');
    expect(input).toHaveValue('John');
    await user.type(input, '!');
    expect(input).toHaveValue('John!');
  });
});

describe('forwardRef и useImperativeHandle', () => {
  it('SearchInput отдаёт ссылку на DOM-элемент', async () => {
    const user = userEvent.setup();
    function Parent() {
      const ref = useRef(null);
      const [q, setQ] = useState('');
      return (
        <>
          <SearchInput ref={ref} label="Search" value={q} onChange={setQ} />
          <button onClick={() => ref.current.focus()}>Focus search</button>
        </>
      );
    }
    render(<Parent />);
    await user.click(screen.getByRole('button', { name: 'Focus search' }));
    expect(screen.getByLabelText('Search')).toHaveFocus();
  });

  it('CustomInput даёт родителю focus, clear и getValue', async () => {
    const user = userEvent.setup();
    function Parent() {
      const ref = useRef(null);
      const [value, setValue] = useState('');
      return (
        <>
          <CustomInput ref={ref} label="Custom" defaultValue="Metal Pipe" />
          <button onClick={() => setValue(ref.current.getValue())}>Get value</button>
          <button onClick={() => ref.current.clear()}>Clear</button>
          <output>{value}</output>
        </>
      );
    }
    render(<Parent />);

    await user.click(screen.getByRole('button', { name: 'Get value' }));
    expect(screen.getByRole('status')).toHaveTextContent('Metal Pipe');

    await user.click(screen.getByRole('button', { name: 'Clear' }));
    await waitFor(() => expect(screen.getByLabelText('Custom')).toHaveValue(''));
    expect(screen.getByLabelText('Custom')).toHaveFocus();
  });
});

import { useState } from 'react';
import { Card, Tabs, Input, Button, List, Typography, Space, Flex, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import TodoItem from './TodoItem.jsx';

const { Title } = Typography;

const initial = [
  { id: 1, text: 'Do coding challenges', completed: false },
  { id: 2, text: 'Do coding challenges', completed: false },
  { id: 3, text: 'Do coding challenges', completed: true },
];

const TodoApp = () => {
  const [todos, setTodos] = useState(initial);
  const [tab, setTab] = useState('All');
  const [text, setText] = useState('');

  const filtered = todos.filter(t => {
    if (tab === 'All') return true;
    if (tab === 'Active') return !t.completed;
    return t.completed;
  });

  const add = () => {
    if (!text.trim()) return;
    const next = { id: Date.now(), text: text.trim(), completed: false };
    setTodos([...todos, next]);
    setText('');
  };

  const toggle = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  const tabItems = [
    { key: 'All', label: 'All' },
    { key: 'Active', label: 'Active' },
    { key: 'Completed', label: 'Completed' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <Title level={1} style={{ textAlign: 'center', marginBottom: 24, fontWeight: 800, color: '#1890ff' }}>#todo</Title>

      <Card
        style={{ width: '100%', maxWidth: 720, borderRadius: 16, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
        styles={{ body: { padding: '24px 32px' } }}
      >
        <Tabs
          activeKey={tab}
          onChange={setTab}
          items={tabItems}
          size="large"
          centered
        />

        {tab !== 'Completed' && (
          <Flex gap="middle" style={{ margin: '24px 0' }}>
            <Input
              size="large"
              placeholder="Add details"
              value={text}
              onChange={e => setText(e.target.value)}
              onPressEnter={add}
              style={{ borderRadius: 8 }}
            />
            <Button type="primary" size="large" onClick={add} icon={<PlusOutlined />} style={{ borderRadius: 8 }}>
              Add
            </Button>
          </Flex>
        )}

        <List
          dataSource={filtered}
          locale={{ emptyText: 'No tasks' }}
          renderItem={(t) => (
            <TodoItem
              key={t.id}
              todo={t}
              onToggle={toggle}
              onDelete={deleteTodo}
              showDelete={tab === 'Completed'}
            />
          )}
          style={{ marginBottom: 16 }}
        />

        {tab === 'Completed' && todos.some(t => t.completed) && (
          <Flex justify="flex-end" style={{ marginTop: 24 }}>
            <Popconfirm title="Delete all completed tasks?" onConfirm={clearCompleted} okText="Yes" cancelText="No">
              <Button danger type="primary" icon={<DeleteOutlined />} size="large" style={{ borderRadius: 8 }}>
                Delete all
              </Button>
            </Popconfirm>
          </Flex>
        )}
      </Card>
    </div>
  );
};

export default TodoApp;

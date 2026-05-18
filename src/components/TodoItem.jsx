import { Checkbox, Button, Typography, List } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

const { Text } = Typography;

const TodoItem = ({ todo, onToggle, onDelete, showDelete }) => {
  return (
    <List.Item
      style={{ padding: '16px 8px' }}
      actions={showDelete ? [
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() => onDelete(todo.id)}
        />
      ] : []}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%' }}>
        <Checkbox
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          style={{ transform: 'scale(1.2)' }}
        />
        <Text
          style={{ flex: 1, fontSize: '16px' }}
          delete={todo.completed}
          type={todo.completed ? 'secondary' : undefined}
        >
          {todo.text}
        </Text>
      </div>
    </List.Item>
  );
};

export default TodoItem;

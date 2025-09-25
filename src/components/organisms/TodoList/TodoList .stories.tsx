import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router';
import { TodoList } from './TodoList';
import type { TodoType } from '../../../types/Todo';
import { action } from 'storybook/actions';

const meta: Meta<typeof TodoList> = {
  title: 'Organisms/TodoList',
  component: TodoList,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TodoList>;

const mockTodoList: TodoType[] = [
  { id: '1', title: '買い物に行く' },
  { id: '2', title: '本を読む' },
  { id: '3', title: 'プログラミング練習' },
];

export const Default: Story = {
  args: {
    todoList: mockTodoList,
    onDeleteTodo: action('onDeleteTodo'),
  },
};

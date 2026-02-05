import React, { useState } from 'react';
import { Table, Button, Space, Input, Select, Modal, Form, Tag, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { useBooks } from '../../context/BookContext';
import type { Book } from '../../types';

const { Option } = Select;

const ManageBooks: React.FC = () => {
    const { books, addBook, updateBook, deleteBook } = useBooks();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);
    const [searchText, setSearchText] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
    const [form] = Form.useForm();

    const filteredBooks = books.filter((book) => {
        const matchesSearch =
            book.title.toLowerCase().includes(searchText.toLowerCase()) ||
            book.author.toLowerCase().includes(searchText.toLowerCase());
        const matchesCategory = categoryFilter ? book.category === categoryFilter : true;
        return matchesSearch && matchesCategory;
    });

    const columns = [
        {
            title: 'Title',
            dataIndex: 'title',
            key: 'title',
            sorter: (a: Book, b: Book) => a.title.localeCompare(b.title),
        },
        {
            title: 'Author',
            dataIndex: 'author',
            key: 'author',
            sorter: (a: Book, b: Book) => a.author.localeCompare(b.author),
        },
        {
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
        },
        {
            title: 'ISBN',
            dataIndex: 'isbn',
            key: 'isbn',
        },
        {
            title: 'Availability',
            dataIndex: 'available',
            key: 'available',
            render: (available: boolean) => (
                <Tag color={available ? 'green' : 'red'}>
                    {available ? 'Available' : 'Out of Stock'}
                </Tag>
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_: unknown, record: Book) => (
                <Space size="middle">
                    <Button
                        icon={<EditOutlined />}
                        onClick={() => {
                            setEditingBook(record);
                            form.setFieldsValue(record);
                            setIsModalVisible(true);
                        }}
                    />
                    <Popconfirm
                        title="Are you sure to delete this book?"
                        onConfirm={() => {
                            deleteBook(record.id);
                            message.success('Book deleted successfully');
                        }}
                    >
                        <Button
                            danger
                            icon={<DeleteOutlined />}
                        />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const handleOk = () => {
        form.validateFields().then((values) => {
            if (editingBook) {
                updateBook({ ...editingBook, ...values });
                message.success('Book updated successfully');
            } else {
                addBook({
                    id: Date.now().toString(),
                    ...values,
                });
                message.success('Book added successfully');
            }
            setIsModalVisible(false);
            setEditingBook(null);
            form.resetFields();
        });
    };

    const categories = Array.from(new Set(books.map(b => b.category)));

    return (
        <div>
            <h2>Manage Books</h2>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
                <Space>
                    <Input
                        placeholder="Search by Title or Author"
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        style={{ width: 250 }}
                    />
                    <Select
                        placeholder="Filter by Category"
                        allowClear
                        style={{ width: 200 }}
                        onChange={(value) => setCategoryFilter(value)}
                    >
                        {categories.map(cat => (
                            <Option key={cat} value={cat}>{cat}</Option>
                        ))}
                    </Select>
                </Space>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => {
                        setEditingBook(null);
                        form.resetFields();
                        setIsModalVisible(true);
                    }}
                >
                    Add Book
                </Button>
            </div>

            <Table columns={columns} dataSource={filteredBooks} rowKey="id" />

            <Modal
                title={editingBook ? 'Edit Book' : 'Add New Book'}
                open={isModalVisible}
                onOk={handleOk}
                onCancel={() => {
                    setIsModalVisible(false);
                    setEditingBook(null);
                    form.resetFields();
                }}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="title"
                        label="Title"
                        rules={[{ required: true, message: 'Please enter the book title' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="author"
                        label="Author"
                        rules={[{ required: true, message: 'Please enter the author' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="category"
                        label="Category"
                        rules={[{ required: true, message: 'Please enter the category' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="isbn"
                        label="ISBN"
                        rules={[{ required: true, message: 'Please enter the ISBN' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="available"
                        label="Availability"
                        valuePropName="checked"
                        initialValue={true}
                    >
                        <Select>
                            <Option value={true}>Available</Option>
                            <Option value={false}>Out of Stock</Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default ManageBooks;

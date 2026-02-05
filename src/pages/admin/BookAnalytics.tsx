import React from 'react';
import { Card, Col, Row, Statistic } from 'antd';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useBooks } from '../../context/BookContext';
import { BookOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const BookAnalytics: React.FC = () => {
    const { books } = useBooks();

    const totalBooks = books.length;
    const availableBooks = books.filter(b => b.available).length;
    const borrowedBooks = totalBooks - availableBooks;

    const categoryData = Object.entries(
        books.reduce((acc, book) => {
            acc[book.category] = (acc[book.category] || 0) + 1;
            return acc;
        }, {} as Record<string, number>)
    ).map(([name, count]) => ({ name, count }));

    return (
        <div>
            <h2>Book Analytics</h2>
            <Row gutter={16}>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="Total Books"
                            value={totalBooks}
                            prefix={<BookOutlined />}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="Available Books"
                            value={availableBooks}
                            valueStyle={{ color: '#3f8600' }}
                            prefix={<CheckCircleOutlined />}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="Borrowed Books"
                            value={borrowedBooks}
                            valueStyle={{ color: '#cf1322' }}
                            prefix={<CloseCircleOutlined />}
                        />
                    </Card>
                </Col>
            </Row>

            <div style={{ marginTop: 24 }}>
                <Card title="Books per Category (Bar Chart)">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                            data={categoryData}
                            margin={{
                                top: 5,
                                right: 30,
                                left: 20,
                                bottom: 5,
                            }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="count" fill="#1890ff" name="Number of Books" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
};

export default BookAnalytics;

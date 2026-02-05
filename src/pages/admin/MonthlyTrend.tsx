import React, { useState } from 'react';
import { Card, Select } from 'antd';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const { Option } = Select;

// Dummy data generator
const generateData = (monthOffset: number) => {
    const data = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (let i = 0; i < 12; i++) {
        data.push({
            name: months[i],
            added: Math.floor(Math.random() * 20) + 5 + monthOffset,
            borrowed: Math.floor(Math.random() * 30) + 10 + monthOffset,
        });
    }
    return data;
};

const MonthlyTrend: React.FC = () => {
    const [selectedYear, setSelectedYear] = useState('2025');
    const [data, setData] = useState(generateData(0));

    const handleYearChange = (value: string) => {
        setSelectedYear(value);
        // Simulate data change based on year
        setData(generateData(value === '2025' ? 0 : 5));
    };

    return (
        <div>
            <h2>Monthly Trend</h2>
            <div style={{ marginBottom: 16 }}>
                <span style={{ marginRight: 8 }}>Select Year:</span>
                <Select defaultValue="2025" style={{ width: 120 }} onChange={handleYearChange}>
                    <Option value="2024">2024</Option>
                    <Option value="2025">2025</Option>
                    <Option value="2026">2026</Option>
                </Select>
            </div>

            <Card title={`Book Trends for ${selectedYear}`}>
                <ResponsiveContainer width="100%" height={400}>
                    <LineChart
                        data={data}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="added" stroke="#8884d8" name="Books Added" activeDot={{ r: 8 }} />
                        <Line type="monotone" dataKey="borrowed" stroke="#82ca9d" name="Books Borrowed" />
                    </LineChart>
                </ResponsiveContainer>
            </Card>
        </div>
    );
};

export default MonthlyTrend;

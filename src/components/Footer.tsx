import React, { useState } from 'react';
import { Layout, Typography, Space, Button, Input, Rate, Card, Row, Col, Avatar, message } from 'antd';
import {
    ReadOutlined,
    GithubOutlined,
    TwitterOutlined,
    LinkedinOutlined,
    InstagramOutlined,
    MailOutlined,
    PhoneOutlined,
    EnvironmentOutlined,
    SendOutlined,
    HeartFilled,
    StarFilled,
    ArrowRightOutlined
} from '@ant-design/icons';

const { Footer: AntFooter } = Layout;
const { Text, Title, Paragraph } = Typography;
const { TextArea } = Input;

// Glassmorphism style
const glassStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: 20,
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: 30
};

// Testimonials data
const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'Book Enthusiast',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        rating: 5,
        comment: 'This library has transformed my reading habits. The collection is incredible and the digital experience is seamless!'
    },
    {
        name: 'Michael Chen',
        role: 'Graduate Student',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        rating: 5,
        comment: 'As a research student, having access to such vast resources has been invaluable. Highly recommend to everyone!'
    },
    {
        name: 'Emily Davis',
        role: 'Parent & Teacher',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        rating: 4,
        comment: 'My kids love the children\'s section! The staff is wonderful and always helpful in finding the perfect books.'
    }
];

const Footer: React.FC = () => {
    const [feedbackText, setFeedbackText] = useState('');
    const [feedbackRating, setFeedbackRating] = useState(0);
    const [email, setEmail] = useState('');

    const handleFeedbackSubmit = () => {
        if (feedbackRating === 0) {
            message.warning('Please select a rating');
            return;
        }
        if (!feedbackText.trim()) {
            message.warning('Please enter your feedback');
            return;
        }
        message.success('Thank you for your feedback!');
        setFeedbackText('');
        setFeedbackRating(0);
    };

    const handleNewsletterSubmit = () => {
        if (!email.trim() || !email.includes('@')) {
            message.warning('Please enter a valid email');
            return;
        }
        message.success('Successfully subscribed to newsletter!');
        setEmail('');
    };

    return (
        <>
            {/* CTA Section */}
            <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: '80px 60px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Background decoration */}
                <div style={{
                    position: 'absolute',
                    top: -100,
                    right: -100,
                    width: 400,
                    height: 400,
                    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
                    borderRadius: '50%'
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: -150,
                    left: -150,
                    width: 500,
                    height: 500,
                    background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
                    borderRadius: '50%'
                }} />

                <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <Row gutter={[60, 40]} align="middle">
                        <Col xs={24} lg={14}>
                            <Title style={{ color: '#fff', fontSize: 42, marginBottom: 16 }}>
                                Ready to Start Your Reading Journey?
                            </Title>
                            <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: 18, marginBottom: 30 }}>
                                Join thousands of book lovers and get unlimited access to our premium collection.
                                Your first month is on us!
                            </Paragraph>
                            <Space size="large">
                                <Button
                                    size="large"
                                    style={{
                                        height: 55,
                                        padding: '0 40px',
                                        fontSize: 16,
                                        fontWeight: 600,
                                        borderRadius: 30,
                                        background: '#fff',
                                        color: '#667eea',
                                        border: 'none',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
                                    }}
                                    icon={<ArrowRightOutlined />}
                                >
                                    Get Started Free
                                </Button>
                                <Button
                                    size="large"
                                    ghost
                                    style={{
                                        height: 55,
                                        padding: '0 40px',
                                        fontSize: 16,
                                        fontWeight: 600,
                                        borderRadius: 30,
                                        borderColor: 'rgba(255,255,255,0.5)',
                                        color: '#fff'
                                    }}
                                >
                                    Learn More
                                </Button>
                            </Space>
                        </Col>
                        <Col xs={24} lg={10}>
                            {/* Newsletter Signup */}
                            <div style={{
                                ...glassStyle,
                                textAlign: 'center'
                            }}>
                                <MailOutlined style={{ fontSize: 40, color: '#fff', marginBottom: 16 }} />
                                <Title level={4} style={{ color: '#fff', marginBottom: 8 }}>
                                    Subscribe to Our Newsletter
                                </Title>
                                <Text style={{ color: 'rgba(255,255,255,0.8)', display: 'block', marginBottom: 20 }}>
                                    Get weekly book recommendations and exclusive offers
                                </Text>
                                <Space.Compact style={{ width: '100%' }}>
                                    <Input
                                        placeholder="Enter your email"
                                        size="large"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        style={{
                                            borderRadius: '25px 0 0 25px',
                                            height: 50
                                        }}
                                    />
                                    <Button
                                        type="primary"
                                        size="large"
                                        icon={<SendOutlined />}
                                        onClick={handleNewsletterSubmit}
                                        style={{
                                            borderRadius: '0 25px 25px 0',
                                            height: 50,
                                            background: '#fff',
                                            color: '#667eea',
                                            border: 'none',
                                            fontWeight: 600
                                        }}
                                    >
                                        Subscribe
                                    </Button>
                                </Space.Compact>
                            </div>
                        </Col>
                    </Row>
                </div>
            </div>

            {/* Testimonials & Feedback Section */}
            <div style={{
                background: 'linear-gradient(180deg, #f8f9ff 0%, #f0f4ff 100%)',
                padding: '80px 60px'
            }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 50 }}>
                        <Title level={2} style={{
                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            marginBottom: 8
                        }}>
                            What Our Members Say
                        </Title>
                        <Text type="secondary" style={{ fontSize: 16 }}>
                            Join our community of happy readers
                        </Text>
                    </div>

                    <Row gutter={[30, 30]}>
                        {/* Testimonials */}
                        {testimonials.map((testimonial, index) => (
                            <Col xs={24} md={8} key={index}>
                                <Card
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.7)',
                                        backdropFilter: 'blur(20px)',
                                        borderRadius: 20,
                                        border: '1px solid rgba(255,255,255,0.8)',
                                        boxShadow: '0 8px 32px rgba(102, 126, 234, 0.1)',
                                        height: '100%'
                                    }}
                                    bordered={false}
                                >
                                    <div style={{ marginBottom: 16 }}>
                                        <Rate disabled defaultValue={testimonial.rating} style={{ fontSize: 16 }} />
                                    </div>
                                    <Paragraph style={{ fontSize: 15, color: '#555', fontStyle: 'italic', minHeight: 80 }}>
                                        "{testimonial.comment}"
                                    </Paragraph>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 20 }}>
                                        <Avatar src={testimonial.avatar} size={50} />
                                        <div>
                                            <Text strong style={{ display: 'block' }}>{testimonial.name}</Text>
                                            <Text type="secondary" style={{ fontSize: 13 }}>{testimonial.role}</Text>
                                        </div>
                                    </div>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    {/* Feedback Form */}
                    <div style={{ marginTop: 60 }}>
                        <Row gutter={[40, 30]} align="middle">
                            <Col xs={24} lg={12}>
                                <Title level={3} style={{ marginBottom: 8 }}>
                                    Share Your Experience
                                </Title>
                                <Paragraph type="secondary" style={{ fontSize: 16 }}>
                                    We value your feedback! Help us improve by sharing your thoughts about our library services.
                                </Paragraph>
                            </Col>
                            <Col xs={24} lg={12}>
                                <Card
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.8)',
                                        backdropFilter: 'blur(20px)',
                                        borderRadius: 20,
                                        border: '1px solid rgba(255,255,255,0.9)',
                                        boxShadow: '0 8px 32px rgba(102, 126, 234, 0.1)'
                                    }}
                                    bordered={false}
                                >
                                    <div style={{ marginBottom: 16 }}>
                                        <Text strong style={{ display: 'block', marginBottom: 8 }}>Rate your experience</Text>
                                        <Rate
                                            value={feedbackRating}
                                            onChange={setFeedbackRating}
                                            style={{ fontSize: 28 }}
                                        />
                                    </div>
                                    <TextArea
                                        rows={4}
                                        placeholder="Tell us what you think..."
                                        value={feedbackText}
                                        onChange={(e) => setFeedbackText(e.target.value)}
                                        style={{
                                            borderRadius: 12,
                                            marginBottom: 16,
                                            resize: 'none'
                                        }}
                                    />
                                    <Button
                                        type="primary"
                                        size="large"
                                        block
                                        onClick={handleFeedbackSubmit}
                                        style={{
                                            height: 50,
                                            borderRadius: 25,
                                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                            border: 'none',
                                            fontWeight: 600
                                        }}
                                    >
                                        Submit Feedback
                                    </Button>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <AntFooter style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                padding: '60px 60px 30px',
                marginTop: 0
            }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <Row gutter={[40, 40]}>
                        {/* Brand Section */}
                        <Col xs={24} md={8}>
                            <Space align="center" style={{ marginBottom: 20 }}>
                                <div style={{
                                    width: 50,
                                    height: 50,
                                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                    borderRadius: 12,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <ReadOutlined style={{ fontSize: 26, color: '#fff' }} />
                                </div>
                                <Title level={3} style={{ margin: 0, color: '#fff' }}>LMS Library</Title>
                            </Space>
                            <Paragraph style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, lineHeight: 1.8 }}>
                                Empowering minds with the knowledge of tomorrow. Your gateway to millions of books,
                                journals, and digital resources. Building readers, one book at a time.
                            </Paragraph>
                            <Space size="middle" style={{ marginTop: 20 }}>
                                {[GithubOutlined, TwitterOutlined, LinkedinOutlined, InstagramOutlined].map((Icon, index) => (
                                    <div
                                        key={index}
                                        style={{
                                            width: 40,
                                            height: 40,
                                            background: 'rgba(255,255,255,0.1)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        <Icon style={{ fontSize: 18, color: '#fff' }} />
                                    </div>
                                ))}
                            </Space>
                        </Col>

                        {/* Quick Links */}
                        <Col xs={12} md={4}>
                            <Title level={5} style={{ color: '#fff', marginBottom: 20 }}>Quick Links</Title>
                            <Space direction="vertical" size={12}>
                                {['Home', 'Browse Books', 'New Arrivals', 'Popular', 'My Account'].map((link, index) => (
                                    <Text
                                        key={index}
                                        style={{
                                            color: 'rgba(255,255,255,0.7)',
                                            cursor: 'pointer',
                                            transition: 'color 0.3s',
                                            display: 'block'
                                        }}
                                    >
                                        {link}
                                    </Text>
                                ))}
                            </Space>
                        </Col>

                        {/* Resources */}
                        <Col xs={12} md={4}>
                            <Title level={5} style={{ color: '#fff', marginBottom: 20 }}>Resources</Title>
                            <Space direction="vertical" size={12}>
                                {['Help Center', 'FAQs', 'Community', 'Blog', 'Events'].map((link, index) => (
                                    <Text
                                        key={index}
                                        style={{
                                            color: 'rgba(255,255,255,0.7)',
                                            cursor: 'pointer',
                                            display: 'block'
                                        }}
                                    >
                                        {link}
                                    </Text>
                                ))}
                            </Space>
                        </Col>

                        {/* Contact Info */}
                        <Col xs={24} md={8}>
                            <Title level={5} style={{ color: '#fff', marginBottom: 20 }}>Contact Us</Title>
                            <Space direction="vertical" size={16}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <div style={{
                                        width: 36,
                                        height: 36,
                                        background: 'rgba(102, 126, 234, 0.2)',
                                        borderRadius: 8,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <EnvironmentOutlined style={{ color: '#667eea', fontSize: 16 }} />
                                    </div>
                                    <Text style={{ color: 'rgba(255,255,255,0.7)' }}>
                                        123 Library Street, Book City, BC 12345
                                    </Text>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <div style={{
                                        width: 36,
                                        height: 36,
                                        background: 'rgba(102, 126, 234, 0.2)',
                                        borderRadius: 8,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <PhoneOutlined style={{ color: '#667eea', fontSize: 16 }} />
                                    </div>
                                    <Text style={{ color: 'rgba(255,255,255,0.7)' }}>
                                        +1 (555) 123-4567
                                    </Text>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <div style={{
                                        width: 36,
                                        height: 36,
                                        background: 'rgba(102, 126, 234, 0.2)',
                                        borderRadius: 8,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <MailOutlined style={{ color: '#667eea', fontSize: 16 }} />
                                    </div>
                                    <Text style={{ color: 'rgba(255,255,255,0.7)' }}>
                                        hello@lmslibrary.com
                                    </Text>
                                </div>
                            </Space>
                        </Col>
                    </Row>

                    {/* Bottom Bar */}
                    <div style={{
                        marginTop: 50,
                        paddingTop: 30,
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 16
                    }}>
                        <Text style={{ color: 'rgba(255,255,255,0.5)' }}>
                            © {new Date().getFullYear()} Library Management System. All Rights Reserved.
                        </Text>
                        <Text style={{ color: 'rgba(255,255,255,0.5)' }}>
                            Made with <HeartFilled style={{ color: '#ff6b6b', margin: '0 4px' }} /> for book lovers
                        </Text>
                        <Space split={<span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>}>
                            <Text style={{ color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}>Privacy Policy</Text>
                            <Text style={{ color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}>Terms of Service</Text>
                            <Text style={{ color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}>Cookie Policy</Text>
                        </Space>
                    </div>
                </div>
            </AntFooter>
        </>
    );
};

export default Footer;

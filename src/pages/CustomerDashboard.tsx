import React, { useState } from 'react';
import {Col, Row, Input, Select, Tag, Typography, Button, Drawer, Badge, List, message, Carousel } from 'antd';
import { SearchOutlined, ShoppingCartOutlined, DeleteOutlined, HeartOutlined, StarFilled, LeftOutlined, RightOutlined } from '@ant-design/icons';
import { useBooks } from '../context/BookContext';
import Footer from '../components/Footer';
import type { Book } from '../types';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

// Hero slides data
const heroSlides = [
    {
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2000&auto=format&fit=crop',
        title: 'Discover Your Next Adventure',
        subtitle: 'Explore thousands of books across every genre imaginable',
        accent: 'linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.8) 100%)'
    },
    {
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop',
        title: 'Knowledge Awaits You',
        subtitle: 'From classics to contemporary, find your perfect read',
        accent: 'linear-gradient(135deg, rgba(0, 176, 155, 0.9) 0%, rgba(0, 128, 128, 0.8) 100%)'
    },
    {
        image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2000&auto=format&fit=crop',
        title: 'Join Our Reading Community',
        subtitle: 'Connect with fellow book lovers and share your passion',
        accent: 'linear-gradient(135deg, rgba(255, 107, 107, 0.9) 0%, rgba(255, 142, 83, 0.8) 100%)'
    },
    {
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2000&auto=format&fit=crop',
        title: 'Premium Collection',
        subtitle: 'Access rare and exclusive editions only at our library',
        accent: 'linear-gradient(135deg, rgba(30, 60, 114, 0.9) 0%, rgba(42, 82, 152, 0.8) 100%)'
    }
];

// Glassmorphism card styles
const glassCardStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.25)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: 20,
    border: '1px solid rgba(255, 255, 255, 0.18)',
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
    overflow: 'hidden',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
};

const CustomerDashboard: React.FC = () => {
    const { books } = useBooks();
    const [searchText, setSearchText] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
    const [cart, setCart] = useState<Book[]>([]);
    const [cartVisible, setCartVisible] = useState(false);
    const [hoveredCard, setHoveredCard] = useState<string | null>(null);

    const filteredBooks = books.filter((book) => {
        const matchesSearch =
            book.title.toLowerCase().includes(searchText.toLowerCase()) ||
            book.author.toLowerCase().includes(searchText.toLowerCase());
        const matchesCategory = categoryFilter ? book.category === categoryFilter : true;
        return matchesSearch && matchesCategory;
    });

    const categories = Array.from(new Set(books.map(b => b.category)));

    const addToCart = (book: Book) => {
        if (cart.find(b => b.id === book.id)) {
            message.warning('Book already in cart');
            return;
        }
        setCart([...cart, book]);
        message.success('Added to cart');
    };

    const removeFromCart = (bookId: string) => {
        setCart(cart.filter(b => b.id !== bookId));
    };

    // Custom arrow components for the carousel
    const CarouselArrow = ({ direction, onClick }: { direction: 'left' | 'right', onClick?: () => void }) => (
        <button
            onClick={onClick}
            style={{
                position: 'absolute',
                top: '50%',
                transform: 'translateY(-50%)',
                [direction]: 30,
                zIndex: 10,
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '50%',
                width: 50,
                height: 50,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                color: '#fff',
                fontSize: 20
            }}
        >
            {direction === 'left' ? <LeftOutlined /> : <RightOutlined />}
        </button>
    );

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            background: 'linear-gradient(180deg, #f0f4ff 0%, #e8f4f8 50%, #f5f0ff 100%)'
        }}>
            {/* Hero Carousel Section */}
            <div style={{ position: 'relative', marginBottom: 60 }}>
                <Carousel
                    autoplay
                    autoplaySpeed={5000}
                    effect="fade"
                    dots={{ className: 'custom-dots' }}
                    arrows
                    prevArrow={<CarouselArrow direction="left" />}
                    nextArrow={<CarouselArrow direction="right" />}
                >
                    {heroSlides.map((slide, index) => (
                        <div key={index}>
                            <div style={{
                                position: 'relative',
                                height: 550,
                                backgroundImage: `url("${slide.image}")`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    background: slide.accent,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    padding: '0 20px'
                                }}>
                                    {/* Glassmorphism content box */}
                                    <div style={{
                                        background: 'rgba(255, 255, 255, 0.15)',
                                        backdropFilter: 'blur(20px)',
                                        WebkitBackdropFilter: 'blur(20px)',
                                        borderRadius: 30,
                                        border: '1px solid rgba(255, 255, 255, 0.25)',
                                        padding: '50px 80px',
                                        maxWidth: 800,
                                        animation: 'fadeInUp 0.8s ease-out'
                                    }}>
                                        <Title style={{
                                            color: '#fff',
                                            fontSize: 52,
                                            marginBottom: 16,
                                            textShadow: '0 2px 10px rgba(0,0,0,0.2)',
                                            fontWeight: 700
                                        }}>
                                            {slide.title}
                                        </Title>
                                        <Paragraph style={{
                                            color: 'rgba(255,255,255,0.95)',
                                            fontSize: 20,
                                            marginBottom: 30,
                                            textShadow: '0 1px 5px rgba(0,0,0,0.1)'
                                        }}>
                                            {slide.subtitle}
                                        </Paragraph>
                                        <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
                                            <Button
                                                type="primary"
                                                size="large"
                                                style={{
                                                    padding: '0 40px',
                                                    height: 50,
                                                    fontSize: 16,
                                                    borderRadius: 25,
                                                    background: '#fff',
                                                    color: '#333',
                                                    border: 'none',
                                                    fontWeight: 600,
                                                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                                                }}
                                            >
                                                Explore Now
                                            </Button>
                                            <Button
                                                size="large"
                                                ghost
                                                style={{
                                                    padding: '0 40px',
                                                    height: 50,
                                                    fontSize: 16,
                                                    borderRadius: 25,
                                                    borderColor: 'rgba(255,255,255,0.5)',
                                                    color: '#fff',
                                                    fontWeight: 600
                                                }}
                                            >
                                                Learn More
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </Carousel>

                {/* Floating Stats Cards */}
                <div style={{
                    position: 'absolute',
                    bottom: -40,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: 24,
                    zIndex: 20
                }}>
                    {[
                        { number: '50K+', label: 'Books Available' },
                        { number: '10K+', label: 'Active Members' },
                        { number: '500+', label: 'Daily Borrows' }
                    ].map((stat, index) => (
                        <div key={index} style={{
                            background: 'rgba(255, 255, 255, 0.9)',
                            backdropFilter: 'blur(20px)',
                            borderRadius: 16,
                            padding: '20px 40px',
                            textAlign: 'center',
                            boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                            border: '1px solid rgba(255,255,255,0.8)'
                        }}>
                            <div style={{ fontSize: 28, fontWeight: 700, color: '#667eea' }}>{stat.number}</div>
                            <div style={{ fontSize: 14, color: '#666' }}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div style={{ padding: '60px 60px 40px', flex: 1 }}>
                {/* Section Header with Glassmorphism Search */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 40,
                    flexWrap: 'wrap',
                    gap: 20
                }}>
                    <div>
                        <Title level={2} style={{ margin: 0, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Browse Our Collection
                        </Title>
                        <Text type="secondary" style={{ fontSize: 16 }}>Find your next favorite book from our curated selection</Text>
                    </div>

                    {/* Glassmorphism Search Bar */}
                    <div style={{
                        display: 'flex',
                        gap: 12,
                        background: 'rgba(255, 255, 255, 0.7)',
                        backdropFilter: 'blur(20px)',
                        padding: '12px 20px',
                        borderRadius: 50,
                        border: '1px solid rgba(255,255,255,0.8)',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                    }}>
                        <Input
                            placeholder="Search books or authors..."
                            prefix={<SearchOutlined style={{ color: '#667eea' }} />}
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            style={{
                                width: 280,
                                border: 'none',
                                background: 'transparent',
                                boxShadow: 'none'
                            }}
                        />
                        <Select
                            placeholder="Category"
                            allowClear
                            style={{ width: 150 }}
                            onChange={(value) => setCategoryFilter(value)}
                            dropdownStyle={{ borderRadius: 12 }}
                        >
                            {categories.map(cat => (
                                <Option key={cat} value={cat}>{cat}</Option>
                            ))}
                        </Select>
                        <Badge count={cart.length} offset={[-5, 5]}>
                            <Button
                                type="primary"
                                icon={<ShoppingCartOutlined />}
                                onClick={() => setCartVisible(true)}
                                style={{
                                    borderRadius: 25,
                                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                    border: 'none',
                                    height: 40,
                                    paddingLeft: 20,
                                    paddingRight: 20
                                }}
                            >
                                Cart
                            </Button>
                        </Badge>
                    </div>
                </div>

                {/* Book Grid with Glassmorphism Cards */}
                <Row gutter={[32, 32]}>
                    {filteredBooks.map((book) => (
                        <Col xs={24} sm={12} md={8} lg={6} key={book.id}>
                            <div
                                style={{
                                    ...glassCardStyle,
                                    transform: hoveredCard === book.id ? 'translateY(-10px) scale(1.02)' : 'translateY(0)',
                                    boxShadow: hoveredCard === book.id
                                        ? '0 20px 60px rgba(102, 126, 234, 0.3)'
                                        : '0 8px 32px rgba(31, 38, 135, 0.1)'
                                }}
                                onMouseEnter={() => setHoveredCard(book.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                {/* Book Cover */}
                                <div style={{
                                    position: 'relative',
                                    height: 280,
                                    overflow: 'hidden',
                                    borderRadius: '20px 20px 0 0'
                                }}>
                                    <img
                                        alt={book.title}
                                        src={book.coverUrl}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.5s ease'
                                        }}
                                    />

                                    {/* Overlay on hover */}
                                    <div style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)',
                                        opacity: hoveredCard === book.id ? 1 : 0.5,
                                        transition: 'opacity 0.3s ease'
                                    }} />

                                    {/* Wishlist Button */}
                                    <Button
                                        type="text"
                                        icon={<HeartOutlined />}
                                        style={{
                                            position: 'absolute',
                                            top: 15,
                                            right: 15,
                                            background: 'rgba(255,255,255,0.9)',
                                            borderRadius: '50%',
                                            width: 40,
                                            height: 40,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            border: 'none',
                                            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                                        }}
                                    />

                                    {/* Category Tag */}
                                    <Tag
                                        style={{
                                            position: 'absolute',
                                            bottom: 15,
                                            left: 15,
                                            background: 'rgba(255,255,255,0.95)',
                                            border: 'none',
                                            borderRadius: 20,
                                            padding: '4px 12px',
                                            fontWeight: 500,
                                            color: '#667eea'
                                        }}
                                    >
                                        {book.category}
                                    </Tag>

                                    {!book.available && (
                                        <div style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            background: 'rgba(0,0,0,0.7)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backdropFilter: 'blur(3px)'
                                        }}>
                                            <Tag color="red" style={{ fontSize: 16, padding: '8px 16px', borderRadius: 20 }}>
                                                Currently Unavailable
                                            </Tag>
                                        </div>
                                    )}
                                </div>

                                {/* Book Info */}
                                <div style={{ padding: '20px' }}>
                                    <div style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <StarFilled key={star} style={{ color: star <= 4 ? '#ffc107' : '#e0e0e0', fontSize: 12 }} />
                                        ))}
                                        <Text type="secondary" style={{ fontSize: 12, marginLeft: 4 }}>(4.0)</Text>
                                    </div>

                                    <Title level={5} style={{
                                        margin: 0,
                                        marginBottom: 4,
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis'
                                    }} title={book.title}>
                                        {book.title}
                                    </Title>

                                    <Text type="secondary" style={{ fontSize: 13 }}>
                                        by {book.author}
                                    </Text>

                                    <Button
                                        type="primary"
                                        block
                                        disabled={!book.available || cart.some(b => b.id === book.id)}
                                        onClick={() => addToCart(book)}
                                        style={{
                                            marginTop: 16,
                                            height: 44,
                                            borderRadius: 22,
                                            background: cart.some(b => b.id === book.id)
                                                ? '#52c41a'
                                                : 'linear-gradient(135deg, #667eea, #764ba2)',
                                            border: 'none',
                                            fontWeight: 600,
                                            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
                                        }}
                                    >
                                        {cart.some(b => b.id === book.id) ? '✓ Added to Cart' : 'Borrow Now'}
                                    </Button>
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Shopping Cart Drawer */}
            <Drawer
                title={
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <ShoppingCartOutlined style={{ fontSize: 20, color: '#667eea' }} />
                        <span>Your Cart ({cart.length})</span>
                    </div>
                }
                placement="right"
                onClose={() => setCartVisible(false)}
                open={cartVisible}
                width={420}
                styles={{
                    body: { background: 'linear-gradient(180deg, #f8f9ff 0%, #f0f4ff 100%)' }
                }}
            >
                {cart.length > 0 ? (
                    <>
                        <List
                            itemLayout="horizontal"
                            dataSource={cart}
                            renderItem={(item) => (
                                <div style={{
                                    ...glassCardStyle,
                                    marginBottom: 12,
                                    padding: 12,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12
                                }}>
                                    <img
                                        src={item.coverUrl}
                                        width={50}
                                        height={70}
                                        style={{ objectFit: 'cover', borderRadius: 8 }}
                                        alt={item.title}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <Text strong style={{ display: 'block', marginBottom: 2 }}>{item.title}</Text>
                                        <Text type="secondary" style={{ fontSize: 12 }}>{item.author}</Text>
                                    </div>
                                    <Button
                                        type="text"
                                        danger
                                        icon={<DeleteOutlined />}
                                        onClick={() => removeFromCart(item.id)}
                                        style={{ borderRadius: '50%' }}
                                    />
                                </div>
                            )}
                        />
                        <div style={{ marginTop: 20 }}>
                            <Button
                                type="primary"
                                size="large"
                                block
                                style={{
                                    height: 50,
                                    borderRadius: 25,
                                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                    border: 'none',
                                    fontWeight: 600,
                                    fontSize: 16
                                }}
                            >
                                Proceed to Checkout ({cart.length} items)
                            </Button>
                        </div>
                    </>
                ) : (
                    <div style={{
                        textAlign: 'center',
                        marginTop: 80,
                        padding: 40,
                        ...glassCardStyle
                    }}>
                        <ShoppingCartOutlined style={{ fontSize: 64, color: '#d0d0d0', marginBottom: 20 }} />
                        <Title level={4} style={{ color: '#888' }}>Your cart is empty</Title>
                        <Text type="secondary">Start browsing our collection to add books</Text>
                    </div>
                )}
            </Drawer>

            <Footer />

            {/* Custom Styles */}
            <style>{`
                .ant-carousel .slick-dots li button {
                    background: rgba(255,255,255,0.5) !important;
                    height: 10px !important;
                    width: 10px !important;
                    border-radius: 50% !important;
                }
                .ant-carousel .slick-dots li.slick-active button {
                    background: #fff !important;
                    width: 30px !important;
                    border-radius: 5px !important;
                }
                .ant-input:focus, .ant-input-focused {
                    box-shadow: none !important;
                }
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
};

export default CustomerDashboard;

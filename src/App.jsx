import React, { useState, useEffect } from 'react';
import './App.css';

// Custom SVG Icons
const Star = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const ArrowRight = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const Menu = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const X = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const TrendingUp = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const Target = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 6c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4z" />
  </svg>
);

const Users = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
  </svg>
);

const Zap = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const Check = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const Quote = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-10zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
  </svg>
);

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: <TrendingUp className="service-icon" />,
      title: "SEO Optimization",
      description: "Boost your search rankings with our advanced SEO strategies and get more organic traffic.",
      color: "blue-purple"
    },
    {
      icon: <Target className="service-icon" />,
      title: "PPC Advertising",
      description: "Maximize ROI with targeted ads across Google, Facebook, and other premium platforms.",
      color: "green-teal"
    },
    {
      icon: <Users className="service-icon" />,
      title: "Social Media Marketing",
      description: "Build your brand presence and engage with your audience across all social platforms.",
      color: "pink-rose"
    },
    {
      icon: <Zap className="service-icon" />,
      title: "Content Marketing",
      description: "Create compelling content that converts visitors into loyal customers and brand advocates.",
      color: "yellow-orange"
    }
  ];

  const packages = [
    {
      name: "Starter",
      price: "$999",
      period: "/month",
      description: "Perfect for small businesses starting their digital journey",
      features: [
        "Basic SEO Optimization",
        "Social Media Management (2 platforms)",
        "Monthly Analytics Report",
        "Email Support",
        "Content Creation (4 posts/month)"
      ],
      color: "blue",
      popular: false
    },
    {
      name: "Growth",
      price: "$2,499",
      period: "/month",
      description: "Ideal for growing businesses ready to scale",
      features: [
        "Advanced SEO + Local SEO",
        "PPC Campaign Management",
        "Social Media Management (4 platforms)",
        "Bi-weekly Strategy Calls",
        "Content Creation (12 posts/month)",
        "Conversion Rate Optimization",
        "Priority Support"
      ],
      color: "purple",
      popular: true
    },
    {
      name: "Enterprise",
      price: "$4,999",
      period: "/month",
      description: "Complete digital marketing solution for large businesses",
      features: [
        "Full-Service SEO + Technical Audit",
        "Multi-Platform PPC Management",
        "Complete Social Media Strategy",
        "Weekly Strategy Sessions",
        "Unlimited Content Creation",
        "Advanced Analytics & Reporting",
        "Dedicated Account Manager",
        "24/7 Priority Support"
      ],
      color: "pink",
      popular: false
    }
  ];

  const reviews = [
    {
      name: "Sarah Johnson",
      company: "TechStart Inc.",
      rating: 5,
      text: "DigitalBoost transformed our online presence completely. Our website traffic increased by 300% in just 3 months!",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Michael Chen",
      company: "Green Solutions",
      rating: 5,
      text: "The ROI from their PPC campaigns exceeded our expectations. Professional, reliable, and results-driven team.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Emily Rodriguez",
      company: "Fashion Forward",
      rating: 5,
      text: "Their social media strategy helped us build a community of over 50k engaged followers. Incredible results!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${scrollY > 50 ? 'navbar-scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo">
              DigitalBoost
            </div>
            
            {/* Desktop Menu */}
            <div className="nav-links desktop-menu">
              {['Home', 'Services', 'Packages', 'Reviews', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="nav-link"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="menu-icon" /> : <Menu className="menu-icon" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="mobile-menu">
              <div className="mobile-menu-content">
                {['Home', 'Services', 'Packages', 'Reviews', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="mobile-nav-link"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        {/* Animated Background */}
        <div className="hero-background">
          <div className="hero-overlay"></div>
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="floating-element"
              style={{
                width: Math.random() * 400 + 100,
                height: Math.random() * 400 + 100,
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            ></div>
          ))}
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            Scale Your Business with
            <span className="hero-title-highlight">
              Digital Marketing
            </span>
          </h1>
          
          <p className="hero-subtitle">
            We help businesses grow with data-driven strategies, creative campaigns, and measurable results
          </p>
          
          <div className="hero-buttons">
            <button className="cta-button primary">
              Get Started Today
              <ArrowRight className="button-icon" />
            </button>
            <button className="cta-button secondary">
              View Our Work
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-indicator-container">
            <div className="scroll-indicator-dot"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our Services
            </h2>
            <p className="section-subtitle">
              Comprehensive digital marketing solutions designed to accelerate your growth
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card"
              >
                <div className={`service-icon-container ${service.color}`}>
                  {service.icon}
                </div>
                <h3 className="service-title">
                  {service.title}
                </h3>
                <p className="service-description">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="packages-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Choose Your Package
            </h2>
            <p className="section-subtitle">
              Flexible pricing plans designed to fit businesses of all sizes
            </p>
          </div>

          <div className="packages-grid">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`package-card ${pkg.popular ? 'popular' : ''}`}
              >
                {pkg.popular && (
                  <div className="popular-badge">
                    Most Popular
                  </div>
                )}
                
                <div className="package-content">
                  <div className={`package-icon ${pkg.color}`}>
                    <Target className="service-icon" />
                  </div>
                  
                  <h3 className="package-name">
                    {pkg.name}
                  </h3>
                  
                  <div className="package-price">
                    <span className="price">{pkg.price}</span>
                    <span className="period">{pkg.period}</span>
                  </div>
                  
                  <p className="package-description">
                    {pkg.description}
                  </p>
                  
                  <ul className="package-features">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="package-feature">
                        <Check className="check-icon" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`package-button ${pkg.popular ? 'popular' : ''}`}>
                    Choose {pkg.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="reviews-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title white">
              What Our Clients Say
            </h2>
            <p className="section-subtitle gray">
              Don't just take our word for it - hear from businesses that have transformed their growth
            </p>
          </div>

          <div className="reviews-grid">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="review-card"
              >
                <Quote className="quote-icon" />
                
                <div className="review-rating">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="star-icon" />
                  ))}
                </div>
                
                <p className="review-text">
                  "{review.text}"
                </p>
                
                <div className="review-author">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="author-avatar"
                  />
                  <div className="author-info">
                    <h4 className="author-name">{review.name}</h4>
                    <p className="author-company">{review.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">
            Ready to Transform Your Business?
          </h2>
          <p className="cta-subtitle">
            Join hundreds of successful businesses that have accelerated their growth with our proven strategies
          </p>
          <div className="cta-buttons">
            <button className="cta-button primary">
              Start Your Journey Today
              <ArrowRight className="button-icon" />
            </button>
            <button className="cta-button secondary">
              Schedule Free Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            DigitalBoost
          </div>
          <p className="footer-description">
            Transforming businesses through innovative digital marketing strategies
          </p>
          <div className="footer-bottom">
            <p className="footer-copyright">
              © 2024 DigitalBoost. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
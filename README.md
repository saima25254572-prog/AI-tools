<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Multitooler - Powerful AI Tools</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        :root {
            --primary-black: #0a0a0a;
            --secondary-black: #1a1a1a;
            --accent-red: #ff0038;
            --accent-dark-red: #cc002d;
            --text-white: #ffffff;
            --text-gray: #b0b0b0;
            --card-bg: #151515;
            --gradient: linear-gradient(135deg, #ff0038 0%, #ff6b9d 100%);
        }

        body {
            background-color: var(--primary-black);
            color: var(--text-white);
            overflow-x: hidden;
        }

        /* Header & Navigation */
        header {
            background-color: rgba(10, 10, 10, 0.95);
            padding: 1rem 2rem;
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            border-bottom: 1px solid rgba(255, 0, 56, 0.2);
            backdrop-filter: blur(10px);
        }

        .nav-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            max-width: 1400px;
            margin: 0 auto;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .logo h1 {
            font-size: 1.8rem;
            background: var(--gradient);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            font-weight: 700;
        }

        .logo i {
            color: var(--accent-red);
            font-size: 1.8rem;
        }

        nav ul {
            display: flex;
            list-style: none;
            gap: 2rem;
        }

        nav a {
            color: var(--text-white);
            text-decoration: none;
            font-weight: 500;
            transition: all 0.3s ease;
            position: relative;
        }

        nav a:hover {
            color: var(--accent-red);
        }

        nav a::after {
            content: '';
            position: absolute;
            width: 0;
            height: 2px;
            bottom: -5px;
            left: 0;
            background: var(--accent-red);
            transition: width 0.3s ease;
        }

        nav a:hover::after {
            width: 100%;
        }

        .auth-buttons {
            display: flex;
            gap: 1rem;
        }

        .btn {
            padding: 0.6rem 1.5rem;
            border-radius: 30px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            border: none;
        }

        .btn-login {
            background: transparent;
            color: var(--text-white);
            border: 1px solid var(--accent-red);
        }

        .btn-login:hover {
            background: rgba(255, 0, 56, 0.1);
        }

        .btn-signup {
            background: var(--gradient);
            color: white;
        }

        .btn-signup:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(255, 0, 56, 0.4);
        }

        /* Hero Section */
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            padding: 0 2rem;
            margin-top: 80px;
            position: relative;
            overflow: hidden;
        }

        .hero-content {
            max-width: 1400px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
        }

        .hero-text h2 {
            font-size: 3.5rem;
            line-height: 1.2;
            margin-bottom: 1.5rem;
        }

        .hero-text h2 span {
            background: var(--gradient);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .hero-text p {
            font-size: 1.2rem;
            color: var(--text-gray);
            margin-bottom: 2rem;
            line-height: 1.6;
        }

        .hero-btns {
            display: flex;
            gap: 1rem;
        }

        .btn-primary {
            background: var(--gradient);
            color: white;
            padding: 0.8rem 2rem;
            font-size: 1.1rem;
        }

        .btn-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 20px rgba(255, 0, 56, 0.3);
        }

        .btn-secondary {
            background: transparent;
            color: var(--text-white);
            border: 1px solid var(--text-gray);
        }

        .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.05);
            border-color: var(--accent-red);
        }

        .hero-visual {
            position: relative;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .floating-card {
            position: absolute;
            background: var(--card-bg);
            border-radius: 15px;
            padding: 1.5rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            animation: float 6s ease-in-out infinite;
        }

        .card-1 {
            top: 10%;
            left: 0;
            animation-delay: 0s;
            width: 180px;
        }

        .card-2 {
            top: 50%;
            right: 10%;
            animation-delay: 1s;
            width: 200px;
        }

        .card-3 {
            bottom: 10%;
            left: 20%;
            animation-delay: 2s;
            width: 160px;
        }

        .floating-card i {
            font-size: 2rem;
            margin-bottom: 1rem;
            background: var(--gradient);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .floating-card h3 {
            font-size: 1rem;
            margin-bottom: 0.5rem;
        }

        .floating-card p {
            font-size: 0.8rem;
            color: var(--text-gray);
        }

        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
        }

        /* Tools Section */
        .tools {
            padding: 6rem 2rem;
            background-color: var(--secondary-black);
        }

        .section-header {
            text-align: center;
            margin-bottom: 4rem;
        }

        .section-header h2 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }

        .section-header p {
            color: var(--text-gray);
            max-width: 600px;
            margin: 0 auto;
            font-size: 1.1rem;
        }

        .tools-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            max-width: 1400px;
            margin: 0 auto;
        }

        .tool-card {
            background: var(--card-bg);
            border-radius: 15px;
            padding: 2rem;
            transition: all 0.3s ease;
            border: 1px solid rgba(255, 255, 255, 0.05);
            position: relative;
            overflow: hidden;
        }

        .tool-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: var(--gradient);
        }

        .tool-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5);
            border-color: rgba(255, 0, 56, 0.3);
        }

        .tool-icon {
            font-size: 2.5rem;
            margin-bottom: 1.5rem;
            background: var(--gradient);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .tool-card h3 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }

        .tool-card p {
            color: var(--text-gray);
            margin-bottom: 1.5rem;
            line-height: 1.6;
        }

        .tool-link {
            color: var(--accent-red);
            text-decoration: none;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
        }

        .tool-link:hover {
            gap: 1rem;
        }

        /* Features Section */
        .features {
            padding: 6rem 2rem;
            background-color: var(--primary-black);
        }

        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            max-width: 1400px;
            margin: 0 auto;
        }

        .feature-item {
            text-align: center;
            padding: 2rem 1rem;
        }

        .feature-icon {
            font-size: 3rem;
            margin-bottom: 1.5rem;
            background: var(--gradient);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .feature-item h3 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }

        .feature-item p {
            color: var(--text-gray);
            line-height: 1.6;
        }

        /* CTA Section */
        .cta {
            padding: 6rem 2rem;
            background: var(--gradient);
            text-align: center;
            border-radius: 20px;
            margin: 0 2rem 6rem;
        }

        .cta h2 {
            font-size: 2.5rem;
            margin-bottom: 1.5rem;
        }

        .cta p {
            font-size: 1.2rem;
            margin-bottom: 2rem;
            max-width: 700px;
            margin-left: auto;
            margin-right: auto;
        }

        .cta .btn {
            background: var(--primary-black);
            color: white;
            font-size: 1.1rem;
            padding: 0.8rem 2.5rem;
        }

        .cta .btn:hover {
            background: var(--secondary-black);
            transform: translateY(-3px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        /* Footer */
        footer {
            background-color: var(--secondary-black);
            padding: 4rem 2rem 2rem;
        }

        .footer-content {
            max-width: 1400px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 3rem;
            margin-bottom: 3rem;
        }

        .footer-column h3 {
            font-size: 1.3rem;
            margin-bottom: 1.5rem;
            position: relative;
            display: inline-block;
        }

        .footer-column h3::after {
            content: '';
            position: absolute;
            width: 40px;
            height: 3px;
            background: var(--accent-red);
            bottom: -8px;
            left: 0;
        }

        .footer-column ul {
            list-style: none;
        }

        .footer-column ul li {
            margin-bottom: 0.8rem;
        }

        .footer-column a {
            color: var(--text-gray);
            text-decoration: none;
            transition: all 0.3s ease;
        }

        .footer-column a:hover {
            color: var(--accent-red);
            padding-left: 5px;
        }

        .social-links {
            display: flex;
            gap: 1rem;
            margin-top: 1.5rem;
        }

        .social-links a {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: var(--card-bg);
            color: var(--text-white);
            transition: all 0.3s ease;
        }

        .social-links a:hover {
            background: var(--gradient);
            transform: translateY(-3px);
        }

        .copyright {
            text-align: center;
            padding-top: 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            color: var(--text-gray);
            max-width: 1400px;
            margin: 0 auto;
        }

        /* Mobile Responsiveness */
        @media (max-width: 968px) {
            .hero-content {
                grid-template-columns: 1fr;
                text-align: center;
            }
            
            .hero-text h2 {
                font-size: 2.8rem;
            }
            
            nav ul {
                display: none;
            }
            
            .mobile-menu-btn {
                display: block;
            }
        }

        @media (max-width: 768px) {
            .hero-text h2 {
                font-size: 2.2rem;
            }
            
            .floating-card {
                position: relative;
                margin: 1rem;
                animation: none;
            }
            
            .hero-visual {
                flex-direction: column;
            }
            
            .cta {
                margin: 0 1rem 4rem;
                padding: 4rem 1rem;
            }
            
            .cta h2 {
                font-size: 2rem;
            }
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header>
        <div class="nav-container">
            <div class="logo">
                <i class="fas fa-tools"></i>
                <h1>Multitooler</h1>
            </div>
            <nav>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Tools</a></li>
                    <li><a href="#">Features</a></li>
                    <li><a href="#">Pricing</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
            <div class="auth-buttons">
                <button class="btn btn-login">Login</button>
                <button class="btn btn-signup">Sign Up</button>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-content">
            <div class="hero-text">
                <h2>Transform Your Workflow With <span>Advanced AI Tools</span></h2>
                <p>Multitooler provides cutting-edge artificial intelligence solutions to streamline your creative process, enhance productivity, and bring your ideas to life faster than ever before.</p>
                <div class="hero-btns">
                    <button class="btn btn-primary">Get Started Free</button>
                    <button class="btn btn-secondary">View Demo</button>
                </div>
            </div>
            <div class="hero-visual">
                <div class="floating-card card-1">
                    <i class="fas fa-calculator"></i>
                    <h3>Math Calculator</h3>
                    <p>Advanced calculations made simple</p>
                </div>
                <div class="floating-card card-2">
                    <i class="fas fa-file-pdf"></i>
                    <h3>PDF Tools</h3>
                    <p>Convert and edit PDFs with AI</p>
                </div>
                <div class="floating-card card-3">
                    <i class="fas fa-image"></i>
                    <h3>Image Tools</h3>
                    <p>Transform and optimize images</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Tools Section -->
    <section class="tools">
        <div class="section-header">
            <h2>Our Powerful AI Tools</h2>
            <p>Discover our suite of intelligent tools designed to simplify complex tasks and boost your productivity</p>
        </div>
        <div class="tools-grid">
            <div class="tool-card">
                <div class="tool-icon">
                    <i class="fas fa-square-root-alt"></i>
                </div>
         <h3>Detailed Mathematics Calculator</h3>
               <p>Solve complex equations, visualize graphs, and get step-by-step solutions with our advanced math AI.</p>
               <a href="#" class="/tool/Maths.code">Try Now <i class="fas fa-arrow-right"></i></a>
           </div>
           <div class="tool-card">
               <div class="tool-icon">
                   <i class="fas fa-file-contract"></i>
               </div>
                  <div class="tool-card">
            <div class="tool-icon">
                <i class="fas fa-file-pdf"></i>   <!-- Changed to a PDF icon -->
            </div>
            <h3>PDF Converter</h3>
            <p>Convert PDFs to various formats, edit content, and extract data with intelligent OCR technology.</p>
            <a href="#" class="/tool/PDF.convertor">Try Now <i class="fas fa-arrow-right"></i></a>
        </div>
                     <div class="tool-card">
            <div class="tool-icon">
                <i class="fas fa-compress-arrows-alt"></i>   [Note: We are using the provided icon for image compression]
            </div>
            <h3>Image Compression</h3>
            <p>Reduce image file sizes without sacrificing quality using our intelligent compression algorithms.</p>
            <a href="#" class="/tool/Compress.ai">Try Now <i class="fas fa-arrow-right"></i></a>
        </div>
                <h3>Text to Image</h3>
                <p>Transform your textual descriptions into stunning visual artwork with our generative AI.</p>
                <a href="#" class="tool-link">Try Now <i class="fas fa-arrow-right"></i></a>
            </div>
            <div class="tool-card">
                <div class="tool-icon">
                    <i class="fas fa-photo-video"></i>
                </div>
                <h3>Image to Video</h3>
                <p>Create engaging videos from static images with smooth transitions and dynamic effects.</p>
                <a href="#" class="tool-link">Try Now <i class="fas fa-arrow-right"></i></a>
            </div>
            <div class="tool-card">
                <div class="tool-icon">
                    <i class="fas fa-film"></i>
                </div>
                <h3>Text to Video</h3>
                <p>Generate complete video content from text descriptions with voiceovers and animations.</p>
                <a href="#" class="tool-link">Try Now <i class="fas fa-arrow-right"></i></a>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="features">
        <div class="section-header">
            <h2>Why Choose Multitooler</h2>
            <p>Experience the next generation of AI-powered tools designed for professionals and creatives</p>
        </div>
        <div class="features-grid">
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="fas fa-bolt"></i>
                </div>
                <h3>Lightning Fast</h3>
                <p>Process complex tasks in seconds with our optimized AI algorithms and cloud infrastructure.</p>
            </div>
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="fas fa-shield-alt"></i>
                </div>
                <h3>Secure & Private</h3>
                <p>Your data is protected with enterprise-grade security and privacy measures.</p>
            </div>
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="fas fa-infinity"></i>
                </div>
                <h3>Unlimited Possibilities</h3>
                <p>From simple conversions to complex creations, unlock endless creative potential.</p>
            </div>
            <div class="feature-item">
                <div class="feature-icon">
                    <i class="fas fa-users"></i>
                </div>
                <h3>User-Friendly</h3>
                <p>Intuitive interfaces designed for both beginners and advanced users.</p>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
        <h2>Ready to Transform Your Workflow?</h2>
        <p>Join thousands of professionals already using Multitooler to enhance their productivity and creativity</p>
        <button class="btn">Get Started For Free</button>
    </section>

    <!-- Footer -->
    <footer>
        <div class="footer-content">
            <div class="footer-column">
                <h3>Multitooler</h3>
                <p>Powerful AI tools for professionals and creatives. Transform your workflow with cutting-edge technology.</p>
                <div class="social-links">
                    <a href="#"><i class="fab fa-twitter"></i></a>
                    <a href="#"><i class="fab fa-facebook-f"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                    <a href="#"><i class="fab fa-linkedin-in"></i></a>
                </div>
            </div>
            <div class="footer-column">
                <h3>Tools</h3>
                <ul>
                    <li><a href="#">Mathematics Calculator</a></li>
                    <li><a href="#">PDF Converter</a></li>
                    <li><a href="#">Image Compression</a></li>
                    <li><a href="#">Text to Image</a></li>
                    <li><a href="#">Image to Video</a></li>
                </ul>
            </div>
            <div class="footer-column">
                <h3>Company</h3>
                <ul>
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Press</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </div>
            <div class="footer-column">
                <h3>Support</h3>
                <ul>
                    <li><a href="#">Help Center</a></li>
                    <li><a href="#">Documentation</a></li>
                    <li><a href="#">API Reference</a></li>
                    <li><a href="#">Status</a></li>
                    <li><a href="#">Community</a></li>
                </ul>
            </div>
        </div>
        <div class="copyright">
            <p>&copy; 2023 Multitooler. All rights reserved.</p>
        </div>
    </footer>

    <script>
        // Simple animation on scroll
        document.addEventListener('DOMContentLoaded', function() {
            // Add fade-in animation to elements when they come into view
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = 1;
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);

            // Observe tool cards and feature items
            document.querySelectorAll('.tool-card, .feature-item').forEach(el => {
                el.style.opacity = 0;
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                observer.observe(el);
            });

            // Header scroll effect
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 100) {
                    header.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
                    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
                } else {
                    header.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
                    header.style.boxShadow = 'none';
                }
            });

            // Button hover effects
            document.querySelectorAll('.btn').forEach(button => {
                button.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-2px)';
                });
                
                button.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        });
    </script>
</body>
</html>
         
         

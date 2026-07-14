"use client";

import {useState} from 'react';
import {Heart, Leaf, Mail, MapPin, Phone, Sparkles} from 'lucide-react';
import {sendConfirmationEmail} from '@/lib/emailService';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay, EffectFade} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import Image from "next/image";

export default function CharaLandingPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [currentSlideText, setCurrentSlideText] = useState('Natural Beauty Sanctuary');

    const bannerSlides = [
        {
            image: '/images/banners/forestry.jpg',
            text: 'Natural Beauty Sanctuary'
        },
        {
            image: '/images/banners/handwash.jpg',
            text: 'Handcrafted Wellness'
        },
        {
            image: '/images/banners/ocean.jpg',
            text: 'Eco-Friendly Luxury'
        },
        {
            image: '/images/banners/softlove.jpg',
            text: 'Spa Experience'
        }
    ];

    const handleSubmit = async () => {
        if (!formData.name || !formData.email || !formData.phone) {
            alert('Please fill in all fields');
            return;
        }

        setIsSubmitting(true);

        try {
            // Submit to Google Form via API with Form names
            const response = await fetch('/api/submit-lead', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                console.log(response)
                throw new Error('Failed to submit lead');
            }

            // Send confirmation email
            await sendConfirmationEmail({
                name: formData.name,
                email: formData.email,
            });

            setSubmitted(true);

            setTimeout(() => {
                setFormData({name: '', email: '', phone: ''});
                setSubmitted(false);
            }, 5000);

        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: any) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/20 via-white to-primary/10">
            {/* Header */}
            <header className="absolute top-0 left-0 right-0 z-50 px-6 py-6">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex gap-4 justify-center items-end flex-grow md:justify-start">
                        <img src={'/logos/web-logo-black.png'} alt="Chara Logo" className="h-[58px]"/>
                    </div>
                    <div className="hidden md:flex gap-6 text-sm text-black">
                        <a href={"#home"} className="hover:text-amber-700 transition">Home</a>
                        <a href={"#collection"} className="hover:text-amber-700 transition">Our Collection</a>
                        <a href={"#waitlist"} className="hover:text-amber-700 transition">Waitlist</a>
                        <a href={"#contact"} className="hover:text-amber-700 transition">Contact Us</a>
                        <a href={"/chara-shop"} className="hover:text-amber-700 transition">Portal</a>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-300 rounded-full blur-3xl"></div>
                </div>
                <div className="container w-6xl max-w-full relative mx-auto text-center pt-10">

                    <div className="relative w-full mb-12  h-fit md:h-[600px]">
                        <Swiper
                            modules={[Autoplay, EffectFade]}
                            effect="fade"
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false,
                            }}
                            loop={true}
                            onSlideChange={(swiper) => setCurrentSlideText(bannerSlides[swiper.realIndex].text)}
                            className="h-full w-full rounded-2xl"
                        >
                            {bannerSlides.map((slide, index) => (
                                <SwiperSlide key={index}>
                                    <Image
                                        src={slide.image}
                                        alt={slide.text}
                                        width={1200}
                                        height={900}
                                        className="h-full w-full object-cover object-right"
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <div className="z-10 absolute -bottom-12 md:bottom-5 flex items-center justify-center w-full">
                            <p className="text-lg text-emerald-800 font-medium bg-white/50 backdrop-blur-3xl rounded-full shadow px-6 py-1 md:py-3 transition-all duration-500">
                                {currentSlideText}
                            </p>
                        </div>
                    </div>


                    <h1 className="text-5xl md:text-7xl font-serif text-primary mb-6 leading-tight">
                        Your ritual of beauty begins here
                    </h1>
                    <p className="text-xl md:text-2xl text-primary mb-4 max-w-3xl mx-auto font-light">
                        Indulge your skin with handcrafted, eco-luxury essentials for your most natural self
                    </p>

                    {/* Feature Pills */}
                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        <div className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md">
                            <Leaf className="w-5 h-5 text-emerald-600"/>
                            <span className="text-sm text-gray-700">Eco-Friendly</span>
                        </div>
                        <div className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md">
                            <Heart className="w-5 h-5 text-amber-600"/>
                            <span className="text-sm text-gray-700">Natural Ingredients</span>
                        </div>
                        <div className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md">
                            <Sparkles className="w-5 h-5 text-emerald-600"/>
                            <span className="text-sm text-gray-700">Spa-Like Experience</span>
                        </div>
                    </div>

                    {/* Newsletter Signup Form */}
                    <div id="waitlist"
                         className="max-w-xl mx-auto bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-8 md:p-10">
                        <h2 className="text-2xl font-serif text-emerald-900 mb-3">
                            Be Part of the Ritual
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Join our circle for early access, exclusive offers, and insider updates before we launch.
                        </p>

                        {submitted ? (
                            <div className="py-8 text-center">
                                <div
                                    className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                                    <Heart className="w-8 h-8 text-emerald-600"/>
                                </div>
                                <p className="text-lg text-emerald-800 font-medium">Thank you for joining us!</p>
                                <p className="text-sm text-gray-600 mt-2">We'll be in touch soon.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your Name"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition"
                                />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Your Email"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition"
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Your Phone Number"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition"
                                />
                                <button
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="w-full px-6 py-4 bg-primary cursor-pointer hover:from-emerald-700 hover:bg-primary/50 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium rounded-lg transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Join the Waitlist'}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-20 px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif text-emerald-900 mb-6">
                            Where Nature Meets Indulgence
                        </h2>
                        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                            At Chara, we craft more than products — we create rituals. Each piece, from our premium
                            soaps to our plush towels, turns everyday routines into moments of calm. Sustainably
                            sourced. Consciously crafted. Beautifully yours.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-6">
                            <div
                                className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                                <Leaf className="w-8 h-8 text-emerald-600"/>
                            </div>
                            <h3 className="text-xl font-medium text-emerald-900 mb-3">Eco-Conscious</h3>
                            <p className="text-gray-600">
                                Thoughtfully designed with refillable bottles, no parabens, and earth-friendly packaging
                                — because beauty should never cost the planet.
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div
                                className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                                <Heart className="w-8 h-8 text-amber-600"/>
                            </div>
                            <h3 className="text-xl font-medium text-emerald-900 mb-3">Community Impact</h3>
                            <p className="text-gray-600">
                                Every purchase empowers women in Tharaka Nithi and Imenti North, Kenya, through our aloe
                                vera sourcing initiative — nurturing both skin and communities.
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div
                                className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                                <Sparkles className="w-8 h-8 text-emerald-600"/>
                            </div>
                            <h3 className="text-xl font-medium text-emerald-900 mb-3">Premium Quality</h3>
                            <p className="text-gray-600">
                                We use only nature's finest — transforming top-grade ingredients into luxurious
                                essentials that elevate your daily ritual.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Preview */}
            <section id="collection" className="py-20 px-6 bg-gradient-to-br from-[#EDE4D0] to-[#EDE4D0]">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-4xl font-serif text-black mb-6">
                        Your Daily Rituals, Reimagined
                    </h2>

                    <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
                        Discover our curated collection — handcrafted soaps, sustainable towels, and candles designed to
                        awaken your senses and calm your soul.
                    </p>

                    <div className="space-y-12">
                        {/* Premium Soaps */}
                        <div className="bg-white rounded-xl p-8 shadow-lg">
                            <h3 className="text-2xl font-serif text-emerald-900 mb-4">Premium Soaps</h3>
                            <p className="text-gray-600 mb-6">Handcrafted with nutrient-rich botanicals that cleanse,
                                nourish, and revive your skin.</p>

                            {(() => {
                                const soapProducts = [
                                    {
                                        image: "/images/soap/shower-gel.png",
                                        title: "Shower Gel",
                                        subtitle: "Refreshing and moisturizing body wash",
                                        status: "Available Now",
                                        statusColor: "text-primary"
                                    },
                                    {
                                        image: "/images/soap/shampoo.png",
                                        title: "Premium Shampoo",
                                        subtitle: "Nourishing hair care with natural extracts",
                                        status: "Available Now",
                                        statusColor: "text-primary"
                                    },
                                    {
                                        image: "/images/soap/handwash.png",
                                        title: "Hand Wash",
                                        subtitle: "Gentle cleansing with moisturizing formula",
                                        status: "Available Now",
                                        statusColor: "text-primary"
                                    }
                                ];

                                return (
                                    <div className="grid md:grid-cols-3 gap-6">
                                        {soapProducts.map((product, index) => (
                                            <div key={index} className="text-center">
                                                <div
                                                    className="w-full rounded-lg mb-4 overflow-hidden bg-gradient-to-br from-emerald-100 to-blue-100">
                                                    <img
                                                        src={product.image}
                                                        alt={product.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <h4 className="text-lg font-medium text-primary">{product.title}</h4>
                                                <p className="text-sm text-gray-600">{product.subtitle}</p>
                                                <p className={`text-xs ${product.statusColor} mt-2`}>{product.status}</p>
                                            </div>
                                        ))}
                                    </div>
                                );
                            })()}
                        </div>

                        {/* Luxury Towels hidden */}
                        <div className="bg-white rounded-xl p-8 shadow-lg hidden">
                            <h3 className="text-2xl font-serif text-emerald-900 mb-4">Luxury Towels</h3>
                            <p className="text-gray-600 mb-6">Wrap yourself in comfort with our soft, absorbent, and
                                sustainably woven towels.</p>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="text-center">
                                    <div
                                        className="w-full h-48 bg-gradient-to-br from-blue-100 to-white rounded-lg mb-4"></div>
                                    <h4 className="font-medium text-emerald-900">Premium Towel Collection</h4>
                                    <p className="text-sm text-gray-600">With signature Chara ribbon</p>
                                    <p className="text-xs text-emerald-600 mt-2">Available Now</p>
                                </div>
                                <div className="text-center">
                                    <div
                                        className="w-full h-48 bg-gradient-to-br from-amber-100 to-white rounded-lg mb-4"></div>
                                    <h4 className="font-medium text-emerald-900">Various Sizes</h4>
                                    <p className="text-sm text-gray-600">Bath, Hand, Face towels</p>
                                </div>
                            </div>
                        </div>

                        {/* Scented Candles hidden */}
                        <div className="bg-white rounded-xl p-8 shadow-lg hidden">
                            <h3 className="text-2xl font-serif text-emerald-900 mb-4">Scented Candles</h3>
                            <p className="text-gray-600 mb-6">Infuse your space with tranquility. Each candle sets the
                                mood for peace and presence.</p>

                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="text-center">
                                    <div
                                        className="w-full h-48 bg-gradient-to-br from-blue-100 to-emerald-100 rounded-lg mb-4"></div>
                                    <h4 className="font-medium text-emerald-900">Ocean Collection</h4>
                                    <p className="text-sm text-gray-600">Tea light, 90g, 280g</p>
                                </div>
                                <div className="text-center">
                                    <div
                                        className="w-full h-48 bg-gradient-to-br from-gray-100 to-slate-100 rounded-lg mb-4"></div>
                                    <h4 className="font-medium text-emerald-900">Urban Collection</h4>
                                    <p className="text-sm text-gray-600">Tea light, 90g, 280g</p>
                                </div>
                                <div className="text-center">
                                    <div
                                        className="w-full h-48 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg mb-4"></div>
                                    <h4 className="font-medium text-emerald-900">Forest Love Collection</h4>
                                    <p className="text-sm text-gray-600">Tea light, 90g, 280g</p>
                                </div>
                            </div>
                        </div>

                        {/* Men Self Care Sanctuary hidden */}
                        <div className="bg-white rounded-xl p-8 shadow-lg hidden">
                            <h3 className="text-2xl font-serif text-emerald-900 mb-4">Men Self Care Sanctuary</h3>
                            <p className="text-gray-600 mb-6">Specially curated for the modern man's daily ritual.</p>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="text-center">
                                    <div
                                        className="w-full h-48 bg-gradient-to-br from-slate-100 to-emerald-100 rounded-lg mb-4"></div>
                                    <h4 className="font-medium text-emerald-900">Men's Kit</h4>
                                    <p className="text-sm text-gray-600">Daily kit and travel kit</p>
                                    <p className="text-xs text-amber-600 mt-2">Coming Soon</p>
                                </div>
                                <div className="text-center">
                                    <div
                                        className="w-full h-48 bg-gradient-to-br from-gray-100 to-emerald-100 rounded-lg mb-4"></div>
                                    <h4 className="font-medium text-emerald-900">Gym Bag</h4>
                                    <p className="text-sm text-gray-600">Complete care on-the-go</p>
                                    <p className="text-xs text-amber-600 mt-2">Coming Soon</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 px-6 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-serif text-black mb-6">
                        Get in Touch
                    </h2>
                    <p className="text-lg text-gray-700 mb-12">
                        Have questions? Interested in partnerships? We'd love to hear from you.
                    </p>

                    <div className="grid md:grid-cols-3 gap-8">
                        <a href="mailto:lovethebeautychara@gmail.com"
                           className="flex flex-col items-center p-6 rounded-xl hover:bg-primary/10 transition group">
                            <Mail className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition"/>
                            <h3 className="font-medium text-emerald-900 mb-2">Email Us</h3>
                            <p className="text-sm text-gray-600 break-all">lovethebeautychara@gmail.com</p>
                        </a>

                        <a href="tel:0708489207"
                           className="flex flex-col items-center p-6 rounded-xl hover:bg-primary/10 transition group">
                            <Phone className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition"/>
                            <h3 className="font-medium text-emerald-900 mb-2">Call/WhatsApp</h3>
                            <p className="text-sm text-gray-600">0708489207</p>
                        </a>

                        <div className="flex flex-col items-center p-6 rounded-xl">
                            <MapPin className="w-8 h-8 text-primary mb-3"/>
                            <h3 className="font-medium text-emerald-900 mb-2">Visit Us</h3>
                            <p className="text-sm text-gray-600">Nairobi, Kenya</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#333333] text-white py-12 px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <img src={'/logos/chara-logo-gold2.png'} alt="Chara Logo" className="mx-auto h-28 mb-4"/>

                    <p className="mb-8 max-w-2xl mx-auto">
                        Chara Love the beauty — Spa experience for you.
                    </p>

                    <div className="flex justify-center gap-6 mb-8">
                        <a href="https://instagram.com/charalovethebeauty" target="_blank" rel="noopener noreferrer"
                           className="hover:text-amber-400 transition">Instagram</a>
                        <a href="https://facebook.com/charalovethebeauty" target="_blank" rel="noopener noreferrer"
                           className="hover:text-amber-400 transition">Facebook</a>
                        <a href="mailto:lovethebeautychara@gmail.com"
                           className="hover:text-amber-400 transition">Email</a>
                    </div>

                    <div className="border-t border-amber-400/10 pt-8 text-sm">
                        Copyright &copy; {new Date().getFullYear()} - powered by <b><a href="http://www.newtechsoftwares.com" target="_blank">Newtech Softwares</a></b>
                    </div>
                </div>
            </footer>
        </div>
    );
}

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Contact = () => {
    const { toast } = useToast();
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        toast({
            title: "Message Sent",
            description: "We'll get back to you as soon as possible.",
        });

        setFormData({ name: "", email: "", subject: "", message: "" });
        setSubmitting(false);
    };

    const contactInfo = [
        {
            icon: <Mail className="w-6 h-6" />,
            title: "Email Us",
            details: "muggu@mmkaisolutions.com",

        },
        {
            icon: <Phone className="w-6 h-6" />,
            title: "Call Us",
            details: "+91 9502952770",
            link: "tel:+919502952770",
        },
        {
            icon: <MapPin className="w-6 h-6" />,
            title: "Visit Us",
            details: "Wyra, Khammam, Telangana,507165, India",
            link: "https://maps.app.goo.gl/SfdsHQo5HYDBHazN9",
        },
    ];

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ContactPage",
            "name": "Contact MVR AI & Robotics Academy – MMK AI Solutions",
            "description": "Contact MVR AI Robotics Academy for AI, Robotics, and Coding program inquiries in Khammam, Telangana.",
            "url": "https://mvrairoboticsacademy.com/contact",
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://mvrairoboticsacademy.com/" },
                { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://mvrairoboticsacademy.com/contact" }
              ]
            }
          },
          {
            "@type": "LocalBusiness",
            "name": "MVR AI Robotics Academy – MMK AI Solutions",
            "image": "https://mvrairoboticsacademy.com/og-image.jpg",
            "url": "https://mvrairoboticsacademy.com",
            "telephone": "+91-9502952770",
            "email": "muggu@mmkaisolutions.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Wyra",
              "addressLocality": "Khammam",
              "addressRegion": "Telangana",
              "postalCode": "507165",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "17.1767",
              "longitude": "80.3649"
            },
            "openingHours": "Mo-Sa 09:00-18:00",
            "priceRange": "₹₹",
            "currenciesAccepted": "INR",
            "paymentAccepted": "Cash, Bank Transfer, UPI"
          }
        ]
    };

    return (
        <div className="min-h-screen bg-background">
            <SEO
                title="Contact MVR AI & Robotics Academy | +91 9502952770 | Khammam, Telangana"
                description="Contact MVR AI Robotics Academy for AI, Robotics & Coding program inquiries. Call +91 9502952770 or email muggu@mmkaisolutions.com. Located in Wyra, Khammam, Telangana – 507165."
                keywords="contact MVR AI & Robotics Academy, MMK AI Solutions contact, AI academy Khammam phone, robotics classes Telangana inquiry, Dr Murali Krishna contact, MVR academy address Wyra, AI education Khammam"
                ogUrl="https://mvrairoboticsacademy.com/contact"
                canonicalUrl="https://mvrairoboticsacademy.com/contact"
                structuredData={structuredData}
            />
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 md:pt-48 md:pb-32 px-6 bg-gradient-to-b from-primary/5 to-transparent">
                <div className="container mx-auto max-w-4xl text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold font-serif mb-6"
                    >
                        Get in Touch
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-muted-foreground"
                    >
                        Have questions about our programs? We're here to help you start your child's journey into the future of technology.
                    </motion.p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-16 md:py-24 px-6">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-24">

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div>
                                <h2 className="text-2xl font-bold mb-2">Send us a Message</h2>
                                <p className="text-muted-foreground">Fill out the form below and we'll respond within 24 hours.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Name</Label>
                                        <Input
                                            id="name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Your name"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="subject">Subject</Label>
                                    <Input
                                        id="subject"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        placeholder="How can we help?"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="message">Message</Label>
                                    <Textarea
                                        id="message"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Tell us more about your inquiry..."
                                        rows={5}
                                        required
                                    />
                                </div>

                                <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                                    {submitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <Send className="w-4 h-4 ml-2" />
                                        </>
                                    )}
                                </Button>
                            </form>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-12"
                        >
                            <div>
                                <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
                                <div className="grid gap-8">
                                    {contactInfo.map((info, index) => (
                                        <motion.a
                                            href={info.link}
                                            key={index}
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors group"
                                        >
                                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                                {info.icon}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                                                <p className="text-muted-foreground">{info.details}</p>
                                            </div>
                                        </motion.a>
                                    ))}
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="rounded-2xl overflow-hidden h-[300px] bg-muted relative group">
                                <iframe
                                    src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Wyra,Khammam,Telangana,507165,India&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    className="grayscale hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Contact;

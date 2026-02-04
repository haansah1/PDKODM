import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent } from "./ui/card";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      details: ["info@pdkodmfoundation.org"],
      color: "primary",
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+233 (0)xxx xxx xxx"],
      color: "secondary",
    },
    {
      icon: MapPin,
      title: "Location",
      details: ["Accra, Ghana"],
      color: "primary",
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Mon-Fri: 9AM - 5PM"],
      color: "secondary",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-background py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <p className="text-primary text-sm tracking-wider mb-6">CONTACT US</p>
          <h1 className="text-[3rem] md:text-[5rem] leading-tight max-w-4xl mb-8">
            Let's start a conversation
          </h1>
          <p className="text-[1.25rem] text-muted-foreground max-w-3xl leading-relaxed">
            We'd love to hear from you. Whether you have questions, want to get involved, or need support — we're here to help.
          </p>
        </div>
      </section>

      

      {/* Support Us Section */}
<section className="bg-white py-20">
  <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
    <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-10 text-center">
      
    </h2>

    <div className="rounded-2xl overflow-hidden shadow-2xl">
      <img
        src="https://1drv.ms/i/c/a197da19d37297df/IQSyMqZAxhKYR4HPcnPvWAtOASL6n3ZQBKiSSdoeV8fQ3tk?width=1920&height=1080"
        alt="Support PDKODM Foundation"
        className="w-full h-auto object-cover"
      />
    </div>
  </div>
</section>

      {/* Contact Form */}
      <section className="bg-background py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
              Send us a message
            </h2>
            <p className="text-muted-foreground text-[1.125rem]">
              Fill out the form below and we'll get back to you as soon as possible
            </p>
          </div>

          <Card className="border-2 shadow-xl">
            <CardContent className="p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="John Doe"
                      required
                      className="mt-2 h-12 rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="john@example.com"
                      required
                      className="mt-2 h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="How can we help you?"
                    required
                    className="mt-2 h-12 rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us more about your inquiry..."
                    required
                    rows={6}
                    className="mt-2 rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 w-full h-14 rounded-full text-[1.125rem] gap-2"
                >
                  <Send size={20} />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-white py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
                Visit our office
              </h2>
              <p className="text-muted-foreground text-[1.125rem] leading-relaxed mb-8">
                We welcome visitors to our office in Accra. Please schedule an appointment in advance to ensure we can give you our full attention.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-2">Address</h4>
                    <p className="text-muted-foreground">
                      PDKODM Foundation Headquarters
                      <br />
                      Accra, Ghana
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="mb-2">Working Hours</h4>
                    <p className="text-muted-foreground">
                      Monday - Friday: 9:00 AM - 5:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="border-2 h-[500px] overflow-hidden">
              <CardContent className="p-0 h-full">
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <div className="text-center px-4">
                    <MapPin className="w-16 h-16 text-primary mx-auto mb-6" />
                    <h3 className="mb-3">Find Us in Accra</h3>
                    <p className="text-muted-foreground">
                      PDKODM Foundation Headquarters
                      <br />
                      Accra, Ghana
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
            Need immediate assistance?
          </h2>
          <p className="text-[1.125rem] opacity-95 mb-8">
            For urgent inquiries or emergency support, please call our hotline
          </p>
          <p className="text-[2.5rem] md:text-[3rem] mb-8">+233 (0)503 457 320</p>
          <p className="text-sm opacity-75">Available Monday - Friday, 9:00 AM - 5:00 PM</p>
        </div>
      </section>
    </div>
  );
}

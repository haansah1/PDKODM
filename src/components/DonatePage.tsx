import { motion } from "motion/react";
import { CreditCard, Smartphone, Building, Check } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

export function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time");
  const [coverFees, setCoverFees] = useState(false);

  const presetAmounts = [50, 100, 200, 500, 1000, 2000];

  const handleDonate = () => {
    const amount = selectedAmount || parseFloat(customAmount);
    if (!amount || amount <= 0) {
      toast.error("Please select or enter a donation amount");
      return;
    }
    toast.success(`Thank you for your ${donationType === "monthly" ? "monthly" : "one-time"} donation of ₵${amount}!`);
  };

  const impactExamples = [
    { amount: 50, impact: "Feeds a family for a week" },
    { amount: 200, impact: "Provides school supplies for one child" },
    { amount: 500, impact: "Sponsors a student's education for a term" },
    { amount: 1000, impact: "Supports a community medical outreach" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -40, 0],
              y: [0, 40, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-20 left-20 w-96 h-96 bg-secondary rounded-full blur-3xl"
          />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[3rem] md:text-[4.5rem] leading-tight mb-6"
          >
            Help Voices Be Heard
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[1.25rem] opacity-95 max-w-2xl mx-auto"
          >
            We need your help to keep telling stories that matter. Every donation makes a real difference in communities across Ghana.
          </motion.p>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 bg-background">
        <div className="max-w-[700px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-2 shadow-xl backdrop-blur-sm bg-white/95">
              <CardContent className="p-8 md:p-12">
              <h2 className="text-center mb-8">Choose Donate</h2>

              {/* Donation Type Toggle */}
              <div className="flex gap-2 mb-8 bg-muted rounded-full p-1">
                <button
                  onClick={() => setDonationType("one-time")}
                  className={`flex-1 py-3 rounded-full transition-all ${
                    donationType === "one-time"
                      ? "bg-white shadow-sm"
                      : "text-muted-foreground"
                  }`}
                >
                  One-Time
                </button>
                <button
                  onClick={() => setDonationType("monthly")}
                  className={`flex-1 py-3 rounded-full transition-all ${
                    donationType === "monthly"
                      ? "bg-white shadow-sm"
                      : "text-muted-foreground"
                  }`}
                >
                  Monthly
                </button>
              </div>

              {/* Preset Amounts */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {presetAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount("");
                    }}
                    className={`py-4 rounded-xl border-2 transition-all ${
                      selectedAmount === amount && !customAmount
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    ₵{amount}
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="mb-8">
                <Label htmlFor="custom-amount" className="mb-2 block">
                  Other Amount (GHS)
                </Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    ₵
                  </span>
                  <Input
                    id="custom-amount"
                    type="number"
                    placeholder="Enter amount"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    className="pl-8 h-14 text-[1.125rem] rounded-xl"
                  />
                </div>
              </div>

              {/* Cover Fees Checkbox */}
              <div className="mb-8">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative mt-1">
                    <input
                      type="checkbox"
                      checked={coverFees}
                      onChange={(e) => setCoverFees(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-5 h-5 border-2 border-border rounded peer-checked:bg-primary peer-checked:border-primary transition-all flex items-center justify-center">
                      {coverFees && <Check size={14} className="text-white" />}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="group-hover:text-primary transition-colors">
                      Yes, I generously add{" "}
                      {selectedAmount || parseFloat(customAmount) || 0 > 0
                        ? `₵${((selectedAmount || parseFloat(customAmount)) * 0.075).toFixed(2)}`
                        : "₵0.75"}{" "}
                      each {donationType === "monthly" ? "month" : "time"} to cover the transaction fees.
                    </p>
                  </div>
                </label>
              </div>

              {/* Donate Button */}
              <Button
                onClick={handleDonate}
                className="w-full bg-primary hover:bg-primary/90 rounded-full h-14 text-[1.125rem]"
              >
                Donate Now
              </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Payment Methods */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12"
          >
            <h3 className="text-center mb-6">Payment Methods</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: Smartphone, title: "Mobile Money", desc: "MTN & Vodafone" },
                { icon: Building, title: "Bank Transfer", desc: "Direct deposit" },
                { icon: CreditCard, title: "Card Payment", desc: "Visa, Mastercard" },
              ].map((method, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 text-center">
                      <method.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                      <h4 className="mb-2">{method.title}</h4>
                      <p className="text-sm text-muted-foreground">{method.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-white py-20 relative overflow-hidden">
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="blue-accent-line"></span>
              <span className="blue-accent-dot"></span>
              <span className="blue-accent-line"></span>
            </div>
            <h2 className="mb-4">Your Impact</h2>
            <p className="text-muted-foreground text-[1.125rem] max-w-2xl mx-auto">
              See how your contribution transforms lives and builds stronger communities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactExamples.map((example, index) => (
              <Card key={index} className="border-2 border-primary/20 hover:border-primary transition-colors">
                <CardContent className="p-8 text-center">
                  <div className="text-[2.5rem] text-primary mb-3">₵{example.amount}</div>
                  <p className="text-muted-foreground">{example.impact}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-muted-foreground italic mt-12">
            Every contribution, no matter the size, brings hope and creates lasting change.
          </p>
        </div>
      </section>

      {/* Thank You Section */}
      <section className="bg-gradient-to-r from-secondary to-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-[900px] mx-auto px-6 lg:px-12 text-center relative">
          <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
            Thank You for Your Generosity
          </h2>
          <p className="text-[1.125rem] opacity-95 mb-8">
            Your support enables us to continue our mission of bringing hope, healing, and transformation to communities across Ghana. Together, we are making a lasting difference.
          </p>
          <p className="text-sm opacity-75">
            PDKODM Foundation is a registered non-profit organization. All donations are used exclusively for charitable purposes.
            <br />
            For receipts or questions: <span className="text-white underline">info@pdkodmfoundation.org</span>
          </p>
        </div>
      </section>
    </div>
  );
}
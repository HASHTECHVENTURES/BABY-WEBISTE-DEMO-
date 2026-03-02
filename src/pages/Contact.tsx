import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import contactHeroBg from "@/assets/contact-hero-bg.jpg";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Inquiry Submitted",
      description: "Thank you for reaching out. We will get back to you shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      {/* HERO — text middle center */}
      <section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img src={contactHeroBg} alt="" className="page-hero-img" fetchPriority="high" decoding="async" />
        </div>
        <div className="container relative z-10 max-w-3xl text-center py-20 md:py-28">
          <h1 className="font-display text-3xl font-bold tracking-tight text-primary md:text-5xl drop-shadow-md">
            Contact Us
          </h1>
          <p className="mt-4 text-lg text-primary/70 drop-shadow-sm">
            Connect with us for product inquiries and partnership opportunities.
          </p>
        </div>
      </section>

      {/* FORMS */}
      <section className="py-20 md:py-28">
        <div className="container grid gap-8 sm:gap-12 lg:grid-cols-3">
          {/* Form Column */}
          <div className="min-w-0 lg:col-span-2">
            <Tabs defaultValue="general" className="w-full min-w-0">
              <TabsList className="mb-6 sm:mb-8 grid w-full grid-cols-2 min-w-0">
                <TabsTrigger value="general" className="text-xs sm:text-sm px-2 sm:px-4 py-2 min-h-[44px] touch-manipulation">General Inquiry</TabsTrigger>
                <TabsTrigger value="distributor" className="text-xs sm:text-sm px-2 sm:px-4 py-2 min-h-[44px] touch-manipulation">Distributor Inquiry</TabsTrigger>
              </TabsList>

              {/* GENERAL INQUIRY */}
              <TabsContent value="general">
                <Card className="border bg-card shadow-sm">
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="gen-name">Name</Label>
                          <Input id="gen-name" placeholder="Your name" required maxLength={100} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="gen-company">Company Name</Label>
                          <Input id="gen-company" placeholder="Your company" maxLength={100} />
                        </div>
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="gen-email">Email</Label>
                          <Input id="gen-email" type="email" placeholder="you@example.com" required maxLength={255} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="gen-phone">Phone</Label>
                          <Input id="gen-phone" type="tel" placeholder="+91 ..." maxLength={20} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gen-message">Message</Label>
                        <Textarea id="gen-message" placeholder="How can we help?" required maxLength={1000} rows={5} />
                      </div>
                      <Button type="submit" className="w-full sm:w-auto">
                        Submit Inquiry
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* DISTRIBUTOR INQUIRY */}
              <TabsContent value="distributor">
                <Card className="border bg-card shadow-sm">
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="dist-name">Name</Label>
                          <Input id="dist-name" placeholder="Your name" required maxLength={100} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dist-company">Company Name</Label>
                          <Input id="dist-company" placeholder="Your company" required maxLength={100} />
                        </div>
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="dist-email">Email</Label>
                          <Input id="dist-email" type="email" placeholder="you@example.com" required maxLength={255} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dist-phone">Phone</Label>
                          <Input id="dist-phone" type="tel" placeholder="+91 ..." maxLength={20} />
                        </div>
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="dist-country">Country</Label>
                          <Input id="dist-country" placeholder="Your country" required maxLength={100} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dist-business">Business Type</Label>
                          <Select>
                            <SelectTrigger id="dist-business">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="distributor">Distributor</SelectItem>
                              <SelectItem value="retailer">Retailer</SelectItem>
                              <SelectItem value="wholesaler">Wholesaler</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dist-volume">Estimated Order Volume</Label>
                        <Input id="dist-volume" placeholder="e.g., 5,000 units/month" maxLength={100} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dist-message">Message</Label>
                        <Textarea id="dist-message" placeholder="Tell us about your requirements" maxLength={1000} rows={4} />
                      </div>
                      <Button type="submit" className="w-full sm:w-auto">
                        Submit Distributor Inquiry
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* CONTACT DETAILS SIDEBAR */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Contact Details
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Borivli Rubber Works</p>
                  <p className="text-sm text-muted-foreground">Mumbai, India</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">info@brw.co.in</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <p className="text-sm text-muted-foreground">+91 22 XXXX XXXX</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="overflow-hidden rounded-lg border bg-secondary">
              <div className="flex h-48 items-center justify-center">
                <span className="text-sm text-muted-foreground">Map Placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;

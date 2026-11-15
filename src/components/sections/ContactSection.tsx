'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { PERSONAL_INFO } from '@/data/portfolioData';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z.string().optional(),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    toast.success('Email copied to clipboard', {
      description: PERSONAL_INFO.email,
    });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 400));

      const subject = encodeURIComponent(
        data.subject || `Inquiry from ${data.name} via Portfolio`
      );
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
      );

      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

      toast.success('Opening your email client...', {
        description: 'Your message has been formatted into your default email app.',
      });

      form.reset();
    } catch {
      toast.error('Failed to open email client', {
        description: `Please email directly at ${PERSONAL_INFO.email}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-border">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-left">
        <Badge variant="outline" className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400">
          Contact
        </Badge>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Get In Touch
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Available for Software Engineer, Full Stack Developer, and MERN stack roles. Let&apos;s discuss how I can contribute to your team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contacts */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-6 space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-foreground m-0">
                Contact Information
              </h3>
              <p className="text-xs text-muted-foreground mt-1 leading-normal m-0">
                Feel free to email me directly or connect through LinkedIn and GitHub.
              </p>
            </div>

            {/* Email Card with Copy Button */}
            <div className="p-3.5 rounded-lg border border-border bg-muted/30 space-y-1.5">
              <span className="text-[11px] font-mono uppercase text-muted-foreground block font-medium">
                Email Address
              </span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-xs sm:text-sm font-medium text-foreground hover:text-blue-600 dark:hover:text-blue-400 truncate"
                >
                  {PERSONAL_INFO.email}
                </a>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleCopyEmail}
                  className="h-7 w-7 rounded-md shrink-0"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            {/* Location & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg border border-border bg-muted/30 space-y-1">
                <span className="text-[11px] font-mono uppercase text-muted-foreground flex items-center gap-1 font-medium">
                  <MapPin className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                  Location
                </span>
                <span className="text-xs font-medium text-foreground block truncate">
                  {PERSONAL_INFO.location}
                </span>
              </div>

              <div className="p-3 rounded-lg border border-border bg-muted/30 space-y-1">
                <span className="text-[11px] font-mono uppercase text-muted-foreground flex items-center gap-1 font-medium">
                  <Phone className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                  Phone
                </span>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-xs font-medium text-foreground hover:text-blue-600 dark:hover:text-blue-400 block truncate"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="pt-2 border-t border-border flex items-center gap-3">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1"
              >
                <Button variant="outline" className="w-full gap-2 text-xs font-medium h-9">
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </Button>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1"
              >
                <Button variant="outline" className="w-full gap-2 text-xs font-medium h-9">
                  <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>LinkedIn</span>
                </Button>
              </a>
            </div>
          </Card>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-7">
          <Card className="p-6 sm:p-7">
            <div className="mb-5 pb-3 border-b border-border">
              <h3 className="text-base font-semibold text-foreground m-0">
                Send a Message
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5 m-0">
                Fill out the form below to initiate an email conversation.
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium">
                          Your Name <span className="text-blue-600 dark:text-blue-400">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="text-xs" {...field} />
                        </FormControl>
                        <FormMessage className="text-[11px]" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium">
                          Your Email <span className="text-blue-600 dark:text-blue-400">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" className="text-xs" {...field} />
                        </FormControl>
                        <FormMessage className="text-[11px]" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium">
                        Subject (Optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Software Engineering Opportunity / Project Discussion"
                          className="text-xs"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-[11px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium">
                        Message <span className="text-blue-600 dark:text-blue-400">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          rows={4}
                          placeholder="Hi Mohit, I came across your portfolio and would like to discuss..."
                          className="text-xs resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-[11px]" />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gap-2 text-xs font-medium h-9"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Preparing Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </Card>
        </div>
      </div>
    </section>
  );
};

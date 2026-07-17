"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import { ChevronDown, Mail, MessageCircle, Send, Share2 } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const methods = [
  [Mail, "Email us", "For detailed questions about your account or trip.", "hello@tripplanner.com", "mailto:hello@tripplanner.com"],
  [MessageCircle, "Live chat", "Talk with our team when you need a quick answer.", "Available 24/7", "#chat"],
  [Share2, "Social media", "Follow product updates and travel inspiration.", "@TripPlannerAI", "#social"],
];

const faqs = [
  ["How does AI itinerary planning work?", "Our AI analyzes your preferences, budget, dates, and interests to create a personalized itinerary with travel time and opening hours in mind."],
  ["Can I modify the generated itinerary?", "You can modify, add, or remove activities and refine recommendations around your changes."],
  ["How are hotels selected?", "Hotels are matched to your itinerary using location, budget, amenities, and guest reviews."],
  ["Is there a cost to use TripPlanner?", "We offer both free and premium plans, with advanced AI features available on premium plans."],
  ["Can I book through the platform?", "Once your itinerary is ready, you can book hotels and experiences through trusted partners."],
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [event.target.name]: event.target.value });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const field =
    "mt-2 w-full rounded-xl border border-[#dddddd] bg-white px-4 py-3 outline-none focus:border-[#222222] focus:ring-2 focus:ring-primary/20";

  return (
    <div className="page-shell">
      <SiteHeader />
      <main>
        <section className="page-container py-16 text-center sm:py-24">
          <p className="eyebrow">Help and support</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-6xl">How can we help?</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#6a6a6a]">
            Questions about TripPlanner or your next journey? Our team is ready to point you in the right direction.
          </p>
        </section>

        <section className="page-container pb-20">
          <div className="grid gap-5 md:grid-cols-3">
            {methods.map(([Icon, title, description, contact, action]) => (
              <a key={title as string} href={action as string} className="surface p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid size-11 place-items-center rounded-full bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-lg font-semibold">{title as string}</h2>
                <p className="mt-2 text-sm leading-6 text-[#6a6a6a]">{description as string}</p>
                <p className="mt-5 text-sm font-semibold text-primary">{contact as string}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="border-y border-[#dddddd] bg-[#f7f7f7] py-20">
          <div className="page-container grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Send a message</p>
              <h2 className="mt-3 text-3xl font-semibold">Tell us what you need.</h2>
              <p className="mt-4 leading-7 text-[#6a6a6a]">
                Share a few details and we will help with planning, support, partnerships, or feedback.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="surface grid gap-6 p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="text-sm font-semibold">
                  Full name
                  <input name="name" value={formData.name} onChange={handleChange} required className={field} placeholder="Your full name" />
                </label>
                <label className="text-sm font-semibold">
                  Email address
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className={field} placeholder="you@example.com" />
                </label>
              </div>
              <label className="text-sm font-semibold">
                Subject
                <select name="subject" value={formData.subject} onChange={handleChange} required className={field}>
                  <option value="">Select a subject</option>
                  <option value="general">General inquiry</option>
                  <option value="support">Technical support</option>
                  <option value="partnership">Partnership opportunities</option>
                  <option value="feedback">Feedback and suggestions</option>
                  <option value="press">Press and media</option>
                </select>
              </label>
              <label className="text-sm font-semibold">
                Message
                <textarea name="message" value={formData.message} onChange={handleChange} required rows={6} className={`${field} resize-y`} placeholder="Tell us how we can help..." />
              </label>
              <button type="submit" className="primary-button justify-self-start">
                Send message
                <Send className="size-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>

        <section className="page-container py-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="eyebrow">Common questions</p>
              <h2 className="mt-3 text-3xl font-semibold">Quick answers before you go</h2>
            </div>
            <div className="mt-10 divide-y divide-[#dddddd] border-y border-[#dddddd]">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {question}
                    <ChevronDown className="size-5 shrink-0 transition group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-4 max-w-3xl text-sm leading-6 text-[#6a6a6a]">{answer}</p>
                </details>
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="text-[#6a6a6a]">Ready to plan instead?</p>
              <Link href="/auth" className="primary-button mt-5">
                Get started
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

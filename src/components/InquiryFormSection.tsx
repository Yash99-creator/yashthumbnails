import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const WEB3FORMS_ACCESS_KEY = 'caa327fe-885a-41f4-9eff-1950c2378396';

const INVESTMENT_OPTIONS = [
  'I want the best outcome and am ready to invest in quality',
  "I'm open to investing but want to understand the value",
  "I'm exploring for now",
  "I'm on a limited budget",
];

const HELP_OPTIONS = [
  'Thumbnail Ideation (no design)',
  'Thumbnail Ideation and Design',
  'Creative Editing & Channel Support',
  'One-time Consultation',
  'Something else',
];

export const InquiryFormSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channelUrl, setChannelUrl] = useState('');
  const [investment, setInvestment] = useState(INVESTMENT_OPTIONS[0]);
  const [helpType, setHelpType] = useState(HELP_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    email: string;
    helpType: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'New Client Inquiry — Yash Studio',
          name,
          email,
          youtube_channel: channelUrl,
          investment,
          service: helpType,
          message: notes,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (result.success) {
        setSubmittedInfo({ name, email, helpType });
        setName('');
        setEmail('');
        setChannelUrl('');
        setInvestment(INVESTMENT_OPTIONS[0]);
        setHelpType(HELP_OPTIONS[1]);
        setNotes('');
      } else {
        setErrorMessage(
          result.message || 'Something went wrong while sending your inquiry. Please try again.'
        );
      }
    } catch {
      setErrorMessage(
        'Network error: could not reach the submission service. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#D9EEFF] pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Work With Me
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Drop your details in the form and let&apos;s create something awesome.
          </p>
        </div>

        {submittedInfo ? (
          <div className="mt-10 rounded-3xl bg-white p-8 sm:p-10 text-center shadow-xl">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
            <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
              Message Received!
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Thanks, <span className="font-semibold text-slate-900">{submittedInfo.name}</span>.
              I&apos;ve received your inquiry for{' '}
              <span className="font-semibold text-[#1D7EDB]">{submittedInfo.helpType}</span> and
              will get back to{' '}
              <span className="font-semibold text-slate-900">{submittedInfo.email}</span> shortly.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedInfo(null)}
              className="mt-6 rounded-full bg-[#1D7EDB] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1565B8] cursor-pointer"
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-5 rounded-3xl bg-white p-6 sm:p-10 shadow-xl"
          >
            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Like, what do I yell if your video bangs?"
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2B8AE8] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2B8AE8] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Link to Your YouTube Channel
                </label>
                <input
                  type="text"
                  value={channelUrl}
                  onChange={(e) => setChannelUrl(e.target.value)}
                  placeholder="Still cooking? Share your niche and video type."
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2B8AE8] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                How do you see yourself investing in this project?
              </label>
              <select
                value={investment}
                onChange={(e) => setInvestment(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 focus:border-[#2B8AE8] focus:bg-white focus:outline-none"
              >
                {INVESTMENT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                What kind of help are you looking for?
              </label>
              <div className="space-y-2">
                {HELP_OPTIONS.map((option) => {
                  const active = helpType === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setHelpType(option)}
                      className="flex w-full items-center gap-3 text-left text-sm text-slate-700 cursor-pointer py-0.5"
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          active ? 'border-[#1D7EDB]' : 'border-slate-300'
                        }`}
                      >
                        {active && <span className="h-2 w-2 rounded-full bg-[#1D7EDB]" />}
                      </span>
                      <span className={active ? 'font-semibold text-slate-900' : ''}>
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Anything else I should know?
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Maybe share your content type and vibe, goals, or anything else you think I should know."
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2B8AE8] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-[#2891EC] to-[#0C6CC8] py-3.5 text-sm font-semibold text-white shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

import { useState, type RefObject } from "react";
import { toast } from "sonner";
import { WAITLIST_ENDPOINT } from "@/config/siteConfig";

const STORAGE_KEY = "kogentic_waitlist_emails";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const getStoredEmails = (): string[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveStoredEmail = (email: string) => {
  try {
    const existing = getStoredEmails();
    if (!existing.includes(email)) {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...existing, email])
      );
    }
  } catch {
    // Ignore storage quota or private browsing restrictions.
  }
};

export interface WaitlistController {
  email: string;
  setEmail: (value: string) => void;
  error: string;
  clearError: () => void;
  isSubmitting: boolean;
  submittedEmail: string | null;
  alreadyRegistered: boolean;
  submitEmail: (focusTarget?: RefObject<HTMLInputElement>) => Promise<void>;
  resetSubmission: (focusTarget?: RefObject<HTMLInputElement>) => void;
}

/**
 * Shared waitlist submission controller so inline hero forms and bottom CTA
 * waitlist sections remain synchronized.
 */
export const useWaitlist = (): WaitlistController => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);

  const clearError = () => {
    if (error) setError("");
  };

  const submitEmail = async (focusTarget?: RefObject<HTMLInputElement>) => {
    setError("");

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      setError("Please enter a valid work email address.");
      focusTarget?.current?.focus();
      return;
    }

    const stored = getStoredEmails();
    if (stored.includes(normalizedEmail)) {
      setAlreadyRegistered(true);
      setSubmittedEmail(normalizedEmail);
      toast.info("You're already on the early access list.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (WAITLIST_ENDPOINT) {
        const response = await fetch(WAITLIST_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: normalizedEmail,
            source: "teaser",
          }),
        });

        if (!response.ok) {
          throw new Error("Waitlist submission failed.");
        }
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 420));
      }

      saveStoredEmail(normalizedEmail);
      setAlreadyRegistered(false);
      setSubmittedEmail(normalizedEmail);
      setEmail("");
      toast.success("You're on the Kogentic waitlist!", {
        description: "We'll reach out as soon as early access opens.",
      });
    } catch {
      setError("Something went wrong. Please try again in a moment.");
      toast.error("Unable to join right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetSubmission = (focusTarget?: RefObject<HTMLInputElement>) => {
    setSubmittedEmail(null);
    setAlreadyRegistered(false);
    setError("");
    window.setTimeout(() => focusTarget?.current?.focus(), 50);
  };

  return {
    email,
    setEmail,
    error,
    clearError,
    isSubmitting,
    submittedEmail,
    alreadyRegistered,
    submitEmail,
    resetSubmission,
  };
};

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ContactFormData } from "@/types";
import { EVENT_TYPE_LABELS } from "@/types";
import { useState } from "react";
import { toast } from "sonner";

interface ContactModalProps {
  isOpen: boolean;
  formData: ContactFormData;
  onClose: () => void;
  onUpdateField: (field: keyof ContactFormData, value: string) => void;
}

export default function ContactModal({
  isOpen,
  formData,
  onClose,
  onUpdateField,
}: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Your story has been received. We'll be in touch very soon.");
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        data-ocid="contact.dialog"
        className="bg-card border border-border/60 shadow-luxury max-w-lg w-full rounded-2xl p-0 overflow-hidden"
      >
        {/* Decorative header band */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary/60 via-accent to-primary/40" />

        <div className="p-8">
          {!submitted ? (
            <>
              <DialogHeader className="mb-6">
                <p className="font-body text-xs tracking-[0.35em] uppercase text-primary mb-2">
                  ◆ &nbsp;Begin Your Story
                </p>
                <DialogTitle className="font-display text-2xl text-foreground leading-tight">
                  Plan Your Surprise
                </DialogTitle>
                <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed">
                  Share a little about the moment you envision — we'll take it
                  from here.
                </p>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="name"
                      className="font-body text-xs text-foreground tracking-wide"
                    >
                      Your Name *
                    </Label>
                    <Input
                      id="name"
                      data-ocid="contact.name.input"
                      required
                      placeholder="Priya Sharma"
                      value={formData.name}
                      onChange={(e) => onUpdateField("name", e.target.value)}
                      className="bg-background border-input font-body text-sm rounded-xl focus:border-primary focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="phone"
                      className="font-body text-xs text-foreground tracking-wide"
                    >
                      Phone *
                    </Label>
                    <Input
                      id="phone"
                      data-ocid="contact.phone.input"
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => onUpdateField("phone", e.target.value)}
                      className="bg-background border-input font-body text-sm rounded-xl focus:border-primary focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="font-body text-xs text-foreground tracking-wide"
                  >
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    data-ocid="contact.email.input"
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => onUpdateField("email", e.target.value)}
                    className="bg-background border-input font-body text-sm rounded-xl focus:border-primary focus:ring-primary/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="eventType"
                    className="font-body text-xs text-foreground tracking-wide"
                  >
                    Type of Experience *
                  </Label>
                  <Select
                    value={formData.eventType}
                    onValueChange={(v) => onUpdateField("eventType", v)}
                    required
                  >
                    <SelectTrigger
                      data-ocid="contact.event_type.select"
                      className="bg-background border-input font-body text-sm rounded-xl"
                    >
                      <SelectValue placeholder="Select an experience..." />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {Object.entries(EVENT_TYPE_LABELS).map(
                        ([value, label]) => (
                          <SelectItem
                            key={value}
                            value={value}
                            className="font-body text-sm"
                          >
                            {label}
                          </SelectItem>
                        ),
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="eventDate"
                    className="font-body text-xs text-foreground tracking-wide"
                  >
                    Preferred Date
                  </Label>
                  <Input
                    id="eventDate"
                    data-ocid="contact.event_date.input"
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => onUpdateField("eventDate", e.target.value)}
                    className="bg-background border-input font-body text-sm rounded-xl focus:border-primary focus:ring-primary/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="vision"
                    className="font-body text-xs text-foreground tracking-wide"
                  >
                    Tell Us Your Vision *
                  </Label>
                  <Textarea
                    id="vision"
                    data-ocid="contact.vision.textarea"
                    required
                    rows={4}
                    placeholder="Describe the feeling you want to create — who it's for, what matters to them, and any ideas you've been carrying..."
                    value={formData.vision}
                    onChange={(e) => onUpdateField("vision", e.target.value)}
                    className="bg-background border-input font-body text-sm rounded-xl resize-none focus:border-primary focus:ring-primary/20"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    data-ocid="contact.cancel_button"
                    variant="outline"
                    onClick={handleClose}
                    className="flex-1 border-border font-body text-sm rounded-full transition-smooth"
                  >
                    Maybe Later
                  </Button>
                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    disabled={submitting}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-accent font-body text-sm tracking-wide rounded-full shadow-luxury hover:shadow-luxury-hover transition-smooth"
                  >
                    {submitting ? (
                      <span
                        data-ocid="contact.loading_state"
                        className="flex items-center gap-2"
                      >
                        <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      "Send My Vision ✦"
                    )}
                  </Button>
                </div>
              </form>
            </>
          ) : (
            <div
              data-ocid="contact.success_state"
              className="py-8 text-center space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-primary/15 border-2 border-primary/40 flex items-center justify-center mx-auto">
                <span className="text-primary text-2xl">✦</span>
              </div>
              <div>
                <h3 className="font-display text-2xl text-foreground mb-2">
                  Your Story Has Been Received
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  We'll be in touch within 24 hours to begin crafting something
                  truly unforgettable for you.
                </p>
              </div>
              <Button
                data-ocid="contact.close_button"
                onClick={handleClose}
                className="bg-primary text-primary-foreground hover:bg-accent font-body tracking-wide rounded-full px-8 transition-smooth"
              >
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

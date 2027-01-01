import { useState, type FormEvent, type ReactNode } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const WHATSAPP_NUMBER = "919844471117";

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  const withoutCountry = digits.length > 10 && digits.startsWith("91") ? digits.slice(2) : digits;
  return withoutCountry.slice(0, 10);
}

interface InquiryDialogProps {
  trigger?: ReactNode;
  defaultProduct?: string;
}

export function InquiryDialog({
  trigger,
  defaultProduct = "",
}: InquiryDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState(defaultProduct);
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const lines = [
      "Hello Srinidi Traders, I would like to request a quote:",
      "",
      `*Name:* ${name.trim()}`,
      phone.trim() ? `*Phone:* +91 ${phone.trim()}` : null,
      product.trim() ? `*Material / Product:* ${product.trim()}` : null,
      quantity.trim() ? `*Quantity:* ${quantity.trim()}` : null,
      message.trim() ? `*Details:* ${message.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? <Button>Get a quote</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Request a Quote</DialogTitle>
          <DialogDescription>
            Fill in your requirement and we&apos;ll open WhatsApp with your message ready to send.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="quote-name">Name *</Label>
            <Input
              id="quote-name"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quote-phone">Phone Number</Label>
            <div className="flex items-center">
              <span className="inline-flex h-9 items-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm font-medium text-muted-foreground">
                +91
              </span>
              <Input
                id="quote-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                title="Enter a valid 10-digit Indian mobile number"
                placeholder="98444 71117"
                className="rounded-l-none"
                value={phone}
                onChange={(e) => setPhone(normalizeIndianPhone(e.target.value))}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quote-product">Material / Product</Label>
            <Input
              id="quote-product"
              placeholder="e.g. TMT Bars, Cement, Pipes"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quote-quantity">Quantity / BOQ Summary</Label>
            <Input
              id="quote-quantity"
              placeholder="e.g. 2 tons, 50 bags"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quote-message">Additional Details</Label>
            <Textarea
              id="quote-message"
              rows={3}
              placeholder="Delivery location, preferred brand, or any notes..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#2e8b57] text-white hover:bg-[#257347]"
          >
            <WhatsAppIcon className="mr-2 h-4 w-4" />
            Send on WhatsApp
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { inquiryWhatsAppLink } from "@/config/site";
import { STATIC_PRODUCTS, type PublicProduct } from "@/lib/static-products";

export { formatProductLabel, type PublicProduct } from "@/lib/static-products";

export const listPublicProducts = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicProduct[]> => {
    return [...STATIC_PRODUCTS];
  },
);

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[0-9+\-\s()]+$/, "Phone number can only contain digits"),
  email: z.string().trim().email("Enter a valid email").max(255).or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a little more").max(1000),
  productName: z.string().trim().max(150).optional(),
  honeypot: z.string().max(0, "Spam detected").optional(),
});

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((data: unknown) => inquirySchema.parse(data))
  .handler(async ({ data }) => {
    const whatsappUrl = inquiryWhatsAppLink({
      name: data.name,
      phone: data.phone,
      email: data.email || "",
      message: data.productName
        ? `[Product: ${data.productName}] ${data.message}`
        : data.message,
    });

    return { ok: true as const, whatsappUrl };
  });

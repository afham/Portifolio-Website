"use client";

import { CopyButton } from "@/components/shared/CopyButton";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { Input, Textarea } from "@heroui/input";
import { addToast } from "@heroui/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { HandIcon, SendIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

const contactFormSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(100, { message: "Name must be at most 100 characters" }),

  email: z
    .string()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be at most 255 characters" }),

  message: z
    .string()
    .min(1, { message: "Message is required" })
    .max(2000, { message: "Message must be at most 2000 characters" }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export function ContactForm() {
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormData) {
    const response = await fetch("/api/mail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      console.log(await response.text());
      return;
    }

    addToast({
      title: "Email sent successfully!",
      description: "Thank you for reaching out, I will get back to you soon!",
      color: "success",
    });
  }

  return (
    <motion.div
      className="flex flex-col gap-4 w-full md:w-[800px]"
      initial={{
        opacity: 0,
        y: 50,
        scale: 0.95,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: 0.2,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: 1.6,
          ease: "easeOut",
        }}
      >
        <Input
          readOnly
          value={"afhammk8@gmail.com"}
          label="My E-mail"
          endContent={<CopyButton text={"afhammk8@gmail.com"} />}
        />
      </motion.div>
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: 1.8,
          ease: "easeOut",
        }}
      >
        <motion.div
          className="w-full h-px bg-content4"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 2.0,
            ease: "easeOut",
          }}
        />
        <motion.span
          className="text-sm text-content4"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.4,
            delay: 2.2,
            ease: "backOut",
          }}
        >
          OR
        </motion.span>
        <motion.div
          className="w-full h-px bg-content4"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 2.0,
            ease: "easeOut",
          }}
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.7,
          delay: 2.4,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      >
        <Form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 w-full"
        >
          <motion.div
            className="w-full"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 2.6,
              ease: "easeOut",
            }}
          >
            <Controller
              control={form.control}
              name="name"
              render={({ field, fieldState }) => (
                <Input
                  {...field}
                  isRequired
                  errorMessage={fieldState.error?.message}
                  isInvalid={fieldState.invalid}
                  validationBehavior="aria"
                  label="Name"
                />
              )}
            />
          </motion.div>
          <motion.div
            className="w-full"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 2.8,
              ease: "easeOut",
            }}
          >
            <Controller
              control={form.control}
              name="email"
              render={({ field, fieldState }) => (
                <Input
                  {...field}
                  isRequired
                  errorMessage={fieldState.error?.message}
                  isInvalid={fieldState.invalid}
                  validationBehavior="aria"
                  label="Email"
                />
              )}
            />
          </motion.div>
          <motion.div
            className="w-full"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 3.0,
              ease: "easeOut",
            }}
          >
            <Controller
              control={form.control}
              name="message"
              render={({ field, fieldState }) => (
                <Textarea
                  {...field}
                  isRequired
                  errorMessage={fieldState.error?.message}
                  isInvalid={fieldState.invalid}
                  validationBehavior="aria"
                  label="Message"
                />
              )}
            />
          </motion.div>
          <motion.div
            className="w-full flex justify-between items-center"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 3.2,
              ease: "backOut",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              size="lg"
              variant="shadow"
              color="primary"
              type="submit"
              className="w-10/12 mx-auto"
              radius="sm"
              isLoading={form.formState.isSubmitting}
              startContent={
                form.formState.isSubmitting ? null : (
                  <SendIcon className="size-4" />
                )
              }
            >
              Send
            </Button>
          </motion.div>
        </Form>
      </motion.div>
    </motion.div>
  );
}

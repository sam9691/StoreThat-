"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import Link from "next/link";
import { createAccount, signInUser } from "@/lib/actions/user.actions";
import OtpModal from "@/components/OTPModal";

type FormType = "sign-in" | "sign-up";

const authFormSchema = (formType: FormType) => {
  return z.object({
    email: z.string().email(),
    fullName:
      formType === "sign-up"
        ? z.string().min(2).max(50)
        : z.string().optional(),
  });
};

const AuthForm = ({ type }: { type: FormType }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [accountId, setAccountId] = useState(null);

  const formSchema = authFormSchema(type);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", email: "" },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const user =
        type === "sign-up"
          ? await createAccount({ fullName: values.fullName || "", email: values.email })
          : await signInUser({ email: values.email });
      setAccountId(user.accountId);
    } catch {
      setErrorMessage("Failed to create account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="auth-form">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-1">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-500/50" />
              <span className="text-xs text-cyan-700 tracking-widest uppercase">
                {type === "sign-in" ? "Access Terminal" : "Register Node"}
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-500/50" />
            </div>
            <h1 className="form-title">
              {type === "sign-in" ? "Sign In" : "Sign Up"}
            </h1>
            <p className="text-cyan-700 text-sm tracking-wide">
              {type === "sign-in"
                ? "Enter your credentials to access the grid"
                : "Initialize your node in the network"}
            </p>
          </div>

          {type === "sign-up" && (
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <div className="shad-form-item">
                    <FormLabel className="shad-form-label">
                      <span className="text-cyan-700 mr-1">▸</span> OPERATOR ID
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your full name"
                        className="shad-input"
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <div className="shad-form-item">
                  <FormLabel className="shad-form-label">
                    <span className="text-cyan-700 mr-1">▸</span> NET ADDRESS
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your email"
                      className="shad-input"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage className="shad-form-message" />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="form-submit-button"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                CONNECTING...
              </span>
            ) : (
              <span>{type === "sign-in" ? "▶ CONNECT" : "▶ INITIALIZE"}</span>
            )}
          </Button>

          {errorMessage && <p className="error-message">⚠ {errorMessage}</p>}

          <div className="body-2 flex justify-center items-center gap-2">
            <span className="text-cyan-800">
              {type === "sign-in" ? "No account?" : "Already registered?"}
            </span>
            <Link
              href={type === "sign-in" ? "/sign-up" : "/sign-in"}
              className="text-pink-400 hover:text-pink-300 font-semibold tracking-wider transition-colors"
            >
              {type === "sign-in" ? "Register →" : "Sign In →"}
            </Link>
          </div>
        </form>
      </Form>

      {accountId && (
        <OtpModal email={form.getValues("email")} accountId={accountId} />
      )}
    </>
  );
};

export default AuthForm;

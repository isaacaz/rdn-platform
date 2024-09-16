import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Icons } from "@/components/icons";
import { useAuth } from "../hooks/use-auth";
import { useNavigate, useSearchParams } from "react-router-dom";
import { LoginForm, loginFormSchema } from "../data/schema";

const BASE_URL = import.meta.env.PUBLIC_BASE_URL;

export function LoginAuthForm() {
  const { signInGoogleMutation, signInMutation, signInMicrosoftMutation } =
    useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const googleSignIn = async () => {
    const response = await signInGoogleMutation.mutateAsync();
    const callbackUrl = searchParams.get("callbackUrl") || "";
    //@ts-ignore
    window.location = BASE_URL
      ? import.meta.env.PUBLIC_BASE_URL + callbackUrl ?? "/"
      : callbackUrl ?? "/";
  };

  const microsoftSignIn = async () => {
    const response = await signInMicrosoftMutation.mutateAsync();
    const callbackUrl = searchParams.get("callbackUrl") || "";

    //@ts-ignore
    window.location = BASE_URL
      ? import.meta.env.PUBLIC_BASE_URL + callbackUrl ?? "/"
      : callbackUrl ?? "/";
  };

  const onSubmit = async (values: LoginForm) => {
    const response = await signInMutation.mutateAsync(values);
  };

  const isLoading =
    signInMutation.isPending ||
    signInGoogleMutation.isPending ||
    signInMicrosoftMutation.isPending;

  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="email"
                  placeholder="Email"
                  autoComplete="username"
                  disabled={isLoading}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="password"
                  placeholder="********"
                  autoComplete="current-password"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isLoading}>
          Ingresar
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>

        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            O continúa con
          </span>
        </div>
      </div>

      <div className="flex  gap-2 justify-center items-center">
        <Button
          variant="outline"
          type="button"
          disabled={isLoading}
          onClick={googleSignIn}
        >
          {isLoading ? (
            <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Icons.google className="mr-2 h-4 w-4" />
          )}{" "}
          Google
        </Button>

        <Button
          variant="outline"
          type="button"
          disabled={isLoading}
          onClick={microsoftSignIn}
        >
          {isLoading ? (
            <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Icons.microsoft className="mr-2 h-4 w-4" />
          )}{" "}
          Microsoft
        </Button>
      </div>
    </Form>
  );
}

'use client';

import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { LogIn, Ghost, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { signInWithEmail, signInWithGoogle, signInAsGuest } from '@/lib/actions/user.actions';
import Logo from '@/components/logo';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.524-5.524C34.545,7.917,29.635,5.833,24,5.833C13.31,5.833,5,14.143,5,24s8.31,18.167,19,18.167c10.455,0,18.498-8.018,18.498-18.498C44,22.231,43.862,21.13,43.611,20.083z" />
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.524-5.524C34.545,7.917,29.635,5.833,24,5.833C18.125,5.833,12.975,8.463,9.265,12.559L6.306,14.691z" />
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.22,0-9.61-3.317-11.28-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C39.99,36.69,44,31.1,44,24C44,22.231,43.862,21.13,43.611,20.083z" />
    </svg>
);


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting('email');
    const result = await signInWithEmail(values);
    handleAuthResult(result);
    setIsSubmitting(null);
  }

  const handleGoogleSignIn = async () => {
    setIsSubmitting('google');
    const result = await signInWithGoogle();
    handleAuthResult(result);
    setIsSubmitting(null);
  };
  
  const handleGuestSignIn = async () => {
    setIsSubmitting('guest');
    const result = await signInAsGuest();
    handleAuthResult(result);
    setIsSubmitting(null);
  };

  const handleAuthResult = (result: { error?: string }) => {
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: result.error,
      });
    } else {
      toast({
        title: 'Login Successful',
        description: "Welcome! Redirecting you to your dashboard.",
      });
      router.push('/dashboard');
      router.refresh();
    }
  };


  return (
    <>
      <div className="text-center mb-6">
        <Logo className="justify-center"/>
      </div>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">Welcome to Akshar.AI</CardTitle>
          <CardDescription>Sign in to continue to your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Button variant="outline" className="w-full font-medium" onClick={handleGoogleSignIn} disabled={!!isSubmitting}>
              {isSubmitting === 'google' ? <Loader2 className="animate-spin" /> : <GoogleIcon className="mr-2 h-5 w-5" />}
              Sign in with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="name@example.com" {...field} />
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
                        <Input type="password" placeholder="••••••••" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full font-bold" disabled={!!isSubmitting}>
                  {isSubmitting === 'email' ? <Loader2 className="animate-spin" /> : <>
                    <LogIn className="mr-2 h-4 w-4" /> Login with Email
                  </>}
                </Button>
              </form>
            </Form>
            
            <Separator />
            
            <div className="space-y-2 text-center">
              <Button variant="ghost" className="w-full" onClick={handleGuestSignIn} disabled={!!isSubmitting}>
                {isSubmitting === 'guest' ? <Loader2 className="animate-spin" /> : <Ghost className="mr-2 h-4 w-4" />}
                Continue as Guest
              </Button>
              <div className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link href="/signup" className="underline text-primary font-medium">
                  Sign up
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

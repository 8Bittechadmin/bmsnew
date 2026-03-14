import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff } from 'lucide-react';

export const Login = () => {

  const API_BASE = "http://localhost:5000/api";

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    if (!email || !password) {

      toast({
        title: 'Validation Error',
        description: 'Please fill in all fields',
        variant: 'destructive',
      });

      return;
    }

    try {

      setIsLoading(true);

      const response = await fetch(`${API_BASE}/auth/login`, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          email,
          password
        })

      });

      const data = await response.json();

      setIsLoading(false);

      if (!response.ok) {

        toast({
          title: 'Login Failed',
          description: data.message || 'Invalid credentials',
          variant: 'destructive',
        });

        return;
      }

      /* Save token */

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast({
        title: 'Welcome back!',
        description: 'Login successful.',
      });

      navigate('/dashboard');

    } catch (error) {

      setIsLoading(false);

      toast({
        title: 'Server Error',
        description: 'Unable to login. Please try again.',
        variant: 'destructive',
      });

    }

  };

  return (

    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-6">

      <Card className="w-full max-w-md">

        <CardHeader className="text-center">

          <div className="mx-auto h-12 w-12 rounded-lg bg-primary flex items-center justify-center mb-4">
            <span className="text-primary-foreground font-bold text-2xl">B</span>
          </div>

          <CardTitle className="text-2xl">
            Welcome Back
          </CardTitle>

          <CardDescription>
            Sign in to your Banquet Management account
          </CardDescription>

        </CardHeader>

        <CardContent>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* EMAIL */}

            <div className="space-y-2">

              <Label htmlFor="email">
                Email
              </Label>

              <Input
                id="email"
                type="email"
                placeholder="admin@banquet.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>

            {/* PASSWORD */}

            <div className="space-y-2">

              <Label htmlFor="password">
                Password
              </Label>

              <div className="relative">

                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >

                  {showPassword
                    ? <EyeOff className="h-4 w-4" />
                    : <Eye className="h-4 w-4" />
                  }

                </button>

              </div>

            </div>

            {/* SUBMIT */}

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >

              {isLoading
                ? 'Signing in...'
                : 'Sign In'
              }

            </Button>

          </form>

        </CardContent>

      </Card>

    </div>

  );

};

export default Login;
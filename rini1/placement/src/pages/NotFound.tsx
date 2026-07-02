import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { GraduationCap, Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const handleGoHome = () => {
    if (isAuthenticated && user) {
      navigate(user.role === "admin" ? "/admin" : "/student");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="text-center space-y-6 max-w-md">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl gradient-primary mx-auto">
          <GraduationCap className="w-10 h-10 text-primary-foreground" />
        </div>

        {/* 404 */}
        <div className="space-y-2">
          <h1 className="text-8xl font-extrabold tracking-tight text-foreground/10 select-none">
            404
          </h1>
          <h2 className="text-2xl font-bold text-foreground -mt-4">Page Not Found</h2>
          <p className="text-muted-foreground">
            The page{" "}
            <code className="text-xs bg-secondary px-1.5 py-0.5 rounded font-mono">
              {location.pathname}
            </code>{" "}
            doesn't exist or has been moved.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Button>
          <Button
            onClick={handleGoHome}
            className="flex items-center gap-2 gradient-primary text-primary-foreground"
          >
            <Home className="w-4 h-4" />
            {isAuthenticated ? "Go to Dashboard" : "Back to Login"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

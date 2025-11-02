export function WelcomePage() {
  return (
    <div className="min-h-screen  flex items-center justify-center p-4 bg-background">
      <div className="max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome to our dashboard
        </h1>
        <p className="text-muted-foreground">
          Your comprehensive dashboard for managing your data
        </p>
      </div>
    </div>
  );
}

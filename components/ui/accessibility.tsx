import { Button } from "@/components/ui/button";
import { ChevronUp } from "lucide-react";

export function AccessibilityWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to main
      </a>
      {children}
      <Button
        asChild
        variant="secondary"
        className="fixed bottom-xs right-xs m-md text-Crust"
      >
        <a href="#top" title="Back to top">
          <span className="sr-only focus:not-sr-only">Back to top</span>
          <ChevronUp className="h-4 w-4" />
        </a>
      </Button>
    </>
  );
}

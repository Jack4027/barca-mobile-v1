import { Suspense } from "react";
import { ProcessingScreen } from "@/app/processing/ProcessingScreen";

export default function ProcessingPage() {
  return (
    <Suspense fallback={null}>
      <ProcessingScreen />
    </Suspense>
  );
}

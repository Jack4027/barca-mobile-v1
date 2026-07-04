import { Suspense } from "react";
import { ActivateScreen } from "@/app/activate/ActivateScreen";

export default function ActivatePage() {
  return (
    <Suspense fallback={null}>
      <ActivateScreen />
    </Suspense>
  );
}

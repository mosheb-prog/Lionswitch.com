import { COMPANY } from "@/lib/constants";
import { SUPPORT_COVERAGE } from "@/lib/pending";
import { Todo } from "./Todo";

// "24/6 live support" plus exactly what it covers, once the owner confirms it.
export function SupportLine({ withCoverage = true }: { withCoverage?: boolean }) {
  return (
    <>
      {COMPANY.supportLineGeneral}
      {withCoverage ? (
        SUPPORT_COVERAGE ? (
          <> ({SUPPORT_COVERAGE})</>
        ) : (
          <>
            {" "}
            <Todo>which days and hours 24/6 live support covers</Todo>
          </>
        )
      ) : null}
    </>
  );
}

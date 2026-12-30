# React guide

Use the useReceipt hook to enable a pay button only when all eight checks pass.

## Use the hook

```
import { useReceipt } from "elva-sdk/react";
import { ELVA_PUBLIC_KEY } from "./keys";

export function PayButton({ message, receipt, onPay }) {
  const { status, checks, error } = useReceipt({
    message, receipt,
    network: "solana:mainnet",
    publicKey: ELVA_PUBLIC_KEY,
  });

  if (status === "waiting") return <p>Preparing your payment…</p>;
  if (status === "refused") {
    const failed = checks && Object.keys(checks).filter((k) => !checks[k]);
    return <p>Don't pay. {error ?? `Failed: ${failed.join(", ")}`}</p>;
  }
  return <button onClick={onPay}>Pay</button>;
}
```

## Keep the inputs stable

The hook checks again when `message`, `receipt` or `publicKey` changes. Keep the message in state and define the key outside the component, or it verifies on every render.

## Check expiry when the button is pressed

The hook doesn't run a timer. A page left open can hold an expired receipt, so call `verifyReceipt` once more inside `onPay`.

## Compatibility

React 18 or later. The main package doesn't need React.

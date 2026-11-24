// Ported by scripts/port.ts from src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/zGkoP8tPDCkoBzMdt5uq/0zFSjxIYliHxrQQnryFX/useControlledState.js
import * as React from "react";
export function useControlledState(value) {
    const [controlledValue, setValue] = React.useState(value);
    React.useEffect(()=>{
        setValue(value);
    }, [
        value
    ]);
    return [
        controlledValue,
        setValue
    ];
}

export const __FramerMetadata__ = {"exports":{"useControlledState":{"type":"function","annotations":{"framerContractVersion":"1"}}}}
